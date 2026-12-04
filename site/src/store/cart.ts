import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { safeStorage } from '@/lib/safe-storage';
import type { CartLine } from '@/lib/types';

interface CartState {
  lines: CartLine[];
  add(id: string, qty?: number): void;
  setQty(id: string, qty: number): void;
  remove(id: string): void;
  clear(): void;
  /** Güncel ürün verisiyle uzlaştırılmış satırları yazar (bkz. resolveCart). */
  replace(lines: CartLine[]): void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (id, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.productId === id);
          if (existing) return { lines: s.lines.map((l) => (l.productId === id ? { ...l, qty: l.qty + qty } : l)) };
          return { lines: [...s.lines, { productId: id, qty }] };
        }),
      setQty: (id, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => l.productId !== id) : s.lines.map((l) => (l.productId === id ? { ...l, qty } : l)),
        })),
      remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.productId !== id) })),
      clear: () => set({ lines: [] }),
      replace: (lines) => set({ lines }),
    }),
    { name: 'heyseys-cart', storage: createJSONStorage(() => safeStorage) },
  ),
);
