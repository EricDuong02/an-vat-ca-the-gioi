import { useEffect, useMemo, useState } from "react";
import { COMBOS, PRODUCTS } from "../data/products";

export interface CartLine {
  /** 'product' = 1 san pham, 'combo' = 1 goi combo (gia combo, khong phai tong gia le) */
  type: "product" | "combo";
  id: number | string;
  qty: number;
}

export interface DetailedLine {
  key: string;
  name: string;
  unit: string;
  image: string;
  price: number;
  qty: number;
  type: "product" | "combo";
  id: number | string;
}

const STORAGE_KEY = "avctg-cart-v1";

function isValidLine(l: CartLine): boolean {
  if (l.qty <= 0) return false;
  if (l.type === "product") return PRODUCTS.some((p) => p.id === l.id);
  return COMBOS.some((c) => c.id === l.id);
}

function loadInitial(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: CartLine[] = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isValidLine) : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>(loadInitial);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const detailed: DetailedLine[] = useMemo(
    () =>
      lines
        .map((l): DetailedLine | null => {
          if (l.type === "product") {
            const p = PRODUCTS.find((x) => x.id === l.id);
            if (!p) return null;
            return {
              key: `product-${p.id}`,
              name: p.name,
              unit: p.unit,
              image: p.image,
              price: p.price,
              qty: l.qty,
              type: "product",
              id: p.id,
            };
          }
          const c = COMBOS.find((x) => x.id === l.id);
          if (!c) return null;
          const first = PRODUCTS.find((x) => x.id === c.productIds[0]);
          return {
            key: `combo-${c.id}`,
            name: c.name,
            unit: `${c.productIds.length} món`,
            image: first?.image ?? "",
            price: c.price,
            qty: l.qty,
            type: "combo",
            id: c.id,
          };
        })
        .filter((d): d is DetailedLine => d !== null),
    [lines],
  );

  const count = useMemo(() => lines.reduce((s, l) => s + l.qty, 0), [lines]);
  const subtotal = useMemo(
    () => detailed.reduce((s, d) => s + d.price * d.qty, 0),
    [detailed],
  );

  function add(type: "product" | "combo", id: number | string, qty = 1) {
    setLines((prev) => {
      const found = prev.find((l) => l.type === type && l.id === id);
      if (found)
        return prev.map((l) =>
          l.type === type && l.id === id ? { ...l, qty: l.qty + qty } : l,
        );
      return [...prev, { type, id, qty }];
    });
  }

  function setQty(type: "product" | "combo", id: number | string, qty: number) {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.type === type && l.id === id))
        : prev.map((l) =>
            l.type === type && l.id === id ? { ...l, qty } : l,
          ),
    );
  }

  function remove(type: "product" | "combo", id: number | string) {
    setLines((prev) => prev.filter((l) => !(l.type === type && l.id === id)));
  }

  function clear() {
    setLines([]);
  }

  return { lines: detailed, count, subtotal, add, setQty, remove, clear };
}

export type Cart = ReturnType<typeof useCart>;

/** Ma don hang demo: AVCTG-YYMMDD-XXXX (random). */
export function makeOrderCode(): string {
  const now = new Date();
  const stamp = `${String(now.getFullYear()).slice(2)}${String(
    now.getMonth() + 1,
  ).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AVCTG-${stamp}-${rand}`;
}

/** SDT Viet Nam: 10 so, bat dau bang 0. */
export function isValidVNPhone(phone: string): boolean {
  return /^0\d{9}$/.test(phone.replace(/[\s.]/g, ""));
}
