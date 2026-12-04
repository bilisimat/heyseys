import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CollectionView } from '@/components/product/CollectionView';
import type { Locale } from '@/lib/types';

export async function generateMetadata({ params }: PageProps<'/[locale]/koleksiyon'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'collection' });
  return { title: t('title') };
}

export default async function CollectionPage({ params }: PageProps<'/[locale]/koleksiyon'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <CollectionView locale={locale as Locale} />;
}
