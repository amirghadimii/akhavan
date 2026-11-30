import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getCategory, getProduct, money, related } from "../data/catalog";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { useCart } from "../store/cart";
import { ArrowRight, CartIcon, CheckIcon, ChevronDown, ChevronRight, HeartIcon, MinusIcon, PlusIcon, ReturnIcon, ShieldIcon, TruckIcon } from "../components/Icons";
import { cn } from "../utils/cn";

export default function ProductPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const product = getProduct(id);
  const { add } = useCart();
  const [imgIndex, setImgIndex] = useState(0);
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>("highlights");
  const relatedProducts = useMemo(() => (product ? related(product, 4) : []), [product]);

  useEffect(() => {
    setImgIndex(0); setColor(product?.colors[0]?.name ?? ""); setQty(1); setAdded(false); setOpenSection("highlights");
  }, [id, product]);

  if (!product) return <div className="container-samsung flex min-h-[60vh] flex-col items-center justify-center py-20 text-center"><p className="font-display text-3xl font-black">محصول پیدا نشد</p><p className="mt-2 text-grey-mid">ممکن است مدل موردنظر در فهرست تصاویر پروژه نباشد.</p><Link to="/category/all" className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-bold text-white">مشاهده همه محصولات</Link></div>;

  const category = getCategory(product.category);
  const addToCart = () => { add({ productId: product.id, qty, color }); setAdded(true); window.setTimeout(() => setAdded(false), 1600); };
  const requestNow = () => { add({ productId: product.id, qty, color }); window.scrollTo({ top: 0 }); navigate("/cart"); };
  const details = [
    { id: "highlights", title: "ویژگی‌های محصول", body: <div className="grid gap-3 sm:grid-cols-3">{product.highlights.map((h) => <div key={h.title} className="rounded-xl bg-[#f3f1ec] p-4"><p className="font-display text-sm font-bold">{h.title}</p><p className="mt-1.5 text-xs leading-7 text-grey-mid">{h.text}</p></div>)}</div> },
    { id: "specs", title: "مشخصات", body: <dl className="divide-y divide-line">{product.specs.map((s) => <div key={s.label} className="grid grid-cols-[36%_1fr] gap-3 py-3 text-xs sm:text-sm"><dt className="text-grey-mid">{s.label}</dt><dd className="font-semibold leading-7">{s.value}</dd></div>)}</dl> },
    { id: "shipping", title: "ارسال، گارانتی و خدمات", body: <div className="space-y-3 text-xs leading-7 text-grey-mid sm:text-sm"><p>ارسال سریع در تهران و شهرستان طبق هماهنگی فروشگاه انجام می‌شود. امکان پرداخت در محل در تهران پس از دریافت کالا وجود دارد.</p><p>شرایط دقیق گارانتی و خدمات پس از فروش برای هر مدل هنگام استعلام بررسی می‌شود.</p></div> },
  ];

  return (
    <div className="bg-white pb-[78px] md:pb-0">
      <div className="border-b border-line"><nav aria-label="Breadcrumb" className="no-scrollbar container-samsung flex items-center gap-1.5 overflow-x-auto py-3 text-[11px] text-grey-mid"><Link to="/">خانه</Link><ChevronRight width={12} className="rotate-180" /><Link to={`/category/${product.category}`}>{category?.name}</Link><ChevronRight width={12} className="rotate-180" /><span className="whitespace-nowrap font-semibold text-black">{product.name}</span></nav></div>

      <div className="container-samsung py-6 md:py-8 lg:py-10">
        <div className="pdp-layout md:grid md:gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_440px] xl:gap-14">
          <div>
            <div className="relative overflow-hidden rounded-2xl bg-[#f3f1ec] sm:rounded-3xl">
              {product.badge && <span className="absolute right-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-[#8b5b24] shadow-sm">{product.badge}</span>}
              <button onClick={() => setLiked((v) => !v)} aria-pressed={liked} aria-label="علاقه‌مندی" className={cn("absolute left-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border bg-white/90 transition-all hover:scale-110", liked ? "border-red-200 text-red-500" : "border-line text-black/60")}><HeartIcon width={18} fill={liked ? "currentColor" : "none"} /></button>
              <img src={product.images[imgIndex]} alt={product.name} className="aspect-square w-full object-cover" />
            </div>
            {product.images.length > 1 && <div className="mt-3 flex gap-2">{product.images.map((src, i) => <button key={src} onClick={() => setImgIndex(i)} className={cn("overflow-hidden rounded-xl border-2 bg-[#f3f1ec]", i === imgIndex ? "border-black" : "border-transparent")}><img src={src} alt="" className="h-16 w-16 object-cover" /></button>)}</div>}
            <div className="mt-7 hidden xl:block"><h2 className="mb-4 font-display text-2xl font-black">چرا این محصول؟</h2><div className="grid grid-cols-3 gap-4">{product.highlights.map((h) => <Reveal key={h.title}><div className="h-full rounded-2xl border border-line p-5"><p className="font-display text-sm font-bold">{h.title}</p><p className="mt-2 text-xs leading-7 text-grey-mid">{h.text}</p></div></Reveal>)}</div></div>
          </div>

          <div>
            <div className="mt-7 md:mt-0 md:sticky md:top-[calc(var(--header-h)+20px)]">
              <p className="text-[11px] font-bold text-[#9b6a2f]">{product.sub}</p>
              <h1 className="mt-1.5 font-display text-[clamp(26px,6vw,36px)] font-black leading-[1.45] tracking-[-0.025em]">{product.name}</h1>
              <p className="mt-1.5 text-sm leading-7 text-grey-mid">{product.tagline}</p>
              <div className="mt-4 border-t border-line pt-4"><p className="font-display text-[24px] font-black text-[#111b33] sm:text-[28px]">{money(product.price)}</p><p className="mt-1.5 text-xs leading-6 text-grey-mid">قیمت و موجودی به‌دلیل تغییرات بازار، پس از تماس کارشناس فروش اعلام می‌شود.</p><p className="mt-1 text-xs font-bold text-emerald-700">امکان ثبت درخواست خرید و مشاوره تخصصی</p></div>

              <div className="mt-5"><div className="mb-2 flex items-center justify-between gap-2"><h2 className="text-xs font-bold text-grey-mid">رنگ</h2><span className="text-sm font-semibold">{color}</span></div><div className="flex flex-wrap gap-2">{product.colors.map((c) => <button key={c.name} onClick={() => setColor(c.name)} aria-label={c.name} aria-pressed={color === c.name} className={cn("grid h-11 w-11 place-items-center rounded-full border-2", color === c.name ? "border-black" : "border-transparent hover:border-black/30")}><span className="h-8 w-8 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} /></button>)}</div></div>

              <div className="pdp-actions mt-5 flex items-stretch gap-2.5"><div className="pdp-quantity flex items-center rounded-full border border-line"><button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="کاهش تعداد" className="grid h-11 w-10 place-items-center"><MinusIcon width={16} /></button><span className="w-8 text-center text-sm font-bold">{qty}</span><button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="افزایش تعداد" className="grid h-11 w-10 place-items-center"><PlusIcon width={16} /></button></div><button onClick={addToCart} className={cn("flex h-11 flex-1 items-center justify-center gap-2 rounded-full text-sm font-bold text-white", added ? "bg-emerald-600" : "bg-black hover:bg-zinc-800")}>{added ? <CheckIcon width={17} /> : <CartIcon width={17} />}{added ? "اضافه شد" : "افزودن به لیست خرید"}</button></div>
              <button onClick={requestNow} className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-black text-sm font-bold hover:bg-grey-light">استعلام و ثبت درخواست <ArrowRight width={16} className="rotate-180" /></button>
              <div className="mt-4 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold leading-6 text-emerald-800">موجودی و زمان ارسال هنگام استعلام تأیید می‌شود.</div>
              <ul className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center text-[11px] text-grey-mid"><li className="flex flex-col items-center gap-1.5"><TruckIcon width={20} className="text-black" />ارسال سریع</li><li className="flex flex-col items-center gap-1.5"><ReturnIcon width={20} className="text-black" />ضمانت بازگشت</li><li className="flex flex-col items-center gap-1.5"><ShieldIcon width={20} className="text-black" />خدمات اخوان</li></ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-8 md:mt-14"><h2 className="mb-4 font-display text-2xl font-black">جزئیات محصول</h2><div className="divide-y divide-line border-y border-line">{details.map((d) => <div key={d.id}><button onClick={() => setOpenSection(openSection === d.id ? null : d.id)} aria-expanded={openSection === d.id} className="flex w-full items-center justify-between py-4 text-right font-display text-base font-bold sm:text-lg">{d.title}<ChevronDown className={cn("transition-transform", openSection === d.id && "rotate-180")} /></button><div className={cn("grid transition-[grid-template-rows] duration-300", openSection === d.id ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}><div className="overflow-hidden"><div className="pb-5 pt-1">{d.body}</div></div></div></div>)}</div></div>

        <Reveal className="mt-8"><div className="rounded-2xl bg-[#f3f1ec] p-5 sm:p-7"><h2 className="font-display text-xl font-black">راهنمای انتخاب و استعلام</h2><p className="mt-2 text-sm leading-8 text-grey-mid">تصویر این محصول از فایل‌های پروژه در Google Drive بارگذاری شده است. برای اطلاع از ابعاد دقیق، شرایط نصب، قیمت روز و موجودی، مدل را به لیست خرید اضافه کنید.</p><a href="https://akhavanhome.com" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white">اطلاعات بیشتر در اخوان هوم</a></div></Reveal>
      </div>

      <section className="border-t border-line py-10 md:py-14"><div className="container-samsung"><div className="mb-5"><p className="text-[11px] font-bold text-[#9b6a2f]">سایر مدل‌ها</p><h2 className="mt-1.5 font-display text-2xl font-black sm:text-3xl">محصولات مرتبط</h2></div><div className="product-grid">{relatedProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div></div></section>

      <div className="pdp-mobile-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 py-2.5 backdrop-blur-xl md:hidden"><div className="mx-auto flex max-w-[640px] items-center gap-3"><div className="min-w-0 flex-1"><p className="truncate text-[11px] text-grey-mid">{product.name}</p><p className="font-display text-sm font-black">{money(product.price)}</p></div><button onClick={addToCart} className={cn("flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-bold text-white", added ? "bg-emerald-600" : "bg-black")}>{added ? <CheckIcon width={17} /> : <CartIcon width={17} />}{added ? "اضافه شد" : "افزودن به لیست"}</button></div></div>
    </div>
  );
}
