import type { Metadata } from 'next';
import en from '../../messages/en.json';
import tr from '../../messages/tr.json';
import { SITE_ICONS } from '@/lib/site-icons';
import { url } from '@/lib/url';
import { dmSans, manrope } from './fonts';
import './globals.css';

// Statik çıktıda tek bir 404.html üretilir (iki kök layout olduğu için global-not-found).
// Dil bilinmediğinden Türkçe ana metin + İngilizce kısa satır.
export const metadata: Metadata = {
  title: "404 · heysey's",
  robots: { index: false },
  icons: SITE_ICONS,
};

function YarnBall() {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="var(--color-mor)" />
      <g fill="none" stroke="var(--color-lavanta)" strokeWidth="3.2" strokeLinecap="round" opacity="0.9">
        <path d="M14 48c22-10 70-12 92 8" />
        <path d="M10 66c26-14 76-14 100 4" />
        <path d="M22 88c20-14 58-16 80-2" />
        <path d="M40 10c-10 26-8 76 10 100" />
        <path d="M66 8c-14 28-12 80 6 104" />
      </g>
      <circle cx="60" cy="60" r="52" fill="none" stroke="var(--color-mor-koyu)" strokeWidth="3" />
    </svg>
  );
}

export default function GlobalNotFound() {
  const t = tr.notFound;
  const e = en.notFound;
  return (
    <html lang="tr" className={`${manrope.variable} ${dmSans.variable}`}>
      <body>
        <div className="relative flex min-h-svh flex-col overflow-x-clip">
          <header className="kap flex items-center justify-between py-6">
            <a href={url('/tr/')} aria-label="heysey's">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url('/logo-sm.png')} alt="heysey's" width={120} height={80} className="h-14 w-auto" />
            </a>
            <a href={url('/en/')} className="font-baslik text-[14px] font-bold text-murekkep-soluk hover:text-mor">
              EN
            </a>
          </header>

          <main className="kap flex flex-1 flex-col items-center justify-center pt-2 pb-24 text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-baslik text-[13px] font-bold text-mor shadow-[inset_0_0_0_1px_var(--color-cizgi)] [animation:belir_0.8s_ease_both]">
              <span className="size-2 rounded-full bg-lime" />
              {t.label}
            </p>
            <p aria-hidden="true" className="mt-2 flex items-center font-baslik text-[clamp(120px,26vw,300px)] leading-none font-extrabold tracking-[-0.08em] text-murekkep">
              <span className="[animation:yuksel_0.9s_var(--ease-akis)_both]">4</span>
              <span className="relative mx-[0.02em] inline-block size-[0.74em] [animation:yuksel_0.9s_var(--ease-akis)_100ms_both]">
                <span className="block size-full animate-[don_14s_linear_infinite]">
                  <YarnBall />
                </span>
                {/* kaçan ilmek: yumaktan sarkan ip */}
                <svg viewBox="0 0 200 120" className="absolute top-[62%] left-[70%] w-[1.1em] overflow-visible" aria-hidden="true">
                  <path
                    d="M4 10 C 40 60, 80 -10, 120 40 S 170 110, 196 70"
                    fill="none"
                    stroke="var(--color-mor)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="260"
                    className="[animation:ip-dus_1.6s_var(--ease-akis)_0.5s_both]"
                  />
                </svg>
              </span>
              <span className="[animation:yuksel_0.9s_var(--ease-akis)_200ms_both]">4</span>
            </p>

            <h1 className="mt-6 text-[clamp(34px,5vw,64px)] leading-[0.95] font-extrabold tracking-[-0.05em] [animation:yuksel_1s_var(--ease-akis)_300ms_both]">
              {t.title}
            </h1>
            <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-murekkep-soluk [animation:yuksel_1s_var(--ease-akis)_400ms_both]">{t.text}</p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row [animation:yuksel_1s_var(--ease-akis)_500ms_both]">
              <a href={url('/tr/koleksiyon/')} className="kapsul kapsul-mor h-14 px-8 text-[16px]">
                {t.cta}
              </a>
              <a href={url('/tr/')} className="kapsul kapsul-cizgi h-14 px-7 text-[16px]">
                {t.home}
              </a>
            </div>
            <p lang="en" className="mt-12 text-[14px] text-murekkep-soluk [animation:belir_1s_ease_700ms_both]">
              {e.title}{' '}
              <a href={url('/en/koleksiyon/')} className="font-semibold text-mor underline decoration-mor/30 underline-offset-4 hover:decoration-mor">
                {e.cta}
              </a>
            </p>
          </main>
        </div>
      </body>
    </html>
  );
}
