"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { CartLine, lineKey, resolveLine } from "@/lib/commerce";

type Cart = {
  lines: CartLine[];
  ready: boolean;
  count: number;
  add: (line: CartLine) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};
const CartContext = createContext<Cart | null>(null);
const KEY = "vt-cart-v2";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setLines((JSON.parse(raw) as CartLine[]).filter((l) => resolveLine(l))); } catch { /* an empty cart is fine */ }
    setReady(true);
    const sync = (e: StorageEvent) => { if (e.key === KEY) { try { setLines(e.newValue ? JSON.parse(e.newValue) : []); } catch { /* ignore */ } } };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const commit = useCallback((next: CartLine[]) => { setLines(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ } }, []);
  const value = useMemo<Cart>(() => ({
    lines, ready, count: lines.reduce((n, l) => n + l.qty, 0),
    add: (line) => { const k = lineKey(line); commit(lines.some((l) => lineKey(l) === k) ? lines.map((l) => (lineKey(l) === k ? { ...l, qty: Math.min(l.qty + line.qty, 10) } : l)) : [...lines, line]); },
    setQty: (key, qty) => commit(lines.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(Math.max(qty, 1), 10) } : l))),
    remove: (key) => commit(lines.filter((l) => lineKey(l) !== key)),
    clear: () => commit([]),
  }), [lines, ready, commit]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
