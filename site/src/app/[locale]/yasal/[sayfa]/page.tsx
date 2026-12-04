import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { Daisy, IconInstagram, IconMail } from '@/components/icons';
import { Stitch } from '@/components/ui/Stitch';
import { CONTACT_EMAIL, INSTAGRAM_HANDLE } from '@/config/shop';
import { LEGAL } from '@/data/legal';
import { LEGAL_SLUGS, type LegalSlug } from '@/data/legal-slugs';
import { parseLegal } from '@/lib/legal-format';
import type { Locale } from '@/lib/types';
import { lp } from '@/lib/url';

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_SLUGS.map((sayfa) => ({ sayfa }));
}

const isSlug = (s: string): s is LegalSlug => (LEGAL_SLUGS as readonly string[]).includes(s);

export async function generateMetadata({ params }: PageProps<'/[locale]/yasal/[sayfa]'>): Promise<Metadata> {
  const { locale, sayfa } = await params;
  if (!isSlug(sayfa)) return {};
  return { title: LEGAL[sayfa].title[locale as Locale] };
}

export default async function YasalSayfa({ params }: PageProps<'/[locale]/yasal/[sayfa]'>) {
  const { locale: l, sayfa } = await params;
  const locale = l as Locale;
  if (!isSlug(sayfa)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'legal' });
  const doc = LEGAL[sayfa];
  const blocks = parseLegal(doc.body[locale]);

  return (
    <div className="kap pt-10 pb-24 lg:pt-16">
      <header className="max-w-[900px]">
        <p className="flex items-center gap-2 font-baslik text-[14px] font-bold text-mor [animation:yuksel_0.8s_var(--ease-akis)_both]">
          <span className="size-2 rounded-full bg-lime" />
          {t('nav')}
        </p>
        <h1 className="mt-4 text-[clamp(38px,6.4vw,84px)] leading-[0.92] font-extrabold tracking-[-0.05em] [animation:yuksel_1s_var(--ease-akis)_80ms_both]">
          {doc.title[locale]}
        </h1>
        <div
          role="note"
          className="mt-8 flex items-start gap-3 rounded-[18px] bg-lavanta px-5 py-4 [animation:yuksel_1s_var(--ease-akis)_160ms_both]"
        >
          <span className="relative mt-1.5 flex size-2.5 shrink-0">
            <span className="absolute inset-0 animate-ping rounded-full bg-mor/50" />
            <span className="relative size-2.5 rounded-full bg-mor" />
          </span>
          <p>
            <strong className="block font-baslik text-[16px] text-mor-koyu">{t('draft')}</strong>
            <span className="text-[14px] text-mor-koyu/80">{t('draftNote')}</span>
          </p>
        </div>
      </header>

      <Stitch className="mt-12 opacity-80" />

      <div className="mt-12 grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
        <nav aria-label={t('nav')} className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <ul className="flex gap-2 overflow-x-auto pb-2 max-lg:-mx-[max(5vw,18px)] max-lg:px-[max(5vw,18px)] max-lg:[scrollbar-width:none] lg:flex-col lg:gap-1">
            {LEGAL_SLUGS.map((s) => {
              const active = s === sayfa;
              return (
                <li key={s} className="shrink-0">
                  <a
                    href={lp(locale, `/yasal/${s}/`)}
                    aria-current={active ? 'page' : undefined}
                    className={`group flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[14.5px] font-semibold whitespace-nowrap transition-colors duration-200 lg:whitespace-normal ${
                      active ? 'bg-murekkep text-white' : 'text-murekkep-soluk hover:bg-white hover:text-murekkep'
                    }`}
                  >
                    <span className={`size-1.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-150 ${active ? 'bg-lime' : 'bg-cizgi'}`} />
                    {LEGAL[s].title[locale]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <article className="max-w-[72ch] min-w-0">
          {blocks.map((b, i) => {
            switch (b.type) {
              case 'h2':
                return (
                  <h2 key={i} data-reveal="" className="mt-12 mb-4 text-[clamp(22px,2.4vw,28px)] font-bold tracking-[-0.025em] first:mt-0">
                    {b.text}
                  </h2>
                );
              case 'p':
                return (
                  <p key={i} className="mt-4 text-[16.5px] leading-[1.75] text-murekkep/85">
                    {b.text}
                  </p>
                );
              case 'ul':
                return (
                  <ul key={i} className="mt-4 flex flex-col gap-2.5">
                    {b.items.map((it, j) => (
                      <li key={j} className="flex gap-3 text-[16.5px] leading-[1.7] text-murekkep/85">
                        <Daisy className="mt-[0.3em] size-4 shrink-0" petal="var(--color-mor-acik)" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                );
              case 'seller':
                return <SellerCard key={i} t={t} />;
            }
          })}
          <p className="mt-14 border-t border-cizgi pt-6 text-[13.5px] text-murekkep-soluk">{t('updated')}</p>
        </article>
      </div>
    </div>
  );
}

function SellerCard({ t }: { t: Awaited<ReturnType<typeof getTranslations<'legal'>>> }) {
  const pending = (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-krem px-2.5 py-0.5 text-[13px] font-semibold text-murekkep-soluk">
      <span className="size-1.5 rounded-full bg-seftali" />
      {t('pending')}
    </span>
  );
  const rows: [string, ReactNode][] = [
    [t('sellerFields.title'), pending],
    [t('sellerFields.address'), pending],
    [t('sellerFields.taxOffice'), pending],
    [t('sellerFields.taxNumber'), pending],
    [t('sellerFields.mersis'), pending],
    [t('sellerFields.kep'), pending],
    [
      t('sellerFields.email'),
      <span key="e" className="inline-flex items-center gap-2 font-semibold text-murekkep">
        <IconMail className="size-4 text-mor" />
        {CONTACT_EMAIL}
      </span>,
    ],
    [
      t('sellerFields.instagram'),
      <span key="i" className="inline-flex items-center gap-2 font-semibold text-murekkep">
        <IconInstagram className="size-4 text-mor" />
        {INSTAGRAM_HANDLE}
      </span>,
    ],
  ];
  return (
    <section data-reveal="olcek" aria-label={t('seller')} className="my-8 rounded-[22px] bg-white p-6 shadow-[0_0_0_1px_var(--color-cizgi),0_30px_60px_-44px_rgb(41_36_57/0.4)] sm:p-8">
      <h3 className="font-baslik text-[18px] font-bold">{t('seller')}</h3>
      <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {rows.map(([k, v]) => (
          <div key={k} className="min-w-0">
            <dt className="text-[12.5px] font-semibold text-murekkep-soluk">{k}</dt>
            <dd className="mt-1 text-[15px] break-words">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
