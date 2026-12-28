const links = {
  whatsapp: "https://wa.me/96179432852",
  instagram: "https://www.instagram.com/frouj_alezz/",
  tiktok: "https://www.tiktok.com/@al_sha7ror",
};

const pageUrl = "https://aziz.webfikra.com";
const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&color=171717&bgcolor=ffffff&data=${encodeURIComponent(pageUrl)}`;

const gallery = [
  {
    title: "فروج طازج",
    subtitle: "اختيارات يومية بعناية",
    image:
      "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "أجنحة وقطع الدجاج",
    subtitle: "تشكيلة تناسب كل الأذواق",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "تتبيلات مميزة",
    subtitle: "نكهات شهية لوجباتكم",
    image:
      "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=85",
  },
];

function SocialLink({
  href,
  label,
  detail,
  icon,
  tone,
}: {
  href: string;
  label: string;
  detail: string;
  icon: string;
  tone: "whatsapp" | "instagram" | "tiktok";
}) {
  const toneClass = {
    whatsapp: "border-emerald-400/25 hover:border-emerald-300/70 hover:bg-emerald-400/10",
    instagram: "border-pink-400/25 hover:border-pink-300/70 hover:bg-pink-400/10",
    tiktok: "border-cyan-300/25 hover:border-cyan-200/70 hover:bg-cyan-300/10",
  }[tone];

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group flex min-h-[82px] items-center gap-4 rounded-2xl border bg-white/[0.035] px-5 py-4 transition duration-300 hover:-translate-y-1 ${toneClass}`}
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-2xl">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-extrabold text-white">{label}</span>
        <span className="mt-1 block text-sm text-white/55">{detail}</span>
      </span>
      <span className="text-xl text-white/35 transition group-hover:-translate-x-1 group-hover:text-white">←</span>
    </a>
  );
}

export const metadata = {
  title: "فروج العزيز | دجاج طازج ومفرزات",
  description:
    "تابع فروج العزيز على واتساب وإنستغرام وتيك توك، وتعرّف على منتجاتنا وصورنا.",
};

export default function AzizPage() {
  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#101010] text-white">
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#f05a24]/15 blur-[130px]" />
        <div className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-[#d51f2b]/10 blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(#f4a261 0.7px, transparent 0.7px)", backgroundSize: "22px 22px" }} />
      </div>

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2 text-sm font-black tracking-wide text-white/80">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f05a24] shadow-[0_0_18px_#f05a24]" />
          FROUJ AL AZIZ
        </a>
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-[#f05a24]/50 px-4 py-2 text-xs font-bold text-[#ff9a68] transition hover:bg-[#f05a24] hover:text-white sm:text-sm"
        >
          اطلب عبر واتساب
        </a>
      </header>

      <section id="top" className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-5 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:gap-14 md:pb-24 md:pt-12">
        <div className="order-2 text-center md:order-1 md:text-right">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f05a24]/30 bg-[#f05a24]/10 px-4 py-2 text-xs font-bold text-[#ffb18a] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#f05a24]" />
            أهلاً وسهلاً بكم في فروج العزيز
          </span>
          <h1 className="mt-6 text-4xl font-black leading-[1.35] tracking-tight sm:text-5xl md:text-6xl">
            كل ما تحبونه،
            <span className="block bg-gradient-to-l from-[#ffb16d] via-[#f05a24] to-[#d51f2b] bg-clip-text text-transparent">
              أقرب إليكم.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/65 sm:text-lg md:mx-0">
            ذبح حلال طازج يومياً داخل المحل، مع تشكيلة من الفروج الطازج والمفرزات. تابعوا جديدنا أو تواصلوا معنا مباشرة.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <a href={links.whatsapp} target="_blank" rel="noreferrer" className="rounded-xl bg-[#168b48] px-7 py-4 text-center font-extrabold text-white shadow-lg shadow-emerald-950/40 transition hover:-translate-y-1 hover:bg-[#1aa454]">
              تواصل واطلب عبر واتساب
            </a>
            <a href="#social" className="rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-center font-bold text-white transition hover:border-[#f05a24]/60 hover:bg-white/10">
              تابع حساباتنا
            </a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/45 md:justify-start">
            <span>📍 فروج العزيز</span>
            <span dir="ltr">☎ 79 432 852</span>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[390px] md:order-2">
          <div className="relative rounded-[2rem] border border-[#f05a24]/40 bg-gradient-to-br from-[#f05a24]/20 via-[#25201e] to-[#171717] p-3 shadow-[0_25px_90px_rgba(0,0,0,.55)]">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-[#f05a24]/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.5rem] bg-black p-4">
              <img
                src="/frouj-aziz-logo.jpg"
                alt="شعار فروج العزيز"
                className="h-auto w-full rounded-xl object-contain"
              />
            </div>
            <div className="mt-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-center">
              <p className="font-black text-[#ffb16d]">فروج العزيز</p>
              <p className="mt-1 text-xs text-white/55">يسعدنا تواصلكم ومتابعتكم</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/10 bg-white/[0.025] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-black tracking-[.2em] text-[#ff9a68]">OUR PRODUCTS</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">من منتجاتنا</h2>
            <p className="mt-3 text-sm leading-7 text-white/50">ذبح حلال طازج يومياً داخل المحل، وتشكيلة من الفروج والقطع والمفرزات.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-[#f05a24]/30 bg-gradient-to-br from-[#f05a24]/10 to-white/[0.025] p-6 sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#f05a24]/15 text-2xl">🍗</span>
                <div><h3 className="text-xl font-black text-[#ffb16d]">دجاج ني</h3><p className="mt-1 text-xs text-white/45">ذبح حلال طازج يومياً</p></div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["فروج كامل","سفائن","فخاد","جناح","رقاب","سودة","قوانص"].map((name) => <span key={name} className="rounded-xl border border-white/10 bg-black/30 px-3 py-3 text-center text-sm font-bold text-white/85">{name}</span>)}
              </div>
            </article>
            <article className="rounded-3xl border border-[#f05a24]/30 bg-gradient-to-br from-[#d51f2b]/10 to-white/[0.025] p-6 sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#d51f2b]/15 text-2xl">🔥</span>
                <div><h3 className="text-xl font-black text-[#ffb16d]">مفرزات نية</h3><p className="mt-1 text-xs text-white/45">تشكيلة متنوعة من المفرزات</p></div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["فاهيتا","همبرغر دجاج","همبرغر لحمة","كرسبي","سكالوب","شاورما","شيش طاووق","جناحات","نقانق دجاج"].map((name) => <span key={name} className="rounded-xl border border-white/10 bg-black/30 px-3 py-3 text-center text-sm font-bold text-white/85">{name}</span>)}
              </div>
            </article>
          </div>
          <div className="mt-6 rounded-2xl border border-[#f05a24]/25 bg-black/30 px-5 py-4 text-center">
            <p className="text-base font-black text-white sm:text-lg">ذبح حلال طازج يومياً داخل المحل</p>
            <p className="mt-2 text-sm text-white/50">للاستفسار عن الأصناف المتوفرة، تواصلوا معنا عبر واتساب.</p>
          </div>
        </div>
      </section>

      <section id="social" className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1fr_.85fr] md:py-24">
        <div>
          <p className="text-xs font-black tracking-[.2em] text-[#ff9a68]">STAY CONNECTED</p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">تابعونا وتواصلوا معنا</h2>
          <p className="mt-4 max-w-lg text-sm leading-8 text-white/55">كل حسابات فروج العزيز في مكان واحد. اضغط على المنصة التي تفضلها للانتقال مباشرة إليها.</p>
          <div className="mt-7 grid gap-3">
            <SocialLink href={links.whatsapp} label="واتساب" detail="للطلب والاستفسار المباشر" icon="☏" tone="whatsapp" />
            <SocialLink href={links.instagram} label="إنستغرام" detail="صور المنتجات وآخر المستجدات" icon="◎" tone="instagram" />
            <SocialLink href={links.tiktok} label="تيك توك" detail="شاهدوا فيديوهاتنا" icon="♪" tone="tiktok" />
          </div>
        </div>

        <aside className="flex flex-col items-center justify-center rounded-[2rem] border border-[#f05a24]/25 bg-gradient-to-br from-[#f05a24]/10 to-white/[0.025] p-6 text-center sm:p-8">
          <div className="mb-4 rounded-full border border-[#f05a24]/30 bg-[#f05a24]/10 px-4 py-2 text-xs font-bold text-[#ffb18a]">امسح الكود بكاميرا هاتفك</div>
          <h3 className="text-2xl font-black">صفحتنا في متناول يدك</h3>
          <p className="mt-2 text-sm leading-7 text-white/55">امسح رمز QR للوصول إلى صورنا وحساباتنا وروابط التواصل.</p>
          <div className="mt-6 rounded-2xl bg-white p-3 shadow-[0_15px_45px_rgba(0,0,0,.35)]">
            <img src={qrUrl} alt="رمز QR لصفحة فروج العزيز" width="240" height="240" className="h-[240px] w-[240px]" />
          </div>
          <p className="mt-4 text-xs text-white/45" dir="ltr">aziz.webfikra.com</p>
        </aside>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-black/40 px-5 py-9 text-center">
        <p className="text-lg font-black text-[#ffb16d]">فروج العزيز</p>
        <p className="mt-2 text-sm text-white/50">شكراً لثقتكم بنا ❤️</p>
        <a href="https://webfikra.com/" target="_blank" rel="noreferrer" className="mt-5 inline-block text-xs text-white/35 transition hover:text-[#ff9a68]">Design by webfikra.com</a>
      </footer>
    </main>
  );
}
