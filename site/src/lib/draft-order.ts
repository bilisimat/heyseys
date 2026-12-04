import type { cartTotals } from './pricing';
import type { Dispatch, Product } from './types';

export interface DraftOrder {
  number: string;
  createdAt: string;
  items: { id: string; name: string; qty: number; price: number; image?: string }[];
  subtotal: number;
  shipping: number;
  total: number;
  dispatch: Dispatch;
}

type Totals = ReturnType<typeof cartTotals>;
const KEY = 'heyseys-last-order';

/** Taslak sipariş: hiçbir yere gönderilmez, yalnızca sonuç sayfası için oturumda tutulur. */
export function createDraftOrder(
  items: { product: Product; qty: number }[],
  totals: Totals,
  opts: { now?: Date; random?: () => number } = {},
): DraftOrder {
  const now = opts.now ?? new Date();
  const random = opts.random ?? Math.random;
  const digits = String(Math.floor(random() * 1_000_000)).padStart(6, '0');
  return {
    number: `HS-${digits}`,
    createdAt: now.toISOString(),
    items: items.map(({ product, qty }) => ({ id: product.id, name: product.name, qty, price: product.price, image: product.images[0] })),
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    total: totals.total,
    dispatch: totals.dispatch,
  };
}

type Store = Pick<Storage, 'getItem' | 'setItem'>;
const session = (): Store | undefined => {
  try {
    return globalThis.sessionStorage;
  } catch {
    return undefined;
  }
};

export function saveLastOrder(o: DraftOrder, store: Store | undefined = session()) {
  try {
    store?.setItem(KEY, JSON.stringify(o));
  } catch {
    /* depolama yoksa sonuç sayfası genel mesaj gösterir */
  }
}

export function readLastOrder(store: Store | undefined = session()): DraftOrder | null {
  try {
    const raw = store?.getItem(KEY);
    return raw ? (JSON.parse(raw) as DraftOrder) : null;
  } catch {
    return null;
  }
}
