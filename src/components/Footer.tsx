import { Link } from "react-router-dom";
import { footerColumns, footerLegal } from "../data/content";
import { BRAND } from "../data/drive";
import { resolveLink } from "../lib/links";
import Logo from "./Logo";
import { FacebookIcon, InstagramIcon, XIcon } from "./Icons";
import Reveal from "./Reveal";

const socials = [
  { label: "Instagram", Icon: InstagramIcon, href: BRAND.instagram },
  { label: "Facebook", Icon: FacebookIcon, href: BRAND.facebook },
  { label: "X", Icon: XIcon, href: BRAND.x },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0d1528] text-white">
      <div className="container-samsung relative pb-6 pt-10 sm:pb-8 sm:pt-12 md:pt-14">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8 md:grid-cols-4 lg:grid-cols-[1.1fr_repeat(4,1fr)] xl:gap-10">
          <Reveal variant="right" className="col-span-2 md:col-span-4 lg:col-span-1">
            <Logo variant="light" className="h-[28px] w-[120px]" />
            <p className="mt-4 max-w-[32ch] text-sm leading-7 text-white/65">خانه اخوان؛ عامل اصلی فروش محصولات اخوان با مشاوره تخصصی و خدمات پس از فروش.</p>
            <div className="mt-5 flex gap-2">{socials.map(({ label, Icon, href }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-all hover:-translate-y-1 hover:bg-white hover:text-black"><Icon width={17} height={17} /></a>)}</div>
          </Reveal>
          {footerColumns.map((col, i) => <Reveal key={col.title} delay={i * 70} className="min-w-0"><h3 className="mb-3 text-xs font-bold text-white/55 sm:mb-4">{col.title}</h3><ul className="space-y-2.5">{col.links.map((l) => <li key={l}><Link to={resolveLink(l)} className="group relative inline-block text-[13px] leading-6 text-white/80 hover:text-sky sm:text-sm"><span className="relative">{l}<span className="absolute -bottom-0.5 right-0 h-px w-0 bg-sky transition-all group-hover:w-full" /></span></Link></li>)}</ul></Reveal>)}
        </div>
        <Reveal delay={300} className="mt-10 border-t border-white/10 pt-5 sm:mt-12"><div className="footer-legal-row flex flex-col gap-4 text-xs text-white/50 md:flex-row md:flex-wrap md:items-center md:justify-between"><p>© تمامی حقوق برای خانه اخوان محفوظ است.</p><ul className="flex flex-wrap gap-x-4 gap-y-2">{footerLegal.map((l) => <li key={l}><Link to="/about" className="hover:text-white">{l}</Link></li>)}</ul><a href={BRAND.url} target="_blank" rel="noopener noreferrer" className="font-bold text-white/80">akhavanhome.com</a></div></Reveal>
      </div>
    </footer>
  );
}
