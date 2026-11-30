import { DRIVE } from "./drive";

export type Kind = "hob" | "oven" | "sink" | "hood";
export type Color = { name: string; hex: string };
export type Product = {
  id: string;
  name: string;
  category: string;
  sub: string;
  price: number; // 0 = price on request; Drive supplied no pricing data
  oldPrice?: number;
  tagline: string;
  kind: Kind;
  badge?: string;
  colors: Color[];
  storage?: string[];
  rating: number;
  reviews: number;
  feature?: boolean;
  images: string[];
  highlights: { title: string; text: string }[];
  specs: { label: string; value: string }[];
};

const HOB_COLORS: Color[] = [
  { name: "شیشه مشکی", hex: "#17191d" },
  { name: "شیشه سفید", hex: "#eeeeeb" },
  { name: "استیل", hex: "#b9bdc2" },
];
const OVEN_COLORS: Color[] = [
  { name: "مشکی", hex: "#1c1d20" },
  { name: "استیل", hex: "#b8bcc1" },
  { name: "سفید", hex: "#ededeb" },
];
const STEEL: Color[] = [{ name: "استیل", hex: "#b8bdc2" }];
const HOOD_COLORS: Color[] = [
  { name: "استیل", hex: "#b8bdc2" },
  { name: "مشکی", hex: "#1c1d20" },
];

const HIGHLIGHTS: Record<Kind, { title: string; text: string }[]> = {
  hob: [
    { title: "تنوع برای هر آشپزخانه", text: "گازهای صفحه‌ای اخوان در مدل‌های استیل، شیشه‌ای و مبله با تنوع رنگ و جنس عرضه می‌شوند." },
    { title: "سری‌های متنوع", text: "سری‌های ونوس، اورانوس، گیتا، Z و HE با قطعات ایرانی یا ایتالیایی، متناسب با سلیقه‌های مختلف." },
    { title: "خدمات اخوان", text: "خرید از عامل اصلی فروش همراه با مشاوره، خدمات پس از فروش و شرایط ارسال اخوان هوم." },
  ],
  oven: [
    { title: "دستیار حرفه‌ای پخت‌وپز", text: "برنامه‌های متنوع پخت برای آماده‌کردن غذاهای مختلف در آشپزخانه‌ی مدرن یا کلاسیک." },
    { title: "طراحی کاربردی", text: "فن داکتی و خنک‌کننده، قفل کودک، سیستم یخ‌زدایی و ریل و شلف تلسکوپی در مدل‌های سازگار." },
    { title: "پنل حرفه‌ای", text: "پنل تنظیمات حرفه‌ای و مصرف بهینه از ویژگی‌های معرفی‌شده‌ی فرهای توکار اخوان است." },
  ],
  sink: [
    { title: "لگن عمیق و مهندسی‌شده", text: "طراحی مهندسی سینی و لگن‌ها برای استفاده‌ی راحت‌تر در فضای آشپزخانه." },
    { title: "ورق مقاوم", text: "ضخامت ورق بالا و مقاومت مناسب در برابر شرایط محیطی، همراه با اکسسری‌های کاربردی." },
    { title: "گارانتی ۱۰ ساله", text: "سینک‌های اخوان با گارانتی ۱۰ ساله و خدمات پس از فروش عرضه می‌شوند." },
  ],
  hood: [
    { title: "مکش قدرتمند", text: "مکش تا ۷۰۰ مترمکعب در مدل‌های معرفی‌شده برای تهویه‌ی مناسب فضای آشپزخانه." },
    { title: "موتور کم‌صدا", text: "موتور فلزی با صدای کم و امکان کنترل از طریق پنل لمسی و ریموت در مدل‌های سازگار." },
    { title: "نگهداری آسان", text: "فیلترهای آلومینیومی چندلایه‌ی قابل‌شستشو و روشنایی SMD با نور بیشتر؛ گارانتی ۲۴ ماهه." },
  ],
};

const SPEC_BASE: Record<Kind, { label: string; value: string }[]> = {
  hob: [
    { label: "برند", value: "اخوان" },
    { label: "گروه محصول", value: "گاز صفحه‌ای / رومیزی" },
    { label: "جنس بدنه", value: "بسته به مدل: استیل یا شیشه" },
    { label: "سری‌های برند", value: "ونوس، اورانوس، گیتا، Z و HE" },
    { label: "خدمات", value: "گارانتی و خدمات پس از فروش اخوان" },
    { label: "مشخصات فنی مدل", value: "طبق کاتالوگ رسمی محصول" },
  ],
  oven: [
    { label: "برند", value: "اخوان" },
    { label: "گروه محصول", value: "فر توکار" },
    { label: "رنگ‌بندی برند", value: "استیل، شیشه مشکی، سفید، دودی و آیینه‌ای" },
    { label: "امکانات برند", value: "برنامه‌های پخت، فن خنک‌کننده، قفل کودک" },
    { label: "نصب", value: "توکار؛ بررسی ابعاد پیش از خرید" },
    { label: "مشخصات فنی مدل", value: "طبق کاتالوگ رسمی محصول" },
  ],
  sink: [
    { label: "برند", value: "اخوان" },
    { label: "گروه محصول", value: "سینک ظرفشویی" },
    { label: "جنس", value: "استیل" },
    { label: "طراحی", value: "لگن عمیق و سینی مهندسی‌شده" },
    { label: "گارانتی", value: "۱۰ ساله" },
    { label: "مشخصات فنی مدل", value: "طبق کاتالوگ رسمی محصول" },
  ],
  hood: [
    { label: "برند", value: "اخوان" },
    { label: "گروه محصول", value: "هود آشپزخانه" },
    { label: "مکش", value: "تا ۷۰۰ مترمکعب در مدل‌های سازگار" },
    { label: "فیلتر", value: "آلومینیومی چندلایه قابل‌شستشو" },
    { label: "روشنایی", value: "SMD" },
    { label: "گارانتی", value: "۲۴ ماهه" },
  ],
};

type Input = Omit<Product, "images" | "highlights" | "specs" | "rating" | "reviews" | "colors"> & {
  image: string;
  colors?: Color[];
};

const items: Input[] = [
  { id: "gi149s", name: "گاز رومیزی Gi149S اخوان", category: "hobs", sub: "گاز رومیزی", price: 0, tagline: "سری Gi با طراحی متناسب با آشپزخانه‌ی مدرن", kind: "hob", badge: "پیشنهاد ویژه", colors: HOB_COLORS, feature: true, image: DRIVE.gi149s },
  { id: "gi152s", name: "گاز رومیزی Gi152S اخوان", category: "hobs", sub: "گاز رومیزی", price: 0, tagline: "ترکیب کارایی، تنوع و طراحی اخوان", kind: "hob", colors: HOB_COLORS, image: DRIVE.gi152s },
  { id: "sink-321", name: "سینک توکار ۳۲۱ اخوان", category: "sinks", sub: "سینک توکار", price: 0, tagline: "لگن عمیق با طراحی مهندسی و گارانتی ۱۰ ساله", kind: "sink", badge: "گارانتی ۱۰ ساله", colors: STEEL, feature: true, image: DRIVE.sink321 },
  { id: "sink-art321", name: "سینک توکار Art 321 اخوان", category: "sinks", sub: "سینک توکار", price: 0, tagline: "طراحی متفاوت برای جزئیات زیباتر آشپزخانه", kind: "sink", colors: STEEL, image: DRIVE.sinkArt321 },
  { id: "oven-f20promax", name: "فر توکار F20 Pro Max اخوان", category: "ovens", sub: "فر برقی", price: 0, tagline: "برنامه‌های متنوع پخت در سری Pro Max", kind: "oven", badge: "سری Pro Max", colors: OVEN_COLORS, feature: true, image: DRIVE.f20promax },
  { id: "oven-f43promax", name: "فر توکار F43 Pro Max اخوان", category: "ovens", sub: "فر برقی", price: 0, tagline: "پنل حرفه‌ای و امکانات پیشرفته‌ی پخت", kind: "oven", colors: OVEN_COLORS, image: DRIVE.f43promax },
  { id: "oven-f43pro", name: "فر توکار F43 Pro اخوان", category: "ovens", sub: "فر برقی", price: 0, tagline: "انتخابی کاربردی برای پخت‌وپز روزانه", kind: "oven", colors: OVEN_COLORS, image: DRIVE.f43pro },
  { id: "oven-f50", name: "فر توکار F50 اخوان", category: "ovens", sub: "فر توکار", price: 0, tagline: "کیفیت ساخت اخوان برای آشپزخانه‌ی شما", kind: "oven", colors: OVEN_COLORS, image: DRIVE.f50 },
  { id: "oven-f51promax", name: "فر توکار F51 Pro Max اخوان", category: "ovens", sub: "فر برقی", price: 0, tagline: "امکانات حرفه‌ای در طراحی امروزی", kind: "oven", badge: "سری Pro Max", colors: OVEN_COLORS, feature: true, image: DRIVE.f51promax },
  { id: "oven-f51pro", name: "فر توکار F51 Pro اخوان", category: "ovens", sub: "فر برقی", price: 0, tagline: "عملکرد حرفه‌ای با طراحی یکپارچه", kind: "oven", colors: OVEN_COLORS, image: DRIVE.f51pro },
  { id: "hob-gi149", name: "گاز رومیزی Gi149 اخوان", category: "hobs", sub: "گاز رومیزی", price: 0, tagline: "سری Gi برای تجربه‌ای متفاوت از پخت‌وپز", kind: "hob", colors: HOB_COLORS, image: DRIVE.gi149 },
  { id: "hob-gi150", name: "گاز رومیزی Gi150 اخوان", category: "hobs", sub: "گاز رومیزی", price: 0, tagline: "تنوع رنگ و جنس در سری محبوب Gi", kind: "hob", colors: HOB_COLORS, image: DRIVE.gi150 },
  { id: "hood-2", name: "هود آشپزخانه اخوان", category: "hoods", sub: "هود آشپزخانه", price: 0, tagline: "تهویه‌ی قدرتمند با موتور کم‌صدا", kind: "hood", badge: "گارانتی ۲۴ ماهه", colors: HOOD_COLORS, feature: true, image: DRIVE.hood },
];

export const PRODUCTS: Product[] = items.map(({ image, ...p }) => ({
  ...p,
  colors: p.colors ?? STEEL,
  rating: 0,
  reviews: 0,
  images: [image],
  highlights: HIGHLIGHTS[p.kind],
  specs: [{ label: "مدل", value: p.name.replace(" اخوان", "") }, ...SPEC_BASE[p.kind]],
}));

export type Category = { slug: string; name: string; short: string; description: string; image: string; subcategories: string[] };
const subs = (slug: string) => Array.from(new Set(PRODUCTS.filter((p) => p.category === slug).map((p) => p.sub)));

export const CATEGORIES: Category[] = [
  { slug: "hobs", name: "گاز رومیزی", short: "گاز استیل، شیشه‌ای و مبله", description: "انواع گاز صفحه‌ای اخوان با تنوع رنگ، جنس و سری برای آشپزخانه‌ی شما.", image: DRIVE.gi149, subcategories: subs("hobs") },
  { slug: "ovens", name: "فر توکار", short: "برنامه‌های متنوع پخت", description: "فرهای توکار اخوان؛ دستیار حرفه‌ای پخت‌وپز با امکانات کاربردی و طراحی متنوع.", image: DRIVE.f43promax, subcategories: subs("ovens") },
  { slug: "hoods", name: "هود آشپزخانه", short: "مکش قدرتمند و صدای کم", description: "هودهای اخوان با موتور کم‌صدا، فیلتر قابل‌شستشو و طراحی متناسب با کابینت.", image: DRIVE.hood, subcategories: subs("hoods") },
  { slug: "sinks", name: "سینک ظرفشویی", short: "توکار، روکار و زیرکورینی", description: "سینک‌های اخوان با لگن عمیق، طراحی مهندسی و گارانتی ۱۰ ساله.", image: DRIVE.sink321, subcategories: subs("sinks") },
];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const productsOf = (slug: string) => PRODUCTS.filter((p) => p.category === slug);
export const featured = PRODUCTS.filter((p) => p.feature);
export const related = (p: Product, n = 4) =>
  PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id)
    .concat(PRODUCTS.filter((x) => x.category !== p.category))
    .slice(0, n);
export const DEALS = PRODUCTS.filter((p) => p.badge || p.feature);
export const money = (n: number) => (n > 0 ? `${new Intl.NumberFormat("fa-IR").format(n)} تومان` : "استعلام قیمت");
export const trendingQueries = ["Gi149S", "F51 Pro Max", "سینک ۳۲۱", "هود اخوان", "F20 Pro Max"];
