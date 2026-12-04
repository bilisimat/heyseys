'use client';

import { useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '@/data/products';
import { resolveCart } from '@/lib/cart-resolve';
import { cartTotals } from '@/lib/pricing';
import { useHydrated } from '@/lib/use-hydrated';
import { useCart } from '@/store/cart';

/**
 * Kayıtlı sepeti güncel ürün verisiyle uzlaştırır. Tükenen/gizlenen ürünler çıkarılır,
 * fazla adetler indirilir; sonuç depoya yazılır ve bir kez bildirim gösterilir.
 */
export function useResolvedCart() {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const replace = useCart((s) => s.replace);
  const [adjustedNotice, setAdjustedNotice] = useState(false);

  const resolved = useMemo(() => resolveCart(hydrated ? lines : [], PRODUCTS), [hydrated, lines]);
  const totals = useMemo(() => cartTotals(resolved.items), [resolved.items]);

  useEffect(() => {
    if (!hydrated || resolved.adjusted.length === 0) return;
    setAdjustedNotice(true);
    replace(resolved.items.map((i) => ({ productId: i.product.id, qty: i.qty })));
  }, [hydrated, resolved, replace]);

  return { hydrated, items: resolved.items, totals, adjustedNotice };
}
