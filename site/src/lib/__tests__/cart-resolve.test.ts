import { describe, expect, it } from 'vitest';
import { resolveCart } from '@/lib/cart-resolve';
import { p } from './fixtures';

const all = [
  p({ id: 'stok1', stock: 1 }),
  p({ id: 'gizli', hidden: true }),
  p({ id: 'bitti', stock: 0 }),
  p({ id: 'mto', stock: 0, madeToOrder: true }),
  p({ id: 'karma', stock: 1, madeToOrder: true }),
];

describe('resolveCart', () => {
  it('stoğu aşan adet stoğa indirilir', () => {
    const r = resolveCart([{ productId: 'stok1', qty: 3 }], all);
    expect(r.items).toHaveLength(1);
    expect(r.items[0].qty).toBe(1);
    expect(r.adjusted).toEqual([{ productId: 'stok1', reason: 'reduced' }]);
  });
  it('gizli ve bilinmeyen ürün çıkarılır', () => {
    const r = resolveCart([{ productId: 'gizli', qty: 1 }, { productId: 'yok', qty: 1 }], all);
    expect(r.items).toEqual([]);
    expect(r.adjusted).toEqual([
      { productId: 'gizli', reason: 'removed' },
      { productId: 'yok', reason: 'removed' },
    ]);
  });
  it('tükenen ürün çıkarılır', () => {
    const r = resolveCart([{ productId: 'bitti', qty: 1 }], all);
    expect(r.items).toEqual([]);
    expect(r.adjusted).toEqual([{ productId: 'bitti', reason: 'soldout' }]);
  });
  it('sipariş üzerine ürün 10 adetle sınırlanır', () => {
    const r = resolveCart([{ productId: 'mto', qty: 12 }], all);
    expect(r.items[0].qty).toBe(10);
    expect(r.adjusted).toEqual([{ productId: 'mto', reason: 'reduced' }]);
  });
  it('stok ve sipariş karışık satırın bölünmesi', () => {
    const r = resolveCart([{ productId: 'karma', qty: 3 }], all);
    expect(r.items[0].split).toEqual({ fromStock: 1, madeToOrder: 2 });
    expect(r.adjusted).toEqual([]);
  });
});
