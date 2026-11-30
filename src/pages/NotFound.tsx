import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/catalog";

export default function NotFound() {
  return (
    <div className="container-samsung flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-display text-[clamp(64px,16vw,120px)] font-black leading-none text-[#9b6a2f]">۴۰۴</p>
      <h1 className="mt-3 font-display text-2xl font-black sm:text-3xl">این صفحه پیدا نشد</h1>
      <p className="mt-2 max-w-[44ch] text-sm leading-7 text-grey-mid">آدرس موردنظر تغییر کرده یا وجود ندارد. از پیوندهای زیر برای ادامه استفاده کنید.</p>
      <div className="mt-6 flex max-w-[760px] flex-wrap justify-center gap-2"><Link to="/" className="rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white">صفحه اصلی</Link>{CATEGORIES.map((c) => <Link key={c.slug} to={`/category/${c.slug}`} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-black">{c.name}</Link>)}</div>
    </div>
  );
}
