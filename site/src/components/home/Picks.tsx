import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';
import { IconArrow } from '@/components/icons';
import { ProductGrid } from '@/components/product/ProductGrid';
import type { Locale, Product } from '@/lib/types';
import { lp } from '@/lib/url';

export function SectionHead({ eyebrow, title, lead, dark = false }: { eyebrow: string; title: string; lead?: string; dark?: boolean }) {
  return (
    <div>
      <p data-reveal="" className={`flex items-center gap-2 font-baslik text-[14px] font-bold ${dark ? 'text-lime' : 'text-mor'}`}>
        <span className={`size-2 rounded-full bg-lime`} />
        {eyebrow}
      </p>
      <h2 data-reveal="" style={{ '--gecikme': '80ms' } as CSSProperties} className="mt-3 max-w-[16ch] text-[clamp(38px,5.6vw,78px)] leading-[0.92] font-extrabold tracking-[-0.05em]">
        {title}
      </h2>
      {lead && (
        <p data-reveal="" style={{ '--gecikme': '160ms' } as CSSProperties} className={`mt-4 max-w-[46ch] text-[17px] leading-relaxed ${dark ? 'text-white/70' : 'text-murekkep-soluk'}`}>
          {lead}
        </p>
      )}
    </div>
  );
}

export function Picks({ products, locale }: { products: Product[]; locale: Locale }) {
  const t = useTranslations('home');
  return (
    <section data-testid="picks" className="kap pt-8 pb-24 lg:pb-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead eyebrow={t('picksEyebrow')} title={t('picksTitle')} lead={t('picksLead')} />
        <a data-reveal="" href={lp(locale, '/koleksiyon/')} className="kapsul kapsul-cizgi group">
          {t('seeAll')}
          <IconArrow className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      </div>
      <div className="mt-12 lg:mt-16">
        <ProductGrid products={products} locale={locale} eagerCount={0} />
      </div>
    </section>
  );
}
