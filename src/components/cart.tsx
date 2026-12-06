"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = { productId: string; name: string; priceCents: number; unit: string; qty: number; isHoliday: boolean };

type Ctx = {
  lines: CartLine[];
  count: number;
  totalCents: number;
  add: (l: Omit<CartLine, "qty">, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<Ctx | null>(null);
const KEY = "rouland_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines]);

  const value = useMemo<Ctx>(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      totalCents: lines.reduce((s, l) => s + l.qty * l.priceCents, 0),
      add: (l, qty = 1) =>
        setLines((prev) => {
          const found = prev.find((p) => p.productId === l.productId);
          if (found) return prev.map((p) => (p.productId === l.productId ? { ...p, qty: p.qty + qty } : p));
          return [...prev, { ...l, qty }];
        }),
      setQty: (id, qty) =>
        setLines((prev) => (qty <= 0 ? prev.filter((p) => p.productId !== id) : prev.map((p) => (p.productId === id ? { ...p, qty } : p)))),
      clear: () => setLines([]),
    }),
    [lines],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart hors CartProvider");
  return ctx;
}
