'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useRef, type CSSProperties } from 'react';
import { Daisy } from '@/components/icons';

const TONES = [
  { chip: 'bg-lime text-murekkep', dot: 'bg-lime-koyu', glow: 'from-lime/25' },
  { chip: 'bg-lavanta text-mor-koyu', dot: 'bg-mor', glow: 'from-mor-acik/30' },
  { chip: 'bg-white/15 text-white', dot: 'bg-white/50', glow: 'from-white/10' },
];

/** Stokta / Sipariş üzerine / Tükendi: ürün durumlarının ne demek olduğu. Arkada kaydırdıkça örülen bir ip. */
export function HowItsMade() {
  const t = useTranslations('home');
  const steps = t.raw('how') as { title: string; text: string; meta: string }[];
  const materials = t.raw('materials') as string[];
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const draw = useTransform(scrollYProgress, [0.12, 0.62], [0, 1]);

  return (
    <section ref={ref} className="relative mx-[max(1.2vw,8px)] overflow-hidden rounded-[36px] bg-murekkep py-20 text-white lg:rounded-[48px] lg:py-32">
      <svg aria-hidden="true" viewBox="0 0 1400 700" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full opacity-30 md:opacity-60">
        <motion.path
          d="M-40 520 C 160 380, 260 640, 420 470 S 600 200, 720 330 S 860 610, 1000 420 S 1180 120, 1290 260 S 1420 420, 1460 300"
          fill="none"
          stroke="var(--color-lime)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="1 0"
          vectorEffect="non-scaling-stroke"
          style={reduced ? undefined : { pathLength: draw }}
        />
        <motion.path
          d="M-40 600 C 200 520, 300 700, 520 560 S 820 380, 1000 520 S 1300 640, 1460 470"
          fill="none"
          stroke="var(--color-mor-acik)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="10 10"
          vectorEffect="non-scaling-stroke"
          style={reduced ? undefined : { opacity: draw }}
        />
      </svg>
      <Daisy className="pointer-events-none absolute -top-10 -right-10 size-48 animate-[don_40s_linear_infinite] opacity-[0.08]" petal="#fff" heart="#fff" />

      <div className="kap relative">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p data-reveal="" className="flex items-center gap-2 font-baslik text-[14px] font-bold text-lime">
              <span className="size-2 rounded-full bg-lime" />
              {t('howEyebrow')}
            </p>
            <h2 data-reveal="" style={{ '--gecikme': '80ms' } as CSSProperties} className="mt-3 max-w-[15ch] text-[clamp(38px,5.6vw,78px)] leading-[0.92] font-extrabold tracking-[-0.05em]">
              {t('howTitle')}
            </h2>
          </div>
          <p data-reveal="" style={{ '--gecikme': '160ms' } as CSSProperties} className="max-w-[46ch] text-[17px] leading-relaxed text-white/70 lg:justify-self-end">
            {t('howLead')}
          </p>
        </div>

        <ol className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-20 lg:gap-5">
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal="olcek"
              style={{ '--gecikme': `${i * 120}ms` } as CSSProperties}
              className="group relative flex flex-col overflow-hidden rounded-[28px] bg-white/[0.06] p-7 ring-1 ring-white/10 backdrop-blur-sm transition-[background-color,transform] duration-500 ease-akis hover:-translate-y-1.5 hover:bg-white/[0.1] lg:p-8"
            >
              <span className={`pointer-events-none absolute -top-1/3 -right-1/3 size-[90%] rounded-full bg-radial ${TONES[i].glow} to-transparent opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100`} />
              <span className="block font-baslik text-[clamp(64px,7vw,96px)] leading-none font-extrabold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--color-lime)]">
                0{i + 1}
              </span>
              <span className={`mt-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-baslik text-[13px] font-bold ${TONES[i].chip}`}>
                <span className={`size-2 rounded-full ${TONES[i].dot}`} />
                {s.title}
              </span>
              <p className="mt-4 mb-6 text-[16px] leading-relaxed text-white/80">{s.text}</p>
              <p className="mt-auto border-t border-dashed border-white/15 pt-4 font-baslik text-[14px] font-bold text-lime">{s.meta}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-20">
          {materials.map((m, i) => (
            <li key={m} data-reveal="" style={{ '--gecikme': `${i * 80}ms` } as CSSProperties} className="flex items-center gap-5 font-baslik text-[clamp(17px,1.7vw,22px)] font-bold tracking-[-0.02em]">
              {i > 0 && <Daisy className="size-5 shrink-0" petal="var(--color-lime)" heart="var(--color-murekkep)" />}
              {m}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
