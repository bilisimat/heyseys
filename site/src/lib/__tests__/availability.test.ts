import { describe, expect, it } from 'vitest';
import { availability, lineDispatch, longestDispatch, splitQty } from '@/lib/availability';
import { p } from './fixtures';

describe('availability', () => {
  it('stoklu ürün stok adedi kadar satılır', () => {
    expect(availability(p({ stock: 2 }))).toEqual({ kind: 'stokta', maxQty: 2 });
  });
  it('stoğu bitmiş ama sipariş üzerine açık ürün', () => {
    expect(availability(p({ stock: 0, madeToOrder: true }))).toEqual({ kind: 'siparis', maxQty: 10, prepDays: 15 });
  });
  it('stoğu bitmiş ve sipariş üzerine kapalı ürün tükenmiştir', () => {
    expect(availability(p({ stock: 0 }))).toEqual({ kind: 'tukendi' });
  });
  it('elle tükendi işareti stoğu yok sayar', () => {
    expect(availability(p({ stock: 5, soldOutManual: true }))).toEqual({ kind: 'tukendi' });
  });
  it('stok ve sipariş üzerine birlikteyse stokta görünür, adet sınırı sipariş sınırıdır', () => {
    expect(availability(p({ stock: 1, madeToOrder: true }))).toEqual({ kind: 'stokta', maxQty: 10 });
  });
});

describe('splitQty', () => {
  it('stoğu aşan adet sipariş üzerine örülür', () => {
    expect(splitQty(p({ stock: 1, madeToOrder: true }), 3)).toEqual({ fromStock: 1, madeToOrder: 2 });
  });
  it('sipariş üzerine kapalıysa adet stokla sınırlanır', () => {
    expect(splitQty(p({ stock: 2 }), 5)).toEqual({ fromStock: 2, madeToOrder: 0 });
  });
});

describe('gönderim süresi', () => {
  it('stoğu aşan satırın gönderimi hazırlık süresidir', () => {
    expect(lineDispatch(p({ stock: 1, madeToOrder: true, prepDays: 15 }), 2)).toEqual({ kind: 'mto', days: 15 });
  });
  it('stoktan karşılanan satır stok gönderimidir', () => {
    expect(lineDispatch(p({ stock: 3 }), 2)).toEqual({ kind: 'stock' });
  });
  it('en uzun süre seçilir', () => {
    expect(longestDispatch([{ kind: 'stock' }, { kind: 'mto', days: 15 }, { kind: 'mto', days: 7 }])).toEqual({ kind: 'mto', days: 15 });
  });
  it('boş listede stok gönderimi', () => {
    expect(longestDispatch([])).toEqual({ kind: 'stock' });
  });
});
