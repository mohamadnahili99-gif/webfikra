"use client";

import { useState, type FormEvent } from "react";
import type { PublishedMenu } from "@/lib/public-menu";

type Dough = "white" | "brown";
const doughTypes: Dough[] = ["white", "brown"];

export default function RestaurantMenu({ menu }: { menu: PublishedMenu }) {
  const { restaurant, categories, items } = menu;
  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [doughChoices, setDoughChoices] = useState<Record<string, Dough>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [customer, setCustomer] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const arabic = language === "ar";
  const t = (ar: string, en: string) => arabic ? ar : en;
  const restaurantName = !arabic && restaurant.name_en ? restaurant.name_en : restaurant.name;
  const itemName = (i: { name: string; name_en: string }) => !arabic && i.name_en ? i.name_en : i.name;
  const itemDetails = (i: { description: string; description_en: string }) => !arabic && i.description_en ? i.description_en : i.description;
  const accent = /^#[0-9a-fA-F]{6}$/.test(restaurant.accent_color) ? restaurant.accent_color : "#EF9754";

  const hasDough = (item: { category_id: string }) => restaurant.slug === "menunhaily" &&
    ["7e6f44b4-b6fe-4cfa-9dea-ef4fc3e09733", "409994ab-91b1-4c9e-bdc0-2f3c06b18335", "27eeee92-c78b-4974-a184-3ff5f3b5e51b", "9c819f97-554c-4e84-a67d-da2b73713600"].includes(item.category_id);
  const doughLabel = (dough: Dough) => dough === "white" ? t("عجين أبيض", "White dough") : t("عجين أسمر", "Brown dough");
  const cartKey = (id: string, dough: Dough | null) => dough ? id + ":" + dough : id;
  const currentKey = (item: {id:string;category_id:string}) => cartKey(item.id, hasDough(item) ? doughChoices[item.id] || "white" : null);
  const selectedItems = items.flatMap(item => {
    const variants: (Dough | null)[] = hasDough(item) ? doughTypes : [null];
    return variants.map(dough => ({item, dough, key:cartKey(item.id,dough), quantity:cart[cartKey(item.id,dough)] || 0})).filter(line => line.quantity > 0);
  });
  const count = selectedItems.reduce((sum,line) => sum + line.quantity, 0);
  const total = selectedItems.reduce((sum,line) => sum + Number(line.item.price)*line.quantity, 0);
  const shownItems = activeCategory === "all" ? categories.flatMap(category => items.filter(item => item.category_id === category.id)) : items.filter((item) => item.category_id === activeCategory);

  function money(value: number) {
    return restaurant.currency === "LBP"
      ? Math.round(value).toLocaleString("en-US") + " ل.ل."
      : "$" + value.toFixed(2);
  }
  function changeQuantity(id: string, delta: number) {
    setCart((current) => ({ ...current, [id]: Math.max(0, (current[id] || 0) + delta) }));
  }
  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!count || !customer.trim() || !address.trim()) return;
    const lines = [
      arabic ? "طلب جديد من: " + restaurantName : "New order from " + restaurantName,
      ...selectedItems.map(({item,dough,quantity}, index) =>
        (index + 1) + ". " + itemName(item) + (dough ? " (" + doughLabel(dough) + ")" : "") + " × " + quantity + " — " + money(Number(item.price) * quantity)),
      arabic ? "المجموع: " + money(total) : "Total: " + money(total),
      arabic ? "الاسم: " + customer.trim() : "Name: " + customer.trim(),
      arabic ? "العنوان: " + address.trim() : "Address: " + address.trim(),
      notes.trim() ? (arabic ? "ملاحظات: " : "Notes: ") + notes.trim() : "",
    ].filter(Boolean).join("\n");
    window.open("https://wa.me/" + restaurant.whatsapp + "?text=" + encodeURIComponent(lines), "_blank", "noopener,noreferrer");
  }

  const layout = restaurant.menu_layout || "grid";
  const background = restaurant.theme_background || "#FBF7F0";
  const surface = restaurant.theme_surface || "#FFFFFF";
  const foreground = restaurant.theme_text || "#241B15";
  const categoryPalette: Record<string, {backgroundColor:string;color:string}> = {
    "7e6f44b4-b6fe-4cfa-9dea-ef4fc3e09733": {backgroundColor:"#DCE6CC",color:"#34482C"},
    "409994ab-91b1-4c9e-bdc0-2f3c06b18335": {backgroundColor:"#F5E5AC",color:"#705419"},
    "27eeee92-c78b-4974-a184-3ff5f3b5e51b": {backgroundColor:"#F3D4C8",color:"#943E2A"},
    "9c819f97-554c-4e84-a67d-da2b73713600": {backgroundColor:"#E7D2BF",color:"#754C30"},
    "cfd806f6-42c0-4180-ad49-7a0b860f2ec8": {backgroundColor:"#F0D4A1",color:"#80551F"},
    "000ab402-b9c5-4e2e-a6bf-0d686560f519": {backgroundColor:"#C5DFD3",color:"#245C49"},
  };
  const categoryColor = (id:string) => restaurant.slug === "menunhaily" ? categoryPalette[id] : undefined;
  const categoryButtonStyle = (id:string) => {
    const palette = categoryColor(id);
    const selected = id === activeCategory;
    if (palette) return {...palette,borderColor:selected ? palette.color : palette.backgroundColor,boxShadow:selected ? "inset 0 0 0 2px "+palette.color : undefined};
    return selected ? {backgroundColor:accent,color:"white",borderColor:accent} : {backgroundColor:id==="all" && restaurant.slug==="menunhaily" ? accent : "white",color:id==="all" && restaurant.slug==="menunhaily" ? "white" : undefined,borderColor:"#dfd3c4"};
  };
  const heroImage = restaurant.cover_url.startsWith("https://") ? restaurant.cover_url : "";
  const logoImage = restaurant.logo_url.startsWith("https://") ? restaurant.logo_url : "";

  return (
    <main lang={language} dir={arabic ? "rtl" : "ltr"} className="min-h-screen" style={{backgroundColor:background,color:foreground,fontFamily:restaurant.font_style==="classic"?"Georgia, serif":"system-ui, sans-serif"}}>
      <header className="sticky top-0 z-40 border-b border-[#e3d9ca] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {logoImage ? <span role="img" aria-label={restaurantName} className="h-11 w-11 shrink-0 rounded-xl bg-cover bg-center" style={{backgroundImage:"url(" + JSON.stringify(logoImage) + ")"}} /> : <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#251a13] text-xl text-white">🍽</span>}
            <div className="min-w-0"><p className="truncate text-base font-black">{restaurantName}</p><p className="text-[11px] text-[#8b7969]">{t("قائمتنا الرقمية", "Our Digital Menu")}</p></div>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => setLanguage(arabic ? "en" : "ar")} className="rounded-full border border-[#e2d5c5] px-4 py-2.5 text-xs font-black">{arabic ? "EN" : "عربي"}</button>
            <button type="button" onClick={() => setCartOpen(true)} className="rounded-full px-4 py-2.5 text-xs font-black text-white" style={{backgroundColor:accent}}>{t("السلة", "Cart")} ({count})</button>
          </div>
        </div>
      </header>

      <section className="relative isolate min-h-[290px] overflow-hidden bg-[#302017] px-5 py-16 text-white sm:min-h-[330px] sm:py-20">
        {heroImage && <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center opacity-40" style={{backgroundImage:"url(" + JSON.stringify(heroImage) + ")"}}/>}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-l from-black/50 to-black/15" />
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-bold" style={{color:accent}}>{t("أهلاً وسهلاً بك", "WELCOME")}</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-6xl">{restaurantName}</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/85">{(!arabic && restaurant.description_en ? restaurant.description_en : restaurant.description) || t("اختَر ما تحب من قائمتنا", "Discover something delicious today")}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs text-white/80">
            {restaurant.address && <span>📍 {restaurant.address}</span>}
            {restaurant.hours && <div className="flex flex-col gap-1.5">{restaurant.hours.split(/[|\n]+/).map((hours, index) => <span key={index}>◷ {hours.trim()}</span>)}</div>}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <nav aria-label={t("أقسام المنيو", "Menu categories")} className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setActiveCategory("all")} aria-pressed={activeCategory === "all"} className="rounded-full border px-5 py-2.5 text-sm font-bold transition hover:-translate-y-0.5" style={categoryButtonStyle("all")}>{t("جميع الأصناف", "All items")}</button>
          {categories.map((category) =>
            <button type="button" key={category.id} onClick={() => setActiveCategory(category.id)} aria-pressed={category.id === activeCategory}
              className="rounded-full border px-5 py-2.5 text-sm font-bold transition hover:-translate-y-0.5"
              style={categoryButtonStyle(category.id)}>
              {itemName(category)}
            </button>)}
        </nav>
        {categories.length === 0 ? <p className="mt-12 rounded-2xl bg-white p-8 text-center text-[#8d7463]">{t("لا توجد أقسام منشورة بعد", "No menu categories published yet")}</p> : (
          <>
            <h2 className="mb-6 mt-10 text-3xl font-black">{activeCategory === "all" ? t("جميع الأصناف", "All items") : itemName(categories.find((c)=>c.id===activeCategory) || {name:"",name_en:""})}</h2>
            <div className={restaurant.slug==="menunhaily"?"grid gap-2":layout==="grid"?"grid gap-5 sm:grid-cols-2 lg:grid-cols-3":"grid gap-3"}>
              {shownItems.map((item)=>(
                <article key={item.id} className={"overflow-hidden rounded-[25px] border border-[#e4d7c9] shadow-[0_8px_24px_rgba(47,28,14,.045)] "+(layout==="list"?"flex items-stretch":layout==="compact"?"":"")} style={{backgroundColor:categoryColor(item.category_id)?.backgroundColor || surface,color:categoryColor(item.category_id)?.color || foreground}}>
                  {layout==="compact" ? null : item.image_url.startsWith("https://") ? <div role="img" aria-label={itemName(item)} className={(layout==="list"?"w-24 shrink-0 self-stretch sm:w-40":"h-48")+" bg-[#e9ded2] bg-cover bg-center"} style={{backgroundImage:"url(" + JSON.stringify(item.image_url) + ")"}}/> : <div className={"grid place-items-center bg-[#ede3d8] text-5xl "+(layout==="list"?"w-24 shrink-0 sm:w-40":"h-40")} aria-hidden="true">🍽️</div>}
                  <div className={layout==="compact"?"min-w-0 flex-1 p-3":"min-w-0 flex-1 p-5"}>
                    {restaurant.slug === "menunhaily" ? <>
                    <div className="flex items-center gap-1.5">
                      <h3 className="min-w-0 flex-1 break-words text-sm font-black leading-tight">{itemName(item)}</h3>
                      {hasDough(item) && <div role="group" aria-label={t("نوع العجين", "Dough type")+" "+itemName(item)} className="flex shrink-0 gap-1">
                        {doughTypes.map(dough => <button type="button" key={dough} aria-pressed={(doughChoices[item.id] || "white") === dough} aria-label={doughLabel(dough)} onClick={()=>setDoughChoices(current=>({...current,[item.id]:dough}))} className="min-h-9 rounded-lg border px-1.5 text-xs font-bold" style={(doughChoices[item.id] || "white") === dough ? {backgroundColor:accent,color:"white",borderColor:accent} : {backgroundColor:surface,color:foreground,borderColor:"#d8cab9"}}>{dough === "white" ? t("أبيض","White") : t("أسمر","Brown")}</button>)}
                      </div>}
                      <span className="shrink-0 whitespace-nowrap text-xs sm:text-sm font-black" style={{color:accent}}>{money(Number(item.price))}</span>
                    </div>
                    {itemDetails(item) && <p className="mt-1 text-xs leading-5 opacity-80">{itemDetails(item)}</p>}
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      
                      <button type="button" className="min-h-9 rounded-full px-3 text-xs font-black text-white" style={{backgroundColor:accent}} onClick={() => changeQuantity(currentKey(item),1)}>{t("إضافة +", "Add +")}</button>
                      <div className="flex items-center gap-1.5">
                        <button type="button" disabled={!cart[currentKey(item)]} aria-label={t("إنقاص", "Decrease")} onClick={() => changeQuantity(currentKey(item),-1)} className="grid h-9 w-9 place-items-center rounded-full border border-black/15 font-bold disabled:opacity-35">−</button>
                        <span className="min-w-4 text-center text-sm font-bold">{cart[currentKey(item)] || 0}</span>
                        <button type="button" aria-label={t("زيادة", "Increase")} onClick={() => changeQuantity(currentKey(item),1)} className="grid h-9 w-9 place-items-center rounded-full border border-black/15 font-bold">+</button>
                        
                      </div>
                    </div>
                    </> : <>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-black">{itemName(item)}</h3>
                      <span className="shrink-0 font-black" style={{color:accent}}>{money(Number(item.price))}</span>
                    </div>
                    {itemDetails(item) && <p className="mt-2 text-sm leading-6 opacity-80">{itemDetails(item)}</p>}
                    {hasDough(item) && <fieldset className="mt-4 rounded-xl border border-black/15 p-3">
                      <legend className="px-1 text-sm font-bold">{t("نوع العجين", "Dough type")}</legend>
                      <div className="flex flex-wrap gap-2">
                        {doughTypes.map(dough => <label key={dough} className="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold" style={(doughChoices[item.id] || "white") === dough ? {backgroundColor:accent,color:"white",borderColor:accent} : {backgroundColor:surface,color:foreground,borderColor:"#d8cab9"}}>
                          <input type="radio" name={"dough-"+item.id} value={dough} checked={(doughChoices[item.id] || "white") === dough} onChange={()=>setDoughChoices(current=>({...current,[item.id]:dough}))} className="accent-current" />
                          {doughLabel(dough)}
                        </label>)}
                      </div>
                      <p className="mt-2 text-xs opacity-80">{t("السعر نفسه للنوعين", "Same price for both")}</p>
                    </fieldset>}
                    <div className="mt-6 flex items-center justify-between gap-3">
                      <button type="button" className="rounded-full px-5 py-2.5 text-sm font-black text-white" style={{backgroundColor:accent}} onClick={() => changeQuantity(currentKey(item),1)}>{t("إضافة +", "Add +")}</button>
                      <div className="flex items-center gap-3">
                        <button type="button" disabled={!cart[currentKey(item)]} aria-label={t("إنقاص", "Decrease")} onClick={() => changeQuantity(currentKey(item),-1)} className="grid h-9 w-9 place-items-center rounded-full border border-[#e2d2c2] font-bold disabled:opacity-35">−</button>
                        <span className="w-4 text-center text-sm font-bold">{cart[currentKey(item)] || 0}</span>
                        <button type="button" aria-label={t("زيادة", "Increase")} onClick={() => changeQuantity(currentKey(item),1)} className="grid h-9 w-9 place-items-center rounded-full border border-[#e2d2c2] font-bold">+</button>
                      </div>
                    </div>
                    </>}
                  </div>
                </article>
              ))}
            </div>
            {shownItems.length === 0 && <p className="rounded-2xl bg-white p-8 text-center text-[#8d7463]">{t("لا توجد أصناف في هذا القسم", "No items in this category")}</p>}
          </>
        )}
      </section>

      <div className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md sm:inset-x-auto sm:end-6">
        <button type="button" onClick={() => setCartOpen(true)} className="flex w-full items-center justify-between rounded-full px-6 py-4 text-sm font-black text-white shadow-[0_16px_45px_rgba(0,0,0,.22)]" style={{backgroundColor:accent}}>
          <span>{t("عرض السلة", "View Cart")} ({count})</span><span>{money(total)}</span>
        </button>
      </div>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-2 sm:items-center sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-label={t("مراجعة الطلب", "Review order")} className="max-h-[93vh] w-full max-w-xl overflow-y-auto rounded-[27px] bg-white p-5 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between gap-5"><h2 className="text-2xl font-black">{t("طلبك", "Your order")}</h2><button type="button" onClick={()=>setCartOpen(false)} aria-label={t("إغلاق", "Close")} className="grid h-9 w-9 place-items-center rounded-full bg-[#eee6db] text-xl">×</button></div>
            {!count ? <p className="my-12 text-center text-[#857468]">{t("السلة فارغة. أضف صنفاً أولاً.", "Your cart is empty. Add a dish first.")}</p> : (
              <>
                <div className="my-6 space-y-3 border-y border-[#e9dfd5] py-5">
                  {selectedItems.map(({item,dough,key,quantity})=>(
                    <div key={key} className="flex items-center justify-between gap-4 text-sm">
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">{itemName(item)}</p>{dough && <p className="mt-1 text-xs font-bold" style={{color:accent}}>{doughLabel(dough)}</p>}
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <button type="button" aria-label={t("إنقاص " + itemName(item), "Decrease " + itemName(item)) + (dough ? " " + doughLabel(dough) : "")} onClick={() => changeQuantity(key,-1)} className="grid h-9 w-9 place-items-center rounded-full border border-[#e2d2c2] font-bold">−</button>
                          <span className="min-w-6 text-center font-bold" aria-live="polite">{quantity}</span>
                          <button type="button" aria-label={t("زيادة " + itemName(item), "Increase " + itemName(item)) + (dough ? " " + doughLabel(dough) : "")} onClick={() => changeQuantity(key,1)} className="grid h-9 w-9 place-items-center rounded-full border border-[#e2d2c2] font-bold">+</button>
                          <button type="button" onClick={() => setCart(current => { const next = {...current}; delete next[key]; return next; })} className="px-2 py-2 text-xs font-bold text-red-700 underline">{t("حذف", "Remove")}</button>
                        </div>
                      </div>
                      <span className="shrink-0 font-black">{money(Number(item.price)*quantity)}</span>
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => { setCart({}); setCustomer(""); setAddress(""); setNotes(""); }} className="mb-4 text-sm font-bold text-red-700 underline">{t("إلغاء الطلب وإفراغ السلة", "Cancel order and clear cart")}</button>
                <p className="flex justify-between gap-3 text-xl font-black"><span>{t("الإجمالي", "Total")}</span><span>{money(total)}</span></p>
                <p className="mt-2 text-xs text-[#8d7a6e]">{t("لا تُضاف رسوم توصيل إلى الطلب.", "No delivery fee is added to this order.")}</p>
                <form onSubmit={placeOrder} className="mt-7 space-y-4">
                  <label className="block text-sm font-bold">{t("اسمك", "Your name")} *<input maxLength={90} required value={customer} onChange={e=>setCustomer(e.target.value)} className="mt-2 w-full rounded-xl border border-[#ddcfc0] px-4 py-3 outline-none focus:border-[#b57a4d]" placeholder={t("الاسم الكامل","Full name")}/></label>
                  <label className="block text-sm font-bold">{t("العنوان", "Address")} *<input maxLength={220} required value={address} onChange={e=>setAddress(e.target.value)} className="mt-2 w-full rounded-xl border border-[#ddcfc0] px-4 py-3 outline-none focus:border-[#b57a4d]" placeholder={t("عنوان استلام الطلب","Order address")}/></label>
                  <label className="block text-sm font-bold">{t("ملاحظات إضافية", "Notes")}<textarea rows={2} maxLength={450} value={notes} onChange={e=>setNotes(e.target.value)} className="mt-2 w-full resize-y rounded-xl border border-[#ddcfc0] px-4 py-3 outline-none focus:border-[#b57a4d]"/></label>
                  <button type="submit" className="w-full rounded-full px-6 py-4 text-sm font-black text-white" style={{backgroundColor:accent}}>{t("متابعة الطلب عبر واتساب", "Continue on WhatsApp")} ↗</button>
                  <p className="text-center text-xs leading-6 text-[#8c7a70]">{t("سيفتح واتساب لتراجع الطلب وترسله بنفسك. لن يتم إرسال أي بيانات تلقائياً.", "WhatsApp opens so you can review and send your message. Nothing is submitted automatically.")}</p>
                </form>
              </>
            )}
          </section>
        </div>
      )}

      <footer className="mt-24 border-t border-[#e5d8cc] bg-white px-5 py-9 pb-28 text-center text-sm text-[#877569]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-4">
          {restaurant.instagram.startsWith("https://") && <a target="_blank" rel="noopener noreferrer" href={restaurant.instagram} className="hover:underline">Instagram</a>}
          {restaurant.tiktok.startsWith("https://") && <a target="_blank" rel="noopener noreferrer" href={restaurant.tiktok} className="hover:underline">TikTok</a>}
        </div>
        <p className="mt-6 text-xs">{t("تصميم بواسطة", "Design by")} <a href="https://webfikra.com" target="_blank" rel="noopener noreferrer" className="font-black text-[#a3653b]">webfikra.com</a></p>
      </footer>
    </main>
  );
}
