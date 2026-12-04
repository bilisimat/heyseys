'use client';

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { Daisy, IconArrow, IconCheck } from '@/components/icons';
import { Magnetic } from '@/components/motion/Magnetic';
import { Price } from '@/components/product/Price';
import { ATMOSPHERE_WIDTHS, imageSources } from '@/lib/images';
import type { Locale, Product } from '@/lib/types';
import { lp } from '@/lib/url';

const HERO_PHOTO = '/atmosfer/2026-09-15_post26_1';

/** Başlık satırı: "*metin*" işaretli satır lime işaretleyiciyle vurgulanır. */
function Line({ text, i }: { text: string; i: number }) {
  const accent = text.startsWith('*') && text.endsWith('*');
  const clean = accent ? text.slice(1, -1) : text;
  return (
    <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
      <span className="block [animation:satir_1.15s_var(--ease-akis)_both]" style={{ animationDelay: `${120 + i * 110}ms` } as CSSProperties}>
        {accent ? <span className="vurgu">{clean}</span> : clean}
      </span>
    </span>
  );
}

/** İmleçle derinlik: her katman kendi derinliğiyle kayar. */
function useDepth(mx: MotionValue<number>, my: MotionValue<number>, depth: number) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return { x, y };
}

export function Hero({ spotlight }: { spotlight: Product }) {
  const t = useTranslations('home');
  const locale = useLocale() as Locale;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const lines = t.raw('titleLines') as string[];
  const facts = t.raw('facts') as string[];

  const mx = useSpring(useMotionValue(0), { stiffness: 70, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 70, damping: 18 });
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 140]);

  const photo = useDepth(mx, my, -14);
  const card = useDepth(mx, my, 34);
  const badge = useDepth(mx, my, 22);
  const blob = useDepth(mx, my, -30);

  const img = imageSources(HERO_PHOTO, ATMOSPHERE_WIDTHS);
  const spot = imageSources(spotlight.images[0]);
  const m = (s: object) => (reduced ? undefined : s);

  return (
    <section ref={ref} onPointerMove={onMove} className="relative overflow-x-clip">
      <div className="kap grid items-center gap-14 pt-8 pb-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-10 lg:pt-12 lg:pb-24">
        {/* Metin */}
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 font-baslik text-[12.5px] font-bold tracking-[0.08em] text-murekkep shadow-[inset_0_0_0_1px_var(--color-cizgi)] [animation:yuksel_0.8s_var(--ease-akis)_both]">
            <span className="grid size-7 place-items-center rounded-full bg-lime">
              <Daisy className="size-5 animate-[don_9s_linear_infinite]" petal="#fff" />
            </span>
            {t('eyebrow')}
          </p>

          <h1 className="mt-7 text-[clamp(52px,8.2vw,122px)] leading-[0.9] font-extrabold tracking-[-0.055em]">
            {lines.map((l, i) => (
              <span key={i}>
                {i > 0 && ' '}
                <Line text={l} i={i} />
              </span>
            ))}
          </h1>

          <p className="mt-7 font-baslik text-[clamp(22px,2.3vw,30px)] font-bold tracking-[-0.03em] text-mor [animation:yuksel_1s_var(--ease-akis)_520ms_both]">
            {t('tagline')}
          </p>
          <p className="mt-3 max-w-[44ch] text-[17px] leading-relaxed text-murekkep-soluk [animation:yuksel_1s_var(--ease-akis)_600ms_both]">{t('lead')}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 [animation:yuksel_1s_var(--ease-akis)_700ms_both]">
            <Magnetic>
              <a href={lp(locale, '/koleksiyon/')} className="kapsul kapsul-mor group h-14 px-8 text-[16px]">
                {t('cta')}
                <span className="grid size-7 place-items-center rounded-full bg-white/15 transition-transform duration-300 ease-yay group-hover:translate-x-1 group-hover:rotate-[-45deg]">
                  <IconArrow className="size-4" />
                </span>
              </a>
            </Magnetic>
            <a href={lp(locale, '/hikayemiz/')} className="group relative font-baslik text-[16px] font-bold text-murekkep">
              {t('ctaStory')}
              <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-0 bg-mor transition-transform duration-300 ease-akis group-hover:origin-left group-hover:scale-x-100" />
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 [animation:belir_1.2s_ease_900ms_both]">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2 text-[14px] font-semibold text-murekkep-soluk">
                <span className="grid size-5 place-items-center rounded-full bg-lime-acik text-lime-koyu">
                  <IconCheck className="size-3" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Görsel kompozisyon */}
        <div className="relative mx-auto w-full max-w-[560px] lg:mr-0">
          <div className="relative aspect-[4/5]">
            <motion.div style={m({ y: panelY })} className="absolute inset-0">
              <div className="absolute inset-0 overflow-hidden rounded-[44px] bg-lavanta [animation:maske-ac_1.5s_var(--ease-akis)_150ms_both]">
                <span aria-hidden className="absolute -top-[18%] -left-[22%] size-[78%] animate-[don_40s_linear_infinite] rounded-full border-2 border-dashed border-mor-acik/45" />
                <motion.div
                  style={m(photo)}
                  className="absolute inset-x-[9%] top-[8%] -bottom-[4%] overflow-hidden rounded-t-[999px] shadow-[0_40px_80px_-40px_rgb(79_47_174/0.55)]"
                >
                  <motion.img
                    {...img}
                    sizes="(min-width: 1024px) 460px, 82vw"
                    alt=""
                    width={800}
                    height={1001}
                    fetchPriority="high"
                    style={m({ y: photoY })}
                    className="size-full scale-[1.16] object-cover object-[50%_30%]"
                  />
                </motion.div>
              </div>
            </motion.div>

            <motion.span aria-hidden style={m(blob)} className="absolute right-[-3%] bottom-[24%] aspect-square w-[17%] rounded-full bg-lime [animation:belir_1s_ease_900ms_both]">
              <span className="block size-full animate-suzul rounded-full bg-lime" />
            </motion.span>
            <span aria-hidden className="absolute top-[16%] -left-[4%] size-4 animate-suzul rounded-full bg-lime max-sm:left-[1%]" />
            <span aria-hidden className="absolute right-[18%] -bottom-[3%] size-3 animate-suzul rounded-full bg-mor-acik [animation-delay:-3s]" />

            {/* Dönen rozet */}
            <motion.div style={m({ ...badge, rotate: badgeRotate })} className="absolute -top-[5%] right-[-2%] size-[31%] max-sm:right-[1%]">
              <RotatingBadge text={t('badge')} />
            </motion.div>

            {/* Öne çıkan ürün kartı */}
            <motion.div style={m({ ...card, y: cardY })} className="absolute bottom-[7%] -left-[7%] w-[47%] max-sm:left-[-1%] max-sm:w-[52%]">
              <motion.div style={m({ y: card.y })}>
                <SpotlightCard href={lp(locale, `/urun/${spotlight.slug}/`)} label={t('spotlight')} product={spotlight} img={spot} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RotatingBadge({ text }: { text: string }) {
  return (
    <div className="relative size-full [animation:belir_1s_ease_1s_both]">
      <div className="absolute inset-0 rounded-full bg-murekkep shadow-[0_20px_40px_-18px_rgb(41_36_57/0.6)]" />
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-[don_18s_linear_infinite]" aria-hidden="true">
        <defs>
          <path id="rozet-yol" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
        </defs>
        <text className="fill-white font-baslik text-[17px] font-bold tracking-[0.12em]">
          <textPath href="#rozet-yol" textLength="448">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[30%] grid place-items-center rounded-full bg-lime">
        <Daisy className="size-[78%] animate-[don_12s_linear_infinite_reverse]" petal="#fff" />
      </div>
    </div>
  );
}

function SpotlightCard({ href, label, product, img }: { href: string; label: string; product: Product; img: { src: string; srcSet: string } }): ReactNode {
  return (
    <a
      href={href}
      className="group block -rotate-[5deg] rounded-[22px] bg-white p-2 shadow-[0_30px_60px_-24px_rgb(41_36_57/0.45)] transition-transform duration-500 ease-yay [animation:yuksel_1.1s_var(--ease-akis)_850ms_both] hover:rotate-0 hover:scale-[1.03] sm:p-2.5"
    >
      <span className="relative block overflow-hidden rounded-[16px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...img} sizes="240px" alt={product.name} width={750} height={750} className="aspect-square w-full object-cover transition-transform duration-700 ease-akis group-hover:scale-110" />
        <span className="absolute top-2 left-2 rounded-full bg-lime px-2.5 py-1 font-baslik text-[11px] font-bold text-murekkep">{label}</span>
      </span>
      <span className="flex items-center justify-between gap-2 px-1.5 pt-2.5 pb-1">
        <span className="min-w-0">
          <span className="block truncate font-baslik text-[13.5px] font-bold sm:text-[15px]">{product.name}</span>
          <Price product={product} className="text-[13px] text-murekkep-soluk" />
        </span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mor text-white transition-transform duration-300 ease-yay group-hover:rotate-[-45deg]">
          <IconArrow className="size-4" />
        </span>
      </span>
    </a>
  );
}
