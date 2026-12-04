import { setRequestLocale } from 'next-intl/server';
import { CategoryTiles } from '@/components/home/CategoryTiles';
import { Hero } from '@/components/home/Hero';
import { HowItsMade } from '@/components/home/HowItsMade';
import { InstagramMosaic } from '@/components/home/InstagramMosaic';
import { Marquee } from '@/components/home/Marquee';
import { Picks } from '@/components/home/Picks';
import { StoryIntro } from '@/components/home/StoryIntro';
import { PRODUCTS } from '@/data/products';
import { getProduct, homePicks } from '@/lib/catalog';
import type { Locale } from '@/lib/types';

const SPOTLIGHT = 'lovely-bag-x-sunset-pop';

export default async function AnaSayfa({ params }: PageProps<'/[locale]'>) {
  const { locale: l } = await params;
  const locale = l as Locale;
  setRequestLocale(locale);
  const picks = homePicks(PRODUCTS, 6);
  const spotlight = getProduct(PRODUCTS, SPOTLIGHT) ?? picks[0];

  return (
    <>
      <Hero spotlight={spotlight} />
      <Marquee />
      <Picks products={picks} locale={locale} />
      <CategoryTiles locale={locale} />
      <HowItsMade />
      <InstagramMosaic />
      <StoryIntro locale={locale} />
    </>
  );
}
