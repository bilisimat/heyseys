import { describe, expect, it } from 'vitest';
import { getProduct, homePicks, listProducts, visibleCategories } from '@/lib/catalog';
import { p } from './fixtures';

const all = [
  p({ id: 'a', slug: 'a', category: 'cantalar', stock: 0 }), // tükendi
  p({ id: 'b', slug: 'b', category: 'bereler' }),
  p({ id: 'c', slug: 'c', category: 'cantalar', hidden: true }),
  p({ id: 'd', slug: 'd', category: 'aksesuarlar' }),
  p({ id: 'e', slug: 'e', category: 'cantalar' }),
];

describe('listProducts', () => {
  it('gizlileri çıkarır, tükenenleri sona alır, diğer sırayı korur', () => {
    expect(listProducts(all).map((x) => x.id)).toEqual(['b', 'd', 'e', 'a']);
  });
  it('kategoriye göre süzer', () => {
    expect(listProducts(all, 'cantalar').map((x) => x.id)).toEqual(['e', 'a']);
  });
});

describe('visibleCategories', () => {
  it('ürünü olmayan kategoriyi göstermez ve sabit sırayı izler', () => {
    expect(visibleCategories([...all].reverse())).toEqual(['cantalar', 'bereler', 'aksesuarlar']);
  });
  it('sadece gizli ürünü olan kategori görünmez', () => {
    expect(visibleCategories([p({ category: 'atkilar', hidden: true })])).toEqual([]);
  });
});

describe('getProduct', () => {
  it('slug ile bulur', () => expect(getProduct(all, 'd')?.id).toBe('d'));
  it('gizli ürünü bulmaz', () => expect(getProduct(all, 'c')).toBeUndefined());
});

describe('homePicks', () => {
  const all = [
    p({ id: 'c1', category: 'cantalar' }),
    p({ id: 'c2', category: 'cantalar' }),
    p({ id: 'c3', category: 'cantalar' }),
    p({ id: 'b1', category: 'bereler' }),
    p({ id: 'b2', category: 'bereler', stock: 0 }), // tükendi
    p({ id: 'a1', category: 'aksesuarlar' }),
    p({ id: 'h1', category: 'cantalar', hidden: true }),
  ];
  it('tükenmemiş, gizli olmayan ürünleri kategorileri sırayla dolaşarak seçer', () =>
    expect(homePicks(all, 4).map((x) => x.id)).toEqual(['c1', 'b1', 'a1', 'c2']));
  it('yeterli ürün yoksa olanı döner', () => expect(homePicks(all, 10).map((x) => x.id)).toEqual(['c1', 'b1', 'a1', 'c2', 'c3']));
});
