import { Link } from "react-router-dom";
import { stories } from "../data/content";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

export default function Stories() {
  return (
    <section id="stories" aria-labelledby="stories-title" className="bg-[#f2f0eb] py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container-samsung">
        <Reveal><div className="mb-7 md:mb-10"><p className="mb-2 text-[11px] font-bold text-[#9b6a2f] sm:text-xs">راهنمای انتخاب</p><h2 id="stories-title" className="text-display font-display font-black">برای خانه‌ای که دوست دارید</h2></div></Reveal>
        <div className="no-scrollbar scroll-snap -mx-[var(--container-pad)] flex gap-3 overflow-x-auto px-[var(--container-pad)] pb-2 sm:gap-5 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {stories.map((story, i) => (
            <Reveal key={story.id} delay={i * 100} className="w-[82%] shrink-0 snap-start xs:w-[72%] sm:w-[58%] md:w-auto">
              <Link to={story.href} className="@container group relative block aspect-[4/5] overflow-hidden rounded-[var(--card-radius)] bg-white card-hover">
                <img src={story.image} alt={story.title} loading="lazy" decoding="async" className="card-image absolute inset-0 h-full w-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-transparent to-transparent" aria-hidden />
                <span className="absolute right-[clamp(12px,4cqi,18px)] top-[clamp(12px,4cqi,18px)] rounded-full bg-black/60 px-[clamp(10px,3.5cqi,14px)] py-[clamp(4px,1.5cqi,6px)] text-[clamp(10px,3.2cqi,12px)] font-semibold text-white backdrop-blur">{story.chip}</span>
                <span className="absolute inset-x-0 bottom-0 p-[clamp(14px,5.5cqi,24px)] text-white">
                  <span className="block font-display text-[clamp(15px,6.2cqi,24px)] font-black leading-[1.35]">{story.title}</span>
                  <span className="mt-[clamp(4px,2cqi,8px)] block text-[clamp(11px,3.6cqi,14px)] leading-[1.65] text-white/75">{story.text}</span>
                  <span className="mt-[clamp(10px,3.5cqi,16px)] grid h-[clamp(32px,10cqi,40px)] w-[clamp(32px,10cqi,40px)] place-items-center rounded-full border border-white/40 transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black"><ArrowUpRight width={18} height={18} /></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
