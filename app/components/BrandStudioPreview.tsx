"use client";

import { useState } from "react";

type Props = { arabic: boolean };
type ThemeId = "ember" | "olive" | "sand" | "navy" | "onyx" | "wine" | "emerald" | "violet" | "ocean" | "terracotta" | "mint" | "coral";
type LayoutId = "modern" | "minimal" | "editorial";
type Corners = "rounded" | "soft" | "square";
type BusinessId = "restaurant" | "cafe" | "bakery";
type Viewport = "phone" | "desktop";

const themes: Record<ThemeId, { ar: string; en: string; background: string; panel: string; accent: string; text: string; muted: string; actionText: string }> = {
  ember: { ar: "فحمي وبرتقالي", en: "Ember", background: "#1c1511", panel: "#32251d", accent: "#f3a165", text: "#fff7ed", muted: "#dbc3b1", actionText: "#23160d" },
  olive: { ar: "زيتي وذهبي", en: "Olive", background: "#20271c", panel: "#364333", accent: "#ebcc8a", text: "#f6f3e8", muted: "#c7d0bd", actionText: "#1a2318" },
  sand: { ar: "عاجي وبني", en: "Sand", background: "#f4ede2", panel: "#fffaf4", accent: "#75482f", text: "#302219", muted: "#7d6757", actionText: "#fffaf4" },
  navy: { ar: "كحلي ونحاسي", en: "Navy & Copper", background: "#111e30", panel: "#20334a", accent: "#e4a67c", text: "#f7f5f1", muted: "#b9c4d3", actionText: "#172335" },
  onyx: { ar: "أسود وذهبي", en: "Black & Gold", background: "#101012", panel: "#252427", accent: "#e9c979", text: "#f7f2e5", muted: "#bbb4a6", actionText: "#171310" },
  wine: { ar: "خمري وكريمي", en: "Burgundy", background: "#371722", panel: "#542631", accent: "#f4d5a0", text: "#fff7ed", muted: "#e0c0c4", actionText: "#371722" },
  emerald: { ar: "زمردي وذهبي", en: "Emerald", background: "#103d33", panel: "#245448", accent: "#edc77f", text: "#f6f7ed", muted: "#c1d6cc", actionText: "#17362b" },
  violet: { ar: "بنفسجي فاخر", en: "Royal Violet", background: "#251b40", panel: "#42315e", accent: "#d9b5fc", text: "#faf4ff", muted: "#cbbfe2", actionText: "#251b40" },
  ocean: { ar: "أزرق بحري", en: "Ocean Blue", background: "#103d56", panel: "#235770", accent: "#a8e6ee", text: "#effaff", muted: "#c6e1ed", actionText: "#113746" },
  terracotta: { ar: "طيني وكريمي", en: "Terracotta", background: "#f7eee6", panel: "#ebd6c8", accent: "#ad5c42", text: "#432d25", muted: "#856d63", actionText: "#fffaf3" },
  mint: { ar: "نعناعي هادئ", en: "Soft Mint", background: "#e8f4ed", panel: "#d2e5d8", accent: "#28775e", text: "#173b30", muted: "#607b6c", actionText: "#ffffff" },
  coral: { ar: "مرجاني دافئ", en: "Warm Coral", background: "#321e25", panel: "#53313c", accent: "#ff998a", text: "#fff4f0", muted: "#d6b8c3", actionText: "#321e25" },
};

const businesses: Record<BusinessId, { ar: string; en: string; headingAr: string; headingEn: string; subtitleAr: string; subtitleEn: string; image: string; dishes: { emoji: string; ar: string; en: string }[] }> = {
  restaurant: {
    ar: "مطعم", en: "Restaurant", headingAr: "نكهة تُحكى.", headingEn: "Taste worth sharing.",
    subtitleAr: "أطباق تُحضّر بشغف، وتجربة تستحق الزيارة.", subtitleEn: "Made with passion. Served with care.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80",
    dishes: [{ emoji: "🍔", ar: "برغر", en: "Burger" }, { emoji: "🍕", ar: "بيتزا", en: "Pizza" }, { emoji: "🥗", ar: "سلطات", en: "Salads" }],
  },
  cafe: {
    ar: "مقهى", en: "Café", headingAr: "لكل صباح حكاية.", headingEn: "Make every moment count.",
    subtitleAr: "قهوة استثنائية وأوقات تستحق التكرار.", subtitleEn: "Thoughtful coffee and moments to remember.",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80",
    dishes: [{ emoji: "☕", ar: "قهوة", en: "Coffee" }, { emoji: "🧋", ar: "مشروبات", en: "Drinks" }, { emoji: "🍰", ar: "حلويات", en: "Desserts" }],
  },
  bakery: {
    ar: "مخبز", en: "Bakery", headingAr: "طازج، كل يوم.", headingEn: "Baked with heart.",
    subtitleAr: "رائحة المخبوزات الطازجة تبدأ من هنا.", subtitleEn: "Every fresh bake starts with a little love.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80",
    dishes: [{ emoji: "🥐", ar: "كرواسون", en: "Croissants" }, { emoji: "🥖", ar: "مخبوزات", en: "Breads" }, { emoji: "🥨", ar: "معجنات", en: "Pastries" }],
  },
};

export default function BrandStudioPreview({ arabic }: Props) {
  const [name, setName] = useState("");
  const [businessId, setBusinessId] = useState<BusinessId>("restaurant");
  const [themeId, setThemeId] = useState<ThemeId>("ember");
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [customAccent, setCustomAccent] = useState("#f3a165");
  const [useCustomAccent, setUseCustomAccent] = useState(false);
  const [layoutId, setLayoutId] = useState<LayoutId>("modern");
  const [corners, setCorners] = useState<Corners>("rounded");

  const originalTheme = themes[themeId];
  // Use readable foreground text on either light or dark custom button colors.
  const colorValue = useCustomAccent ? customAccent : originalTheme.accent;
  const rgb = [1, 3, 5].map((start) => parseInt(colorValue.slice(start, start + 2), 16) / 255);
  const luminance = rgb.map((c) => c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const brightness = luminance[0] * 0.2126 + luminance[1] * 0.7152 + luminance[2] * 0.0722;
  const theme = { ...originalTheme, accent: colorValue, actionText: useCustomAccent ? (brightness > 0.18 ? "#171310" : "#ffffff") : originalTheme.actionText };
  const radius = corners === "square" ? "0px" : corners === "soft" ? "12px" : "32px";
  const buttonRadius = corners === "square" ? "0px" : corners === "soft" ? "8px" : "999px";
  const wide = viewport === "desktop";
  const business = businesses[businessId];
  const displayName = name.trim() || (arabic ? "اسم مطعمك هنا" : "YOUR BRAND");
  const t = (ar: string, en: string) => arabic ? ar : en;

  function discussDesign() {
    const message = [
      t("مرحباً WEBFIKRA، أعجبني تصميم تجريبي وأريد مناقشة موقع مخصص.", "Hello WEBFIKRA, I tried your design preview and would like to discuss a custom website."),
      t("اسم النشاط: ", "Business name: ") + displayName,
      t("نوع النشاط: ", "Business type: ") + t(business.ar, business.en),
      t("الأسلوب اللوني: ", "Color direction: ") + t(theme.ar, theme.en),
      t("لون التمييز: ", "Accent color: ") + colorValue,
      t("شكل التصميم: ", "Layout: ") + (layoutId === "modern" ? t("عصري", "Modern") : layoutId === "minimal" ? t("بسيط", "Minimal") : t("تحريري", "Editorial")),
      t("شكل الزوايا: ", "Corner style: ") + (corners === "rounded" ? t("دائري", "Rounded") : corners === "soft" ? t("ناعم", "Soft") : t("مستقيم", "Square")),
      t("العرض المفضل: ", "Preferred preview: ") + t(viewport === "phone" ? "هاتف" : "كمبيوتر", viewport === "phone" ? "Mobile" : "Desktop"),
      t("هذا طلب استفسار، وليس طلباً لإنشاء موقع تلقائياً.", "This is an inquiry, not an automatic website creation request."),
    ].join("\n");
    window.open("https://wa.me/96171524556?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="brand-studio" dir={arabic ? "rtl" : "ltr"} className="scroll-mt-24 overflow-hidden border-y border-white/10 bg-[#15110f] px-5 py-24 text-white sm:px-7 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid items-end gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-black tracking-[.22em] text-[#f0ae7d]">WEBFIKRA / LIVE BRAND PREVIEW</p>
            <h2 className="text-4xl font-black leading-[1.25] md:text-6xl">
              {t("تخيّل موقعك", "See your brand")}<br />
              <span className="text-[#f2a66f]">{t("قبل أن نبدأ تصميمه.", "before we design it.")}</span>
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-8 text-white/60 md:text-base">
            {t(
              "اختر نشاطك من بين 12 هوية لونية، وحدّد لوناً خاصاً وشكل الواجهة والزوايا. شاهد النتيجة مباشرة دون إنشاء موقع أو حفظ بياناتك.",
              "Explore 12 curated palettes, choose your own accent, and adjust the layout and corners. This live preview doesn't create a website or save your data.",
            )}
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="rounded-[28px] border border-white/15 bg-[#251c17] p-6 sm:p-8">
            <p className="text-xs font-black tracking-widest text-[#e9aa79]">{t("إعدادات التجربة", "CUSTOMIZE YOUR PREVIEW")}</p>

            <label htmlFor="preview-business-name" className="mt-7 block text-sm font-bold text-white/85">{t("اسم النشاط", "Your business name")}</label>
            <input
              id="preview-business-name"
              type="text"
              maxLength={35}
              autoComplete="off"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t("مثال: مطعم الذوق", "e.g. The Flavor House")}
              className="mt-3 w-full rounded-xl border border-[#6f5847] bg-[#17120f] px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#f2a66f]"
            />

            <fieldset className="mt-8">
              <legend className="mb-3 text-sm font-bold text-white/85">{t("نوع النشاط", "Business type")}</legend>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(businesses) as BusinessId[]).map((id) => (
                  <button key={id} type="button" aria-pressed={businessId === id} onClick={() => setBusinessId(id)}
                    className={businessId === id ? "rounded-xl border border-[#e9a473] bg-[#e9a473]/15 px-2 py-3 text-xs font-black text-[#ffc69c]" : "rounded-xl border border-white/10 bg-white/[.035] px-2 py-3 text-xs text-white/65 hover:border-white/35"}>
                    {t(businesses[id].ar, businesses[id].en)}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-8">
              <legend className="mb-3 text-sm font-bold text-white/85">{t("ألوان الهوية", "Color palette")}</legend>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(themes) as ThemeId[]).map((id) => (
                  <button type="button" key={id} aria-pressed={themeId === id && !useCustomAccent} onClick={() => { setThemeId(id); setUseCustomAccent(false); }}
                    className={themeId === id && !useCustomAccent ? "flex min-h-20 w-full flex-col items-start justify-between gap-2 rounded-xl border border-[#e9a473] bg-white/[.08] px-3 py-3 text-start text-xs font-bold" : "flex min-h-20 w-full flex-col items-start justify-between gap-2 rounded-xl border border-white/10 bg-white/[.025] px-3 py-3 text-start text-xs text-white/75 hover:border-white/35"}>
                    <span>{t(themes[id].ar, themes[id].en)}</span>
                    <span className="flex gap-1" aria-hidden="true">
                      <span className="h-5 w-5 rounded-full border border-white/20" style={{background: themes[id].background}} />
                      <span className="h-5 w-5 rounded-full border border-white/20" style={{background: themes[id].accent}} />
                      <span className="h-5 w-5 rounded-full border border-white/20" style={{background: themes[id].panel}} />
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/15 p-4">
              <label htmlFor="preview-accent-color" className="flex items-center justify-between gap-3 text-sm font-bold text-white/85">
                <span>{t("لون إضافي من اختيارك", "Your own accent color")}</span>
                <bdi dir="ltr" className="text-xs font-medium text-white/55">{colorValue.toUpperCase()}</bdi>
              </label>
              <div className="mt-3 flex items-center gap-3">
                <input id="preview-accent-color" type="color" value={colorValue}
                  onChange={(event) => { setCustomAccent(event.target.value); setUseCustomAccent(true); }}
                  className="h-11 w-16 cursor-pointer rounded-lg border border-white/20 bg-transparent p-1" />
                <span className="text-xs leading-5 text-white/55">{t("اضغط لاختيار أي لون يناسب علامتك.", "Pick any color for your brand accents.")}</span>
              </div>
            </div>

            <fieldset className="mt-8">
              <legend className="mb-3 text-sm font-bold text-white/85">{t("طريقة ترتيب المحتوى", "Layout style")}</legend>
              <div className="grid gap-2">
                {([
                  ["modern","عصري","Modern","صورة جانبية وبطاقات بارزة","Split hero and feature cards"],
                  ["minimal","بسيط","Minimal","عنوان مركزي وقائمة مرتبة","Centered intro and menu rows"],
                  ["editorial","تحريري","Editorial","غلاف سينمائي وبطاقات مجلة","Full-bleed cover and editorial tiles"],
                ] as const).map(([id,ar,en,descAr,descEn])=>(
                  <button key={id} type="button" aria-pressed={layoutId===id} onClick={()=>setLayoutId(id)} className="flex items-center gap-3 rounded-xl border border-white/15 p-3 text-start transition hover:border-[#e9a473] aria-pressed:border-[#e9a473] aria-pressed:bg-[#e9a473]/15">
                    <span aria-hidden="true" className="grid h-14 w-20 shrink-0 gap-1 rounded-md border border-white/20 bg-black/20 p-1.5">
                      {id==="modern"?<><span className="grid grid-cols-2 gap-1"><span className="space-y-1 pt-1"><span className="block h-1 bg-[#e9a473]"/><span className="block h-1 w-2/3 bg-white/40"/></span><span className="bg-[#e9a473]/60"/></span><span className="grid grid-cols-3 gap-1">{[0,1,2].map(n=><span key={n} className="bg-white/25"/>)}</span></>:id==="minimal"?<><span className="mx-auto h-1.5 w-1/2 bg-[#e9a473]"/>{[0,1,2].map(n=><span key={n} className="h-1.5 bg-white/25"/>)}</>:<><span className="grid h-7 place-items-center bg-[#e9a473]/60"><span className="h-1 w-1/2 bg-white"/></span><span className="grid grid-cols-[2fr_1fr] gap-1"><span className="bg-white/30"/><span className="bg-white/20"/></span></>}
                    </span>
                    <span className="min-w-0 flex-1"><span className="block text-sm font-black">{t(ar,en)}</span><span className="mt-1 block text-[11px] leading-5 text-white/60">{t(descAr,descEn)}</span></span>
                    {layoutId===id&&<span aria-hidden="true" className="text-[#f0a46e]">✓</span>}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-7">
              <legend className="mb-3 text-sm font-bold text-white/85">{t("شكل الزوايا والأزرار", "Corners & buttons")}</legend>
              <div className="grid grid-cols-3 gap-2">
                {([["rounded","دائري","Rounded","32px","999px"],["soft","ناعم","Soft","12px","8px"],["square","مستقيم","Square","0px","0px"]] as const).map(([id,ar,en,r,br])=>(
                  <button key={id} type="button" aria-pressed={corners===id} onClick={()=>setCorners(id)} className="grid justify-items-center gap-2 rounded-xl border border-white/15 p-2 text-xs font-bold hover:border-[#e9a473] aria-pressed:border-[#e9a473] aria-pressed:bg-[#e9a473]/15">
                    <span aria-hidden="true" className="grid h-12 w-full max-w-16 place-items-center border border-[#e9a473]/70 bg-white/5" style={{borderRadius:r}}><span className="h-3 w-3/4 bg-[#e9a473]" style={{borderRadius:br}}/></span>{t(ar,en)}
                  </button>
                ))}
              </div>
            </fieldset>
            <button type="button" onClick={()=>{setName("");setBusinessId("restaurant");setThemeId("ember");setUseCustomAccent(false);setLayoutId("modern");setCorners("rounded");setViewport("desktop");}} className="mt-5 text-xs font-bold text-[#f0ae7d] underline underline-offset-4">{t("استعادة الإعدادات الافتراضية","Reset design")}</button>

            <button type="button" onClick={discussDesign} className="mt-9 flex w-full items-center justify-center gap-3 rounded-full bg-[#f0a46e] px-5 py-4 text-sm font-black text-[#281911] transition hover:bg-[#ffc39a]">
              {t("ناقش هذا التصميم عبر واتساب", "Discuss this design on WhatsApp")}
              <span aria-hidden="true">↗</span>
            </button>
            <p className="mt-3 text-center text-xs leading-6 text-white/45">
              {t("سيفتح واتساب برسالة يمكنك مراجعتها قبل إرسالها.", "WhatsApp opens with a message you can review before sending.")}
            </p>
          </div>

          <div className="min-w-0 overflow-hidden rounded-[30px] border border-white/15 bg-[#29211d] p-3 lg:sticky lg:top-24 shadow-[0_30px_90px_rgba(0,0,0,.25)] sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 px-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f2a66f]"/><span className="text-[11px] font-black tracking-widest text-white/75">{t("معاينة حيّة", "LIVE PREVIEW")}</span>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#19130f] p-1">
                <button type="button" aria-pressed={viewport === "desktop"} onClick={() => setViewport("desktop")} className={viewport === "desktop" ? "rounded-full bg-[#f0a46e] px-3 py-2 text-xs font-bold text-[#24170e]" : "rounded-full px-3 py-2 text-xs text-white/60"}>
                  {t("كمبيوتر", "Desktop")}
                </button>
                <button type="button" aria-pressed={viewport === "phone"} onClick={() => setViewport("phone")} className={viewport === "phone" ? "rounded-full bg-[#f0a46e] px-3 py-2 text-xs font-bold text-[#24170e]" : "rounded-full px-3 py-2 text-xs text-white/60"}>
                  {t("هاتف", "Mobile")}
                </button>
              </div>
            </div>
            <div className="flex min-h-[570px] items-center justify-center rounded-[22px] bg-[#191512] p-2 sm:p-5">
              <div className="w-full overflow-hidden border border-white/15 shadow-[0_22px_70px_rgba(0,0,0,.35)] transition-[max-width,border-radius] duration-300" style={{ maxWidth: viewport === "phone" ? 355 : 860, background: theme.background, color: theme.text, borderRadius: radius }}>
                <div className="flex items-center justify-between gap-3 border-b px-5 py-4" style={{ borderColor: theme.accent + "35" }}>
                  <div className="min-w-0 truncate text-sm font-black">{displayName}</div>
                  <span className="shrink-0 text-[10px] font-bold" style={{color: theme.accent}}>MENU • {t("اطلب الآن", "ORDER")}</span>
                </div>
                <div data-preview-layout={layoutId} className={layoutId==="modern"?"@container p-4 sm:p-6":layoutId==="minimal"?"px-5 pt-8 pb-3":"p-3"}>
                  {layoutId==="modern"?(
                    <div className={wide?"grid items-center gap-5 @min-[480px]:grid-cols-2":"grid gap-4"}>
                      <div className="py-5"><p className="text-[10px] font-black tracking-widest" style={{color:theme.muted}}>01 / SIGNATURE</p><h3 className="mt-3 text-3xl font-black leading-tight">{t(business.headingAr,business.headingEn)}</h3><p className="mt-3 text-xs leading-6" style={{color:theme.muted}}>{t(business.subtitleAr,business.subtitleEn)}</p><span className="mt-5 inline-flex px-5 py-3 text-xs font-black" style={{background:theme.accent,color:theme.actionText,borderRadius:buttonRadius}}>{t("اكتشف القائمة","Explore menu")} ↗</span></div>
                      <div role="img" aria-label={t(business.ar,business.en)} className="min-h-48 bg-cover bg-center" style={{backgroundImage:"url("+business.image+")",borderRadius:radius}}/>
                    </div>
                  ):layoutId==="minimal"?(
                    <div className="mx-auto max-w-sm text-center"><p className="text-[10px] font-black tracking-widest" style={{color:theme.muted}}>EST. / YOUR BRAND</p><h3 className="mt-3 text-3xl font-black leading-tight">{t(business.headingAr,business.headingEn)}</h3><p className="mt-3 text-xs leading-6" style={{color:theme.muted}}>{t(business.subtitleAr,business.subtitleEn)}</p><span className="mt-4 inline-block border px-6 py-2.5 text-xs font-black" style={{borderColor:theme.text,color:theme.text,borderRadius:buttonRadius}}>{t("عرض القائمة","View menu")} ↓</span><div role="img" aria-label={t(business.ar,business.en)} className="mt-5 h-24 bg-cover bg-center" style={{backgroundImage:"url("+business.image+")",borderRadius:radius}}/></div>
                  ):(
                    <div className="relative flex min-h-[310px] flex-col justify-end overflow-hidden bg-cover bg-center p-6 text-white" style={{borderRadius:radius,backgroundImage:"linear-gradient(0deg,rgba(0,0,0,.88),rgba(0,0,0,.08)),url("+business.image+")"}}><p className="text-[10px] font-black tracking-widest text-white/75">THE FOOD JOURNAL / 01</p><h3 className="mt-3 text-4xl font-black leading-tight" style={{fontFamily:"Georgia, serif"}}>{t(business.headingAr,business.headingEn)}</h3><p className="mt-3 text-xs leading-6 text-white/85">{t(business.subtitleAr,business.subtitleEn)}</p><span className="mt-4 self-start px-5 py-3 text-xs font-black" style={{background:theme.accent,color:theme.actionText,borderRadius:buttonRadius}}>{t("تصفّح القائمة","Discover menu")} ↗</span></div>
                  )}
                </div>
                <div className="@container p-4 sm:p-6" style={{background:theme.background}}>
                  <div className="mb-4 flex items-center justify-between gap-3"><h4 className="text-lg font-black">{t("قائمتنا","Explore the menu")}</h4><span className="text-[10px] font-black" style={{color:theme.muted}}>01 / 03</span></div>
                  <div className={layoutId==="minimal"?"grid gap-0":layoutId==="modern"?(wide?"grid grid-cols-1 gap-2 @min-[380px]:grid-cols-3":"grid grid-cols-2 gap-2"):(wide?"grid grid-cols-1 gap-2 @min-[380px]:grid-cols-2":"grid grid-cols-2 gap-2")}>
                    {business.dishes.map((dish,i)=>(
                      <div key={dish.en} className={layoutId==="minimal"?"flex items-center gap-3 border-b py-3":layoutId==="editorial"?"flex min-h-24 flex-col justify-end gap-2 p-3 "+(i===0?"col-span-full min-h-40":""):"flex min-h-28 flex-col items-center justify-center gap-2 p-3"} style={{background:layoutId==="minimal"?"transparent":theme.panel,borderColor:theme.muted+"40",borderRadius:layoutId==="minimal"?"0":radius}}>
                        {layoutId==="editorial"&&i===0?<div className="h-20 bg-cover bg-center" style={{backgroundImage:"url("+business.image+")",borderRadius:radius}}/>:<span aria-hidden="true" className={layoutId==="minimal"?"text-2xl":"text-3xl"}>{dish.emoji}</span>}
                        <span className="flex-1 text-xs font-bold">{t(dish.ar,dish.en)}</span><span aria-hidden="true" className="grid h-7 w-9 shrink-0 place-items-center text-sm font-black" style={{background:theme.accent,color:theme.actionText,borderRadius:buttonRadius}}>+</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 text-center text-[10px]" style={{color:theme.muted}}>
                    {t("واجهة تجريبية لتوضيح الشكل العام — ليست موقعاً منشوراً", "Visual concept only — not a published website")}
                  </p>
                </div>
              </div>
            </div>
            <p className="px-2 pt-4 text-center text-xs text-white/45">
              {t("يمكن تخصيص التفاصيل الفعلية بحسب الصور والمحتوى والميزات المطلوبة.", "Real layouts, images, and features are tailored to each project.")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
