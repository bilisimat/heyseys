import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';
import { Daisy, IconArrow } from '@/components/icons';
import { Magnetic } from '@/components/motion/Magnetic';
import { Parallax } from '@/components/motion/Parallax';
import { ScrollWords } from '@/components/motion/ScrollWords';
import { Stitch } from '@/components/ui/Stitch';
import { ATMOSPHERE } from '@/data/atmosphere';
import { ATMOSPHERE_WIDTHS, imageSources } from '@/lib/images';
import type { Locale } from '@/lib/types';
import { lp } from '@/lib/url';

/** Markanın kendi Instagram cümlesi, kaydırdıkça kelime kelime koyulaşır; ardından Hikâyemiz girişi. */
export function StoryIntro({ locale }: { locale: Locale }) {
  const t = useTranslations('home');
  const quote = t('storyQuote');
  const a = ATMOSPHERE[6];
  const b = ATMOSPHERE[5];

  return (
    <section className="relative overflow-x-clip pt-24 pb-28 lg:pt-32 lg:pb-40">
      <Daisy className="pointer-events-none absolute top-16 left-[4%] size-16 animate-[don_28s_linear_infinite] max-md:hidden" petal="var(--color-lavanta)" />
      <Daisy className="pointer-events-none absolute right-[6%] bottom-24 size-24 animate-[don_34s_linear_infinite_reverse] max-md:hidden" petal="var(--color-lime-acik)" />

      <div className="kap">
        <div className="mx-auto max-w-[1100px] text-center">
          <ScrollWords
            as="blockquote"
            text={quote}
            accentFrom={quote.split(' ').length - 4}
            className="font-baslik text-[clamp(36px,6.2vw,92px)] leading-[0.98] font-extrabold tracking-[-0.05em]"
          />
          <p data-reveal="" className="mt-6 font-baslik text-[15px] font-bold text-murekkep-soluk">— {t('storyQuoteSource')}</p>
        </div>

        <Stitch className="mx-auto mt-16 max-w-[520px]" color="var(--color-mor-acik)" />

        <div className="mt-16 grid items-center gap-12 lg:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="relative mx-auto grid w-full max-w-[520px] grid-cols-[1.15fr_1fr] items-start gap-4">
            <Parallax speed={0.12}>
              <Arch base={a.base} w={a.w} h={a.h} />
            </Parallax>
            <Parallax speed={-0.18} className="mt-16">
              <Arch base={b.base} w={b.w} h={b.h} round="rounded-b-[999px] rounded-t-[28px]" />
            </Parallax>
          </div>
          <div>
            <p data-reveal="" className="text-[clamp(20px,2vw,26px)] leading-[1.5] font-medium tracking-[-0.01em] text-murekkep/90">
              {t('storyText')}
            </p>
            <div data-reveal="" style={{ '--gecikme': '120ms' } as CSSProperties} className="mt-9">
              <Magnetic>
                <a href={lp(locale, '/hikayemiz/')} className="kapsul kapsul-cizgi group h-14 px-7 text-[16px]">
                  {t('storyCta')}
                  <IconArrow className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Arch({ base, w, h, round = 'rounded-t-[999px] rounded-b-[28px]' }: { base: string; w: number; h: number; round?: string }) {
  const img = imageSources(base, ATMOSPHERE_WIDTHS);
  return (
    <div data-reveal="olcek" className={`overflow-hidden bg-lavanta ${round}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...img} sizes="(min-width: 1024px) 280px, 46vw" alt="" width={w} height={h} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-[1.4s] ease-akis hover:scale-105" />
    </div>
  );
}
