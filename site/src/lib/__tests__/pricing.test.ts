import { describe, expect, it } from 'vitest';
import { cartTotals, shippingFee } from '@/lib/pricing';
import { p } from './fixtures';

describe('shippingFee', () => {
  it('eşiğin altında sabit ücret', () => expect(shippingFee(1999)).toBe(100));
  it('eşik ve üzeri ücretsiz', () => expect(shippingFee(2000)).toBe(0));
  it('boş sepette kargo yok', () => expect(shippingFee(0)).toBe(0));
});

describe('cartTotals', () => {
  it('ara toplam, kargo, toplam ve en uzun gönderimi hesaplar', () => {
    const totals = cartTotals([
      { product: p({ price: 1650, stock: 0, madeToOrder: true, prepDays: 15 }), qty: 1 },
      { product: p({ id: '2', price: 1250, stock: 2 }), qty: 1 },
    ]);
    expect(totals).toEqual({ subtotal: 2900, shipping: 0, total: 2900, dispatch: { kind: 'mto', days: 15 } });
  });
  it('eşiğin altında kargo eklenir', () => {
    expect(cartTotals([{ product: p({ price: 850 }), qty: 1 }])).toMatchObject({ subtotal: 850, shipping: 100, total: 950 });
  });
});
