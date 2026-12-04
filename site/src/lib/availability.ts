import { MAX_MTO_QTY } from '@/config/shop';
import type { Availability, Dispatch, Product } from './types';

export function availability(p: Product): Availability {
  if (p.soldOutManual) return { kind: 'tukendi' };
  if (p.stock > 0) return { kind: 'stokta', maxQty: p.madeToOrder ? MAX_MTO_QTY : p.stock };
  if (p.madeToOrder) return { kind: 'siparis', maxQty: MAX_MTO_QTY, prepDays: p.prepDays };
  return { kind: 'tukendi' };
}

export function splitQty(p: Product, qty: number): { fromStock: number; madeToOrder: number } {
  const fromStock = Math.max(0, Math.min(qty, p.stock));
  const rest = qty - fromStock;
  return { fromStock, madeToOrder: p.madeToOrder ? Math.min(rest, MAX_MTO_QTY) : 0 };
}

export function lineDispatch(p: Product, qty: number): Dispatch {
  return splitQty(p, qty).madeToOrder > 0 ? { kind: 'mto', days: p.prepDays } : { kind: 'stock' };
}

export function longestDispatch(ds: Dispatch[]): Dispatch {
  let longest: Dispatch = { kind: 'stock' };
  for (const d of ds) {
    if (d.kind === 'mto' && (longest.kind === 'stock' || d.days > longest.days)) longest = d;
  }
  return longest;
}
