import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { CSSProperties } from 'react';
import { Daisy, IconArrow, IconInstagram } from '@/components/icons';
import { Magnetic } from '@/components/motion/Magnetic';
import { Parallax } from '@/components/motion/Parallax';
import { ScrollWords } from '@/components/motion/ScrollWords';
import { ImageStrip } from '@/components/story/ImageStrip';
import { Bubbles } from '@/components/ui/Bubbles';
import { Stitch } from '@/components/ui/Stitch';
import { INSTAGRAM_URL } from '@/config/shop';
import { ATMOSPHERE } from '@/data/atmosphere';
import { ATMOSPHERE_WIDTHS, imageSources } from '@/lib/images';
import type { Locale } from '@/lib/types';
import { lp } from '@/lib/url';

export async function generateMetadata({ params }: PageProps<'/[locale]/hikayemiz'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'story' });
  return { title: t('title'), description: t('lead') };
}

const COLLAGE = [
  { a: ATMOSPHERE[1], speed: 0.1, cls: 'mt-24 rounded-[28px]', delay: 200 },
  { a: ATMOSPHERE[5], speed: -0.14, cls: 'rounded-t-[999px] rounded-b-[32px]', delay: 0 },
  { a: ATMOSPHERE[4], speed: 0.2, cls: 'mt-40 rounded-[28px] max-md:hidden', delay: 320 },
];

const VALUE_TONES = ['bg-lime', 'bg-lavanta', 'bg-white', 'bg-seftali/60'];

export default async function Hikayemiz({ params }: PageProps<'/[locale]/hikayemiz'>) {
  const { locale: l } = await params;
  const locale = l as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'story' });
  const values = t.raw('values') as { title: string; text: string }[];

  return (
    <>
      {/* Açılış */}
      <section className="relative overflow-x-clip">
        <Bubbles
          className="max-md:opacity-60"
          items={[
            { x: '82%', y: '10%', size: 64 },
            { x: '92%', y: '34%', size: 20 },
            { x: '6%', y: '58%', size: 16, color: 'var(--color-mor-acik)' },
          ]}
        />
        <div className="kap relative pt-10 lg:pt-16">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 font-baslik text-[13px] font-bold text-murekkep shadow-[inset_0_0_0_1px_var(--color-cizgi)] [animation:yuksel_0.8s_var(--ease-akis)_both]">
            <span className="grid size-7 place-items-center rounded-full bg-lime">
              <Daisy className="size-5 animate-[don_9s_linear_infinite]" petal="#fff" />
            </span>
            {t('eyebrow')}
          </p>
          <h1 className="mt-6 text-[clamp(64px,14vw,200px)] leading-[0.86] font-extrabold tracking-[-0.06em]">
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <span className="block [animation:satir_1.2s_var(--ease-akis)_120ms_both]">{t('title')}</span>
            </span>
          </h1>
          <p className="mt-8 max-w-[30ch] font-baslik text-[clamp(22px,2.6vw,34px)] leading-[1.2] font-bold tracking-[-0.03em] text-mor [animation:yuksel_1s_var(--ease-akis)_420ms_both]">
            {t('lead')}
          </p>
        </div>

        <div className="kap relative mt-12 grid grid-cols-2 items-start gap-4 md:grid-cols-3 lg:mt-4 lg:gap-6">
          {COLLAGE.map(({ a, speed, cls, delay }) => {
            const img = imageSources(a.base, ATMOSPHERE_WIDTHS);
            return (
              <Parallax key={a.base} speed={speed} className={cls.includes('max-md:hidden') ? 'max-md:hidden' : ''}>
                <div className={`overflow-hidden bg-lavanta [animation:maske-ac_1.5s_var(--ease-akis)_both] ${cls.replace('max-md:hidden', '')}`} style={{ animationDelay: `${300 + delay}ms` } as CSSProperties}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img {...img} sizes="(min-width: 768px) 31vw, 46vw" alt={t('imageAlt')} width={a.w} height={a.h} className="aspect-[3/4] w-full object-cover" />
                </div>
              </Parallax>
            );
          })}
        </div>
      </section>

      {/* Hakkında metni */}
      <section className="kap py-24 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
          <p data-reveal="" className="flex items-center gap-2 self-start font-baslik text-[14px] font-bold text-mor lg:sticky lg:top-28">
            <Daisy className="size-5" petal="var(--color-mor-acik)" />
            heysey&apos;s
          </p>
          <div>
            <ScrollWords text={t('p1')} className="font-baslik text-[clamp(26px,3.6vw,50px)] leading-[1.14] font-bold tracking-[-0.035em]" />
            <p data-reveal="" className="mt-10 max-w-[52ch] text-[clamp(18px,1.6vw,21px)] leading-relaxed text-murekkep-soluk">
              {t('p2')}
            </p>
          </div>
        </div>
      </section>

      {/* Alıntı bandı */}
      <section className="relative mx-[max(1.2vw,8px)] overflow-hidden rounded-[36px] bg-lime py-20 lg:rounded-[48px] lg:py-32">
        <Daisy className="pointer-events-none absolute -top-12 -left-12 size-56 animate-[don_40s_linear_infinite] opacity-60" petal="#fff" />
        <Daisy className="pointer-events-none absolute -right-10 -bottom-16 size-72 animate-[don_52s_linear_infinite_reverse] opacity-50" petal="#fff" />
        <figure className="kap relative text-center">
          <blockquote data-reveal="olcek" className="mx-auto max-w-[18ch] font-baslik text-[clamp(38px,6.6vw,100px)] leading-[0.96] font-extrabold tracking-[-0.05em]">
            “{t('quote1')}”
          </blockquote>
          <figcaption data-reveal="" className="mt-8 font-baslik text-[15px] font-bold text-murekkep/70">
            — {t('quoteSource')}
          </figcaption>
        </figure>
      </section>

      {/* Değerler */}
      <section className="kap py-24 lg:py-36">
        <h2 data-reveal="" className="max-w-[14ch] text-[clamp(38px,5.6vw,78px)] leading-[0.92] font-extrabold tracking-[-0.05em]">
          {t('valuesTitle')}
        </h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {values.map((v, i) => (
            <li
              key={v.title}
              data-reveal="olcek"
              style={{ '--gecikme': `${i * 100}ms` } as CSSProperties}
              className={`group flex min-h-[260px] flex-col rounded-[28px] p-7 transition-transform duration-500 ease-yay hover:-translate-y-2 hover:rotate-[-1deg] ${VALUE_TONES[i]} ${i === 2 ? 'shadow-[inset_0_0_0_1px_var(--color-cizgi)]' : ''}`}
            >
              <span className="grid size-12 place-items-center rounded-full bg-murekkep transition-transform duration-500 ease-yay group-hover:rotate-90">
                <Daisy className="size-7" petal="#fff" />
              </span>
              <h3 className="mt-auto pt-10 text-[22px] font-bold tracking-[-0.03em]">{v.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-murekkep/75">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Akan fotoğraflar */}
      <section className="pb-24 lg:pb-36">
        <div className="kap">
          <p data-reveal="" className="max-w-[22ch] font-baslik text-[clamp(26px,3vw,40px)] leading-[1.05] font-extrabold tracking-[-0.04em]">
            “{t('quote2')}”
          </p>
          <Stitch className="mt-8 max-w-[420px]" />
        </div>
        <div className="mt-12">
          <ImageStrip alt={t('imageAlt')} />
        </div>
      </section>

      {/* Çağrı */}
      <section className="kap pb-24 lg:pb-32">
        <div data-reveal="olcek" className="relative overflow-hidden rounded-[36px] bg-mor px-6 py-16 text-center text-white sm:px-12 lg:rounded-[48px] lg:py-24">
          <Bubbles
            items={[
              { x: '8%', y: '18%', size: 40 },
              { x: '86%', y: '60%', size: 56 },
              { x: '74%', y: '14%', size: 14 },
            ]}
          />
          <h2 className="relative mx-auto max-w-[16ch] text-[clamp(34px,5vw,68px)] leading-[0.95] font-extrabold tracking-[-0.05em]">{t('ctaTitle')}</h2>
          <div className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic>
              <a href={lp(locale, '/koleksiyon/')} className="kapsul kapsul-lime group h-14 px-8 text-[16px]">
                {t('cta')}
                <IconArrow className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="kapsul h-14 border-[1.5px] border-white/40 px-7 text-[16px] text-white hover:bg-white/10">
              <IconInstagram className="size-[18px]" />
              {t('follow')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
