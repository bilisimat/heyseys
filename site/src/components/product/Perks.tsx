'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Daisy } from '@/components/icons';
import { FREE_SHIPPING_MIN } from '@/config/shop';
import { formatPrice } from '@/lib/format';
import type { Locale } from '@/lib/types';
import { useRegion } from '@/store/prefs';

export function Perks() {
  const t = useTranslations('product.perks');
  const locale = useLocale() as Locale;
  const region = useRegion();
  const items = [
    ...(region === 'tr' ? [t('shipping', { amount: formatPrice(FREE_SHIPPING_MIN, locale) }), t('returns')] : []),
    t('handmade'),
  ];
  return (
    <ul className="mt-8 grid gap-2.5 rounded-[18px] bg-krem-koyu/70 p-4 sm:p-5">
      {items.map((x) => (
        <li key={x} className="flex items-center gap-3 text-[14px] font-medium">
          <Daisy className="size-[18px] shrink-0" petal="var(--color-mor-acik)" />
          {x}
        </li>
      ))}
    </ul>
  );
}
