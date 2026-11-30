import { Link } from "react-router-dom";
import { about } from "../data/content";
import { DRIVE } from "../data/drive";
import Reveal from "./Reveal";
import { ArrowRight } from "./Icons";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden bg-[#111b33] py-16 text-white sm:py-20 md:py-24">
      <img src={DRIVE.banner3} alt="" aria-hidden loading="lazy" decoding="async" className="kenburns absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-[#111b33]/75" aria-hidden />
      <div className="container-samsung relative z-10 grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
        <div>
          <Reveal variant="blur"><p className="mb-3 text-[11px] font-bold text-sky sm:text-xs">{about.eyebrow}</p></Reveal>
          <Reveal delay={80}><h2 id="about-title" className="font-display text-[clamp(34px,6vw,64px)] font-black leading-tight tracking-[-0.035em]">{about.title}</h2></Reveal>
          <Reveal delay={150}><p className="mt-4 max-w-[56ch] text-sm leading-8 text-white/75 sm:text-base">{about.body}</p></Reveal>
          <Reveal delay={220}><Link to={about.href} className="magnetic mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#111b33] transition-all hover:-translate-y-0.5 hover:bg-sky">{about.cta}<ArrowRight className="rotate-180" width={17} /></Link></Reveal>
        </div>
        <dl className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {about.chips.map((chip, i) => (
            <Reveal key={chip.label} delay={i * 90} variant="left">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-sky/40 hover:bg-white/15 sm:p-5">
                <dt className="text-[11px] font-bold text-sky">{chip.label}</dt>
                <dd className="mt-1.5 text-sm font-semibold leading-7">{chip.value}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
