'use client';

import { motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { FREE_SHIPPING_MIN } from '@/config/shop';
import type { ResolvedItem } from '@/lib/cart-resolve';
import { formatDispatch, formatPrice } from '@/lib/format';
import { PRODUCT_WIDTHS } from '@/lib/images';
import type { cartTotals } from '@/lib/pricing';
import type { Locale } from '@/lib/types';
import { url } from '@/lib/url';

type Totals = ReturnType<typeof cartTotals>;

export function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const t = useTranslations('cart');
  const locale = useLocale() as Locale;
  const ratio = Math.min(1, subtotal / FREE_SHIPPING_MIN);
  const done = ratio >= 1;
  return (
    <div className="rounded-[14px] bg-white p-4 shadow-[inset_0_0_0_1px_var(--color-cizgi)]">
      <p className="text-[13.5px] font-semibold">
        {done ? t('freeDone') : t('freeLeft', { amount: formatPrice(FREE_SHIPPING_MIN - subtotal, locale) })}
      </p>
      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-krem-koyu">
        <motion.div
          className={`h-full rounded-full ${done ? 'bg-lime' : 'bg-mor'}`}
          initial={false}
          animate={{ width: `${Math.max(4, ratio * 100)}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  );
}

export function OrderSummary({
  items,
  totals,
  showItems = false,
  children,
}: {
  items: ResolvedItem[];
  totals: Totals;
  showItems?: boolean;
  children?: ReactNode;
}) {
  const t = useTranslations('cart');
  const locale = useLocale() as Locale;
  const row = 'flex items-baseline justify-between gap-4 text-[15px]';

  return (
    <section data-testid="order-summary" aria-label={t('summary')} className="rounded-[22px] bg-white p-5 shadow-[0_0_0_1px_var(--color-cizgi),0_30px_60px_-40px_rgb(41_36_57/0.35)] sm:p-7">
      <h2 className="font-baslik text-[20px] font-bold tracking-[-0.02em]">{t('summary')}</h2>

      {showItems && (
        <ul className="mt-5 flex flex-col gap-3 border-b border-cizgi pb-5">
          {items.map(({ product, qty }) => (
            <li key={product.id} className="flex items-center gap-3">
              <span className="relative shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url(`${product.images[0]}-${PRODUCT_WIDTHS[0]}.jpg`)} alt="" width={56} height={56} className="size-14 rounded-[12px] object-cover" />
                <span className="absolute -top-1.5 -right-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-murekkep px-1 text-[11px] font-bold text-white">{qty}</span>
              </span>
              <span className="min-w-0 flex-1 truncate text-[14.5px] font-semibold">{product.name}</span>
              <span className="shrink-0 font-baslik text-[14.5px] font-bold tabular-nums">{formatPrice(product.price * qty, locale)}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="mt-5 flex flex-col gap-3">
        <div className={row}>
          <dt className="text-murekkep-soluk">{t('subtotal')}</dt>
          <dd data-testid="subtotal" className="font-semibold tabular-nums">
            {formatPrice(totals.subtotal, locale)}
          </dd>
        </div>
        <div className={row}>
          <dt className="text-murekkep-soluk">{t('shipping')}</dt>
          <dd data-testid="shipping" className={`font-semibold tabular-nums ${totals.shipping === 0 ? 'text-lime-koyu' : ''}`}>
            {totals.shipping === 0 ? t('free') : formatPrice(totals.shipping, locale)}
          </dd>
        </div>
        <div className={`${row} border-t border-cizgi pt-4`}>
          <dt className="font-baslik text-[17px] font-bold">{t('total')}</dt>
          <dd data-testid="total" className="font-baslik text-[24px] font-extrabold tracking-[-0.02em] tabular-nums">
            {formatPrice(totals.total, locale)}
          </dd>
        </div>
      </dl>

      <p data-testid="cart-dispatch" className="mt-4 flex items-center gap-2 rounded-[12px] bg-lavanta/70 px-3.5 py-2.5 text-[13.5px] font-semibold text-mor-koyu">
        <span className="size-2 shrink-0 rounded-full bg-mor" />
        {t('dispatch')}: {formatDispatch(totals.dispatch, locale)}
      </p>

      {children}
    </section>
  );
}
