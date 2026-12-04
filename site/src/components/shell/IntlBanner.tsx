'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { IconArrow, IconGlobe } from '@/components/icons';
import { ETSY_SHOP_URL } from '@/config/shop';
import { useRegion } from '@/store/prefs';

export function IntlBanner() {
  const t = useTranslations('region');
  const region = useRegion();

  return (
    <AnimatePresence initial={false}>
      {region === 'intl' && (
        <motion.div
          key="intl"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden bg-lavanta"
        >
          <div className="kap flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 py-3 text-center text-[14px]">
            <p className="flex items-center gap-2 font-semibold text-mor-koyu">
              <IconGlobe className="size-4 shrink-0" />
              {t('banner')}
            </p>
            <a
              href={ETSY_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-baslik font-bold text-murekkep underline decoration-lime decoration-[3px] underline-offset-[5px]"
            >
              {t('bannerCta')}
              <IconArrow className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
