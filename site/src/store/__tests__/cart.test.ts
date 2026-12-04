import { beforeEach, describe, expect, it } from 'vitest';
import { useCart } from '@/store/cart';

beforeEach(() => useCart.getState().clear());

describe('useCart', () => {
  it('aynı ürün ikinci kez eklenince adet artar', () => {
    useCart.getState().add('a');
    useCart.getState().add('a');
    expect(useCart.getState().lines).toEqual([{ productId: 'a', qty: 2 }]);
  });
  it('adet 0 yapılınca satır silinir', () => {
    useCart.getState().add('a', 2);
    useCart.getState().setQty('a', 0);
    expect(useCart.getState().lines).toEqual([]);
  });
  it('remove satırı siler, clear sepeti boşaltır', () => {
    useCart.getState().add('a');
    useCart.getState().add('b');
    useCart.getState().remove('a');
    expect(useCart.getState().lines).toEqual([{ productId: 'b', qty: 1 }]);
    useCart.getState().clear();
    expect(useCart.getState().lines).toEqual([]);
  });
  it('replace satırları güncel listeyle değiştirir', () => {
    useCart.getState().add('a', 3);
    useCart.getState().replace([{ productId: 'b', qty: 1 }]);
    expect(useCart.getState().lines).toEqual([{ productId: 'b', qty: 1 }]);
  });
});
