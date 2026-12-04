import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';
import { Daisy } from '@/components/icons';
import { Bubbles } from '@/components/ui/Bubbles';
import { Stitch } from '@/components/ui/Stitch';
import { PRODUCTS } from '@/data/products';
import { listProducts, visibleCategories } from '@/lib/catalog';
import { CATEGORY_COLOR } from '@/lib/category-style';
import type { Category, Locale } from '@/lib/types';
import { lp } from '@/lib/url';
import { ProductGrid } from './ProductGrid';

export function CollectionView({ locale, category }: { locale: Locale; category?: Category }) {
  const t = useTranslations('collection');
  const nav = useTranslations('nav');
  const products = listProducts(PRODUCTS, category);
  const all = listProducts(PRODUCTS);
  const cats = visibleCategories(PRODUCTS);
  const title = category ? nav(`categories.${category}`) : t('title');

  const pills: { key: string; href: string; label: string; count: number; color?: string; active: boolean }[] = [
    { key: 'all', href: lp(locale, '/koleksiyon/'), label: t('all'), count: all.length, active: !category },
    ...cats.map((c) => ({
      key: c,
      href: lp(locale, `/koleksiyon/${c}/`),
      label: nav(`categories.${c}`),
      count: listProducts(PRODUCTS, c).length,
      color: CATEGORY_COLOR[c].dot,
      active: category === c,
    })),
  ];

  return (
    <>
      <section className="relative overflow-hidden">
        <Bubbles
          className="max-md:opacity-60"
          items={[
            { x: '78%', y: '18%', size: 54 },
            { x: '88%', y: '52%', size: 22 },
            { x: '70%', y: '62%', size: 14, color: 'var(--color-mor-acik)' },
          ]}
        />
        <Daisy className="pointer-events-none absolute top-[14%] right-[8%] size-[clamp(90px,13vw,170px)] animate-[spin_36s_linear_infinite] max-md:hidden" petal="#fff" />
        <div className="kap relative pt-10 pb-10 lg:pt-16 lg:pb-14">
          <p className="flex items-center gap-2 font-baslik text-[14px] font-bold text-mor [animation:yuksel_0.8s_var(--ease-akis)_both]">
            <span className="size-2 rounded-full bg-lime" />
            {t('label')}
          </p>
          <h1 className="mt-4 flex items-start gap-3 text-[clamp(52px,10vw,132px)] leading-[0.88] font-extrabold tracking-[-0.055em] [animation:yuksel_1s_var(--ease-akis)_80ms_both]">
            {title}
            <span className="mt-[0.25em] rounded-full bg-lime px-3 py-1.5 font-baslik text-[clamp(13px,1.3vw,16px)] leading-none font-bold tracking-normal text-murekkep tabular-nums">
              {products.length}
            </span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-murekkep-soluk [animation:yuksel_1s_var(--ease-akis)_160ms_both]">
            {t('intro')}
          </p>

          <nav aria-label={t('filter')} className="mt-9 [animation:yuksel_1s_var(--ease-akis)_240ms_both]">
            <ul className="flex flex-wrap gap-2">
              {pills.map((p) => (
                <li key={p.key}>
                  <a
                    href={p.href}
                    aria-current={p.active ? 'page' : undefined}
                    className={`group flex h-11 items-center gap-2 rounded-full pr-2 pl-4 font-baslik text-[14.5px] font-bold transition-[background-color,color,transform] duration-200 ease-yay hover:-translate-y-0.5 ${
                      p.active ? 'bg-murekkep text-white' : 'bg-white text-murekkep shadow-[inset_0_0_0_1px_var(--color-cizgi)] hover:shadow-[inset_0_0_0_1.5px_var(--color-murekkep)]'
                    }`}
                  >
                    {p.color && <span className="size-2.5 rounded-full" style={{ background: p.color } as CSSProperties} />}
                    {p.label}
                    <span
                      className={`grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-[12px] tabular-nums ${
                        p.active ? 'bg-white/15 text-lime' : 'bg-krem text-murekkep-soluk'
                      }`}
                    >
                      {p.count}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <Stitch className="kap" color="var(--color-mor-acik)" />
      </section>

      <section className="kap pt-12 lg:pt-16">
        {products.length ? <ProductGrid products={products} locale={locale} /> : <p className="py-20 text-center text-murekkep-soluk">{t('empty')}</p>}
      </section>
    </>
  );
}
