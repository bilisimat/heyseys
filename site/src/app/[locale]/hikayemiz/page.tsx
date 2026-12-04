import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/lib/types';

// İskelet: içerik Görev 9'da.
export async function generateMetadata({ params }: PageProps<'/[locale]/hikayemiz'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'story' });
  return { title: t('title') };
}

export default async function StoryPage({ params }: PageProps<'/[locale]/hikayemiz'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('story');
  return (
    <section className="kap py-24">
      <h1 className="text-[clamp(40px,6vw,72px)]">{t('title')}</h1>
    </section>
  );
}
