import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PRODUCTS } from "../data/catalog";

export type CartLine = {
  productId: string;
  qty: number;
  color: string;
  storage?: string;
};

type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  savings: number;
  add: (line: CartLine) => void;
  remove: (i: number) => void;
  setQty: (i: number, qty: number) => void;
  clear: () => void;
  promo: string;
  promoApplied: boolean;
  applyPromo: (code: string) => boolean;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "akhavan-home-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);

  const add = useCallback((line: CartLine) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.productId === line.productId && l.color === line.color && l.storage === line.storage);
      if (i >= 0) {
        const copy = [...prev];
        copy[i] = { ...copy[i], qty: copy[i].qty + line.qty };
        return copy;
      }
      return [...prev, line];
    });
  }, []);

  const remove = useCallback((i: number) => setLines((prev) => prev.filter((_, idx) => idx !== i)), []);
  const setQty = useCallback((i: number, qty: number) => {
    setLines((prev) => prev.map((l, idx) => (idx === i ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l)));
  }, []);
  const clear = useCallback(() => {
    setLines([]);
    setPromoApplied(false);
    setPromo("");
  }, []);

  const { count, subtotal, savings } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    let savings = 0;
    lines.forEach((l) => {
      const p = PRODUCTS.find((x) => x.id === l.productId);
      if (!p) return;
      count += l.qty;
      subtotal += p.price * l.qty;
      if (p.oldPrice) savings += (p.oldPrice - p.price) * l.qty;
    });
    return { count, subtotal, savings };
  }, [lines]);

  const applyPromo = useCallback((code: string) => {
    const ok = code.trim().toUpperCase() === "AKHAVAN10";
    setPromoApplied(ok);
    setPromo(code.toUpperCase());
    return ok;
  }, []);

  const value: CartCtx = { lines, count, subtotal, savings, add, remove, setQty, clear, promo, promoApplied, applyPromo };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
