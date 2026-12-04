'use client';

import { useAnimate } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import { IconBag } from '@/components/icons';
import type { Locale } from '@/lib/types';
import { lp } from '@/lib/url';
import { useHydrated } from '@/lib/use-hydrated';
import { useCart } from '@/store/cart';
import { useRegion } from '@/store/prefs';

export function CartButton({ locale }: { locale: Locale }) {
  const t = useTranslations('nav');
  const region = useRegion();
  const hydrated = useHydrated();
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const n = hydrated ? count : 0;
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const prev = useRef(n);

  useEffect(() => {
    if (n > prev.current && scope.current) {
      animate(scope.current, { scale: [1, 1.45, 0.9, 1], rotate: [0, -12, 8, 0] }, { duration: 0.55, ease: 'easeOut' });
    }
    prev.current = n;
  }, [n, animate, scope]);

  if (region === 'intl') return null;

  return (
    <a
      href={lp(locale, '/sepet/')}
      aria-label={t('cartLabel', { count: n })}
      data-cart-button=""
      className="group relative flex h-11 items-center gap-2 rounded-full bg-murekkep pr-4 pl-3.5 text-white transition-[transform,background-color] duration-200 ease-yay hover:-translate-y-0.5 hover:bg-mor max-sm:w-11 max-sm:justify-center max-sm:p-0"
    >
      <IconBag className="size-[19px] transition-transform duration-300 ease-yay group-hover:-rotate-6" />
      <span className="font-baslik text-[14px] font-bold max-sm:hidden">{t('cart')}</span>
      <span
        ref={scope}
        aria-hidden="true"
        className={`absolute -top-1.5 -right-1.5 grid h-[22px] min-w-[22px] place-items-center rounded-full bg-lime px-1.5 font-baslik text-[11.5px] font-extrabold text-murekkep ring-[3px] ring-krem transition-opacity duration-200 ${
          n > 0 ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {n}
      </span>
    </a>
  );
}
