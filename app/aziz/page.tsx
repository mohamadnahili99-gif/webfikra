const links = {
  whatsapp: "https://wa.me/96179432852",
  instagram: "https://www.instagram.com/frouj_alezz/",
  tiktok: "https://www.tiktok.com/@al_sha7ror",
};

const pageUrl = "https://aziz.webfikra.com";
const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=12&color=171717&bgcolor=ffffff&data=${encodeURIComponent(pageUrl)}`;

const freshItems = ["فروج كامل", "سفائن", "فخاد", "جناح", "رقاب", "سودة", "قوانص"];
const frozenItems = ["فاهيتا", "همبرغر دجاج", "همبرغر لحمة", "كرسبي", "سكالوب", "شاورما", "شيش طاووق", "جناحات"];

const photos = [
  {
    title: "فروج طازج",
    subtitle: "ذبح حلال يومياً داخل المحل",
    image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=1100&q=88",
  },
  {
    title: "قطع الدجاج",
    subtitle: "تشكيلة متنوعة حسب طلبكم",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1100&q=88",
  },
  {
    title: "مفرزات متنوعة",
    subtitle: "خيارات شهية ومتعددة",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=1100&q=88",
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
  const tones = {
    whatsapp: "hover:border-emerald-400/70 hover:bg-emerald-400/10",
    instagram: "hover:border-pink-400/70 hover:bg-pink-400/10",
    tiktok: "hover:border-cyan-300/70 hover:bg-cyan-300/10",
  };
  return (
    <a href={href} target="_blank" rel="noreferrer"
      className={`group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:-translate-y-1 ${tones[tone]}`}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-2xl">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-black text-white">{label}</span>
        <span className="mt-1 block text-xs text-white/50">{detail}</span>
      </span>
      <span className="text-lg text-white/40 transition group-hover:-translate-x-1">←</span>
    </a>
  );
}

function ProductCard({ title, subtitle, icon, items }: {
  title: string;
  subtitle: string;
  icon: string;
  items: string[];
}) {
  return (
    <article className="relative overflow-hidden rounded-[1.7rem] border border-[#f05a24]/25 bg-[#171717] p-6 sm:p-7">
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#f05a24]/10 blur-3xl" />
      <div className="relative">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f05a24]/15 text-2xl">{icon}</span>
          <div>
            <h3 className="text-xl font-black text-[#ffb16d]">{title}</h3>
            <p className="mt-1 text-xs text-white/45">{subtitle}</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {items.map((item) => (
            <span key={item} className="rounded-xl border border-white/10 bg-black/30 px-3 py-3 text-center text-sm font-bold text-white/85">{item}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export const metadata = {
  title: "فروج العزيز | دجاج طازج ومفرزات",
  description: "فروج العزيز — ذبح حلال طازج يومياً داخل المحل. تابعونا وتواصلوا معنا عبر واتساب وإنستغرام وتيك توك.",
};

export default function AzizPage() {
  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#101010] text-white">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#f05a24]/15 blur-[130px]" />
        <div className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-[#d51f2b]/10 blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.055]" style={{ backgroundImage: "radial-gradient(#ff9a68 0.8px, transparent 0.8px)", backgroundSize: "24px 24px" }} />
      </div>

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#home" className="flex items-center gap-2 text-xs font-black tracking-[.14em] text-white/75 sm:text-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f05a24] shadow-[0_0_18px_#f05a24]" />
          FROUJ AL AZIZ
        </a>
        <a href={links.whatsapp} target="_blank" rel="noreferrer"
          className="rounded-full bg-[#f05a24] px-5 py-2.5 text-xs font-black text-white shadow-lg shadow-[#f05a24]/20 transition hover:bg-[#ff713d] sm:text-sm">
          تواصل معنا
        </a>
      </header>

      <section id="home" className="relative z-10 mx-auto grid max-w-6xl items-center gap-9 px-5 pb-16 pt-5 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:gap-14 md:pb-24 md:pt-12">
        <div className="order-2 text-center md:order-1 md:text-right">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f05a24]/30 bg-[#f05a24]/10 px-4 py-2 text-xs font-bold text-[#ffb18a]">
            <span className="h-2 w-2 rounded-full bg-[#f05a24]" />
            أهلاً وسهلاً بكم
          </span>
          <h1 className="mt-6 text-4xl font-black leading-[1.35] sm:text-5xl md:text-[3.7rem]">
            فروج العزيز
            <span className="mt-2 block bg-gradient-to-l from-[#ffd19b] via-[#f05a24] to-[#d51f2b] bg-clip-text text-transparent">الطزاجة والجودة في مكان واحد</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/65 sm:text-lg md:mx-0">
            ذبح حلال طازج يومياً داخل المحل، وكل أنواع الفروج والمفرزات في مكان واحد.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <a href={links.whatsapp} target="_blank" rel="noreferrer"
              className="rounded-xl bg-[#168b48] px-7 py-4 text-center font-black text-white shadow-lg shadow-emerald-950/40 transition hover:-translate-y-1 hover:bg-[#1aa454]">
              <span className="ml-2">☏</span> اطلب واستفسر عبر واتساب
            </a>
            <a href="#products" className="rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-center font-bold text-white transition hover:border-[#f05a24]/60 hover:bg-white/10">
              اكتشف منتجاتنا
            </a>
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/50 md:justify-start">
            <span>📍 فروج العزيز</span>
            <a href="tel:+96179432852" dir="ltr" className="transition hover:text-[#ffb16d]">☎ 79 432 852</a>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[390px] md:order-2">
          <div className="relative rounded-[2.2rem] border border-[#f05a24]/45 bg-gradient-to-br from-[#f05a24]/25 via-[#26201d] to-[#171717] p-3 shadow-[0_28px_100px_rgba(0,0,0,.6)]">
            <div className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-[#f05a24]/15 blur-3xl" />
            <div className="overflow-hidden rounded-[1.7rem] bg-black p-3">
              <img src="/frouj-aziz-logo.jpg" alt="شعار فروج العزيز" className="h-auto w-full object-contain" />
            </div>
            <div className="mt-3 rounded-2xl border border-white/10 bg-black/50 px-4 py-4 text-center">
              <p className="text-lg font-black text-[#ffb16d]">فروج العزيز</p>
              <p className="mt-1 text-xs text-white/55">يسعدنا استقبالكم وخدمتكم</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/10 bg-white/[0.025] px-5 py-14 sm:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-black tracking-[.24em] text-[#ff9a68]">FRESH EVERY DAY</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">من المحل إلى مائدتكم</h2>
            <p className="mt-3 text-sm leading-7 text-white/50">اختاروا من تشكيلتنا المتنوعة، وتواصلوا معنا لمعرفة المتوفر.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {photos.map((photo) => (
              <article key={photo.title} className="group relative min-h-[230px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#1b1b1b]">
                <img src={photo.image} alt={photo.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-xl font-black text-white">{photo.title}</h3>
                  <p className="mt-1 text-xs text-white/70">{photo.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        <div className="mb-9 text-center">
          <p className="text-[11px] font-black tracking-[.24em] text-[#ff9a68]">OUR SELECTION</p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">أصنافنا</h2>
          <p className="mt-3 text-sm text-white/50">كل ما تحتاجونه من الدجاج الطازج والمفرزات في مكان واحد.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <ProductCard title="دجاج ني" subtitle="ذبح حلال طازج يومياً داخل المحل" icon="🍗" items={freshItems} />
          <ProductCard title="مفرزات نية" subtitle="تشكيلة متنوعة من الأصناف" icon="🔥" items={frozenItems} />
        </div>
        <div className="mt-6 rounded-2xl border border-[#f05a24]/25 bg-gradient-to-l from-[#f05a24]/10 to-[#d51f2b]/5 px-5 py-5 text-center">
          <p className="text-base font-black text-white sm:text-lg">وعندنا جميع أنواع المفرزات</p>
          <p className="mt-2 text-sm text-white/55">لائحة الأصناف تتجدد حسب المتوفر — تواصلوا معنا للاستفسار.</p>
        </div>
      </section>

      <section id="contact" className="relative z-10 border-t border-white/10 bg-white/[0.025] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-9 md:grid-cols-[1fr_.8fr] md:items-center">
          <div>
            <p className="text-[11px] font-black tracking-[.24em] text-[#ff9a68]">LET'S CONNECT</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">خليكم على تواصل معنا</h2>
            <p className="mt-4 max-w-lg text-sm leading-8 text-white/55">كل روابط فروج العزيز في مكان واحد. تابعونا على منصات التواصل أو تواصلوا معنا مباشرة.</p>
            <div className="mt-7 grid gap-3">
              <SocialLink href={links.whatsapp} label="واتساب" detail="للطلب والاستفسار المباشر" icon="☏" tone="whatsapp" />
              <SocialLink href={links.instagram} label="إنستغرام" detail="@frouj_alezz" icon="◎" tone="instagram" />
              <SocialLink href={links.tiktok} label="تيك توك" detail="@al_sha7ror" icon="♪" tone="tiktok" />
            </div>
            <a href="tel:+96179432852" className="mt-5 inline-flex items-center gap-3 rounded-xl border border-[#f05a24]/30 px-5 py-3 font-bold text-[#ffb16d] transition hover:bg-[#f05a24]/10">
              <span>☎</span><span dir="ltr">79 432 852</span><span className="text-xs text-white/45">اتصال مباشر</span>
            </a>
          </div>

          <aside className="flex flex-col items-center rounded-[2rem] border border-[#f05a24]/25 bg-gradient-to-br from-[#f05a24]/10 to-white/[0.025] p-6 text-center sm:p-8">
            <div className="rounded-full border border-[#f05a24]/30 bg-[#f05a24]/10 px-4 py-2 text-xs font-bold text-[#ffb18a]">امسح الكود بكاميرا هاتفك</div>
            <h3 className="mt-4 text-2xl font-black">صفحتنا في متناول يدك</h3>
            <p className="mt-2 text-sm leading-7 text-white/55">امسح رمز QR للوصول إلى صورنا وحساباتنا وروابط التواصل.</p>
            <div className="mt-6 rounded-2xl bg-white p-3 shadow-[0_15px_45px_rgba(0,0,0,.35)]">
              <img src={qrUrl} alt="رمز QR لصفحة فروج العزيز" width="240" height="240" className="h-[240px] w-[240px]" />
            </div>
            <p className="mt-4 text-xs text-white/45" dir="ltr">aziz.webfikra.com</p>
          </aside>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-black/50 px-5 py-9 text-center">
        <p className="text-xl font-black text-[#ffb16d]">فروج العزيز</p>
        <p className="mt-2 text-sm text-white/50">شكراً لثقتكم بنا ❤️</p>
        <a href="https://webfikra.com/" target="_blank" rel="noreferrer" className="mt-5 inline-block text-xs text-white/35 transition hover:text-[#ff9a68]">Design by webfikra.com</a>
      </footer>
    </main>
  );
}
