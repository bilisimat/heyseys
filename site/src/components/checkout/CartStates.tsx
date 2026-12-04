'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Daisy, IconArrow, IconGlobe } from '@/components/icons';
import { ETSY_SHOP_URL } from '@/config/shop';
import type { Locale } from '@/lib/types';
import { lp } from '@/lib/url';
import { usePrefs } from '@/store/prefs';

export function EmptyCart() {
  const t = useTranslations('cart');
  const locale = useLocale() as Locale;
  return (
    <div className="relative mx-auto flex max-w-[520px] flex-col items-center py-16 text-center">
      <div className="relative grid size-40 place-items-center">
        <span className="absolute inset-0 animate-[spin_24s_linear_infinite] rounded-full border-2 border-dashed border-mor-acik/60" />
        <Daisy className="size-24 animate-suzul" petal="#fff" />
        <span className="absolute top-3 right-4 size-5 animate-suzul rounded-full bg-lime [animation-delay:-2s]" />
        <span className="absolute bottom-6 left-3 size-3 animate-suzul rounded-full bg-mor-acik [animation-delay:-4s]" />
      </div>
      <h2 className="mt-8 text-[clamp(30px,4vw,42px)] font-extrabold tracking-[-0.04em]">{t('empty')}</h2>
      <p className="mt-3 text-[16px] text-murekkep-soluk">{t('emptyNote')}</p>
      <a href={lp(locale, '/koleksiyon/')} className="kapsul kapsul-mor group mt-8">
        {t('explore')}
        <IconArrow className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      </a>
    </div>
  );
}

export function IntlCartNotice() {
  const t = useTranslations('cart');
  const setRegion = usePrefs((s) => s.setRegion);
  return (
    <div className="mx-auto max-w-[620px] rounded-[22px] bg-lavanta p-6 text-center sm:p-10">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-white text-mor">
        <IconGlobe className="size-7" />
      </span>
      <h2 className="mt-5 text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-0.03em]">{t('intlTitle')}</h2>
      <p className="mx-auto mt-3 max-w-[46ch] text-[15.5px] leading-relaxed text-murekkep/80">{t('intlNote')}</p>
      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <a href={ETSY_SHOP_URL} target="_blank" rel="noopener noreferrer" className="kapsul kapsul-mor group">
          {t('etsy')}
          <IconArrow className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
        <button type="button" onClick={() => setRegion('tr')} className="kapsul kapsul-cizgi bg-white">
          {t('switchTr')}
        </button>
      </div>
    </div>
  );
}

export function CartSkeleton() {
  const t = useTranslations('cart');
  return (
    <div role="status" aria-label={t('loading')} className="grid gap-4">
      {[0, 1].map((i) => (
        <div key={i} className="h-32 animate-pulse rounded-[18px] bg-white/70" />
      ))}
    </div>
  );
}

export function AdjustedNotice() {
  const t = useTranslations('cart');
  return (
    <p role="status" className="mb-6 flex items-start gap-3 rounded-[14px] bg-seftali/35 px-4 py-3 text-[14.5px] font-semibold text-murekkep">
      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[#d9653b]" />
      {t('adjusted')}
    </p>
  );
}
