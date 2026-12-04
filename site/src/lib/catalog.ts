import { availability } from './availability';
import { CATEGORY_ORDER, type Category, type Product } from './types';

// Veri katmanının tek kapısı. 2. aşamada Payload'a bağlanınca sadece bu modül değişir.

export function listProducts(all: Product[], category?: Category): Product[] {
  const visible = all.filter((p) => !p.hidden && (!category || p.category === category));
  const available = visible.filter((p) => availability(p).kind !== 'tukendi');
  const soldOut = visible.filter((p) => availability(p).kind === 'tukendi');
  return [...available, ...soldOut];
}

export function visibleCategories(all: Product[]): Category[] {
  const present = new Set(all.filter((p) => !p.hidden).map((p) => p.category));
  return CATEGORY_ORDER.filter((c) => present.has(c));
}

export function getProduct(all: Product[], slug: string): Product | undefined {
  return all.find((p) => p.slug === slug && !p.hidden);
}
