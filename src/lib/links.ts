import { PRODUCTS } from "../data/catalog";

export const navRoutes: Record<string, string> = {
  "گاز رومیزی": "/category/hobs",
  "فر توکار": "/category/ovens",
  "هود آشپزخانه": "/category/hoods",
  "سینک ظرفشویی": "/category/sinks",
  "پیشنهاد ویژه": "/offers",
  "درباره اخوان": "/about",
  "تماس با ما": "/about",
};

const MODEL_ROUTES: [string, string][] = [
  ["gi149s", "/product/gi149s"],
  ["gi152s", "/product/gi152s"],
  ["f20", "/product/oven-f20promax"],
  ["f43 pro max", "/product/oven-f43promax"],
  ["f43promax", "/product/oven-f43promax"],
  ["f51 pro max", "/product/oven-f51promax"],
  ["f51promax", "/product/oven-f51promax"],
  ["f43", "/product/oven-f43pro"],
  ["f51", "/product/oven-f51pro"],
  ["f50", "/product/oven-f50"],
  ["gi149", "/product/hob-gi149"],
  ["gi150", "/product/hob-gi150"],
  ["art 321", "/product/sink-art321"],
  ["321", "/product/sink-321"],
];

/** Resolve navigation labels to an internal Akhavan Home route. */
export function resolveLink(label: string): string {
  const l = label.trim().toLowerCase();
  const exact = PRODUCTS.find((p) => p.name.toLowerCase() === l || p.name.toLowerCase().includes(l));
  if (exact && l.length > 3) return `/product/${exact.id}`;
  for (const [model, route] of MODEL_ROUTES) if (l.includes(model)) return route;

  if (l.includes("پیشنهاد") || l.includes("قیمت") || l.includes("ارسال") || l.includes("پرداخت") || l.includes("بازگشت")) return "/offers";
  if (l.includes("گاز") || l.includes("ونوس") || l.includes("اورانوس") || l.includes("گیتا")) return "/category/hobs";
  if (l.includes("فر ") || l.includes("برنامه") || l.includes("فن") || l.includes("قفل کودک")) return "/category/ovens";
  if (l.includes("هود") || l.includes("مکش") || l.includes("فیلتر") || l.includes("لمسی")) return "/category/hoods";
  if (l.includes("سینک") || l.includes("زیرکورینی")) return "/category/sinks";
  if (l.includes("تماس") || l.includes("درباره") || l.includes("نمایندگی") || l.includes("شعبه") || l.includes("خدمات") || l.includes("گارانتی") || l.includes("مشاوره") || l.includes("سفارش")) return "/about";
  return "/search?q=" + encodeURIComponent(label);
}
