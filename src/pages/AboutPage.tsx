import { Link } from "react-router-dom";
import { DRIVE } from "../data/drive";
import { CATEGORIES } from "../data/catalog";
import Reveal from "../components/Reveal";
import { ArrowRight, CheckIcon, ReturnIcon, ShieldIcon, TruckIcon } from "../components/Icons";

const services = [
  { title: "ارسال سریع", text: "تهران ۳ ساعت و شهرستان ۲ روز، مطابق هماهنگی فروش.", Icon: TruckIcon },
  { title: "تحویل سریع در تهران", text: "تحویل ۳ ساعته در تهران و ارسال به سایر شهرها.", Icon: CheckIcon },
  { title: "ضمانت بازگشت", text: "بررسی شرایط مرجوعی کالا طبق ضوابط فروشگاه.", Icon: ReturnIcon },
  { title: "پرداخت در محل", text: "امکان پرداخت پس از دریافت کالا در تهران.", Icon: ShieldIcon },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-clip bg-white">
      <section className="relative isolate overflow-hidden bg-[#111b33] text-white">
        <img src={DRIVE.banner2} alt="" aria-hidden className="kenburns absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#111b33]/50 to-[#111b33]/95" aria-hidden />
        <div className="container-samsung relative py-14 sm:py-16 md:py-24">
          <Reveal variant="blur"><p className="text-xs font-bold text-sky">درباره گروه صنعتی اخوان</p></Reveal>
          <Reveal delay={80}><h1 className="mt-3 max-w-[16ch] font-display text-[clamp(36px,7vw,68px)] font-black leading-[1.15] tracking-[-0.035em]">اخوان، نبض زندگی در تمام روز</h1></Reveal>
          <Reveal delay={150}><p className="mt-5 max-w-[58ch] text-sm leading-8 text-white/80 sm:text-base md:text-lg">گروه صنعتی اخوان نخستین تولیدکننده‌ی تخصصی تجهیزات آشپزخانه در کشور است؛ تولیدی که با دانش مهندسین، ماشین‌آلات مدرن و ایده‌های خلاقانه شکل گرفته است.</p></Reveal>
          <Reveal delay={230}><Link to="/category/all" className="magnetic mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#111b33] hover:bg-sky">مشاهده محصولات <ArrowRight width={17} className="rotate-180" /></Link></Reveal>
        </div>
      </section>

      <section className="container-samsung py-12 md:py-16 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal variant="right">
            <p className="text-xs font-bold text-[#9b6a2f]">تجهیزات آشپزخانه اخوان</p>
            <h2 className="mt-2 font-display text-[clamp(28px,5vw,44px)] font-black leading-tight tracking-[-0.03em]">کیفیت و تنوع، برای هر سبک آشپزخانه</h2>
            <p className="mt-4 text-sm leading-8 text-grey-mid sm:text-base">اخوان انواع اجاق گاز، هود آشپزخانه، سینک ظرفشویی و فر توکار را با تنوع گسترده ارائه می‌کند. گازهای صفحه‌ای در مدل‌های استیل، شیشه‌ای و مبله و فرها با برنامه‌های متنوع پخت تولید می‌شوند.</p>
            <p className="mt-3 text-sm leading-8 text-grey-mid sm:text-base">خانه اخوان به‌عنوان عامل اصلی فروش، محصولات را با مشاوره تخصصی، خدمات پس از فروش و شرایط ارسال به مشتریان ارائه می‌کند.</p>
          </Reveal>
          <Reveal variant="left"><div className="overflow-hidden rounded-3xl bg-[#f0eee8]"><img src={DRIVE.banner3} alt="تجهیزات آشپزخانه اخوان" className="aspect-[4/3] w-full object-cover" /></div></Reveal>
        </div>
      </section>

      <section className="bg-[#f3f1ec] py-12 md:py-16">
        <div className="container-samsung">
          <Reveal><h2 className="font-display text-2xl font-black sm:text-3xl">ویژگی‌های اخوان هوم</h2><p className="mt-2 text-sm text-grey-mid">خدماتی که خرید را ساده‌تر و مطمئن‌تر می‌کند.</p></Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ title, text, Icon }, i) => (
              <Reveal key={title} delay={i * 80}><div className="h-full rounded-2xl bg-white p-5"><Icon width={24} height={24} className="text-[#9b6a2f]" /><h3 className="mt-4 font-display text-lg font-bold">{title}</h3><p className="mt-1.5 text-xs leading-7 text-grey-mid sm:text-sm">{text}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-samsung py-12 md:py-16 lg:py-20">
        <Reveal><h2 className="font-display text-2xl font-black sm:text-3xl">محصولات اخوان</h2><p className="mt-2 text-sm text-grey-mid">برای مشاهده مدل‌ها و استعلام قیمت روز، دسته‌ی موردنظر را انتخاب کنید.</p></Reveal>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.slug} delay={i * 80}><Link to={`/category/${cat.slug}`} className="group block overflow-hidden rounded-2xl bg-[#f0eee8]"><div className="aspect-[4/3]"><img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div><div className="p-4"><h3 className="font-display text-lg font-bold">{cat.name}</h3><p className="mt-1 text-xs text-grey-mid">{cat.short}</p></div></Link></Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="container-samsung pb-14 md:pb-20">
        <Reveal><div className="rounded-3xl bg-[#111b33] p-6 text-white sm:p-8 md:p-10"><h2 className="font-display text-2xl font-black sm:text-3xl">برای انتخاب مدل مناسب راهنمایی لازم دارید؟</h2><p className="mt-2 max-w-[54ch] text-sm leading-7 text-white/70">قیمت و موجودی محصولات روزانه است؛ پیش از ثبت درخواست، مدل و شرایط ارسال را با کارشناسان فروش بررسی کنید.</p><div className="mt-5 flex flex-wrap gap-3"><a href="https://akhavanhome.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-bold text-[#111b33]">مراجعه به اخوان هوم</a><Link to="/category/all" className="inline-flex h-11 items-center rounded-full border border-white/30 px-5 text-sm font-bold">انتخاب محصول</Link></div></div></Reveal>
      </section>
    </div>
  );
}
