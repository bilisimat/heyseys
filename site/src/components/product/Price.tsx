'use client';

import { useLocale } from 'next-intl';
import { formatPrice } from '@/lib/format';
import type { Locale, Product } from '@/lib/types';
import { useHydrated } from '@/lib/use-hydrated';
import { useRegion } from '@/store/prefs';

/** Yurt dışı modunda ve tarayıcı yüklenmeden önce hiçbir şey göstermez. */
export function Price({ product, className = '' }: { product: Product; className?: string }) {
  const locale = useLocale() as Locale;
  const hydrated = useHydrated();
  const region = useRegion();
  if (!hydrated || region === 'intl') return null;

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-2 animate-[belir_0.5s_ease_both] ${className}`}>
      <span className="font-baslik font-bold whitespace-nowrap tabular-nums">{formatPrice(product.price, locale)}</span>
      {product.compareAtPrice && (
        <s className="text-[0.86em] whitespace-nowrap text-murekkep-soluk decoration-seftali decoration-2">
          {formatPrice(product.compareAtPrice, locale)}
        </s>
      )}
    </span>
  );
}
