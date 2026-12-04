'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useSyncExternalStore } from 'react';
import { Daisy, IconArrow } from '@/components/icons';
import { readLastOrder, type DraftOrder } from '@/lib/draft-order';
import { formatDispatch, formatPrice } from '@/lib/format';
import { PRODUCT_WIDTHS } from '@/lib/images';
import type { Locale } from '@/lib/types';
import { lp, url } from '@/lib/url';

const noop = () => () => {};
let cached: { raw: string | null; order: DraftOrder | null } = { raw: null, order: null };
function snapshot(): DraftOrder | null {
  const order = readLastOrder();
  const raw = order ? JSON.stringify(order) : null;
  if (raw !== cached.raw) cached = { raw, order };
  return cached.order;
}

/** Kutlama: onay işareti çizilir, çevresine renkli ilmekler ve papatyalar saçılır. */
function Burst() {
  const reduced = useReducedMotion();
  const colors = ['var(--color-lime)', 'var(--color-mor)', 'var(--color-seftali)', 'var(--color-gunes)', 'var(--color-mor-acik)'];
  const bits = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2 + (i % 2 ? 0.15 : -0.1);
    const dist = 110 + (i % 4) * 26;
    return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, c: colors[i % colors.length], s: 8 + (i % 3) * 5, daisy: i % 6 === 0 };
  });
  return (
    <div className="relative mx-auto grid size-36 place-items-center" aria-hidden="true">
      {!reduced &&
        bits.map((b, i) => (
          <motion.span
            key={i}
            className="absolute top-1/2 left-1/2"
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{ x: b.x, y: b.y, scale: [0, 1.2, 1], opacity: [1, 1, 0] }}
            transition={{ duration: 1.4, delay: 0.45 + (i % 5) * 0.03, ease: [0.22, 1, 0.36, 1] }}
          >
            {b.daisy ? (
              <Daisy className="-mt-3 -ml-3 size-6" petal="#fff" />
            ) : (
              <span className="-mt-1 -ml-1 block rounded-full" style={{ width: b.s, height: b.s, background: b.c }} />
            )}
          </motion.span>
        ))}
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        className="grid size-28 place-items-center rounded-full bg-lime shadow-[0_24px_50px_-20px_rgb(126_154_16/0.8)]"
      >
        <svg viewBox="0 0 48 48" className="size-14 text-murekkep">
          <motion.path
            d="M12 25.5 20.5 34 37 15"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.25, ease: 'easeOut' }}
          />
        </svg>
      </motion.div>
    </div>
  );
}

export function OrderDone() {
  const t = useTranslations('order');
  const tc = useTranslations('cart');
  const locale = useLocale() as Locale;
  const order = useSyncExternalStore(noop, snapshot, () => null);
  const hydrated = useSyncExternalStore(noop, () => true, () => false);

  if (!hydrated) return <div className="kap min-h-[60vh]" />;

  if (!order) {
    return (
      <div className="kap flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-[18px] text-murekkep-soluk">{t('none')}</p>
        <a href={lp(locale, '/koleksiyon/')} className="kapsul kapsul-mor mt-6">
          {tc('explore')}
        </a>
      </div>
    );
  }

  return (
    <div className="kap pt-14 text-center lg:pt-20">
      <Burst />
      <h1 className="mt-10 text-[clamp(48px,8vw,104px)] leading-[0.9] font-extrabold tracking-[-0.05em] [animation:yuksel_1s_var(--ease-akis)_0.3s_both]">
        {t('title')}
      </h1>
      <p className="mt-4 text-[19px] text-murekkep-soluk [animation:yuksel_1s_var(--ease-akis)_0.4s_both]">{t('subtitle')}</p>

      <div className="mx-auto mt-10 max-w-[560px] text-left [animation:yuksel_1s_var(--ease-akis)_0.55s_both]">
        <div className="rounded-[22px] bg-white p-6 shadow-[0_0_0_1px_var(--color-cizgi),0_30px_60px_-40px_rgb(41_36_57/0.35)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-cizgi pb-5">
            <span className="text-[14px] text-murekkep-soluk">{t('number')}</span>
            <span data-testid="order-number" className="font-baslik text-[22px] font-extrabold tracking-[0.02em] text-mor">
              {order.number}
            </span>
          </div>
          <p className="mt-5 font-baslik text-[14px] font-bold">{t('items')}</p>
          <ul className="mt-3 flex flex-col gap-3">
            {order.items.map((i) => (
              <li key={i.id} className="flex items-center gap-3">
                {i.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={url(`${i.image}-${PRODUCT_WIDTHS[0]}.jpg`)} alt="" width={48} height={48} className="size-12 rounded-[10px] object-cover" />
                )}
                <span className="min-w-0 flex-1 truncate text-[15px] font-semibold">
                  {i.name} <span className="text-murekkep-soluk">× {i.qty}</span>
                </span>
                <span className="font-baslik text-[15px] font-bold tabular-nums">{formatPrice(i.price * i.qty, locale)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 flex flex-col gap-2 border-t border-cizgi pt-5 text-[15px]">
            <div className="flex justify-between">
              <dt className="text-murekkep-soluk">{tc('shipping')}</dt>
              <dd className="font-semibold">{order.shipping === 0 ? tc('free') : formatPrice(order.shipping, locale)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-baslik font-bold">{tc('total')}</dt>
              <dd className="font-baslik text-[20px] font-extrabold tabular-nums">{formatPrice(order.total, locale)}</dd>
            </div>
          </dl>
          <p className="mt-5 rounded-[12px] bg-lavanta/70 px-4 py-3 text-[14px] font-semibold text-mor-koyu">
            {t('dispatch')}: {formatDispatch(order.dispatch, locale)}
          </p>
        </div>
        <p className="mt-5 text-center text-[13.5px] text-murekkep-soluk">{t('draftNote')}</p>
        <div className="mt-8 flex justify-center">
          <a href={lp(locale, '/koleksiyon/')} className="kapsul kapsul-mor group">
            {t('continue')}
            <IconArrow className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );
}
