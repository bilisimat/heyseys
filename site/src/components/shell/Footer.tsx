import { useTranslations } from 'next-intl';
import { Daisy, IconArrow, IconInstagram, IconMail } from '@/components/icons';
import { Stitch } from '@/components/ui/Stitch';
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/config/shop';
import { LEGAL_SLUGS } from '@/data/legal-slugs';
import type { Category, Locale } from '@/lib/types';
import { lp, url } from '@/lib/url';

const YEAR = 2026;

export function Footer({ locale, categories }: { locale: Locale; categories: Category[] }) {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  const col = 'font-baslik text-[13px] font-bold tracking-[0.06em] text-lime';
  const link =
    'inline-block py-1 text-[15px] text-white/80 transition-[color,transform] duration-200 hover:translate-x-1 hover:text-white';

  return (
    <footer className="relative mt-28 overflow-hidden bg-mor text-white" style={{ viewTransitionName: 'alt-bilgi' }}>
      {/* üst kenar: krem zeminden mora dalgalı geçiş + ilmek çizgisi */}
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" className="absolute top-0 left-0 block h-[34px] w-full text-krem lg:h-[60px]">
        <path d="M0 0h1440v22c-120 26-240 26-360 0s-240-26-360 0-240 26-360 0-240-26-360 0V0Z" fill="currentColor" />
      </svg>

      <div className="kap relative pt-24 lg:pt-32">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-[12ch] text-[clamp(40px,7vw,88px)] leading-[0.95] font-extrabold tracking-[-0.045em]" data-reveal="">
            {t('headline')}
          </h2>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="kapsul kapsul-lime group shrink-0"
            data-reveal=""
          >
            <IconInstagram className="size-5" />
            {t('follow')}
            <IconArrow className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        <Stitch className="my-14 opacity-90" />

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          <div>
            <p className={col}>{t('shop')}</p>
            <ul className="mt-4">
              <li>
                <a className={link} href={lp(locale, '/koleksiyon/')}>
                  {t('allProducts')}
                </a>
              </li>
              {categories.map((c) => (
                <li key={c}>
                  <a className={link} href={lp(locale, `/koleksiyon/${c}/`)}>
                    {nav(`categories.${c}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={col}>{t('brand')}</p>
            <ul className="mt-4">
              <li>
                <a className={link} href={lp(locale, '/hikayemiz/')}>
                  {nav('story')}
                </a>
              </li>
              <li>
                <a className={link} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className={col}>{t('legal')}</p>
            <ul className="mt-4">
              {LEGAL_SLUGS.map((s) => (
                <li key={s}>
                  <a className={link} href={lp(locale, `/yasal/${s}/`)}>
                    {t(`legalPages.${s}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className={col}>{t('contact')}</p>
            <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-white/75">{t('contactNote')}</p>
            <p className="mt-4 flex items-center gap-2 text-[15px] font-semibold break-all">
              <IconMail className="size-5 shrink-0 text-lime" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline decoration-white/30 underline-offset-4 hover:decoration-lime">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="mt-2 flex items-center gap-2 text-[15px] font-semibold">
              <IconInstagram className="size-5 shrink-0 text-lime" />
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-lime">
                {INSTAGRAM_HANDLE}
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* dev logo: alttan taşan, yavaşça süzülen */}
      <div className="kap relative mt-16 flex items-end justify-between gap-6 pb-8">
        <div className="relative z-10 flex flex-col gap-1 text-[13px] text-white/65">
          <p>{t('copyright', { year: YEAR })}</p>
          <p>{t('made')}</p>
          <p className="text-white/45">{t('draftNote')}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={url('/logo.png')}
          alt=""
          aria-hidden="true"
          width={640}
          height={427}
          loading="lazy"
          className="pointer-events-none relative -mb-16 w-[min(46vw,420px)] translate-y-6 animate-suzul drop-shadow-[0_30px_40px_rgb(20_10_60/0.35)]"
        />
        <Daisy className="pointer-events-none absolute right-[38%] bottom-10 size-10 animate-[spin_14s_linear_infinite] opacity-90 max-md:hidden" petal="#fff" />
      </div>
    </footer>
  );
}
