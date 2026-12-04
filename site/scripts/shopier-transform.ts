// Shopier'den çekilen ham ürün verisini sitenin Product tipine çeviren saf fonksiyonlar.
import { DEFAULT_PREP_DAYS, ETSY_SHOP_URL } from '../src/config/shop';
import { slugify } from '../src/lib/slug';
import type { Category, CopyKey, Measurements, Product, Tag } from '../src/lib/types';

export interface ShopierRow {
  shopier_id: string;
  ad: string;
  fiyat_try: string | null;
  eski_fiyat_kartta: string | null;
  etiketler: string[];
  stok_alanlari: Record<string, string>;
  aciklama: string | null;
  /** kaynak/shopier/ altına göre yollar */
  gorseller: string[];
}

const squash = (s: string) => s.replace(/\s+/g, ' ').trim();

export function cleanName(raw: string): { name: string; tags: Tag[] } {
  const tags: Tag[] = [];
  const withoutNote = raw.replace(/\s*\([^)]*Tahmini kargoya[^)]*\)/gi, '');
  const parts = withoutNote
    .split('|')
    .map(squash)
    .filter(Boolean)
    .filter((part) => {
      if (/^ön sipariş$/i.test(part)) return false;
      if (/^limited edition$/i.test(part)) {
        tags.push('limited');
        return false;
      }
      return true;
    });
  return { name: parts.join(' · '), tags };
}

export function categorize(name: string): Category {
  if (/beanie|bere/i.test(name)) return 'bereler';
  if (/atkı|scarf/i.test(name)) return 'atkilar';
  if (/charm|case|kılıf|anahtarlık/i.test(name)) return 'aksesuarlar';
  return 'cantalar';
}

const MEASURE_FIELDS: Record<string, keyof Measurements> = {
  'Genişlik': 'widthCm',
  'Yükseklik': 'heightCm',
  'Askı uzunluğu': 'strapCm',
  'Taban genişliği': 'baseCm',
  'İç derinlik': 'depthCm',
};

export function extractMeasurements(desc: string): Measurements {
  const out: Measurements = {};
  const re = /(Genişlik|Yükseklik|Askı uzunluğu|Taban genişliği|İç derinlik)\s*:\s*([0-9]+(?:[.,][0-9]+)?)\s*cm/g;
  for (const m of desc.matchAll(re)) {
    const field = MEASURE_FIELDS[m[1]];
    if (field && out[field] === undefined) out[field] = Number(m[2].replace(',', '.'));
  }
  return out;
}

export function parseTL(s: string | null | undefined): number | undefined {
  if (!s) return undefined;
  const digits = s.replace(/[^0-9]/g, '');
  return digits ? Number(digits) : undefined;
}

export function copyKeyFor(desc: string | null, name: string): CopyKey {
  const d = squash(desc ?? '');
  if (/macbook/i.test(name)) return 'kilif';
  if (!d) return 'genel';
  if (d.includes('LIMITED EDITION Cesur renkler')) return 'red-statement';
  if (d.includes('%100 el emeğiyle') || d.startsWith('Ürün Bilgileri')) return 'canta';
  if (d.includes('Fluffy Beanie')) return d.includes('Merino') ? 'bere' : 'bere-kisa';
  if (d.includes('Kişiselleştirme için bana mesaj')) return 'daisy-charm';
  return 'genel';
}

const pad2 = (n: number) => String(n).padStart(2, '0');

export function toProducts(rows: ShopierRow[]): Product[] {
  const used = new Set<string>();
  return rows.map((r) => {
    const { name, tags } = cleanName(r.ad);
    if (r.etiketler.includes('new') && !tags.includes('yeni')) tags.push('yeni');
    let slug = slugify(name);
    if (used.has(slug)) slug = `${slug}-${r.shopier_id}`;
    used.add(slug);

    const category = categorize(name);
    const price = parseTL(r.fiyat_try) ?? 0;
    const old = parseTL(r.eski_fiyat_kartta);

    const product: Product = {
      id: r.shopier_id,
      slug,
      name,
      category,
      price,
      tags,
      images: r.gorseller.map((_, i) => `/urunler/${slug}/${pad2(i + 1)}`),
      copyKey: copyKeyFor(r.aciklama, name),
      measurements: extractMeasurements(r.aciklama ?? ''),
      stock: Number(r.stok_alanlari?.stock ?? 0) || 0,
      madeToOrder: category === 'cantalar',
      prepDays: DEFAULT_PREP_DAYS,
      soldOutManual: false,
      hidden: false,
      etsyUrl: ETSY_SHOP_URL,
    };
    if (old && old > price) product.compareAtPrice = old;
    return product;
  });
}
