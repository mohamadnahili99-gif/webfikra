const socials = [
  { href: "https://wa.me/96179432852", label: "WhatsApp", icon: "◉" },
  { href: "https://www.instagram.com/frouj_alezz/", label: "Instagram", icon: "◎" },
  { href: "https://www.tiktok.com/@al_sha7ror", label: "TikTok", icon: "♪" },
];

const fresh = [
  { name: "فروج كامل", image: "https://guibon.com.br/wp-content/uploads/2015/09/Frango-com-mi%C3%BAdos-1000x512.jpg" },
  { name: "سفائن", image: "https://www.grutto.com/storage/recipes/nl/bereidingswijze-kipoverzicht.jpg" },
  { name: "فخاد", image: "https://korean.toupack.com/photo/pl161098572-drumstick_chicken_breast_meat_weighing_packing_machine_500_1000g_vertical.jpg" },
  { name: "جناح", image: "https://marel.com/media/budchaja/chicken-parts-giblets2400.jpg?height=500&v=1dc6467ebef9b70&width=1115" },
  { name: "رقاب", image: "https://eato.health/food-images/feast/act/chicken-roasting-meat-and-skin-giblets-neck-raw-5109-1.webp" },
  { name: "سودة وقوانص", image: "https://www.bbassets.com/media/uploads/p/xxl/800495337_1-ramreddy-chicken-chicken-liver-gizzard.jpg" },
];

const frozen = [
  { name: "فاهيتا", image: "https://mercado13.es/rails/active_storage/disk/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaDdDVG9JYTJWNVNTSWhNR04xZFRsc2JUVnhaVGwxY20xb04zRnFNekZ2ZFhFemFXVnhhZ1k2QmtWVU9oQmthWE53YjNOcGRHbHZia2tpVFdsdWJHbHVaVHNnWm1sc1pXNWhiV1U5SW1aaGFtbDBZWE5mY0c5c2JHOHVhbkJuSWpzZ1ptbHNaVzVoYldVcVBWVlVSaTA0SnlkbVlXcHBkR0Z6WDNCdmJHeHZMbXB3WndZN0JsUTZFV052Ym5SbGJuUmZkSGx3WlVraUQybHRZV2RsTDJwd1pXY0dPd1pVT2hGelpYSjJhV05sWDI1aGJXVTZDbXh2WTJGcyIsImV4cCI6bnVsbCwicHVyIjoiYmxvYl9rZXkifX0=--d4a94cb310b8126ad7d7ced2a6e05d9f690e9db7/fajitas_pollo.jpg" },
  { name: "همبرغر دجاج", image: "https://palmyraorders.com/cdn/shop/files/fresh-chicken-burger-500g-uae.png?v=1755677723&width=1000" },
  { name: "همبرغر لحمة", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85" },
  { name: "كرسبي", image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=85" },
  { name: "سكالوب", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85" },
  { name: "شاورما", image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=900&q=85" },
  { name: "شيش طاووق", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85" },
  { name: "جناحات", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=85" },
];

function ProductGrid({ items }: { items: { name: string; image: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
      {items.map((item) => (
        <article key={item.name} className="group overflow-hidden rounded-2xl border border-[#e9e4d9] bg-white shadow-[0_5px_22px_rgba(39,30,18,.055)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(39,30,18,.12)]">
          <div className="aspect-square overflow-hidden bg-[#fff] p-2 sm:p-3">
            <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" />
          </div>
          <div className="border-t border-[#f0ede7] bg-[#faf9f6] px-2 py-3 text-center sm:px-3">
            <h3 className="text-sm font-extrabold text-[#292622] sm:text-base">{item.name}</h3>
          </div>
        </article>
      ))}
    </div>
  );
}

export const metadata = {
  title: "فروج العزيز",
  description: "فروج العزيز — دجاج طازج ومفرزات.",
};

export default function AzizPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f6f1] text-[#292622]">
      <header className="relative overflow-hidden bg-[#171717] px-5 pb-14 pt-7 text-white sm:pb-20">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l from-[#f05a24] via-[#d51f2b] to-[#f5a044]" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center">
          <img src="/frouj-aziz-logo.jpg" alt="فروج العزيز" className="h-auto w-44 object-contain sm:w-56" />
          <div className="mt-4 h-px w-24 bg-[#ef6a32]" />
          <p className="mt-4 text-center text-sm font-bold tracking-wide text-[#f3e9dc] sm:text-base">ذبح حلال طازج يومياً داخل المحل</p>
        </div>
        <div className="absolute -bottom-1 left-0 right-0 h-5 opacity-70" style={{ backgroundImage: "linear-gradient(135deg, #f7f6f1 25%, transparent 25%), linear-gradient(225deg, #f7f6f1 25%, transparent 25%)", backgroundPosition: "0 0", backgroundSize: "18px 18px" }} />
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-7 sm:pt-14">
        <div className="mb-7 flex items-center gap-4">
          <span className="h-8 w-1.5 rounded-full bg-[#ed5a2a]" />
          <h2 className="text-2xl font-black text-[#292622] sm:text-3xl">الدجاج الطازج</h2>
          <span className="h-px flex-1 bg-[#e6e0d5]" />
        </div>
        <ProductGrid items={fresh} />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 pt-5 sm:px-7 sm:pb-20">
        <div className="mb-7 flex items-center gap-4">
          <span className="h-8 w-1.5 rounded-full bg-[#d51f2b]" />
          <h2 className="text-2xl font-black text-[#292622] sm:text-3xl">المفرزات</h2>
          <span className="h-px flex-1 bg-[#e6e0d5]" />
        </div>
        <ProductGrid items={frozen} />
      </section>

      <footer className="border-t border-[#e8e2d7] bg-white px-5 py-9">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5">
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}
                className="grid h-12 w-12 place-items-center rounded-full border border-[#e9e3d8] bg-[#faf9f6] text-xl font-bold text-[#292622] transition hover:border-[#ed5a2a] hover:bg-[#fff0e8] hover:text-[#d94c25]">
                {social.icon}
              </a>
            ))}
            <a href="tel:+96179432852" aria-label="اتصال" className="grid h-12 w-12 place-items-center rounded-full border border-[#e9e3d8] bg-[#faf9f6] text-xl text-[#292622] transition hover:border-[#ed5a2a] hover:bg-[#fff0e8]">☎</a>
          </div>
          <a href="https://webfikra.com/" target="_blank" rel="noreferrer" className="text-xs text-[#89847b] transition hover:text-[#d94c25]">Design by webfikra.com</a>
        </div>
      </footer>
    </main>
  );
}
