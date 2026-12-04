export type Locale = 'tr' | 'en';

export type Category = 'cantalar' | 'bereler' | 'atkilar' | 'aksesuarlar';
export const CATEGORY_ORDER: Category[] = ['cantalar', 'bereler', 'atkilar', 'aksesuarlar'];

export type Tag = 'yeni' | 'limited' | 'cocuk';

/** src/data/copy.ts anahtarları */
export type CopyKey = string;

export interface Measurements {
  widthCm?: number;
  heightCm?: number;
  strapCm?: number;
  baseCm?: number;
  depthCm?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  /** TL, kuruşsuz */
  price: number;
  compareAtPrice?: number;
  tags: Tag[];
  /** '/urunler/<slug>/01' gibi temel yol, uzantısız */
  images: string[];
  copyKey: CopyKey;
  measurements: Measurements;
  stock: number;
  madeToOrder: boolean;
  /** iş günü */
  prepDays: number;
  soldOutManual: boolean;
  hidden: boolean;
  etsyUrl?: string;
}

export type Availability =
  | { kind: 'stokta'; maxQty: number }
  | { kind: 'siparis'; maxQty: number; prepDays: number }
  | { kind: 'tukendi' };

export type Dispatch = { kind: 'stock' } | { kind: 'mto'; days: number };

export interface CartLine {
  productId: string;
  qty: number;
}
