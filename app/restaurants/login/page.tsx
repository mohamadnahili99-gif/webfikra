import { login } from "./actions";

export const instant = false;

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function RestaurantLoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
  const errorMessage =
    error === "invalid_credentials"
      ? "البريد الإلكتروني أو كلمة المرور غير صحيحة."
      : error === "not_owner"
        ? "هذا الحساب لا يملك صلاحية إدارة Webfikra."
        : error === "configuration"
          ? "إعدادات تسجيل الدخول غير مكتملة. يرجى مراجعة إعدادات النشر."
          : error === "missing_fields"
            ? "يرجى إدخال البريد الإلكتروني وكلمة المرور."
            : null;

  return (
    <main dir="rtl" className="min-h-screen bg-[#100e0c] px-5 py-12 text-white">
      <div className="mx-auto max-w-md">
        <a href="/" className="text-2xl font-black tracking-tight">
          WEB<span className="text-[#f47b35]">FIKRA</span>
        </a>
        <section className="mt-12 rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl">
          <p className="text-sm font-bold text-[#f49a60]">مساحة المالك والإدارة</p>
          <h1 className="mt-3 text-3xl font-black">تسجيل الدخول إلى Webfikra</h1>
          <p className="mt-3 leading-7 text-white/55">
            ادخل إلى لوحة التحكم لإدارة مواقع المطاعم والقوائم والصور.
          </p>
          {errorMessage && (
            <p role="alert" className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm leading-6 text-red-200">
              {errorMessage}
            </p>
          )}
          <form action={login} className="mt-8 space-y-5">
            <label className="block text-sm font-bold">
              البريد الإلكتروني
              <input
                name="email"
                type="email"
                autoComplete="username"
                required
                placeholder="name@example.com"
                className="mt-2 w-full rounded-xl border border-white/15 bg-black/25 px-4 py-3 text-left outline-none focus:border-[#f47b35]"
              />
            </label>
            <label className="block text-sm font-bold">
              كلمة المرور
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="mt-2 w-full rounded-xl border border-white/15 bg-black/25 px-4 py-3 text-left outline-none focus:border-[#f47b35]"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#f47b35] to-[#d95e1d] px-5 py-3 font-black text-white shadow-lg shadow-[#f47b35]/15 transition hover:-translate-y-0.5"
            >
              تسجيل الدخول
            </button>
          </form>
          <p className="mt-6 text-center text-xs leading-6 text-white/45">
            الدخول مخصص لمالك Webfikra فقط. إنشاء حسابات المطاعم غير مفعّل.
          </p>
          <a href="/" className="mt-5 block text-center text-sm font-bold text-[#ffad75] hover:text-white">
            العودة إلى الموقع الرئيسي
          </a>
        </section>
      </div>
    </main>
  );
}
