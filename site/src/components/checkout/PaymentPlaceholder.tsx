'use client';

import { useTranslations } from 'next-intl';

/** iyzico Ödeme Formu'nun geleceği yer (2. aşama). Taslakta yalnızca görsel yer tutucu. */
export function PaymentPlaceholder() {
  const t = useTranslations('checkout');
  return (
    <div className="relative overflow-hidden rounded-[18px] bg-lavanta p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-baslik text-[15.5px] font-bold text-mor-koyu">{t('paymentBox')}</p>
        <span className="rounded-full bg-mor px-3 py-1 font-baslik text-[12px] font-bold text-white">{t('draft')}</span>
      </div>
      <div aria-hidden="true" className="mt-5 grid gap-3">
        <div className="h-12 rounded-[12px] bg-white/80" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-12 rounded-[12px] bg-white/80" />
          <div className="h-12 rounded-[12px] bg-white/80" />
        </div>
        <div className="flex gap-2">
          {[1, 2, 3, 6, 9].map((n) => (
            <span key={n} className="grid h-9 flex-1 place-items-center rounded-[10px] bg-white/60 font-baslik text-[12px] font-bold text-mor-koyu/60">
              {n}×
            </span>
          ))}
        </div>
      </div>
      <p className="mt-4 text-[13px] text-mor-koyu/80">{t('paymentNote')}</p>
    </div>
  );
}
