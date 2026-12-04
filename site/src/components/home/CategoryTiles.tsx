import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';
import { IconArrow } from '@/components/icons';
import { PRODUCTS } from '@/data/products';
import { listProducts, visibleCategories } from '@/lib/catalog';
import { CATEGORY_COLOR } from '@/lib/category-style';
import { imageSources } from '@/lib/images';
import type { Category, Locale } from '@/lib/types';
import { lp } from '@/lib/url';
import { SectionHead } from './Picks';

// Kutuda görünecek ürün (yoksa kategorinin ilk ürünü)
const COVER: Partial<Record<Category, string>> = {
  cantalar: 'tote-bag-combination',
  bereler: 'cherry-olive-beanie',
  aksesuarlar: 'daisy-charm',
};

const COLS: Record<number, string> = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 xl:grid-cols-4' };

export function CategoryTiles({ locale }: { locale: Locale }) {
  const t = useTranslations('home');
  const nav = useTranslations('nav');
  const cats = visibleCategories(PRODUCTS);

  return (
    <section className="kap pb-24 lg:pb-32">
      <SectionHead eyebrow={t('categoriesEyebrow')} title={t('categoriesTitle')} />
      <ul className={`mt-12 grid gap-4 lg:mt-16 lg:gap-5 ${COLS[cats.length] ?? 'md:grid-cols-3'}`}>
        {cats.map((c, i) => {
          const items = listProducts(PRODUCTS, c);
          const cover = items.find((p) => p.slug === COVER[c]) ?? items[0];
          const img = imageSources(cover.images[0]);
          const color = CATEGORY_COLOR[c];
          return (
            <li key={c} data-reveal="olcek" style={{ '--gecikme': `${i * 90}ms` } as CSSProperties}>
              <a
                href={lp(locale, `/koleksiyon/${c}/`)}
                className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[30px] p-7 transition-[border-radius] duration-500 ease-akis hover:rounded-[44px] sm:min-h-[340px] lg:min-h-[440px] lg:p-9"
                style={{ background: color.bg, color: color.ink } as CSSProperties}
              >
                <span className="relative z-10 text-[clamp(36px,3.3vw,54px)] leading-[0.9] font-extrabold tracking-[-0.05em]">{nav(`categories.${c}`)}</span>
                <span className="relative z-10 mt-3 w-fit rounded-full bg-white/70 px-3 py-1 font-baslik text-[13px] font-bold backdrop-blur-sm">
                  {t('categoryCount', { count: items.length })}
                </span>

                <span className="absolute right-[-6%] bottom-[-8%] w-[62%] max-w-[300px] rotate-[7deg] rounded-[26px] bg-white p-2 shadow-[0_30px_60px_-24px_rgb(41_36_57/0.45)] transition-transform duration-700 ease-yay group-hover:-translate-y-3 group-hover:rotate-[-2deg] group-hover:scale-[1.04] lg:p-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img {...img} sizes="(min-width: 1024px) 280px, 56vw" alt="" width={750} height={750} loading="lazy" className="aspect-[4/5] w-full rounded-[20px] object-cover" />
                </span>

                <span className="relative z-10 mt-auto grid size-14 place-items-center rounded-full bg-murekkep text-white transition-transform duration-500 ease-yay group-hover:scale-110 group-hover:rotate-[-45deg]">
                  <IconArrow className="size-5" />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
