import { describe, expect, it } from 'vitest';
import { formatDispatch, formatPrice } from '@/lib/format';

describe('formatPrice', () => {
  it('Türkçede TL sonda, binlik nokta', () => expect(formatPrice(1650, 'tr')).toBe('1.650 TL'));
  it('İngilizcede ₺ başta, binlik virgül', () => expect(formatPrice(1650, 'en')).toBe('₺1,650'));
  it('küçük tutar', () => expect(formatPrice(100, 'tr')).toBe('100 TL'));
});

describe('formatDispatch', () => {
  it('stok gönderimi', () => expect(formatDispatch({ kind: 'stock' }, 'tr')).toBe('1–3 iş günü içinde kargoda'));
  it('sipariş üzerine, İngilizce', () => expect(formatDispatch({ kind: 'mto', days: 15 }, 'en')).toBe('Ships within 15 business days'));
  it('sipariş üzerine, Türkçe', () => expect(formatDispatch({ kind: 'mto', days: 15 }, 'tr')).toBe('15 iş günü içinde kargoda'));
});
