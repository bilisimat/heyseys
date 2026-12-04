import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';
import { IconArrow } from '@/components/icons';
import { availability } from '@/lib/availability';
import { imageSources } from '@/lib/images';
import type { Locale, Product } from '@/lib/types';
import { lp } from '@/lib/url';
import { Badges } from './Badges';
import { Price } from './Price';

export const CARD_SIZES = '(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 48vw';

const DOT: Record<string, string> = {
  stokta: 'bg-lime-koyu',
  siparis: 'bg-mor-acik',
  tukendi: 'bg-murekkep-soluk/50',
};

export function ProductCard({
  product,
  locale,
  index = 0,
  eager = false,
}: {
  product: Product;
  locale: Locale;
  index?: number;
  eager?: boolean;
}) {
  const t = useTranslations('product');
  const kind = availability(product).kind;
  const soldOut = kind === 'tukendi';
  const [first, second] = product.images;
  const a = imageSources(first);
  const b = second ? imageSources(second) : null;

  return (
    <article
      data-testid="product-card"
      data-reveal=""
      style={{ '--gecikme': `${(index % 3) * 90}ms` } as CSSProperties}
      className="group relative"
    >
      <a href={lp(locale, `/urun/${product.slug}/`)} className="block rounded-[20px] outline-offset-4">
        <div className="relative aspect-square overflow-hidden rounded-[18px] bg-white shadow-[0_0_0_1px_var(--color-cizgi)] transition-[transform,box-shadow] duration-[180ms] ease-yay group-hover:-translate-y-1 group-hover:scale-[1.012] group-hover:shadow-[0_26px_44px_-26px_rgb(41_36_57/0.55)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...a}
            sizes={CARD_SIZES}
            alt={product.name}
            width={1200}
            height={1200}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className={`absolute inset-0 size-full object-cover transition-[transform,opacity,filter] duration-700 ease-akis group-hover:scale-[1.045] ${
              b ? 'group-hover:opacity-0' : ''
            } ${soldOut ? 'opacity-75 grayscale-[0.4]' : ''}`}
          />
          {b && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              {...b}
              sizes={CARD_SIZES}
              alt=""
              aria-hidden="true"
              width={1200}
              height={1200}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full scale-[1.08] object-cover opacity-0 transition-[transform,opacity] duration-700 ease-akis group-hover:scale-100 group-hover:opacity-100"
            />
          )}
          <Badges product={product} className="absolute top-3 left-3 right-3" />
          <span className="absolute right-3 bottom-3 grid size-11 translate-y-3 place-items-center rounded-full bg-white text-murekkep opacity-0 shadow-[0_10px_24px_-12px_rgb(41_36_57/0.6)] transition-[transform,opacity] duration-300 ease-yay group-hover:translate-y-0 group-hover:opacity-100 max-lg:hidden">
            <IconArrow className="size-[18px] -rotate-45" />
          </span>
        </div>

        <div className="mt-4 px-1">
          <h3 className="font-baslik text-[15px] leading-snug font-bold tracking-[-0.01em] sm:text-[16.5px]">
            <span className="bg-[linear-gradient(var(--color-lime),var(--color-lime))] bg-[length:0%_6px] bg-[position:0_88%] bg-no-repeat transition-[background-size] duration-500 ease-akis group-hover:bg-[length:100%_6px]">
              {product.name}
            </span>
          </h3>
          <div className="mt-1.5 flex min-h-6 flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <Price product={product} className="text-[15px]" />
            <span className="flex items-center gap-1.5 text-[12.5px] font-medium text-murekkep-soluk">
              <span className={`size-1.5 rounded-full ${DOT[kind]}`} />
              {t(`status.${kind}`)}
            </span>
          </div>
        </div>
      </a>
    </article>
  );
}
