import { useTranslations } from 'next-intl';
import { IconArrow } from '@/components/icons';
import { Stitch } from '@/components/ui/Stitch';
import { PRODUCTS } from '@/data/products';
import { availability } from '@/lib/availability';
import { listProducts } from '@/lib/catalog';
import type { Locale, Product } from '@/lib/types';
import { lp } from '@/lib/url';
import { ProductCard } from './ProductCard';

/** Aynı kategoriden tükenmemiş 4 ürün; kategori yetmezse diğer ürünlerle tamamlanır. */
export function relatedProducts(product: Product, all: Product[] = PRODUCTS, n = 4): Product[] {
  const ok = (p: Product) => p.id !== product.id && availability(p).kind !== 'tukendi';
  const same = listProducts(all, product.category).filter(ok);
  const rest = listProducts(all).filter((p) => ok(p) && p.category !== product.category);
  return [...same, ...rest].slice(0, n);
}

export function Related({ product, locale }: { product: Product; locale: Locale }) {
  const t = useTranslations('product');
  const items = relatedProducts(product);
  if (!items.length) return null;
  return (
    <section data-testid="related" className="kap mt-28">
      <Stitch color="var(--color-mor-acik)" className="mb-12" />
      <div className="mb-10 flex items-end justify-between gap-6">
        <h2 className="max-w-[16ch] text-[clamp(30px,4.4vw,52px)] font-extrabold tracking-[-0.04em]" data-reveal="">
          {t('related')}
        </h2>
        <a href={lp(locale, `/koleksiyon/${product.category}/`)} className="group flex shrink-0 items-center gap-2 font-baslik text-[15px] font-bold text-mor">
          {t('relatedAll')}
          <IconArrow className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      </div>
      <ul className="grid grid-cols-2 gap-x-3.5 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {items.map((p, i) => (
          <li key={p.id} className="min-w-0">
            <ProductCard product={p} locale={locale} index={i} />
          </li>
        ))}
      </ul>
    </section>
  );
}
