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
  const needsFix = hydrated && resolved.adjusted.length > 0;

  // Bildirim bayrağı render sırasında türetilir (efekt içinde setState yerine);
  // depoya yazma ise dış sistemle eşitleme olduğu için efektte kalır.
  if (needsFix && !adjustedNotice) setAdjustedNotice(true);

  useEffect(() => {
    if (needsFix) replace(resolved.items.map((i) => ({ productId: i.product.id, qty: i.qty })));
  }, [needsFix, resolved.items, replace]);

  return { hydrated, items: resolved.items, totals, adjustedNotice };
}
