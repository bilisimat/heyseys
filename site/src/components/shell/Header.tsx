'use client';

import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { CART_ADDED_EVENT } from '@/lib/fly-to-cart';
import type { Category, Locale } from '@/lib/types';
import { lp, url } from '@/lib/url';
import { useLocationPath } from '@/lib/use-location-path';
import { CartButton } from './CartButton';
import { IntlBanner } from './IntlBanner';
import { LanguageSwitch } from './LanguageSwitch';
import { MobileMenu } from './MobileMenu';
import { RegionSwitch } from './RegionSwitch';

export interface NavLink {
  href: string;
  /** adres çubuğu yolunun bununla bitmesi aktif demek */
  match: string;
  label: string;
}

export function useNavLinks(locale: Locale, categories: Category[]): NavLink[] {
  const t = useTranslations('nav');
  return [
    { href: lp(locale, '/koleksiyon/'), match: `/${locale}/koleksiyon/`, label: t('all') },
    ...categories.map((c) => ({
      href: lp(locale, `/koleksiyon/${c}/`),
      match: `/${locale}/koleksiyon/${c}/`,
      label: t(`categories.${c}`),
    })),
    { href: lp(locale, '/hikayemiz/'), match: `/${locale}/hikayemiz/`, label: t('story') },
  ];
}

export function Header({ locale, categories }: { locale: Locale; categories: Category[] }) {
  const t = useTranslations('nav');
  const links = useNavLinks(locale, categories);
  const path = useLocationPath();
  const [hover, setHover] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Sepete ekleyince menü gizliyse görünür olsun: uçan görsel sepet butonuna insin.
  useEffect(() => {
    const show = () => setHidden(false);
    window.addEventListener(CART_ADDED_EVENT, show);
    return () => window.removeEventListener(CART_ADDED_EVENT, show);
  }, []);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 12);
    if (y > 320 && y > prev + 6) setHidden(true);
    else if (y < prev - 6 || y < 120) setHidden(false);
  });

  return (
    <motion.header
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40"
      style={{ viewTransitionName: 'ust-menu' }}
    >
      <div
        className={`transition-[background-color,box-shadow] duration-300 ${
          scrolled ? 'bg-krem/85 shadow-[0_1px_0_var(--color-cizgi),0_12px_30px_-24px_rgb(41_36_57/0.4)] backdrop-blur-xl' : 'bg-krem'
        }`}
      >
        <div className={`kap flex items-center gap-3 transition-[height] duration-300 ${scrolled ? 'h-[68px]' : 'h-[76px] lg:h-[88px]'}`}>
          <a href={lp(locale)} aria-label={t('home')} className="group shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={url('/logo-sm.png')}
              alt=""
              width={320}
              height={213}
              className={`w-auto transition-[height,transform] duration-300 ease-yay group-hover:-rotate-3 group-hover:scale-105 ${
                scrolled ? 'h-10' : 'h-11 lg:h-[54px]'
              }`}
            />
          </a>

          <nav aria-label={t('main')} className="mx-auto hidden lg:block">
            <ul className="flex items-center gap-0.5" onMouseLeave={() => setHover(null)}>
              {links.map((l) => {
                const active = !!path && path.endsWith(l.match);
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      aria-current={active ? 'page' : undefined}
                      onMouseEnter={() => setHover(l.href)}
                      onFocus={() => setHover(l.href)}
                      onBlur={() => setHover(null)}
                      className="relative isolate block rounded-full px-4 py-2.5 font-baslik text-[15px] font-semibold tracking-[-0.01em] outline-offset-0"
                    >
                      {hover === l.href && (
                        <motion.span
                          layoutId="nav-hover"
                          className="absolute inset-0 -z-10 rounded-full bg-lavanta"
                          transition={{ type: 'spring', stiffness: 480, damping: 38 }}
                        />
                      )}
                      {l.label}
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute -bottom-1 left-1/2 size-[7px] -translate-x-1/2 rounded-full bg-lime ring-2 ring-krem"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <LanguageSwitch locale={locale} className="max-md:hidden" />
            <RegionSwitch className="max-md:hidden" />
            <CartButton locale={locale} />
            <MobileMenu locale={locale} links={links} />
          </div>
        </div>
      </div>
      <IntlBanner />
    </motion.header>
  );
}
