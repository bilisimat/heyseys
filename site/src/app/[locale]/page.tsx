import { setRequestLocale } from 'next-intl/server';

// Geçici ana sayfa; asıl içerik 9. görevde.
export default async function AnaSayfa({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <main />;
}
