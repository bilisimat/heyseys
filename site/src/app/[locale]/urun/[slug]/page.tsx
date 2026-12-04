import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Badges } from '@/components/product/Badges';
import { BuyBox } from '@/components/product/BuyBox';
import { Gallery } from '@/components/product/Gallery';
import { Perks } from '@/components/product/Perks';
import { ProductFacts } from '@/components/product/ProductFacts';
import { Related } from '@/components/product/Related';
import { copy } from '@/data/copy';
import { PRODUCTS } from '@/data/products';
import { getProduct } from '@/lib/catalog';
import type { Locale } from '@/lib/types';
import { lp } from '@/lib/url';

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.filter((p) => !p.hidden).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/urun/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProduct(PRODUCTS, slug);
  if (!product) return {};
  const about = (copy[product.copyKey] ?? copy.genel).about[locale as Locale];
  return { title: product.name, description: about.slice(0, 155) };
}

export default async function ProductPage({ params }: PageProps<'/[locale]/urun/[slug]'>) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const product = getProduct(PRODUCTS, slug);
  if (!product) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('product');
  const nav = await getTranslations('nav');
  const block = copy[product.copyKey] ?? copy.genel;

  return (
    <>
      <div className="kap pt-6 lg:pt-8">
        <nav aria-label={t('breadcrumb')} className="[animation:belir_0.6s_ease_both]">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] text-murekkep-soluk">
            <li>
              <a href={lp(locale, '/koleksiyon/')} className="hover:text-mor">
                {nav('all')}
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href={lp(locale, `/koleksiyon/${product.category}/`)} className="hover:text-mor">
                {nav(`categories.${product.category}`)}
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-murekkep">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          <div className="min-w-0 [animation:yuksel_1s_var(--ease-akis)_both] lg:sticky lg:top-28 lg:self-start">
            <Gallery product={product} />
          </div>

          <div className="min-w-0 lg:pt-4">
            <div className="[animation:yuksel_1s_var(--ease-akis)_120ms_both]">
              <Badges product={product} />
              <h1 className="mt-4 text-[clamp(34px,4.6vw,58px)] leading-[0.98] font-extrabold tracking-[-0.045em]">{product.name}</h1>
            </div>
            <div className="[animation:yuksel_1s_var(--ease-akis)_220ms_both]">
              <BuyBox product={product} />
              <Perks />
              <ProductFacts block={block} measurements={product.measurements} locale={locale} />
            </div>
          </div>
        </div>
      </div>

      <Related product={product} locale={locale} />
    </>
  );
}
