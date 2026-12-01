import { Link } from "react-router-dom";
import { categories } from "../data/content";
import { DRIVE } from "../data/drive";
import Reveal from "./Reveal";
import { ArrowRight, ArrowUpRight } from "./Icons";

const images: Record<string, string> = { hobs: DRIVE.gi149, ovens: DRIVE.f43promax, hoods: DRIVE.hood, sinks: DRIVE.sink321 };

export default function Categories() {
  return (
    <section id="categories" aria-labelledby="categories-title" className="bg-[#faf9f6] py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container-samsung">
        <Reveal>
          <div className="mb-7 flex items-end justify-between gap-4 md:mb-10">
            <div>
              <p className="mb-2 text-[11px] font-bold text-[#9b6a2f] sm:text-xs">تجهیزات آشپزخانه</p>
              <h2 id="categories-title" className="text-display font-display font-black">خرید بر اساس دسته‌بندی</h2>
            </div>
            <Link to="/category/all" className="group hidden items-center gap-2 border-b border-black pb-1 text-sm font-bold md:inline-flex">همه محصولات <ArrowRight className="rotate-180 transition-transform group-hover:-translate-x-1" /></Link>
          </div>
        </Reveal>
        <div className="no-scrollbar scroll-snap -mx-[var(--container-pad)] flex gap-3 overflow-x-auto px-[var(--container-pad)] pb-2 sm:gap-5 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 90} className="w-[80%] shrink-0 snap-start xs:w-[70%] sm:w-[55%] md:w-auto">
              <Link to={cat.href} className="@container group relative block h-[340px] overflow-hidden rounded-[var(--card-radius)] bg-[#eceae4] card-hover sm:h-[380px]">
                <img src={images[cat.id]} alt={cat.name} loading="lazy" decoding="async" className="card-image absolute inset-0 h-full w-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-transparent to-transparent" aria-hidden />
                <span className="absolute left-[clamp(12px,4cqi,16px)] top-[clamp(12px,4cqi,16px)] grid h-[clamp(34px,9.5cqi,44px)] w-[clamp(34px,9.5cqi,44px)] place-items-center rounded-full border border-black/15 bg-white/80 text-black backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:bg-black group-hover:text-white"><ArrowUpRight /></span>
                <span className="absolute inset-x-0 bottom-0 p-[clamp(14px,5cqi,24px)] text-white">
                  <span className="block font-display text-[clamp(18px,6.5cqi,30px)] font-black leading-[1.3]">{cat.name}</span>
                  <span className="mt-1 block text-[clamp(11px,3.4cqi,14px)] text-white/75">{cat.lineup}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Link to="/category/all" className="mt-6 inline-flex items-center gap-2 text-sm font-bold md:hidden">مشاهده همه محصولات <ArrowRight width={16} className="rotate-180" /></Link>
      </div>
    </section>
  );
}
