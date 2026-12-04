import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CollectionView } from '@/components/product/CollectionView';
import { PRODUCTS } from '@/data/products';
import { visibleCategories } from '@/lib/catalog';
import type { Category, Locale } from '@/lib/types';

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleCategories(PRODUCTS).map((kategori) => ({ kategori }));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/koleksiyon/[kategori]'>): Promise<Metadata> {
  const { locale, kategori } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return { title: t(`categories.${kategori as Category}`) };
}

export default async function CategoryPage({ params }: PageProps<'/[locale]/koleksiyon/[kategori]'>) {
  const { locale, kategori } = await params;
  if (!visibleCategories(PRODUCTS).includes(kategori as Category)) notFound();
  setRequestLocale(locale as Locale);
  return <CollectionView locale={locale as Locale} category={kategori as Category} />;
}
