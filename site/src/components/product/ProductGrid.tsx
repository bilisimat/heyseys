import type { Locale, Product } from '@/lib/types';
import { ProductCard } from './ProductCard';

export function ProductGrid({ products, locale, eagerCount = 3 }: { products: Product[]; locale: Locale; eagerCount?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3.5 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-y-14 xl:gap-x-8">
      {products.map((p, i) => (
        <li key={p.id} className="min-w-0">
          <ProductCard product={p} locale={locale} index={i} eager={i < eagerCount} />
        </li>
      ))}
    </ul>
  );
}
