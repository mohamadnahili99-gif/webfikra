import {cleanText,failure,readJson,requirePortal,sameOrigin,success,supabase,uuid,priceOf} from "@/lib/platform";
async function owned(id:string, userId:string,token:string) {
 const r=await supabase("/rest/v1/wf_restaurants?id=eq."+id+"&owner_id=eq."+userId+"&select=id",{},token);
 return r.ok && Boolean((await readJson<unknown[]>(r))?.length);
}
export async function GET(request:Request) {
 const a=await requirePortal();if(!a.ok)return failure("يرجى تسجيل الدخول",a.status);
 const id=new URL(request.url).searchParams.get("restaurantId");if(!uuid(id))return failure("معرّف غير صالح");
 try{
 if(!await owned(id,a.user.id,a.token))return failure("الموقع غير موجود",404);
 const [r,t]=await Promise.all(["wf_client_records","wf_change_requests"].map(table=>supabase("/rest/v1/"+table+"?restaurant_id=eq."+id+"&select=*"+(table==="wf_change_requests"?"&order=created_at.desc":""),{},a.token)));
 if(!r.ok||!t.ok)return failure("تعذّر تحميل سجل العميل",502);
 return success({record:(await readJson<unknown[]>(r))?.[0]??null,requests:await readJson<unknown[]>(t)??[]});
 }catch{return failure("تعذّر الاتصال",503);}
}
function date(v:unknown){return v===""||v===null?null:typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v?v:undefined;}
export async function POST(request:Request) {
 if(!sameOrigin(request))return failure("الطلب غير موثوق",403);
 const a=await requirePortal();if(!a.ok)return failure("يرجى تسجيل الدخول",a.status);
 let b:Record<string,unknown>;try{b=await request.json();}catch{return failure("طلب غير صالح");}
 if(!b||!uuid(b.restaurantId))return failure("معرّف غير صالح");
 const id=b.restaurantId;
 try{
 if(!await owned(id,a.user.id,a.token))return failure("الموقع غير موجود",404);
 let table:string,method="POST",query="",values:Record<string,unknown>,prefer="return=representation";
 if(b.action==="record"){
 const fee=priceOf(b.fee),paid=priceOf(b.paid),start=date(b.start_date),renewal=date(b.renewal_date);
 if(fee===null||paid===null||start===undefined||renewal===undefined||(start&&renewal&&renewal<start)||!["USD","LBP"].includes(String(b.currency))||!["pending","active","paused","expired"].includes(String(b.status)))return failure("تحقق من بيانات الاشتراك");
 table="wf_client_records";query="?on_conflict=restaurant_id";prefer="resolution=merge-duplicates,return=representation";
 values={restaurant_id:id,contact_name:cleanText(b.contact_name,150),contact_phone:cleanText(b.contact_phone,50),contact_email:cleanText(b.contact_email,254),currency:b.currency,fee,paid,start_date:start,renewal_date:renewal,status:b.status,notes:cleanText(b.notes,4000),updated_at:new Date().toISOString()};
 }else if(b.action==="request"){
 const title=cleanText(b.title,200);if(!title)return failure("أدخل عنوان الطلب");
 table="wf_change_requests";values={restaurant_id:id,title,details:cleanText(b.details,4000)};
 }else if(b.action==="status"){
 if(!uuid(b.id)||!["open","working","done"].includes(String(b.status)))return failure("حالة غير صالحة");
 table="wf_change_requests";method="PATCH";query="?id=eq."+b.id+"&restaurant_id=eq."+id;values={status:b.status};
 }else return failure("عملية غير معروفة");
 const r=await supabase("/rest/v1/"+table+query,{method,headers:{Prefer:prefer},body:JSON.stringify(values)},a.token);
 const rows=await readJson<unknown[]>(r);if(!r.ok||!rows?.length)return failure("تعذّر حفظ البيانات",502);
 return success({entry:rows[0]});
 }catch{return failure("تعذّر الاتصال",503);}
}
