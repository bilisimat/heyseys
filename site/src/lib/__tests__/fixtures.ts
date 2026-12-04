import type { Product } from '@/lib/types';

// Testler için ürün yapıcı: varsayılan stok 1, sipariş üzerine kapalı, hazırlık 15 gün.
export function p(over: Partial<Product> = {}): Product {
  return {
    id: over.id ?? '1',
    slug: over.slug ?? 'urun',
    name: over.name ?? 'Ürün',
    category: over.category ?? 'cantalar',
    price: over.price ?? 1000,
    tags: over.tags ?? [],
    images: over.images ?? [],
    copyKey: over.copyKey ?? 'genel',
    measurements: over.measurements ?? {},
    stock: over.stock ?? 1,
    madeToOrder: over.madeToOrder ?? false,
    prepDays: over.prepDays ?? 15,
    soldOutManual: over.soldOutManual ?? false,
    hidden: over.hidden ?? false,
    ...over,
  };
}
