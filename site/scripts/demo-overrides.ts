// SADECE TASLAK İÇİN. Üç durumu (stokta, sipariş üzerine, tükendi) ve Etsy linksiz ürünü
// marka sahibine gösterebilmek için yapılan elle değişiklikler. Gerçek stok bilgisi değildir.
import type { Product } from '../src/lib/types';

export const DEMO_OVERRIDES: { name: string; patch: Partial<Product>; neden: string }[] = [
  { name: 'Golden Haze', patch: { stock: 0 }, neden: '"Sipariş üzerine örülür" durumunu göstermek' },
  { name: 'Berry Crush Beanie', patch: { stock: 0 }, neden: '"Tükendi" ve "Gelince haber ver" durumunu göstermek' },
  { name: 'Daisy Charm', patch: { etsyUrl: undefined }, neden: 'Yurt dışı modunda "gönderilmiyor" durumunu göstermek' },
];

export function applyDemoOverrides(products: Product[]): Product[] {
  return products.map((p) => {
    const o = DEMO_OVERRIDES.find((x) => x.name === p.name);
    if (!o) return p;
    const next = { ...p, ...o.patch };
    if ('etsyUrl' in o.patch && o.patch.etsyUrl === undefined) delete next.etsyUrl;
    return next;
  });
}
