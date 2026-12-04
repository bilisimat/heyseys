'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Daisy, IconClose, IconInstagram, IconMenu } from '@/components/icons';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/config/shop';
import type { Locale } from '@/lib/types';
import { useHydrated } from '@/lib/use-hydrated';
import type { NavLink } from './Header';
import { LanguageSwitch } from './LanguageSwitch';
import { RegionRadios } from './RegionSwitch';

const ORIGIN = 'calc(100% - 42px) 38px';

export function MobileMenu({ locale, links }: { locale: Locale; links: NavLink[] }) {
  const t = useTranslations('nav');
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    closer.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      opener.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={opener}
        type="button"
        aria-label={t('openMenu')}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="grid size-11 place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_var(--color-cizgi)] transition-transform duration-200 ease-yay active:scale-95 lg:hidden"
      >
        <IconMenu className="size-[22px]" />
      </button>

      {hydrated &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={t('menu')}
                initial={{ clipPath: `circle(0% at ${ORIGIN})` }}
                animate={{ clipPath: `circle(150% at ${ORIGIN})` }}
                exit={{ clipPath: `circle(0% at ${ORIGIN})`, transition: { duration: 0.45, ease: [0.64, 0, 0.78, 0] } }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-mor text-white"
              >
                <Daisy className="pointer-events-none absolute -right-24 -bottom-24 size-[420px] animate-[spin_40s_linear_infinite] opacity-[0.08]" petal="#fff" heart="#fff" />
                <div className="kap flex h-[76px] shrink-0 items-center justify-between">
                  <span className="font-baslik text-[13px] font-bold tracking-[0.08em] text-lime">{t('menu')}</span>
                  <button
                    ref={closer}
                    type="button"
                    aria-label={t('closeMenu')}
                    onClick={() => setOpen(false)}
                    className="grid size-11 place-items-center rounded-full bg-white/12 transition-transform duration-300 ease-yay hover:rotate-90"
                  >
                    <IconClose className="size-[22px]" />
                  </button>
                </div>

                <nav aria-label={t('mobile')} className="kap mt-4 flex-1">
                  <ul className="flex flex-col">
                    {links.map((l, i) => (
                      <motion.li
                        key={l.href}
                        initial={{ opacity: 0, y: 36 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.18 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="border-b border-white/15"
                      >
                        <a
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-center justify-between py-4 font-baslik text-[clamp(28px,8vw,40px)] leading-none font-bold tracking-[-0.03em]"
                        >
                          {l.label}
                          <span className="size-3 rounded-full bg-lime opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="kap flex flex-col gap-4 pt-8 pb-10"
                >
                  <RegionRadios />
                  <div className="flex items-center justify-between gap-4">
                    <LanguageSwitch locale={locale} tone="dark" />
                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[15px] font-semibold text-white/85">
                      <IconInstagram className="size-5" />
                      {INSTAGRAM_HANDLE}
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
