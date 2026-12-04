import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CheckoutView } from '@/components/checkout/CheckoutForm';
import type { Locale } from '@/lib/types';

export async function generateMetadata({ params }: PageProps<'/[locale]/odeme'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'checkout' });
  return { title: t('title'), robots: { index: false } };
}

export default async function Page({ params }: PageProps<'/[locale]/odeme'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <CheckoutView />;
}
