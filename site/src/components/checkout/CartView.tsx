'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { IconArrow, IconClose } from '@/components/icons';
import { QtyStepper } from '@/components/product/QtyStepper';
import { availability, lineDispatch } from '@/lib/availability';
import type { ResolvedItem } from '@/lib/cart-resolve';
import { formatDispatch, formatPrice } from '@/lib/format';
import { imageSources } from '@/lib/images';
import type { Locale } from '@/lib/types';
import { lp } from '@/lib/url';
import { useCart } from '@/store/cart';
import { useRegion } from '@/store/prefs';
import { AdjustedNotice, CartSkeleton, EmptyCart, IntlCartNotice } from './CartStates';
import { FreeShippingBar, OrderSummary } from './OrderSummary';
import { useResolvedCart } from './useResolvedCart';

export function CartView() {
  const t = useTranslations('cart');
  const locale = useLocale() as Locale;
  const region = useRegion();
  const { hydrated, items, totals, adjustedNotice } = useResolvedCart();
  const count = items.reduce((n, i) => n + i.qty, 0);

  return (
    <div className="kap pt-10 lg:pt-16">
      <h1 className="flex items-baseline gap-4 text-[clamp(44px,7vw,92px)] leading-[0.9] font-extrabold tracking-[-0.05em] [animation:yuksel_0.9s_var(--ease-akis)_both]">
        {t('title')}
        {hydrated && count > 0 && (
          <span className="font-baslik text-[clamp(15px,1.6vw,18px)] font-bold tracking-normal text-murekkep-soluk">{t('count', { count })}</span>
        )}
      </h1>

      <div className="mt-10 lg:mt-14">
        {!hydrated ? (
          <CartSkeleton />
        ) : region === 'intl' ? (
          <IntlCartNotice />
        ) : items.length === 0 ? (
          <>
            {adjustedNotice && <AdjustedNotice />}
            <EmptyCart />
          </>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
            <div className="min-w-0">
              {adjustedNotice && <AdjustedNotice />}
              <ul className="border-t border-cizgi">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <CartLineRow key={item.product.id} item={item} locale={locale} />
                  ))}
                </AnimatePresence>
              </ul>
              <a href={lp(locale, '/koleksiyon/')} className="group mt-6 inline-flex items-center gap-2 font-baslik text-[15px] font-bold text-mor">
                <IconArrow className="size-4 rotate-180 transition-transform duration-200 group-hover:-translate-x-1" />
                {t('continue')}
              </a>
            </div>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <OrderSummary items={items} totals={totals}>
                <div className="mt-5">
                  <FreeShippingBar subtotal={totals.subtotal} />
                </div>
                <a href={lp(locale, '/odeme/')} className="kapsul kapsul-mor group mt-5 h-14 w-full text-[16px]">
                  {t('checkout')}
                  <IconArrow className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <p className="mt-3 text-center text-[13px] text-murekkep-soluk">{t('installments')}</p>
              </OrderSummary>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CartLineRow({ item, locale }: { item: ResolvedItem; locale: Locale }) {
  const t = useTranslations('cart');
  const tp = useTranslations('product');
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const { product, qty, split } = item;
  const a = availability(product);
  const max = a.kind === 'tukendi' ? 1 : a.maxQty;
  const img = imageSources(product.images[0]);
  const href = lp(locale, `/urun/${product.slug}/`);
  const status = split.madeToOrder > 0 && split.fromStock > 0
    ? tp('split', { fromStock: split.fromStock, mto: split.madeToOrder })
    : split.madeToOrder > 0
      ? tp('status.siparis')
      : tp('status.stokta');

  return (
    <motion.li
      layout
      data-testid="cart-line"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -60, transition: { duration: 0.3 } }}
      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
      className="flex gap-4 border-b border-cizgi py-6 sm:gap-6"
    >
      <a href={href} className="shrink-0 overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_1px_var(--color-cizgi)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...img} sizes="140px" alt={product.name} width={140} height={175} className="h-[125px] w-[100px] object-cover transition-transform duration-500 ease-akis hover:scale-105 sm:h-[175px] sm:w-[140px]" />
      </a>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <a href={href} className="font-baslik text-[16px] leading-snug font-bold tracking-[-0.01em] hover:text-mor sm:text-[18px]">
              {product.name}
            </a>
            <p className="mt-1 text-[13px] text-murekkep-soluk">{t('each', { price: formatPrice(product.price, locale) })}</p>
          </div>
          <button
            type="button"
            onClick={() => remove(product.id)}
            aria-label={t('remove', { name: product.name })}
            className="grid size-10 shrink-0 place-items-center rounded-full text-murekkep-soluk transition-[background-color,color,transform] duration-200 hover:rotate-90 hover:bg-white hover:text-murekkep"
          >
            <IconClose className="size-[18px]" />
          </button>
        </div>
        <p className="mt-2 flex flex-wrap items-center gap-x-1.5 text-[13px] font-medium text-murekkep-soluk">
          <span className={`size-1.5 rounded-full ${split.madeToOrder > 0 ? 'bg-mor-acik' : 'bg-lime-koyu'}`} />
          {status} · {formatDispatch(lineDispatch(product, qty), locale)}
        </p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
          <QtyStepper value={qty} max={max} onChange={(n) => setQty(product.id, n)} size="sm" label={`${tp('qty')}: ${product.name}`} />
          <span className="font-baslik text-[18px] font-bold tabular-nums">{formatPrice(product.price * qty, locale)}</span>
        </div>
      </div>
    </motion.li>
  );
}
