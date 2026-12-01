import { Link } from "react-router-dom";
import { featuredProducts } from "../data/content";
import { DRIVE } from "../data/drive";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

const images: Record<string, string> = { gi149s: DRIVE.gi149s, f51promax: DRIVE.f51promax, sink321: DRIVE.sink321, hood: DRIVE.hood };

export default function Featured() {
  return (
    <section id="featured" aria-labelledby="featured-title" className="bg-white py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container-samsung">
        <Reveal>
          <div className="mb-7 flex items-end justify-between gap-4 md:mb-10">
            <div><p className="mb-2 text-[11px] font-bold text-[#9b6a2f] sm:text-xs">منتخب اخوان هوم</p><h2 id="featured-title" className="text-display font-display font-black">محصولات منتخب</h2></div>
            <Link to="/offers" className="hidden border-b border-black pb-1 text-sm font-bold md:block">مشاهده پیشنهادها</Link>
          </div>
        </Reveal>
        <div className="no-scrollbar scroll-snap -mx-[var(--container-pad)] flex gap-3 overflow-x-auto px-[var(--container-pad)] pb-2 sm:gap-5 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-4">
          {featuredProducts.map((p, i) => (
            <Reveal key={p.id} delay={i * 90} variant="scale" className="w-[80%] shrink-0 snap-start xs:w-[70%] sm:w-[55%] md:w-auto">
              <Link to={p.href} className="@container group relative flex h-[420px] overflow-hidden rounded-[var(--card-radius)] border border-black/10 bg-[#f3f1ec] card-hover sm:h-[460px]">
                <img src={images[p.id]} alt={p.name} loading="lazy" decoding="async" className="card-image absolute inset-0 h-full w-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-transparent to-transparent" aria-hidden />
                <span className="absolute right-[clamp(12px,4cqi,16px)] top-[clamp(12px,4cqi,16px)] rounded-full bg-white/90 px-[clamp(10px,3.2cqi,12px)] py-[clamp(4px,1.5cqi,6px)] text-[clamp(9px,3cqi,11px)] font-bold text-[#7d5120] shadow-sm transition-transform duration-300 group-hover:scale-105">{p.chip}</span>
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[clamp(8px,3cqi,12px)] p-[clamp(14px,5.2cqi,20px)] text-white">
                  <span><span className="block font-display text-[clamp(15px,5.8cqi,20px)] font-black leading-[1.35]">{p.name}</span><span className="mt-1 block text-[clamp(11px,3.6cqi,12px)] leading-[1.6] text-white/75">{p.spec}</span></span>
                  <span className="grid h-[clamp(34px,10.5cqi,44px)] w-[clamp(34px,10.5cqi,44px)] shrink-0 place-items-center rounded-full border border-white/40 transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black"><ArrowUpRight /></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
