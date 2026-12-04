'use client';

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useRef, type CSSProperties, type ReactNode } from 'react';
import { IconArrow, IconInstagram } from '@/components/icons';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/config/shop';
import { ATMOSPHERE, type Atmosphere } from '@/data/atmosphere';
import { ATMOSPHERE_WIDTHS, imageSources } from '@/lib/images';
import { SectionHead } from './Picks';

type Tile = { kind: 'img'; a: Atmosphere } | { kind: 'cta' };

// 3 sütun; mobilde ilk iki sütun görünür. Sütunlar kaydırırken farklı hızlarda akar.
const COLUMNS: Tile[][] = [
  [{ kind: 'img', a: ATMOSPHERE[0] }, { kind: 'img', a: ATMOSPHERE[2] }, { kind: 'img', a: ATMOSPHERE[5] }],
  [{ kind: 'cta' }, { kind: 'img', a: ATMOSPHERE[1] }, { kind: 'img', a: ATMOSPHERE[4] }],
  [{ kind: 'img', a: ATMOSPHERE[6] }, { kind: 'img', a: ATMOSPHERE[3] }],
];
const SPEEDS = [40, -50, 90];

export function InstagramMosaic() {
  const t = useTranslations('home');
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <section ref={ref} className="kap overflow-x-clip py-24 lg:py-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead eyebrow={t('instaEyebrow')} title={t('instaTitle')} />
        <a data-reveal="" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="kapsul kapsul-mor group">
          <IconInstagram className="size-[18px]" />
          {t('instaCta')}
          <IconArrow className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      </div>

      <div className="mt-12 grid grid-cols-2 items-start gap-3 sm:gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
        {COLUMNS.map((col, ci) => (
          <Column key={ci} speed={SPEEDS[ci]} progress={scrollYProgress} reduced={!!reduced} className={`${ci === 2 ? 'max-md:hidden' : ''} ${ci === 1 ? 'mt-10 lg:mt-16' : ''}`}>
            {col.map((tile, i) =>
              tile.kind === 'cta' ? (
                <CtaTile key="cta" label={t('instaCta')} />
              ) : (
                <Photo key={tile.a.base} a={tile.a} alt={t('instaAlt')} delay={(ci * 3 + i) * 70} />
              ),
            )}
          </Column>
        ))}
      </div>
    </section>
  );
}

function Column({ children, speed, progress, reduced, className }: { children: ReactNode; speed: number; progress: MotionValue<number>; reduced: boolean; className: string }) {
  const y = useTransform(progress, [0, 1], [speed, -speed]);
  return (
    <motion.div style={reduced ? undefined : { y }} className={`flex flex-col gap-3 sm:gap-4 lg:gap-5 ${className}`}>
      {children}
    </motion.div>
  );
}

function Photo({ a, alt, delay }: { a: Atmosphere; alt: string; delay: number }) {
  const img = imageSources(a.base, ATMOSPHERE_WIDTHS);
  return (
    <figure data-reveal="olcek" style={{ '--gecikme': `${delay}ms` } as CSSProperties} className="group relative overflow-hidden rounded-[22px] bg-lavanta lg:rounded-[28px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...img}
        sizes="(min-width: 1280px) 400px, (min-width: 768px) 31vw, 46vw"
        alt={alt}
        width={a.w}
        height={a.h}
        loading="lazy"
        className="w-full transition-transform duration-[1.2s] ease-akis group-hover:scale-[1.07]"
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-murekkep/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <IconInstagram className="pointer-events-none absolute bottom-4 left-4 size-6 translate-y-2 text-white opacity-0 transition-[opacity,transform] duration-500 ease-akis group-hover:translate-y-0 group-hover:opacity-100" />
    </figure>
  );
}

function CtaTile({ label }: { label: string }) {
  return (
    <a
      data-reveal="olcek"
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${INSTAGRAM_HANDLE}`}
      className="group relative grid aspect-square place-items-center overflow-hidden rounded-[22px] bg-lime p-5 text-center lg:rounded-[28px]"
    >
      <span aria-hidden className="absolute inset-[10%] animate-[don_30s_linear_infinite] rounded-full border-2 border-dashed border-murekkep/15" />
      <span className="relative flex flex-col items-center">
        <span className="grid size-[clamp(52px,6vw,76px)] place-items-center rounded-full bg-murekkep text-lime transition-transform duration-500 ease-yay group-hover:scale-110 group-hover:rotate-[-8deg]">
          <IconInstagram className="size-1/2" />
        </span>
        <span className="mt-4 font-baslik text-[clamp(16px,1.9vw,24px)] font-extrabold tracking-[-0.03em] text-murekkep">{INSTAGRAM_HANDLE}</span>
      </span>
    </a>
  );
}
