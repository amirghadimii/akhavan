import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { ArrowRight, CartIcon, ChevronDown, CloseIcon, HobIcon, HoodIcon, InfoIcon, MenuIcon, OvenIcon, PhoneIcon, SearchIcon, SinkIcon, SparkleIcon, UserIcon } from "./Icons";
import { navItems, trending, type CSSVars } from "../data/content";
import { resolveLink } from "../lib/links";
import { useCart } from "../store/cart";
import { cn } from "../utils/cn";

const iconBtn = "grid h-10 w-10 shrink-0 place-items-center rounded-full text-black transition-all hover:bg-black/[0.06] active:scale-95";

function NavIcon({ label, className }: { label: string; className?: string }) {
  const cls = cn("shrink-0 opacity-75", className);
  if (label.includes("گاز")) return <HobIcon width={16} height={16} className={cls} />;
  if (label.includes("فر")) return <OvenIcon width={16} height={16} className={cls} />;
  if (label.includes("هود")) return <HoodIcon width={16} height={16} className={cls} />;
  if (label.includes("سینک")) return <SinkIcon width={16} height={16} className={cls} />;
  if (label.includes("پیشنهاد")) return <SparkleIcon width={15} height={15} className={cls} />;
  if (label.includes("تماس")) return <PhoneIcon width={15} height={15} className={cls} />;
  return <InfoIcon width={15} height={15} className={cls} />;
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [panel, setPanel] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [accordion, setAccordion] = useState<number | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { count } = useCart();

  useEffect(() => { setOpen(null); setSearchOpen(false); setDrawer(false); }, [location.pathname, location.search]);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    fn(); window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setSearchOpen(false); setDrawer(false); } };
    window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);
  useEffect(() => { if (searchOpen) window.setTimeout(() => searchRef.current?.focus(), 60); }, [searchOpen]);

  const doSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchRef.current?.value.trim() ?? "";
    setSearchOpen(false); navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };
  const current = navItems[panel];
  const overlayActive = open !== null || searchOpen;

  return (
    <>
      <a href="#content" className="fixed right-3 top-3 z-[100] -translate-y-20 rounded-full bg-black px-4 py-2 text-sm font-bold text-white focus:translate-y-0">رفتن به محتوا</a>
      <div aria-hidden onClick={() => { setOpen(null); setSearchOpen(false); }} className={cn("fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity", overlayActive ? "opacity-100" : "pointer-events-none opacity-0")} />
      <header onMouseLeave={() => setOpen(null)} className={cn("drop-in sticky top-0 z-50 border-b bg-white/95 backdrop-blur-xl transition-shadow", scrolled ? "border-transparent shadow-[0_8px_30px_-14px_rgba(0,0,0,0.35)]" : "border-line")}>
        <div className="container-samsung flex h-[var(--header-h)] items-center gap-1.5 sm:gap-2" onClick={() => { setOpen(null); setSearchOpen(false); }}>
          <button type="button" className={cn(iconBtn, "xl:hidden")} aria-label="باز کردن منو" onClick={() => setDrawer(true)}><MenuIcon /></button>
          <Link to="/" className="flex shrink-0 items-center" aria-label="خانه اخوان"><Logo className="h-[22px] w-[94px] sm:h-[24px] sm:w-[102px] md:h-[26px] md:w-[111px]" /></Link>

          <nav aria-label="منوی اصلی" className="mr-3 hidden flex-1 xl:block 2xl:mr-6"><ul className="flex items-center gap-0.5">{navItems.map((item, i) => <li key={item.label} onMouseEnter={() => { setPanel(i); setOpen(item.columns ? i : null); setSearchOpen(false); }}><Link to={item.href} aria-expanded={item.columns ? open === i : undefined} className={cn("nav-link flex h-[var(--header-h)] items-center gap-1.5 px-2.5 text-[13px] font-semibold xl:px-3 xl:text-[14px]", location.pathname === item.href && "text-[#9b6a2f]")}><NavIcon label={item.label} />{item.label}</Link></li>)}</ul></nav>

          <nav aria-label="منوی خلاصه" className="mr-3 hidden flex-1 lg:flex xl:hidden"><ul className="flex items-center gap-0.5">{navItems.slice(0, 4).map((item, i) => <li key={item.label} onMouseEnter={() => { setPanel(i); setOpen(item.columns ? i : null); }}><Link to={item.href} className="nav-link flex h-[var(--header-h)] items-center gap-1.5 px-2 text-[12px] font-semibold"><NavIcon label={item.label} />{item.label}</Link></li>)}<li className="group relative"><button className="flex h-[var(--header-h)] items-center px-2 text-[12px] font-semibold">بیشتر <ChevronDown className="mr-1 h-4 w-4" /></button><div className="absolute right-0 top-full hidden min-w-[170px] rounded-xl border border-line bg-white py-2 shadow-xl group-hover:block">{navItems.slice(4).map((item) => <Link key={item.label} to={item.href} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50"><NavIcon label={item.label} />{item.label}</Link>)}</div></li></ul></nav>

          <div className="mr-auto flex items-center gap-0.5 xl:mr-0">
            <button type="button" className={iconBtn} aria-label="جست‌وجو" aria-expanded={searchOpen} onClick={(e) => { e.stopPropagation(); setOpen(null); setSearchOpen((s) => !s); }}>{searchOpen ? <CloseIcon /> : <SearchIcon />}</button>
            <Link to="/cart" className={cn(iconBtn, "relative")} aria-label={`لیست خرید، ${count} قلم`}><CartIcon />{count > 0 && <span className="absolute -left-0.5 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#9b6a2f] px-1 text-[10px] font-bold text-white">{count}</span>}</Link>
            <Link to="/about" className={cn(iconBtn, "hidden sm:grid")} aria-label="درباره اخوان"><UserIcon /></Link>
          </div>
        </div>

        {current?.columns && <div className={cn("panel absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)] xl:block", open !== null && "is-open")} onClick={() => setOpen(null)} aria-hidden={open === null}>
          <div key={panel} className="container-samsung grid gap-8 py-9" style={{ gridTemplateColumns: `repeat(${current.columns.length}, minmax(0,1fr)) 240px` }}>
            {current.columns.map((col, ci) => <div key={col.title} className="mega-col" style={{ "--d": `${ci * 45}ms` } as CSSVars}><h3 className="mb-4 text-xs font-bold text-grey-mid">{col.title}</h3><ul className="space-y-2.5">{col.links.map((l) => <li key={l}><Link to={resolveLink(l)} tabIndex={open === null ? -1 : 0} className="group inline-block text-sm font-semibold text-black/85 hover:text-[#9b6a2f]"><span className="relative">{l}<span className="absolute -bottom-0.5 right-0 h-px w-full origin-right scale-x-0 bg-[#9b6a2f] transition-transform group-hover:scale-x-100" /></span></Link></li>)}</ul></div>)}
            <div className="mega-col" style={{ "--d": "150ms" } as CSSVars}><Link to={current.href} tabIndex={open === null ? -1 : 0} className="group flex h-full min-h-[190px] flex-col justify-between overflow-hidden rounded-2xl bg-[#111b33] p-5 text-white"><span className="text-[11px] font-bold text-sky">مشاوره و استعلام</span><span className="font-display text-lg font-black leading-8">تجهیزات آشپزخانه متناسب با خانه‌ی شما</span><span className="inline-flex items-center gap-2 text-sm font-bold">مشاهده {current.label}<ArrowRight className="rotate-180 transition-transform group-hover:-translate-x-1" width={17} /></span></Link></div>
          </div>
        </div>}

        <div className={cn("panel absolute inset-x-0 top-full border-t border-line bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)]", searchOpen && "is-open")} aria-hidden={!searchOpen} onClick={(e) => e.stopPropagation()}>
          <div className="container-samsung max-w-[900px] py-7 sm:py-9"><form onSubmit={doSearch} className="flex items-center gap-2 border-b-2 border-black pb-3"><SearchIcon className="shrink-0" width={22} /><input ref={searchRef} type="search" placeholder="جست‌وجوی محصول یا کد مدل…" aria-label="جست‌وجوی محصولات" tabIndex={searchOpen ? 0 : -1} className="min-w-0 w-full bg-transparent font-display text-lg font-bold outline-none placeholder:text-black/30 xs:text-xl sm:text-2xl md:text-3xl" /><button type="submit" tabIndex={searchOpen ? 0 : -1} className="shrink-0 rounded-full bg-black px-4 py-2 text-xs font-bold text-white">جست‌وجو</button></form><p className="mb-3 mt-6 text-xs font-bold text-grey-mid">جست‌وجوهای پیشنهادی</p><div className="flex flex-wrap gap-2">{trending.map((t) => <Link key={t} to={`/search?q=${encodeURIComponent(t)}`} tabIndex={searchOpen ? 0 : -1} className="rounded-full border border-line px-3.5 py-2 text-xs font-semibold hover:border-black hover:bg-black hover:text-white sm:text-sm">{t}</Link>)}</div></div>
        </div>
      </header>

      <div className={cn("fixed inset-0 z-[70] xl:hidden", drawer ? "visible" : "invisible delay-500")} aria-hidden={!drawer}>
        <div onClick={() => setDrawer(false)} className={cn("absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity", drawer ? "opacity-100" : "opacity-0")} />
        <aside className={cn("mobile-panel absolute right-0 top-0 flex w-[92%] max-w-[400px] flex-col bg-white transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]", drawer ? "translate-x-0" : "translate-x-full")} aria-label="منوی موبایل">
          <div className="flex h-14 items-center justify-between border-b border-line px-4 sm:px-6"><Logo className="h-[22px] w-[94px]" /><button type="button" className={iconBtn} aria-label="بستن منو" onClick={() => setDrawer(false)}><CloseIcon /></button></div>
          <nav className="flex-1 overflow-y-auto px-4 py-2 sm:px-6">{navItems.map((item, i) => item.columns ? <div key={item.label} className="border-b border-line"><button type="button" className="flex w-full items-center justify-between py-4 text-right font-display text-lg font-black" aria-expanded={accordion === i} onClick={() => setAccordion(accordion === i ? null : i)}><span className="flex items-center gap-2.5"><NavIcon label={item.label} />{item.label}</span><ChevronDown className={cn("transition-transform", accordion === i && "rotate-180")} /></button><div className={cn("grid transition-[grid-template-rows] duration-300", accordion === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}><div className="overflow-hidden"><div className="space-y-4 pb-5">{item.columns.map((col) => <div key={col.title}><p className="mb-1.5 text-[11px] font-bold text-grey-mid">{col.title}</p><ul className="space-y-1.5">{col.links.map((l) => <li key={l}><Link to={resolveLink(l)} onClick={() => setDrawer(false)} className="text-sm font-semibold text-black/85">{l}</Link></li>)}</ul></div>)}</div></div></div></div> : <Link key={item.label} to={item.href} onClick={() => setDrawer(false)} className="flex items-center gap-2.5 border-b border-line py-4 font-display text-lg font-black"><NavIcon label={item.label} />{item.label}</Link>)}</nav>
          <div className="space-y-2 border-t border-line p-4 sm:p-6"><Link to="/cart" onClick={() => setDrawer(false)} className="flex items-center justify-center gap-2 rounded-full bg-black py-3 text-sm font-bold text-white"><CartIcon width={18} />لیست خرید {count > 0 && `(${count})`}</Link><Link to="/about" onClick={() => setDrawer(false)} className="flex items-center justify-center gap-2 rounded-full border border-line py-3 text-sm font-bold"><UserIcon width={18} />درباره اخوان</Link></div>
        </aside>
      </div>
    </>
  );
}
