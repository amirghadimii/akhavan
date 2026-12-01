import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DRIVE } from "../data/drive";
import achHistory from "../assets/ach-history.webp";
import achCeo from "../assets/ach-ceo.webp";
import achAwards from "../assets/ach-awards.webp";
import achCatalog from "../assets/ach-catalog.webp";
import achVideos from "../assets/ach-videos.webp";
import achSupport from "../assets/ach-support.webp";
import Reveal from "./Reveal";
import { ArrowRight, ChevronLeft, ChevronRight } from "./Icons";
import { cn } from "../utils/cn";

const hoodSlides = [
  {
    title: "محبوب‌ترین هود ایرانی",
    subtitle: "مکش قدرتمند تا ۷۰۰ مترمکعب، موتور کم‌صدا و فیلتر آلومینیومی قابل‌شستشو",
    cta: "بیشتر بدانید",
    href: "/category/hoods",
    image: DRIVE.hood,
  },
  {
    title: "طراحی مدرن آشپزخانه",
    subtitle: "هماهنگی کامل هودهای مورب و مخفی اخوان با کابینت‌های امروزی",
    cta: "مشاهده مدل‌ها",
    href: "/product/hood-2",
    image: DRIVE.gi150,
  },
];

const quickCategories = [
  { name: "گاز رومیزی", href: "/category/hobs", image: DRIVE.gi152s },
  { name: "گاز مبله", href: "/category/hobs", image: DRIVE.gi150 },
  { name: "هود", href: "/category/hoods", image: DRIVE.hood },
  { name: "فر", href: "/category/ovens", image: DRIVE.f20promax },
  { name: "سینک", href: "/category/sinks", image: DRIVE.sink321 },
  { name: "گاز برقی", href: "/category/hobs", image: DRIVE.gi149s },
  { name: "ماکروویو", href: "/category/ovens", image: DRIVE.f43pro },
  { name: "شیرآلات", href: "/category/sinks", image: DRIVE.sinkArt321 },
  { name: "فر رومیزی", href: "/category/ovens", image: DRIVE.f50 },
  { name: "اکسسوری", href: "/offers", image: DRIVE.f51pro },
];

const achievements = [
  { title: "تاریخچه", image: achHistory, href: "/about" },
  { title: "سخن مدیر عامل", image: achCeo, href: "/about" },
  { title: "افتخارات", image: achAwards, href: "/about" },
  { title: "کاتالوگ محصولات", image: achCatalog, href: "/category/all" },
  { title: "فیلم‌های آموزشی", image: achVideos, href: "/about" },
  { title: "خدمات پس از فروش", image: achSupport, href: "/about#contact" },
];

export default function HomeShowcase() {
  const [hoodIdx, setHoodIdx] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const activeHood = hoodSlides[hoodIdx];

  return (
    <div className="bg-white">
      {/* 1. Light Spotlight Banner: محبوب‌ترین هود ایرانی */}
      <section className="container-samsung pt-8 sm:pt-10 md:pt-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-[var(--card-radius)] border border-line bg-[#eef3f1]">
            <div className="grid items-center md:grid-cols-[1.05fr_0.95fr]">
              <div className="order-2 flex flex-col items-start justify-center px-6 py-8 text-right sm:px-10 sm:py-12 md:order-1 md:px-14 md:py-16">
                <span className="mb-2 text-[11px] font-bold text-[#9b6a2f]">منتخب تجهیزات تهویه</span>
                <h2 className="font-display text-[clamp(24px,4vw,38px)] font-black leading-[1.25] text-[#1f2937]">
                  {activeHood.title}
                </h2>
                <p className="mt-2.5 max-w-[42ch] text-xs leading-7 text-grey-mid sm:text-sm">
                  {activeHood.subtitle}
                </p>
                <Link
                  to={activeHood.href}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-black/25 bg-white/80 px-5 py-2 text-xs font-bold text-black backdrop-blur transition-all hover:border-black hover:bg-black hover:text-white sm:text-sm"
                >
                  {activeHood.cta}
                  <ArrowRight width={15} height={15} className="rotate-180" />
                </Link>
              </div>

              <div className="relative order-1 aspect-[16/10] w-full overflow-hidden md:order-2 md:aspect-[4/3] md:h-full">
                <img
                  src={activeHood.image}
                  alt={activeHood.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Dots */}
            <div className="absolute bottom-3.5 left-4 z-10 flex items-center gap-1.5 sm:bottom-4 sm:left-6">
              {hoodSlides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setHoodIdx(i)}
                  aria-label={s.title}
                  aria-pressed={hoodIdx === i}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    hoodIdx === i ? "w-6 bg-[#1f2937]" : "w-2 bg-black/20 hover:bg-black/45"
                  )}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2. 10-Tile Product Category Grid (2 rows x 5 cols on desktop) */}
      <section aria-label="دسته‌بندی سریع محصولات" className="container-samsung py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {quickCategories.map((item, i) => (
            <Reveal key={item.name} delay={Math.min(i, 4) * 55}>
              <Link
                to={item.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-[#f4f4f4] transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_18px_40px_-20px_rgba(4,10,43,0.28)]"
              >
                <span className="px-3 pb-2 pt-3.5 text-center font-display text-sm font-bold text-[#111827] sm:text-base">
                  {item.name}
                </span>
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Deep Navy Spotlight Banner: محبوب‌ترین گاز رومیزی */}
      <section className="container-samsung pb-8 sm:pb-10 md:pb-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-[var(--card-radius)] bg-[#040b38] text-white">
            <div className="grid items-center md:grid-cols-[1.05fr_0.95fr]">
              <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[4/3] md:h-full">
                <img
                  src={DRIVE.gi152s}
                  alt="محبوب‌ترین گاز رومیزی"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040b38] via-transparent to-transparent md:bg-gradient-to-r md:from-[#040b38] md:via-[#040b38]/20 md:to-transparent"
                  aria-hidden
                />
              </div>

              <div className="flex flex-col items-start justify-center px-6 py-8 text-right sm:px-10 sm:py-12 md:px-14 md:py-16">
                <span className="mb-2 text-[11px] font-bold text-sky">پرفروش‌ترین سری Gi</span>
                <h2 className="font-display text-[clamp(24px,4vw,38px)] font-black leading-[1.25]">
                  محبوب‌ترین گاز رومیزی
                </h2>
                <p className="mt-2.5 max-w-[42ch] text-xs leading-7 text-white/75 sm:text-sm">
                  اجاق گازهای صفحه‌ای استیل و شیشه‌ای اخوان با طراحی مهندسی و خدمات پس از فروش معتبر.
                </p>
                <Link
                  to="/category/hobs"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-2 text-xs font-bold text-white transition-all hover:border-white hover:bg-white hover:text-[#040b38] sm:text-sm"
                >
                  بیشتر بدانید
                  <ArrowRight width={15} height={15} className="rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Our Achievements Carousel: دستاورد های ما */}
      <section aria-labelledby="achievements-title" className="container-samsung pb-10 pt-2 sm:pb-14">
        <Reveal>
          <h2 id="achievements-title" className="mb-5 font-display text-lg font-black text-[#111827] sm:text-xl">
            دستاورد های ما
          </h2>
        </Reveal>

        <div
          ref={railRef}
          className="no-scrollbar scroll-snap -mx-[var(--container-pad)] flex gap-3 overflow-x-auto px-[var(--container-pad)] pb-2 sm:gap-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-6"
        >
          {achievements.map((item, i) => (
            <Reveal key={item.title} delay={i * 60} className="w-[46%] shrink-0 snap-start sm:w-[32%] md:w-auto">
              <Link
                to={item.href}
                className="group block overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_16px_36px_-20px_rgba(4,10,43,0.3)]"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#f4f4f4]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="px-2 py-3 text-center font-display text-xs font-bold text-[#111827] sm:text-sm">
                  {item.title}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Mobile/Tablet carousel arrows */}
        <div className="mt-4 flex items-center justify-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => scrollRail(1)}
            aria-label="قبلی"
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-black transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            <ChevronRight width={16} height={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            aria-label="بعدی"
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-black transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            <ChevronLeft width={16} height={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
