'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { IconArrow, IconBag, IconClose, IconGlobe, IconInstagram } from '@/components/icons';
import { INSTAGRAM_URL } from '@/config/shop';
import { availability, lineDispatch, splitQty } from '@/lib/availability';
import { flyToCart } from '@/lib/fly-to-cart';
import { formatDispatch } from '@/lib/format';
import { PRODUCT_WIDTHS } from '@/lib/images';
import type { Locale, Product } from '@/lib/types';
import { lp, url } from '@/lib/url';
import { useHydrated } from '@/lib/use-hydrated';
import { useCart } from '@/store/cart';
import { useRegion } from '@/store/prefs';
import { NotifyForm } from './NotifyForm';
import { Price } from './Price';
import { QtyStepper } from './QtyStepper';

export function BuyBox({ product }: { product: Product }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('product');
  const region = useRegion();
  const hydrated = useHydrated();
  const add = useCart((s) => s.add);
  const inCartRaw = useCart((s) => s.lines.find((l) => l.productId === product.id)?.qty ?? 0);
  const inCart = hydrated ? inCartRaw : 0;
  const a = availability(product);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState<number | null>(null);

  const remaining = a.kind === 'tukendi' ? 0 : Math.max(0, a.maxQty - inCart);
  const max = Math.max(1, remaining);
  const q = Math.min(qty, max);

  useEffect(() => {
    if (toast === null) return;
    const id = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(id);
  }, [toast]);

  if (region === 'intl') return <IntlBox product={product} />;

  // Gönderim satırı: seçilen adet stoğu aşarsa kalan kısım sipariş üzerine örülür.
  const split = splitQty(product, q);
  let status: string;
  if (a.kind === 'tukendi') status = t('status.tukendi');
  else if (a.kind === 'siparis') status = t('status.siparis');
  else if (split.madeToOrder > 0) status = t('split', { fromStock: split.fromStock, mto: split.madeToOrder });
  else status = t('status.stokta');
  const dispatch = a.kind === 'tukendi' ? null : formatDispatch(lineDispatch(product, q), locale);
  const dot = a.kind === 'tukendi' ? 'bg-murekkep-soluk/50' : a.kind === 'siparis' || split.madeToOrder > 0 ? 'bg-mor-acik' : 'bg-lime-koyu';

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (remaining <= 0) return;
    add(product.id, q);
    flyToCart(document.querySelector('[data-testid="gallery-track"] img'));
    setToast(Date.now());
    setQty(1);
  };

  return (
    <div className="mt-6">
      <Price product={product} className="min-h-9 text-[28px] tracking-[-0.02em]" />

      <p data-testid="dispatch" className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-semibold">
        <span className={`relative size-2.5 rounded-full ${dot}`}>
          {a.kind !== 'tukendi' && <span className={`absolute inset-0 animate-ping rounded-full opacity-60 ${dot}`} />}
        </span>
        <span>{status}</span>
        {dispatch && (
          <>
            {' '}
            <span aria-hidden="true" className="text-murekkep-soluk">
              ·
            </span>{' '}
            <span className="font-medium text-murekkep-soluk">{dispatch}</span>
          </>
        )}
      </p>

      {a.kind === 'tukendi' ? (
        <div className="mt-6">
          <NotifyForm />
        </div>
      ) : (
        <form onSubmit={submit} className="mt-7 flex flex-col gap-3 sm:flex-row">
          <QtyStepper value={q} max={max} onChange={setQty} />
          <button
            type="submit"
            disabled={remaining <= 0}
            className="kapsul kapsul-mor group h-14 flex-1 text-[16px] disabled:opacity-40"
          >
            <IconBag className="size-5 transition-transform duration-300 ease-yay group-hover:-rotate-12" />
            {t('add')}
          </button>
        </form>
      )}
      {a.kind !== 'tukendi' && remaining <= 0 && <p className="mt-3 text-[13.5px] text-murekkep-soluk">{t('maxInCart')}</p>}

      {hydrated &&
        createPortal(
          <AnimatePresence>
            {toast !== null && <AddedToast key={toast} product={product} locale={locale} onClose={() => setToast(null)} />}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}

function AddedToast({ product, locale, onClose }: { product: Product; locale: Locale; onClose: () => void }) {
  const t = useTranslations('product');
  const thumb = url(`${product.images[0]}-${PRODUCT_WIDTHS[0]}.jpg`);
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 420, damping: 30, delay: 0.35 }}
      className="fixed inset-x-3 bottom-3 z-[85] mx-auto flex max-w-[420px] items-center gap-3 rounded-[20px] bg-murekkep p-3 pr-4 text-white shadow-[0_30px_60px_-20px_rgb(41_36_57/0.7)] sm:right-6 sm:bottom-6 sm:left-auto"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={thumb} alt="" width={56} height={56} className="size-14 shrink-0 rounded-[12px] object-cover" />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 font-baslik text-[13px] font-bold text-lime">
          <span className="size-1.5 rounded-full bg-lime" />
          {t('added')}
        </p>
        <p className="truncate text-[14.5px] font-semibold">{product.name}</p>
      </div>
      <a href={lp(locale, '/sepet/')} className="kapsul kapsul-lime h-10 min-h-0 shrink-0 px-4 text-[13.5px]">
        {t('goCart')}
        <IconArrow className="size-4" />
      </a>
      <button type="button" onClick={onClose} aria-label={t('close')} className="grid size-8 shrink-0 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white">
        <IconClose className="size-4" />
      </button>
    </motion.div>
  );
}

function IntlBox({ product }: { product: Product }) {
  const t = useTranslations('product.intl');
  return (
    <div className="mt-7 overflow-hidden rounded-[18px] bg-lavanta p-5 sm:p-6">
      <p className="flex items-center gap-2 font-baslik text-[14px] font-bold text-mor">
        <IconGlobe className="size-4" />
        {t('title')}
      </p>
      {product.etsyUrl ? (
        <>
          <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-murekkep">{t('etsyNote')}</p>
          <a href={product.etsyUrl} target="_blank" rel="noopener noreferrer" className="kapsul kapsul-mor group mt-5 h-14 w-full text-[16px]">
            {t('etsy')}
            <IconArrow className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </>
      ) : (
        <>
          <p className="mt-3 font-baslik text-[18px] font-bold text-murekkep">{t('noShip')}</p>
          <p className="mt-1 text-[15px] text-murekkep-soluk">{t('noShipNote')}</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="kapsul kapsul-cizgi mt-5">
            <IconInstagram className="size-5" />
            Instagram
          </a>
        </>
      )}
    </div>
  );
}
