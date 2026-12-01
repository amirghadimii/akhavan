import type { CSSProperties } from "react";
import { DRIVE } from "./drive";

export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;
export type NavColumn = { title: string; links: string[] };
export type NavItem = { label: string; href: string; columns?: NavColumn[] };

export const navItems: NavItem[] = [
  {
    label: "گاز رومیزی",
    href: "/category/hobs",
    columns: [
      { title: "دسته‌بندی محصولات", links: ["گاز استیل", "گاز شیشه‌ای", "گاز مبله-فردار"] },
      { title: "مدل‌های موجود", links: ["Gi149S", "Gi152S", "Gi149", "Gi150"] },
      { title: "راهنمای خرید", links: ["مشاوره تخصصی", "خدمات پس از فروش", "گارانتی اخوان"] },
    ],
  },
  {
    label: "فر توکار",
    href: "/category/ovens",
    columns: [
      { title: "مدل‌های برقی", links: ["F20 Pro Max", "F43 Pro Max", "F43 Pro", "F51 Pro Max", "F51 Pro", "F50"] },
      { title: "امکانات", links: ["برنامه‌های پخت", "فن خنک‌کننده", "قفل کودک"] },
      { title: "راهنمای خرید", links: ["مشاوره تخصصی", "خدمات پس از فروش"] },
    ],
  },
  {
    label: "هود آشپزخانه",
    href: "/category/hoods",
    columns: [
      { title: "انواع هود", links: ["هود مخفی", "هود مورب", "هود شومینه‌ای", "هود زیرکابینتی"] },
      { title: "امکانات", links: ["مکش قدرتمند", "پنل لمسی", "فیلتر قابل شستشو"] },
      { title: "خدمات", links: ["گارانتی ۲۴ ماهه", "مشاوره تخصصی"] },
    ],
  },
  {
    label: "سینک ظرفشویی",
    href: "/category/sinks",
    columns: [
      { title: "انواع سینک", links: ["سینک توکار", "سینک روکار", "سینک زیرکورینی"] },
      { title: "مدل‌های موجود", links: ["سینک ۳۲۱", "سینک Art 321"] },
      { title: "خدمات", links: ["گارانتی ۱۰ ساله", "مشاوره تخصصی"] },
    ],
  },
  { label: "پیشنهاد ویژه", href: "/offers" },
  { label: "درباره اخوان", href: "/about" },
  { label: "تماس با ما", href: "/about" },
];

export const trending = ["Gi149S", "F51 Pro Max", "سینک ۳۲۱", "هود اخوان", "F20 Pro Max"];

export type HeroTab = { id: string; lines: [string, string]; eyebrow: string; shop: string; href: string };
export const heroTabs: HeroTab[] = [
  { id: "hobs", lines: ["اخوان، نبض زندگی", "در تمام روز"], eyebrow: "تجهیزات آشپزخانه", shop: "گاز رومیزی", href: "/category/hobs" },
  { id: "ovens", lines: ["هنر پخت‌وپز", "با فر توکار اخوان"], eyebrow: "طراحی برای آشپزخانه‌ی شما", shop: "فر توکار", href: "/category/ovens" },
  { id: "sinks", lines: ["جزئیات ماندگار", "برای خانه‌ی شما"], eyebrow: "سینک و هود اخوان", shop: "سینک ظرفشویی", href: "/category/sinks" },
];

export const categories = [
  { id: "hobs", name: "گاز رومیزی", lineup: "گاز استیل، شیشه‌ای و مبله", href: "/category/hobs", featured: true },
  { id: "ovens", name: "فر توکار", lineup: "برنامه‌های متنوع پخت", href: "/category/ovens" },
  { id: "hoods", name: "هود آشپزخانه", lineup: "مکش قدرتمند و صدای کم", href: "/category/hoods" },
  { id: "sinks", name: "سینک ظرفشویی", lineup: "توکار، روکار و زیرکورینی", href: "/category/sinks" },
];

export const featuredProducts = [
  { id: "gi149s", chip: "پیشنهاد اخوان", name: "گاز رومیزی Gi149S", spec: "سری Gi، طراحی مدرن برای آشپزخانه", href: "/product/gi149s" },
  { id: "f51promax", chip: "سری Pro Max", name: "فر توکار F51 Pro Max", spec: "برنامه‌های پخت و پنل حرفه‌ای", href: "/product/oven-f51promax" },
  { id: "sink321", chip: "گارانتی ۱۰ ساله", name: "سینک توکار ۳۲۱", spec: "لگن عمیق و طراحی مهندسی", href: "/product/sink-321" },
  { id: "hood", chip: "هود اخوان", name: "هود آشپزخانه", spec: "موتور کم‌صدا و فیلتر قابل شستشو", href: "/product/hood-2" },
];

export const stories = [
  { id: "hobs", chip: "گاز رومیزی", title: "برای هر سبک آشپزخانه", text: "از گاز استیل تا شیشه‌ای؛ تنوع رنگ، جنس و سری‌های مختلف برای انتخابی متناسب با خانه‌ی شما.", href: "/category/hobs", image: DRIVE.gi149 },
  { id: "ovens", chip: "فر توکار", title: "دستیار حرفه‌ای آشپزها", text: "برنامه‌های متنوع پخت، فن خنک‌کننده، قفل کودک و پنل تنظیمات حرفه‌ای در فرهای توکار اخوان.", href: "/category/ovens", image: DRIVE.f43promax },
  { id: "sinks", chip: "سینک ظرفشویی", title: "زیبایی در جزئیات", text: "لگن‌های عمیق، طراحی مهندسی سینی و لوازم جانبی کاربردی با گارانتی ۱۰ ساله سینک اخوان.", href: "/category/sinks", image: DRIVE.sinkArt321 },
];

export const about = {
  eyebrow: "درباره اخوان",
  title: "اخوان، نبض زندگی در تمام روز",
  body: "گروه صنعتی اخوان نخستین تولیدکننده‌ی تخصصی تجهیزات آشپزخانه در کشور است؛ با دانش مهندسی، ماشین‌آلات مدرن و ایده‌های خلاقانه، تجهیزات توکار باکیفیت و محبوب تولید می‌کند.",
  cta: "آشنایی بیشتر با اخوان",
  href: "/about",
  chips: [
    { label: "تخصص", value: "تجهیزات توکار آشپزخانه" },
    { label: "محصولات", value: "گاز، فر، هود و سینک" },
    { label: "اخوان هوم", value: "عامل اصلی فروش محصولات" },
  ],
};

export const legalParagraphs = [
  "خانه اخوان عامل اصلی فروش محصولات اخوان است. قیمت و موجودی محصولات به‌دلیل تغییرات بازار پس از تماس کارشناسان فروش اعلام می‌شود.",
  "مشخصات نمایش‌داده‌شده بر اساس اطلاعات عمومی برند و فایل‌های تصویری پروژه است؛ برای مشخصات فنی دقیق هر مدل، کاتالوگ رسمی همان محصول ملاک است.",
];

export const legalBullets = [
  "ارسال سریع در تهران و شهرستان مطابق شرایط اعلام‌شده توسط فروشگاه.",
  "امکان پرداخت در محل در تهران پس از هماهنگی و دریافت کالا.",
  "شرایط مرجوعی کالا طبق ضوابط فروش و وضعیت محصول بررسی می‌شود.",
  "این نسخه یک دمو است؛ هیچ پرداخت یا سفارش واقعی انجام نمی‌شود.",
];

export const footerColumns = [
  { title: "محصولات", links: ["گاز رومیزی", "فر توکار", "هود آشپزخانه", "سینک ظرفشویی", "پیشنهاد ویژه"] },
  { title: "خدمات مشتریان", links: ["مشاوره تخصصی", "خدمات پس از فروش", "گارانتی اخوان", "پیگیری سفارش"] },
  { title: "اخوان هوم", links: ["درباره اخوان", "نمایندگی رسمی", "تماس با ما", "شعبه‌ها"] },
  { title: "راهنمای خرید", links: ["ارسال سریع", "پرداخت در محل", "ضمانت بازگشت", "قیمت و موجودی"] },
];

export const footerLegal = ["حریم خصوصی", "شرایط استفاده", "قوانین مرجوعی", "دسترسی‌پذیری"];
export const BRAND_MEDIA = { ...DRIVE, about: DRIVE.banner3, hero: DRIVE.banner2 };
