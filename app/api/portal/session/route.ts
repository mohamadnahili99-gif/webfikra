import { clearTokens, ownerConfigured, isPlatformOwner, failure, getPortalIdentity, readJson, sameOrigin, saveTokens, success, supabase } from "@/lib/platform";

type AuthAnswer = {access_token?:string;refresh_token?:string;expires_in?:number;user?:{id?:string;email?:string}};
export async function GET() {
  if (!ownerConfigured()) return success({configured:false,authenticated:false,signupsAllowed:false});
  const identity = await getPortalIdentity();
  return success({configured:true,authenticated:identity.ok,signupsAllowed:false,...(identity.ok?{user:identity.user}:{})});
}
export async function POST(request:Request) {
  if (!sameOrigin(request)) return failure("الطلب غير موثوق",403);
  if (!ownerConfigured()) return failure("لوحة الإدارة غير مهيأة",503);
  let body:{mode?:string;email?:string;password?:string};
  try { body=await request.json(); } catch { return failure("طلب غير صالح"); }
  if (!body || typeof body!=="object") return failure("طلب غير صالح");
  if (body.mode==="logout") { await clearTokens(); return success({ok:true}); }
  if (body.mode!=="login") return failure("التسجيل العام غير متاح",403);
  const email=typeof body.email==="string"?body.email.trim().toLowerCase():"";
  const password=typeof body.password==="string"?body.password:"";
  if (email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length<8 || password.length>128) return failure("تحقق من بيانات الدخول");
  try {
    const result=await supabase("/auth/v1/token?grant_type=password",{method:"POST",body:JSON.stringify({email,password})});
    const auth=await readJson<AuthAnswer>(result);
    if (!result.ok || !auth?.access_token || !auth.refresh_token || !isPlatformOwner(auth.user?.id)) return failure("بيانات الدخول غير صحيحة أو الحساب غير مخول",result.status===429?429:401);
    await saveTokens(auth);
    return success({ok:true});
  } catch { return failure("تعذّر الاتصال بخدمة الحسابات",503); }
}
