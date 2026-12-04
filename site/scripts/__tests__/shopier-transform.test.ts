import { describe, expect, it } from 'vitest';
import {
  categorize,
  cleanName,
  copyKeyFor,
  extractMeasurements,
  parseTL,
  toProducts,
  type ShopierRow,
} from '../shopier-transform';
import { applyDemoOverrides } from '../demo-overrides';
import { availability } from '@/lib/availability';
import { ETSY_SHOP_URL } from '@/config/shop';

describe('cleanName', () => {
  it('eski kargo tarihi notunu atar', () => {
    expect(cleanName('Lovely Bag x Sunset Pop (Tahmini kargoya verilme tarihi 20 Eylül)')).toEqual({ name: 'Lovely Bag x Sunset Pop', tags: [] });
  });
  it('ön sipariş notunu atar', () => {
    expect(cleanName('Daisy Charm | Ön Sipariş (Tahmini kargoya verilme tarihi 20 Eylül)')).toEqual({ name: 'Daisy Charm', tags: [] });
  });
  it('dikey çizgileri ortalı noktaya çevirir', () => {
    expect(cleanName('Twister Bag| Kırmızı (Tahmini kargoya verilme tarihi 17 Eylül)')).toEqual({ name: 'Twister Bag · Kırmızı', tags: [] });
    expect(cleanName('Glam Bag | M Size | Green')).toEqual({ name: 'Glam Bag · M Size · Green', tags: [] });
  });
  it('limited edition ibaresini etikete taşır', () => {
    expect(cleanName('Glam Bag | LIMITED EDITION ')).toEqual({ name: 'Glam Bag', tags: ['limited'] });
    expect(cleanName('Red Statement Shoulder Bag | Limited Edition')).toEqual({ name: 'Red Statement Shoulder Bag', tags: ['limited'] });
  });
});

describe('categorize', () => {
  it('bereler', () => expect(categorize('Cherry Olive Beanie')).toBe('bereler'));
  it('charm aksesuardır', () => expect(categorize('Daisy Charm')).toBe('aksesuarlar'));
  it('laptop kılıfı aksesuardır', () => expect(categorize('MacBook Case · 02 (13 inç)')).toBe('aksesuarlar'));
  it('diğerleri çanta', () => expect(categorize('Golden Haze')).toBe('cantalar'));
});

describe('extractMeasurements', () => {
  it('genişlik ve virgüllü yükseklik', () => {
    expect(extractMeasurements('Genişlik: 24 cm Yükseklik: 14,5 cm')).toEqual({ widthCm: 24, heightCm: 14.5 });
  });
  it('boş etiketlerden ölçü çıkmaz', () => {
    expect(extractMeasurements('Ölçüler Genişlik: Yükseklik: Taban genişliği:')).toEqual({});
    expect(extractMeasurements('Genişlik: cm Yükseklik: cm')).toEqual({});
  });
  it('askı uzunluğu, iç derinlik ve madde imli liste', () => {
    expect(extractMeasurements('Genişlik: 30 cm Yükseklik: 17 cm Askı uzunluğu: 27 cm')).toEqual({ widthCm: 30, heightCm: 17, strapCm: 27 });
    expect(extractMeasurements('Ölçüler İç derinlik: 14 cm')).toEqual({ depthCm: 14 });
    expect(extractMeasurements('• Genişlik: 19 cm • Yükseklik: 25 cm')).toEqual({ widthCm: 19, heightCm: 25 });
  });
});

describe('parseTL', () => {
  it('binlik noktalı TL', () => expect(parseTL('1.550 TL')).toBe(1550));
  it('boş değer', () => expect(parseTL(null)).toBeUndefined());
});

describe('copyKeyFor', () => {
  const canta = 'Ürün Bilgileri  Her Heysey\'s çantası tamamen el yapımı olarak özenle üretilmektedir.  %100 el emeğiyle hazırlanmıştır.';
  it('çanta metni', () => expect(copyKeyFor(canta, 'Golden Haze')).toBe('canta'));
  it('laptop kılıfı kendi metnini alır', () => expect(copyKeyFor(canta, 'MacBook Case · 02 (13 inç)')).toBe('kilif'));
  it('malzemeli bere metni', () => expect(copyKeyFor('Heysey’s Fluffy Beanie ... İçerik: %41 Avustralya Merino Yünü', 'Berry Crush Beanie')).toBe('bere'));
  it('malzemesiz bere metni', () => expect(copyKeyFor('Heysey’s Fluffy Beanie  Yumuşacık dokusu', 'Polka Beanie · 02')).toBe('bere-kisa'));
  it('fazla boşluklu limited metni', () => expect(copyKeyFor('HEYSEY’S LIMITED EDITION   Cesur renkler, eğlenceli', 'Red Statement Shoulder Bag')).toBe('red-statement'));
  it('charm metni', () => expect(copyKeyFor('Kişiselleştirme için bana mesaj atın.', 'Daisy Charm')).toBe('daisy-charm'));
  it('boş açıklama', () => expect(copyKeyFor(null, 'Twister Bag · Kırmızı')).toBe('genel'));
});

const row = (over: Partial<ShopierRow>): ShopierRow => ({
  shopier_id: '1',
  ad: 'Golden Haze',
  fiyat_try: '1650',
  eski_fiyat_kartta: null,
  etiketler: ['last_item'],
  stok_alanlari: { stock: '1' },
  aciklama: '',
  gorseller: ['golden-haze-1/01.jpg', 'golden-haze-1/02.jpg'],
  ...over,
});

describe('toProducts', () => {
  const [bag, beanie, dup1, dup2, sale] = toProducts([
    row({}),
    row({ shopier_id: '2', ad: 'Cherry Olive Beanie', etiketler: ['last_item', 'new'], stok_alanlari: { stock: '3' } }),
    row({ shopier_id: '3', ad: 'Glam Bag | M Size' }),
    row({ shopier_id: '4', ad: 'Glam Bag | M Size ' }),
    row({ shopier_id: '5', ad: 'Puffy Clutch Bag', fiyat_try: '950', eski_fiyat_kartta: '1.550 TL', etiketler: ['last_item', 'discounted_product'] }),
  ]);
  it('çanta: sipariş üzerine açık, 15 gün, Etsy mağaza linki, görsel yolları', () => {
    expect(bag).toMatchObject({
      id: '1', slug: 'golden-haze', name: 'Golden Haze', category: 'cantalar', price: 1650, stock: 1,
      madeToOrder: true, prepDays: 15, soldOutManual: false, hidden: false, etsyUrl: ETSY_SHOP_URL,
      images: ['/urunler/golden-haze/01', '/urunler/golden-haze/02'],
    });
  });
  it('bere: sipariş üzerine kapalı, new etiketi yeni olur', () => {
    expect(beanie).toMatchObject({ category: 'bereler', madeToOrder: false, stock: 3, tags: ['yeni'] });
  });
  it('aynı slug ikinci üründe id ile ayrışır', () => {
    expect(dup1.slug).toBe('glam-bag-m-size');
    expect(dup2.slug).toBe('glam-bag-m-size-4');
  });
  it('indirim öncesi fiyat', () => expect(sale).toMatchObject({ price: 950, compareAtPrice: 1550 }));
});

describe('applyDemoOverrides', () => {
  const products = applyDemoOverrides(
    toProducts([
      row({ shopier_id: '10', ad: 'Golden Haze' }),
      row({ shopier_id: '11', ad: 'Berry Crush Beanie' }),
      row({ shopier_id: '12', ad: 'Daisy Charm | Ön Sipariş (Tahmini kargoya verilme tarihi 20 Eylül)', stok_alanlari: { stock: '18' } }),
    ]),
  );
  const by = (n: string) => products.find((x) => x.name === n)!;
  it('Golden Haze sipariş üzerine görünür', () => expect(availability(by('Golden Haze')).kind).toBe('siparis'));
  it('Berry Crush Beanie tükendi görünür', () => expect(availability(by('Berry Crush Beanie')).kind).toBe('tukendi'));
  it('Daisy Charm Etsy linksiz', () => expect(by('Daisy Charm').etsyUrl).toBeUndefined());
});
