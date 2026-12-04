'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { IconCheck, IconChevron, IconGlobe } from '@/components/icons';
import type { Region } from '@/lib/region';
import { usePrefs, useRegion } from '@/store/prefs';

const REGIONS: Region[] = ['tr', 'intl'];

/** Üst menüdeki açılır seçici: "Teslimat: Türkiye ▾" → menü (menuitemradio). */
export function RegionSwitch({ className = '' }: { className?: string }) {
  const t = useTranslations('region');
  const region = useRegion();
  const setRegion = usePrefs((s) => s.setRegion);
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    items.current[REGIONS.indexOf(region)]?.focus();
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const choose = (r: Region) => {
    setRegion(r);
    setOpen(false);
    button.current?.focus();
  };

  const onMenuKey = (e: KeyboardEvent) => {
    const i = items.current.findIndex((el) => el === document.activeElement);
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      button.current?.focus();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = (i + (e.key === 'ArrowDown' ? 1 : -1) + REGIONS.length) % REGIONS.length;
      items.current[next]?.focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <button
        ref={button}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((o) => !o)}
        className="group flex h-11 items-center gap-2 rounded-full bg-white pr-3 pl-3.5 text-[13.5px] font-semibold shadow-[inset_0_0_0_1px_var(--color-cizgi)] transition-shadow duration-200 hover:shadow-[inset_0_0_0_1.5px_var(--color-mor)]"
      >
        <IconGlobe className="size-[17px] text-mor transition-transform duration-500 ease-akis group-hover:rotate-[24deg]" />
        <span className="text-murekkep-soluk">{t('label')}:</span>
        <span>{t(region)}</span>
        <IconChevron className={`size-3.5 text-murekkep-soluk transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            role="menu"
            aria-label={t('label')}
            onKeyDown={onMenuKey}
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97, transition: { duration: 0.14 } }}
            transition={{ type: 'spring', stiffness: 520, damping: 34 }}
            style={{ transformOrigin: 'top right' }}
            className="absolute top-[calc(100%+10px)] right-0 z-50 w-[300px] rounded-[18px] bg-white p-2 shadow-[0_28px_60px_-24px_rgb(41_36_57/0.45),0_0_0_1px_var(--color-cizgi)]"
          >
            {REGIONS.map((r, i) => {
              const checked = region === r;
              return (
                <button
                  key={r}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={checked}
                  aria-describedby={`${id}-${r}`}
                  tabIndex={checked ? 0 : -1}
                  onClick={() => choose(r)}
                  className="flex w-full items-start gap-3 rounded-[12px] p-3 text-left transition-colors duration-150 outline-none hover:bg-krem focus-visible:bg-lavanta"
                >
                  <span
                    className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 transition-colors ${
                      checked ? 'border-mor bg-mor' : 'border-cizgi bg-white'
                    }`}
                  >
                    {checked && <IconCheck className="size-3 text-white" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-baslik text-[15px] font-bold">{t(r)}</span>
                    <span id={`${id}-${r}`} className="block text-[13px] leading-snug text-murekkep-soluk">
                      {t(r === 'tr' ? 'trHint' : 'intlHint')}
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Mobil menü içindeki iki seçenekli düz seçici. */
export function RegionRadios() {
  const t = useTranslations('region');
  const region = useRegion();
  const setRegion = usePrefs((s) => s.setRegion);
  return (
    <div role="radiogroup" aria-label={t('label')} className="grid grid-cols-2 gap-2 rounded-[18px] bg-white/10 p-1.5">
      {REGIONS.map((r) => {
        const checked = region === r;
        return (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => setRegion(r)}
            className={`relative min-h-12 rounded-[13px] px-3 font-baslik text-[15px] font-bold transition-colors ${
              checked ? 'text-murekkep' : 'text-white/80'
            }`}
          >
            {checked && (
              <motion.span
                layoutId="region-radio"
                className="absolute inset-0 rounded-[13px] bg-lime"
                transition={{ type: 'spring', stiffness: 500, damping: 36 }}
              />
            )}
            <span className="relative">{t(r)}</span>
          </button>
        );
      })}
    </div>
  );
}
