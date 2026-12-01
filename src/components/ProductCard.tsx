import { useState } from "react";
import { Link } from "react-router-dom";
import { type Product, money } from "../data/catalog";
import { useCart } from "../store/cart";
import { cn } from "../utils/cn";
import { CartIcon, CheckIcon, HeartIcon, StarIcon } from "./Icons";
import Reveal from "./Reveal";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    add({ productId: product.id, qty: 1, color: product.colors[0].name, storage: product.storage?.[0] });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <Reveal delay={Math.min(index, 5) * 60} className="h-full">
      <div className="product-card-compact group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_24px_50px_-24px_rgba(4,10,43,0.35)]">
        <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-[#f3f1ec] sm:aspect-[4/3] lg:aspect-square">
          {product.badge && <span className="absolute right-3 top-3 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#8b5b24] shadow-sm">{product.badge}</span>}
          <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setLiked((v) => !v); }} aria-label={liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"} aria-pressed={liked} className={cn("absolute left-2.5 top-2.5 z-10 grid h-9 w-9 place-items-center rounded-full border bg-white/90 backdrop-blur transition-all hover:scale-110", liked ? "border-red-200 text-red-500" : "border-line text-black/60")}>
            <HeartIcon width={16} height={16} fill={liked ? "currentColor" : "none"} />
          </button>
          <img src={product.images[0]} alt={product.name} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
        </Link>

        <div className="flex flex-1 flex-col p-3 sm:p-4">
          <div className="mb-1.5 flex items-center gap-1 text-[11px] text-grey-mid">
            {product.reviews > 0 ? <><StarIcon width={12} height={12} className="text-amber-400" /><span>{product.rating}</span></> : <span className="font-semibold text-black/60">{product.sub}</span>}
          </div>
          <Link to={`/product/${product.id}`} className="font-display text-[15px] font-bold leading-7 tracking-[-0.01em] hover:text-[#9b6a2f] sm:text-base">{product.name}</Link>
          <p className="mt-1 line-clamp-2 text-[11px] leading-6 text-grey-mid sm:text-xs">{product.tagline}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">{product.colors.slice(0, 4).map((c) => <span key={c.name} title={c.name} className="h-3.5 w-3.5 rounded-full ring-1 ring-black/15" style={{ background: c.hex }} />)}</div>

          <div className="mt-auto flex items-end justify-between gap-2 pt-3">
            <div><p className="font-display text-[14px] font-bold sm:text-[15px]">{money(product.price)}</p><p className="mt-0.5 text-[10px] text-grey-mid">برای قیمت و موجودی روز تماس بگیرید</p></div>
            <button type="button" onClick={quickAdd} aria-label={`افزودن ${product.name} به لیست خرید`} className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all active:scale-90", added ? "border-emerald-600 bg-emerald-600 text-white" : "border-black bg-white text-black hover:bg-black hover:text-white")}>
              {added ? <CheckIcon width={16} height={16} /> : <CartIcon width={17} height={17} />}
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
