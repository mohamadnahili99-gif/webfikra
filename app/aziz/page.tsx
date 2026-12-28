import { Cairo } from "next/font/google";

const cairo = Cairo({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700", "800", "900"], display: "swap" });

const freshProducts = [
  { name: "فروج كامل", image: "https://besd-bir.org/assets/uploaded/products/pilic-roaster.jpg", position: "center" },
  { name: "سفائن", image: "https://www.halalfreshmeatz.com/images/chicken_cuts.png", position: "center" },
  { name: "فخاد", image: "https://cdn.knuspr.de/images/grocery/products/124211/124211-1765194849472407574.png", position: "center" },
  { name: "جناح", image: "https://cdn.knuspr.de/images/grocery/products/124211/124211-1765194849472407574.png", position: "center" },
  { name: "رقاب", image: "https://eato.health/food-images/feast/act/chicken-roasting-meat-and-skin-giblets-neck-raw-5109-1.webp", position: "center" },
  { name: "سودة وقوانص", image: "https://www.bbassets.com/media/uploads/p/xxl/800495337_1-ramreddy-chicken-chicken-liver-gizzard.jpg", position: "center" },
];

const frozenProducts = [
  { name: "فاهيتا", image: "https://d31f1ehqijlcua.cloudfront.net/n/e/c/2/c/ec2c558821143b24dbca516c6a333a2ce4be1082_Poultry_475657_01.jpg", position: "center" },
  { name: "همبرغر دجاج", image: "https://palmyraorders.com/cdn/shop/files/fresh-chicken-burger-500g-uae.png?v=1755677723&width=1000", position: "center" },
  { name: "همبرغر لحمة", image: "https://s3.rusonyxcloud.ru/upload-ru/iblock/d63/d633545149c41c713116717b4a13f666/51b9b1bb6772decb868ebf617b95c226.jpg", position: "center" },
  { name: "كرسبي", image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1000&q=90", position: "center" },
  { name: "سكالوب", image: "https://damasgate.store/cdn/shop/products/chickenescalope.jpg?v=1638712628&width=1200", position: "center" },
  { name: "شاورما", image: "https://cdn.salla.sa/nEDqBN/d755b1ec-385c-44a3-abd2-16ea17cc3786-1000x1000-5dw6EYrXSSBrzMmUghgs27PiK97oHNtTGMri3Qyp.jpg", position: "center" },
  { name: "شيش طاووق", image: "https://cdn.salla.sa/vQqYv/TxjXKUGTD6zx1uvQ2cRIw3ivcK66Mu0c18RxWvyJ.png", position: "center" },
  { name: "جناحات", image: "https://cdn.knuspr.de/images/grocery/products/124211/124211-1765194849472407574.png", position: "center" },
];

function ProductGrid({ items }: { items: { name: string; image: string; position?: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
      {items.map((item, index) => (
        <article key={item.name} className="group min-w-0 overflow-hidden bg-white">
          <div className="relative aspect-[1/1] overflow-hidden bg-[#f4f2ed]">
            <img
              src={item.image}
              alt={item.name}
              loading={index > 3 ? "lazy" : "eager"}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
              style={{ objectPosition: item.position || "center" }}
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.035]" />
          </div>
          <div className="flex min-h-12 items-center justify-center border-b border-[#e9e5dc] px-2 py-3">
            <h3 className="text-center text-[14px] font-extrabold tracking-tight text-[#262321] sm:text-[16px]">{item.name}</h3>
          </div>
        </article>
      ))}
    </div>
  );
}

function SocialIcon({ href, label, tone, children }: { href: string; label: string; tone: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label}
      className={`grid h-12 w-12 place-items-center rounded-2xl text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:h-14 sm:w-14 ${tone}`}>
      {children}
    </a>
  );
}

export const metadata = {
  title: "فروج العزيز",
  description: "فروج العزيز — دجاج طازج ومفرزات.",
};

export default function AzizPage() {
  return (
    <main dir="rtl" className={`${cairo.className} min-h-screen bg-[#fbfaf7] text-[#292522]`}>
      <header className="border-b border-[#eae6de] bg-white">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 py-3 sm:px-8 sm:py-4">
          <div className="flex items-center gap-3">
            <div className="h-[58px] w-[58px] overflow-hidden rounded-full border-[3px] border-[#ef642f] bg-black shadow-sm sm:h-[68px] sm:w-[68px]">
              <img src="/frouj-aziz-logo.jpg" alt="شعار فروج العزيز" className="h-full w-full object-contain p-1" />
            </div>
            <div>
              <div className="text-xl font-black tracking-tight sm:text-2xl">فروج العزيز</div>
              <div className="mt-0.5 text-[10px] font-bold tracking-[.18em] text-[#a35a3b] sm:text-[11px]">FROUJ AL AZIZ</div>
            </div>
          </div>
          <a href="tel:+96179432852" className="flex items-center gap-2 rounded-full bg-[#f3eee6] px-3 py-2 text-xs font-extrabold text-[#39312c] transition hover:bg-[#eee1d4] sm:px-4 sm:text-sm">
            <span className="text-[#e65a2c]">☎</span><span dir="ltr">79 432 852</span>
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-[1320px] px-4 pb-7 pt-7 sm:px-8 sm:pb-10 sm:pt-10">
        <div className="relative grid min-h-[230px] overflow-hidden bg-[#f0ece4] sm:min-h-[320px] md:grid-cols-[1fr_1.05fr]">
          <div className="relative z-10 flex flex-col items-center justify-center px-5 py-8 text-center md:items-start md:px-12 md:text-right">
            <div className="mb-3 h-1 w-14 bg-[#e95b2d]" />
            <h1 className="text-[38px] font-black leading-tight tracking-tight text-[#24211f] sm:text-5xl md:text-[62px]">فروج العزيز</h1>
            <p className="mt-3 text-sm font-bold text-[#a34b2b] sm:text-base">ذبح حلال طازج يومياً داخل المحل</p>
            <a href="/frouj-aziz-logo.jpg" download="frouj-al-aziz-logo.jpg" className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#d9cfc0] bg-white px-4 py-2.5 text-xs font-extrabold text-[#3a3029] shadow-sm transition hover:border-[#e95b2d] hover:text-[#d94b27]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>
              تحميل الشعار
            </a>
            <div className="mt-6 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e95b2d]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#e95b2d]/50" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#e95b2d]/25" />
            </div>
          </div>
          <div className="relative min-h-[190px] overflow-hidden sm:min-h-[280px]">
            <img src="https://www.halalfreshmeatz.com/images/chicken_cuts.png" alt="قطع دجاج طازجة" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#f0ece4]/10 to-[#f0ece4]/50 md:bg-gradient-to-l md:from-transparent md:to-[#f0ece4]/10" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[5px] bg-gradient-to-l from-[#e95b2d] via-[#d8242f] to-[#f1a34c]" />
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 pb-12 pt-5 sm:px-8 sm:pb-16 sm:pt-8">
        <div className="mb-6 flex items-center gap-4 sm:mb-8">
          <h2 className="shrink-0 text-[23px] font-black tracking-tight sm:text-[29px]">الدجاج الطازج</h2>
          <span className="h-px flex-1 bg-[#e4ded4]" />
          <span className="text-[11px] font-bold tracking-[.12em] text-[#a7a095]">FRESH CHICKEN</span>
        </div>
        <ProductGrid items={freshProducts} />
      </section>

      <section className="bg-[#f2efe8]">
        <div className="mx-auto max-w-[1320px] px-4 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
          <div className="mb-6 flex items-center gap-4 sm:mb-8">
            <h2 className="shrink-0 text-[23px] font-black tracking-tight sm:text-[29px]">المفرزات</h2>
            <span className="h-px flex-1 bg-[#ded8cd]" />
            <span className="text-[11px] font-bold tracking-[.12em] text-[#a7a095]">FROZEN SELECTION</span>
          </div>
          <ProductGrid items={frozenProducts} />
        </div>
      </section>

      <footer className="border-t border-[#eae6de] bg-white px-4 py-8 sm:px-8 sm:py-10">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-5">
          <div className="flex items-center gap-3">
            <SocialIcon href="https://wa.me/96179432852" label="WhatsApp" tone="bg-[#20b968] hover:bg-[#159957]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.8 11.8 0 0 0 12.12 0C5.56 0 .22 5.34.22 11.9c0 2.1.55 4.16 1.6 5.97L.12 24l6.28-1.65a11.9 11.9 0 0 0 5.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.49-8.42ZM12.11 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.38a9.86 9.86 0 1 1 8.38 4.63Zm5.42-7.39c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
            </SocialIcon>
            <SocialIcon href="https://www.instagram.com/frouj_alezz/" label="Instagram" tone="bg-gradient-to-br from-[#ffd76a] via-[#f04472] to-[#8134af] hover:brightness-105">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/></svg>
            </SocialIcon>
            <SocialIcon href="https://www.tiktok.com/@al_sha7ror" label="TikTok" tone="bg-[#171717] hover:bg-[#333]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M19.6 6.3a5.7 5.7 0 0 1-3.5-4.8V1h-3.8v14.1a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .8.1V8.5a7 7 0 1 0 5.8 6.9V8.2a9.4 9.4 0 0 0 5.5 1.8V6.2c-.7 0-1.4 0-2-.2Z"/></svg>
            </SocialIcon>
            <SocialIcon href="tel:+96179432852" label="اتصال" tone="bg-gradient-to-br from-[#f27635] to-[#d92b2f] hover:brightness-105">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 8.9a16 16 0 0 0 6 6l.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z"/></svg>
            </SocialIcon>
          </div>
          <div className="text-[11px] font-medium text-[#aaa398]" dir="ltr">Design by webfikra.com</div>
        </div>
      </footer>
    </main>
  );
}
