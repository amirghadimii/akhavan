import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CATEGORIES, PRODUCTS, trendingQueries } from "../data/catalog";
import ProductCard from "../components/ProductCard";
import { SearchIcon } from "../components/Icons";

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const [value, setValue] = useState(q);
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return PRODUCTS.filter((p) => {
      const cat = CATEGORIES.find((c) => c.slug === p.category)?.name ?? "";
      return [p.name, p.tagline, p.sub, cat, p.kind].join(" ").toLowerCase().includes(t);
    });
  }, [q]);
  const submit = (e: React.FormEvent) => { e.preventDefault(); setParams(value.trim() ? { q: value.trim() } : {}); };

  return (
    <div className="container-samsung py-8 md:py-10 lg:py-12">
      <p className="mb-1 text-[11px] font-bold text-[#9b6a2f]">جست‌وجو در اخوان هوم</p>
      <h1 className="font-display text-[clamp(28px,6vw,42px)] font-black leading-[1.5]">{q ? `نتایج جست‌وجو برای «${q}»` : "دنبال کدام محصول هستید؟"}</h1>
      <form onSubmit={submit} className="mt-5 flex max-w-[720px] items-center gap-2 border-b-2 border-black pb-2"><SearchIcon width={22} height={22} className="shrink-0" /><input value={value} onChange={(e) => setValue(e.target.value)} type="search" placeholder="نام محصول یا کد مدل…" aria-label="جست‌وجوی محصولات" className="min-w-0 w-full bg-transparent font-display text-base font-bold outline-none placeholder:text-black/30 xs:text-lg sm:text-2xl" /><button type="submit" className="shrink-0 rounded-full bg-black px-4 py-2 text-xs font-bold text-white sm:px-5 sm:py-2.5 sm:text-sm">جست‌وجو</button></form>
      {!q && <><div className="mt-7"><p className="mb-2.5 text-xs font-bold text-grey-mid">جست‌وجوهای پیشنهادی</p><div className="flex flex-wrap gap-2">{trendingQueries.map((t) => <button key={t} onClick={() => { setValue(t); setParams({ q: t }); }} className="rounded-full border border-line px-3.5 py-2 text-sm hover:border-black hover:bg-black hover:text-white">{t}</button>)}</div></div><div className="mt-8"><p className="mb-3 text-xs font-bold text-grey-mid">دسته‌بندی محصولات</p><div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:grid-cols-4">{CATEGORIES.map((c) => <Link key={c.slug} to={`/category/${c.slug}`} className="group relative min-h-[150px] overflow-hidden rounded-2xl bg-[#f3f1ec]"><img src={c.image} alt={c.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" /><span className="absolute inset-x-0 bottom-0 p-3 font-display text-base font-black text-white sm:text-lg">{c.name}</span></Link>)}</div></div></>}
      {q && <div className="mt-6"><p className="mb-4 text-sm text-grey-mid">{results.length} نتیجه</p>{results.length === 0 ? <div className="rounded-2xl border border-dashed border-line py-14 text-center"><p className="font-display text-xl font-black">نتیجه‌ای برای «{q}» پیدا نشد</p><p className="mt-2 text-sm text-grey-mid">کد مدل یا نام دسته‌ی دیگری را امتحان کنید.</p><div className="mt-5 flex flex-wrap justify-center gap-2">{trendingQueries.slice(0, 4).map((t) => <button key={t} onClick={() => { setValue(t); setParams({ q: t }); }} className="rounded-full border border-line px-3.5 py-2 text-sm">{t}</button>)}</div></div> : <div className="product-grid">{results.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div>}</div>}
    </div>
  );
}
