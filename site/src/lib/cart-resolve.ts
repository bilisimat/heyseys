import { availability, splitQty } from './availability';
import type { CartLine, Product } from './types';

export interface ResolvedItem {
  product: Product;
  qty: number;
  split: { fromStock: number; madeToOrder: number };
}
export interface CartAdjustment {
  productId: string;
  reason: 'removed' | 'soldout' | 'reduced';
}

// Kayıtlı sepeti güncel ürün verisiyle uzlaştırır: gizlenen/silinen/tükenen ürünleri çıkarır,
// satılabilir adedi aşan satırları indirir.
export function resolveCart(lines: CartLine[], all: Product[]): { items: ResolvedItem[]; adjusted: CartAdjustment[] } {
  const items: ResolvedItem[] = [];
  const adjusted: CartAdjustment[] = [];
  for (const line of lines) {
    const product = all.find((x) => x.id === line.productId && !x.hidden);
    if (!product) {
      adjusted.push({ productId: line.productId, reason: 'removed' });
      continue;
    }
    const a = availability(product);
    if (a.kind === 'tukendi') {
      adjusted.push({ productId: line.productId, reason: 'soldout' });
      continue;
    }
    const qty = Math.max(1, Math.min(line.qty, a.maxQty));
    if (qty !== line.qty) adjusted.push({ productId: line.productId, reason: 'reduced' });
    items.push({ product, qty, split: splitQty(product, qty) });
  }
  return { items, adjusted };
}
