import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import { logout } from "../restaurants/login/actions";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const ownerId = process.env.WEBFIKRA_OWNER_ID;
  if (!ownerId) redirect("/restaurants/login?error=configuration");

  const supabase = await createClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (claimsError || !userId || userId !== ownerId) {
    redirect("/restaurants/login");
  }

  const { data: restaurants, error } = await supabase
    .from("wf_restaurants")
    .select("id, name, slug, published, updated_at")
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error("تعذر تحميل قائمة المطاعم من قاعدة البيانات.");
  }

  const restaurantCards = await Promise.all(
    (restaurants ?? []).map(async (restaurant) => {
      const [categories, items] = await Promise.all([
        supabase
          .from("wf_categories")
          .select("id", { count: "exact", head: true })
          .eq("restaurant_id", restaurant.id),
        supabase
          .from("wf_items")
          .select("id", { count: "exact", head: true })
          .eq("restaurant_id", restaurant.id),
      ]);

      return {
        ...restaurant,
        categoryCount: categories.count ?? 0,
        itemCount: items.count ?? 0,
      };
    }),
  );

  return (
    <main dir="rtl" className="min-h-screen bg-[#100e0c] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <Link href="/" className="text-2xl font-black tracking-tight">
              WEB<span className="text-[#f47b35]">FIKRA</span>
            </Link>
            <p className="mt-2 text-sm text-white/50">لوحة المالك والإدارة</p>
          </div>
          <form action={logout}>
            <button className="rounded-xl border border-white/15 px-4 py-2 text-sm font-bold text-white/75 transition hover:border-[#f47b35] hover:text-white">
              تسجيل الخروج
            </button>
          </form>
        </header>

        <section className="py-10">
          <p className="text-sm font-bold text-[#f49a60]">مرحباً بك</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">إدارة مواقع المطاعم</h1>
          <p className="mt-3 max-w-2xl leading-7 text-white/55">
            اختر المطعم الذي تريد إدارته. هذه اللوحة خاصة بمالك Webfikra، ولا تتيح للعملاء الدخول أو تعديل مواقعهم.
          </p>
        </section>

        {restaurantCards.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-white/60">
            لا توجد مطاعم مسجلة في قاعدة البيانات حالياً.
          </div>
        ) : (
          <section className="grid gap-5 md:grid-cols-2">
            {restaurantCards.map((restaurant) => (
              <article key={restaurant.id} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-black">{restaurant.name}</h2>
                    <p className="mt-1 text-sm text-white/45" dir="ltr">{restaurant.slug}.webfikra.com</p>
                  </div>
                  <span className={restaurant.published ? "rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300" : "rounded-full bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-200"}>
                    {restaurant.published ? "منشور" : "غير منشور"}
                  </span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-black/20 p-4">
                    <p className="text-2xl font-black tabular-nums">{restaurant.categoryCount}</p>
                    <p className="mt-1 text-xs text-white/45">الأقسام</p>
                  </div>
                  <div className="rounded-2xl bg-black/20 p-4">
                    <p className="text-2xl font-black tabular-nums">{restaurant.itemCount}</p>
                    <p className="mt-1 text-xs text-white/45">الأصناف</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`https://${restaurant.slug}.webfikra.com`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-bold text-white/75 transition hover:border-[#f47b35] hover:text-white"
                  >
                    عرض الموقع
                  </a>
                  <span className="rounded-xl bg-[#f47b35]/10 px-4 py-2.5 text-sm font-bold text-[#ffad75]">
                    إعدادات الإدارة قيد الإضافة
                  </span>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
