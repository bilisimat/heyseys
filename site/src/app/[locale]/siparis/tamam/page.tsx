import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { OrderDone } from '@/components/checkout/OrderDone';
import type { Locale } from '@/lib/types';

export async function generateMetadata({ params }: PageProps<'/[locale]/siparis/tamam'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'order' });
  return { title: t('title'), robots: { index: false } };
}

export default async function Page({ params }: PageProps<'/[locale]/siparis/tamam'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <OrderDone />;
}
