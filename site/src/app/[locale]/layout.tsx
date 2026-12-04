import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { RevealScript } from '@/components/motion/RevealScript';
import { Providers } from '@/components/Providers';
import { AnnouncementBar } from '@/components/shell/AnnouncementBar';
import { Footer } from '@/components/shell/Footer';
import { Header } from '@/components/shell/Header';
import { SkipLink } from '@/components/shell/SkipLink';
import { PRODUCTS } from '@/data/products';
import { routing } from '@/i18n/routing';
import { visibleCategories } from '@/lib/catalog';
import { SITE_ICONS } from '@/lib/site-icons';
import { dmSans, manrope } from '../fonts';
import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    title: { default: t('title'), template: `%s · heysey's` },
    description: t('description'),
    icons: SITE_ICONS,
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const categories = visibleCategories(PRODUCTS);

  return (
    <html lang={locale} className={`${manrope.variable} ${dmSans.variable}`}>
      <body>
        <RevealScript />
        <NextIntlClientProvider>
          <Providers>
            <SkipLink />
            <AnnouncementBar />
            <Header locale={locale} categories={categories} />
            <main id="icerik" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer locale={locale} categories={categories} />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
