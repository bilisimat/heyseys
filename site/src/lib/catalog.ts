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

/** Ana sayfa seçkileri: tükenmemiş ürünler, kategoriler sırayla dolaşılarak (vitrin tek renge kaçmasın). */
export function homePicks(all: Product[], n: number): Product[] {
  const pools = CATEGORY_ORDER.map((c) => listProducts(all, c).filter((p) => availability(p).kind !== 'tukendi'));
  const out: Product[] = [];
  for (let round = 0; out.length < n && pools.some((pool) => pool.length > round); round++) {
    for (const pool of pools) if (pool[round] && out.length < n) out.push(pool[round]);
  }
  return out;
}
