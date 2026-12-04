import { describe, expect, it } from 'vitest';
import { createDraftOrder, readLastOrder, saveLastOrder } from '@/lib/draft-order';
import { cartTotals } from '@/lib/pricing';
import { p } from './fixtures';

const items = [{ product: p({ id: 'a', name: 'A', price: 1650, stock: 0, madeToOrder: true }), qty: 1 }];

describe('createDraftOrder', () => {
  it('HS- ve 6 haneli numara, tarih ve tutarlar', () => {
    const o = createDraftOrder(items, cartTotals(items), { now: new Date('2026-12-04T10:00:00Z'), random: () => 0.0421 });
    expect(o.number).toMatch(/^HS-\d{6}$/);
    expect(o.number).toBe('HS-042100');
    expect(o.createdAt).toBe('2026-12-04T10:00:00.000Z');
    expect(o.total).toBe(1750);
    expect(o.items).toEqual([{ id: 'a', name: 'A', qty: 1, price: 1650, image: undefined }]);
  });
  it('kayıt ve okuma; depolama hata verirse çökmez', () => {
    const o = createDraftOrder(items, cartTotals(items));
    const store = new Map<string, string>();
    const ok = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
    saveLastOrder(o, ok);
    expect(readLastOrder(ok)?.number).toBe(o.number);
    const boom = { getItem: () => { throw new Error('x'); }, setItem: () => { throw new Error('x'); } };
    expect(() => saveLastOrder(o, boom)).not.toThrow();
    expect(readLastOrder(boom)).toBeNull();
  });
});
