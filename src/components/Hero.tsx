import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { DRIVE } from "../data/drive";
import { ArrowRight, ChevronLeft, ChevronRight, PauseIcon, PlayIcon } from "./Icons";
import { cn } from "../utils/cn";

const slides = [
  {
    image: DRIVE.gi149,
    eyebrow: "گاز رومیزی اخوان",
    title: "اخوان، نبض زندگی در تمام روز",
    text: "طراحی مدرن شیشه‌ای و استیل با راندمان حرارتی بالا و خدمات پس از فروش معتبر.",
    cta: "مشاهده و انتخاب مدل",
    href: "/category/hobs",
    moreHref: "/about",
    bg: "#0b0f19",
  },
  {
    image: DRIVE.f51promax,
    eyebrow: "فر توکار سری Pro Max",
    title: "هنر پخت‌وپز در خانه‌ی شما",
    text: "برنامه‌های متنوع پخت، پنل لمسی حرفه‌ای و هماهنگی کامل با آشپزخانه‌های مدرن.",
    cta: "مشاهده فرهای توکار",
    href: "/category/ovens",
    moreHref: "/offers",
    bg: "#111622",
  },
  {
    image: DRIVE.gi152s,
    eyebrow: "نمایندگی رسمی اخوان هوم",
    title: "انتخاب مطمئن با مشاوره تخصصی",
    text: "استعلام قیمت و موجودی روز، ارسال سریع در تهران و شهرستان با ضمانت اصالت.",
    cta: "مشاهده همه محصولات",
    href: "/category/all",
    moreHref: "/about",
    bg: "#0f141e",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [prevActive, setPrevActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);

  const goTo = useCallback((idx: number | ((curr: number) => number)) => {
    setActive((curr) => {
      const target = typeof idx === "function" ? idx(curr) : idx;
      if (target !== curr) setPrevActive(curr);
      return target;
    });
  }, []);

  const next = useCallback(() => goTo((a) => (a + 1) % slides.length), [goTo]);
  const prev = useCallback(() => goTo((a) => (a - 1 + slides.length) % slides.length), [goTo]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(next, 6000);
    return () => window.clearInterval(id);
  }, [paused, next]);

  return (
    <section
      id="hero"
      aria-roledescription="carousel"
      aria-label="محصولات منتخب خانه اخوان"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") next();
        if (e.key === "ArrowRight") prev();
        if (e.key === "Home") goTo(0);
        if (e.key === "End") goTo(slides.length - 1);
      }}
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) dx > 0 ? next() : prev();
        setTouchX(null);
      }}
      className="group/hero relative isolate overflow-hidden bg-[#0b0f19] text-white select-none outline-none"
    >
      {/* Stacked full-width slides (zero white seam, zero RTL offset) */}
      <div className="relative grid min-h-[520px] w-full overflow-hidden bg-[#0b0f19] sm:min-h-[560px] lg:h-[min(660px,calc(100svh-var(--header-h)))] lg:min-h-[540px]">
        {slides.map((slide, i) => {
          const isActive = i === active;
          const isPrev = i === prevActive && !isActive;
          const offset = isActive ? "0%" : isPrev ? "0%" : i > active ? "-100%" : "100%";
          return (
            <div
              key={slide.eyebrow}
              aria-hidden={!isActive}
              style={{
                backgroundColor: slide.bg,
                transform: `translate3d(${offset}, 0, 0)`,
              }}
              className={cn(
                "col-start-1 row-start-1 relative flex h-full w-full flex-col justify-end overflow-hidden will-change-transform lg:justify-center",
                isActive
                  ? "z-20 opacity-100 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : isPrev
                  ? "pointer-events-none z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              )}
            >
              {/* Media layer (top on mobile, seamless left 60% on desktop — zero column seam) */}
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:h-full lg:w-[60%]">
                <img
                  src={slide.image}
                  alt={slide.title}
                  draggable={false}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding={i === 0 ? "sync" : "async"}
                  fetchPriority={i === 0 ? "high" : "low"}
                  className={cn(
                    "h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                    isActive ? "scale-100" : "scale-105"
                  )}
                />
                <div
                  className="pointer-events-none absolute inset-0 lg:hidden"
                  style={{ background: `linear-gradient(to top, ${slide.bg}, transparent 60%)` }}
                  aria-hidden
                />
              </div>

              {/* Continuous desktop gradient overlay (eliminates any 1px seam) */}
              <div
                className="pointer-events-none absolute inset-0 hidden lg:block"
                style={{ background: `linear-gradient(to left, ${slide.bg} 38%, ${slide.bg}e6 47%, ${slide.bg}40 58%, transparent 72%)` }}
                aria-hidden
              />

              {/* Text column (Right side in RTL) */}
              <div className="relative z-10 flex flex-col justify-center px-5 pb-16 pt-6 text-right sm:px-10 md:px-14 lg:w-[48%] lg:pb-12 lg:pl-8 lg:pr-[max(48px,calc((100vw-var(--container-max))/2+var(--container-pad)))]">
                <p
                  key={isActive ? `eyebrow-${active}` : `eyebrow-idle-${i}`}
                  className={cn(
                    "mb-2.5 text-xs font-bold text-sky sm:text-sm",
                    isActive && "hero-rise"
                  )}
                  style={{ "--d": "60ms" } as CSSProperties}
                >
                  {slide.eyebrow}
                </p>

                <h1
                  key={isActive ? `title-${active}` : `title-idle-${i}`}
                  className={cn(
                    "font-display text-[clamp(28px,6.5vw,48px)] font-black leading-[1.2] tracking-[-0.02em] text-white",
                    isActive && "hero-rise"
                  )}
                  style={{ "--d": "140ms" } as CSSProperties}
                >
                  {slide.title}
                </h1>

                <p
                  key={isActive ? `text-${active}` : `text-idle-${i}`}
                  className={cn(
                    "mt-3.5 max-w-[46ch] text-[13px] leading-7 text-white/75 sm:text-[15px] sm:leading-8",
                    isActive && "hero-rise"
                  )}
                  style={{ "--d": "220ms" } as CSSProperties}
                >
                  {slide.text}
                </p>

                <div
                  key={isActive ? `cta-${active}` : `cta-idle-${i}`}
                  className={cn(
                    "mt-6 flex flex-wrap items-center gap-4 sm:mt-7",
                    isActive && "hero-rise"
                  )}
                  style={{ "--d": "300ms" } as CSSProperties}
                >
                  <Link
                    to={slide.href}
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-xs font-bold text-[#0b0f19] transition-all duration-300 hover:scale-[1.03] hover:bg-sky active:scale-95 sm:px-7 sm:text-sm"
                  >
                    {slide.cta}
                    <ArrowRight width={16} height={16} className="rotate-180" />
                  </Link>
                  <Link
                    to={slide.moreHref}
                    tabIndex={isActive ? 0 : -1}
                    className="border-b border-white/60 pb-0.5 text-xs font-semibold text-white transition-colors hover:border-white hover:text-sky sm:text-sm"
                  >
                    اطلاعات بیشتر
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Side Prev / Next arrows (Samsung US style) */}
      <button
        type="button"
        onClick={prev}
        aria-label="اسلاید قبلی"
        className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-black md:grid md:opacity-0 md:group-hover/hero:opacity-100"
      >
        <ChevronRight width={18} height={18} />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="اسلاید بعدی"
        className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-black md:grid md:opacity-0 md:group-hover/hero:opacity-100"
      >
        <ChevronLeft width={18} height={18} />
      </button>

      {/* Bottom centered pagination bars + Play/Pause */}
      <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-3 px-4 sm:bottom-5">
        <div role="tablist" aria-label="اسلایدهای هیرو" className="flex items-center gap-2">
          {slides.map((slide, i) => {
            const isActive = i === active;
            return (
              <button
                key={slide.eyebrow}
                role="tab"
                aria-selected={isActive}
                aria-label={slide.title}
                onClick={() => goTo(i)}
                className={cn(
                  "relative h-1.5 overflow-hidden rounded-full transition-all duration-500",
                  isActive ? "w-12 bg-white/30 sm:w-16" : "w-5 bg-white/35 hover:bg-white/60 sm:w-7"
                )}
              >
                {isActive && (
                  <span
                    key={`${active}-${paused}`}
                    className="tab-progress absolute inset-0 origin-right rounded-full bg-white"
                    style={{ animationDuration: "6s", animationPlayState: paused ? "paused" : "running" }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "پخش خودکار" : "توقف پخش خودکار"}
          className="grid h-7 w-7 place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
        >
          {paused ? <PlayIcon width={12} height={12} /> : <PauseIcon width={12} height={12} />}
        </button>
      </div>
    </section>
  );
}
