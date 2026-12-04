import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CartView } from '@/components/checkout/CartView';
import type { Locale } from '@/lib/types';

export async function generateMetadata({ params }: PageProps<'/[locale]/sepet'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'cart' });
  return { title: t('title'), robots: { index: false } };
}

export default async function Page({ params }: PageProps<'/[locale]/sepet'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <CartView />;
}
