'use client';

import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/types';
import { lp, swapLocale } from '@/lib/url';
import { useLocationPath } from '@/lib/use-location-path';

const LOCALES: Locale[] = ['tr', 'en'];

export function LanguageSwitch({ locale, className = '', tone = 'light' }: { locale: Locale; className?: string; tone?: 'light' | 'dark' }) {
  const t = useTranslations('nav');
  const path = useLocationPath();

  const hrefFor = (target: Locale) => {
    if (target === locale) return path ?? lp(locale);
    // Yüklenince aynı sayfanın diğer dildeki adresi; öncesinde diğer dilin ana sayfası.
    return (path && swapLocale(path, locale, target)) || lp(target);
  };

  const dark = tone === 'dark';
  return (
    <div
      role="group"
      aria-label={t('language')}
      className={`flex items-center rounded-full p-1 ${dark ? 'bg-white/10' : 'bg-white shadow-[inset_0_0_0_1px_var(--color-cizgi)]'} ${className}`}
    >
      {LOCALES.map((l) => {
        const current = l === locale;
        return (
          <a
            key={l}
            href={hrefFor(l)}
            hrefLang={l}
            lang={l}
            aria-current={current ? 'true' : undefined}
            className={`grid h-9 min-w-11 place-items-center rounded-full px-2.5 font-baslik text-[13px] font-bold transition-colors duration-200 ${
              current
                ? dark
                  ? 'bg-lime text-murekkep'
                  : 'bg-murekkep text-white'
                : dark
                  ? 'text-white/70 hover:text-white'
                  : 'text-murekkep-soluk hover:text-mor'
            }`}
          >
            {l.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
}
