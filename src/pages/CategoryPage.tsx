import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { CATEGORIES, DEALS, PRODUCTS, getCategory, productsOf } from "../data/catalog";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { ChevronRight, CloseIcon, SlidersIcon, SparkleIcon } from "../components/Icons";
import { cn } from "../utils/cn";

export default function CategoryPage() {
  const params = useParams();
  const location = useLocation();
  const slug = params.slug ?? (location.pathname.startsWith("/offers") ? "offers" : "all");
  const category = getCategory(slug);
  const offers = slug === "offers";
  const all = slug === "all";
  const title = offers ? "پیشنهادهای اخوان هوم" : all ? "همه محصولات" : category?.name ?? "محصولات";
  const description = offers
    ? "مدل‌های منتخب گاز، فر، هود و سینک اخوان؛ برای قیمت و شرایط روز با کارشناسان فروش در تماس باشید."
    : all
    ? "مجموعه‌ی تصاویر و مدل‌های ارائه‌شده‌ی تجهیزات آشپزخانه اخوان در یک فروشگاه."
    : category?.description ?? "محصولات تجهیزات آشپزخانه اخوان.";
  const pool = offers ? DEALS : all ? PRODUCTS : productsOf(slug);
  const subcategories = useMemo(() => Array.from(new Set(pool.map((p) => p.sub))), [pool]);
  const [sub, setSub] = useState("All");
  const [sort, setSort] = useState("featured");
  const [visible, setVisible] = useState(8);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setSub("All"); setSort("featured"); setVisible(8); setFiltersOpen(false);
  }, [slug]);
  useEffect(() => {
    if (!filtersOpen) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (e: KeyboardEvent) => e.key === "Escape" && setFiltersOpen(false);
    window.addEventListener("keydown", close);
    return () => { document.body.style.overflow = old; window.removeEventListener("keydown", close); };
  }, [filtersOpen]);

  const results = useMemo(() => {
    let list = pool.filter((p) => sub === "All" || p.sub === sub);
    if (sort === "name-asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "fa"));
    if (sort === "name-desc") list = [...list].sort((a, b) => b.name.localeCompare(a.name, "fa"));
    if (sort === "featured") list = [...list].sort((a, b) => Number(Boolean(b.feature)) - Number(Boolean(a.feature)));
    return list;
  }, [pool, sub, sort]);

  const Filters = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 text-xs font-bold text-grey-mid">زیردسته</h3>
        <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          <button onClick={() => setSub("All")} className={cn("rounded-full px-3 py-2 text-right text-sm lg:rounded-lg", sub === "All" ? "bg-black font-bold text-white" : "bg-grey-light lg:bg-transparent")}>همه {title}</button>
          {subcategories.map((s) => <button key={s} onClick={() => { setSub(s); setVisible(8); }} className={cn("rounded-full px-3 py-2 text-right text-sm lg:rounded-lg", sub === s ? "bg-black font-bold text-white" : "bg-grey-light lg:bg-transparent")}>{s}</button>)}
        </div>
      </div>
      <div className="rounded-2xl bg-[#f3f1ec] p-4 text-xs leading-7 text-grey-mid">برای مشخصات فنی دقیق و قیمت روز هر مدل، آن را به لیست خرید اضافه کنید و درخواست استعلام ثبت کنید.</div>
      <button onClick={() => { setSub("All"); setSort("featured"); }} className="w-full rounded-full border border-line py-2.5 text-sm font-bold hover:border-black">پاک‌کردن فیلترها</button>
    </div>
  );

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#111b33] text-white">
        <img src={category?.image ?? CATEGORIES[0].image} alt="" aria-hidden className="absolute inset-y-0 left-0 h-full w-1/2 object-cover opacity-50 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#111b33]/70 to-[#111b33]" aria-hidden />
        <div className="container-samsung relative py-9 sm:py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-[11px] text-white/60"><Link to="/" className="hover:text-white">خانه</Link><ChevronRight width={12} height={12} className="rotate-180" /><span className="text-white">{title}</span></nav>
          <p className="mb-2 text-[11px] font-bold text-sky">تجهیزات آشپزخانه اخوان</p>
          <h1 className="font-display text-[clamp(32px,7vw,58px)] font-black tracking-[-0.035em]">{title}</h1>
          <p className="mt-3 max-w-[56ch] text-sm leading-8 text-white/75 sm:text-base">{description}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs"><span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">{results.length} محصول</span><span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">مشاوره تخصصی</span><span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">استعلام قیمت روز</span></div>
        </div>
      </section>

      <div className="border-b border-line bg-white"><div className="relative"><div className="category-rail no-scrollbar flex gap-2 overflow-x-auto py-3 pl-14 pr-[var(--container-pad)]">
        <Link to="/category/all" className={cn("whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-bold", all ? "border-black bg-black text-white" : "border-line")}>همه محصولات</Link>
        {CATEGORIES.map((c) => <Link key={c.slug} to={`/category/${c.slug}`} className={cn("whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-bold", slug === c.slug ? "border-black bg-black text-white" : "border-line")}>{c.name}</Link>)}
        <Link to="/offers" className={cn("whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-bold", offers ? "border-black bg-black text-white" : "border-[#9b6a2f] text-[#9b6a2f]")}>پیشنهاد ویژه</Link>
      </div><span className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent" aria-hidden /></div></div>

      <div className="container-samsung py-8 md:py-10 lg:py-12">
        <div className="lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[250px_minmax(0,1fr)] xl:gap-10">
          <aside className="hidden lg:block"><div className="sticky top-[calc(var(--header-h)+20px)]"><h2 className="mb-4 font-display text-lg font-black">فیلتر محصولات</h2>{Filters}</div></aside>
          <div>
            <div className="catalog-toolbar mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3"><button onClick={() => setFiltersOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-bold lg:hidden"><SlidersIcon width={16} height={16} /> فیلترها</button><p className="text-xs text-grey-mid sm:text-sm"><strong className="text-black">{results.length}</strong> نتیجه</p></div>
              <label className="flex items-center gap-2 text-sm"><span className="hidden text-grey-mid sm:inline">مرتب‌سازی</span><select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-line bg-white px-3 py-2 text-sm outline-none"><option value="featured">منتخب</option><option value="name-asc">نام: الف تا ی</option><option value="name-desc">نام: ی تا الف</option></select></label>
            </div>
            {results.length === 0 ? <div className="rounded-2xl border border-dashed border-line py-16 text-center"><SparkleIcon width={28} height={28} className="mx-auto mb-3 text-[#9b6a2f]" /><p className="font-display text-xl font-black">محصولی با این فیلتر پیدا نشد</p><button onClick={() => setSub("All")} className="mt-4 rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white">نمایش همه</button></div> : <>
              <div className="product-grid product-grid--catalog">{results.slice(0, visible).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div>
              {visible < results.length && <div className="mt-8 text-center"><button onClick={() => setVisible((v) => v + 8)} className="rounded-full border border-black px-7 py-3 text-sm font-bold hover:bg-black hover:text-white">نمایش محصولات بیشتر</button></div>}
            </>}
            <Reveal className="mt-10"><div className="rounded-2xl bg-[#f3f1ec] p-6 sm:p-8"><p className="text-xs font-bold text-[#9b6a2f]">مشاوره تخصصی اخوان هوم</p><h3 className="mt-2 font-display text-xl font-black sm:text-2xl">قبل از خرید، مدل مناسب فضای خود را انتخاب کنید.</h3><p className="mt-2 text-sm leading-7 text-grey-mid">ابعاد، رنگ، شرایط نصب، قیمت و موجودی روز را با کارشناسان فروش بررسی کنید.</p><Link to="/about" className="mt-4 inline-flex rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white">راهنمای خرید</Link></div></Reveal>
          </div>
        </div>
      </div>

      <div role="dialog" aria-modal="true" aria-label="فیلتر محصولات" aria-hidden={!filtersOpen} className={cn("fixed inset-0 z-[80] lg:hidden", filtersOpen ? "visible" : "invisible delay-300")}>
        <div onClick={() => setFiltersOpen(false)} className={cn("absolute inset-0 bg-black/50 transition-opacity", filtersOpen ? "opacity-100" : "opacity-0")} />
        <div className={cn("mobile-panel absolute inset-y-0 right-0 w-[92%] max-w-[400px] overflow-y-auto bg-white p-5 transition-transform duration-300", filtersOpen ? "translate-x-0" : "translate-x-full")}>
          <div className="mb-5 flex items-center justify-between"><h2 className="font-display text-xl font-black">فیلترها</h2><button onClick={() => setFiltersOpen(false)} aria-label="بستن" className="grid h-10 w-10 place-items-center rounded-full bg-grey-light"><CloseIcon width={18} /></button></div>
          {Filters}<button onClick={() => setFiltersOpen(false)} className="mt-6 w-full rounded-full bg-black py-3 text-sm font-bold text-white">نمایش {results.length} محصول</button>
        </div>
      </div>
    </div>
  );
}
