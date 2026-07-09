import { create } from "zustand";
import { products, type Product } from "../data/mock";

export type CartLine = { slug: string; qty: number };

type CartState = {
  lines: CartLine[];
  open: boolean;
  add: (slug: string, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
};

export const useCart = create<CartState>((set) => ({
  lines: [],
  open: false,
  add: (slug, qty = 1) =>
    set((s) => {
      const existing = s.lines.find((l) => l.slug === slug);
      const lines = existing
        ? s.lines.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l))
        : [...s.lines, { slug, qty }];
      return { lines, open: true };
    }),
  remove: (slug) => set((s) => ({ lines: s.lines.filter((l) => l.slug !== slug) })),
  setQty: (slug, qty) =>
    set((s) => ({
      lines:
        qty <= 0
          ? s.lines.filter((l) => l.slug !== slug)
          : s.lines.map((l) => (l.slug === slug ? { ...l, qty } : l)),
    })),
  clear: () => set({ lines: [] }),
  setOpen: (open) => set({ open }),
}));

export function cartProducts(lines: CartLine[]): Array<{ product: Product; qty: number }> {
  return lines
    .map((l) => ({ product: products.find((p) => p.slug === l.slug)!, qty: l.qty }))
    .filter((x) => x.product);
}

export function cartTotal(lines: CartLine[]) {
  return cartProducts(lines).reduce((sum, { product, qty }) => sum + product.price * qty, 0);
}
