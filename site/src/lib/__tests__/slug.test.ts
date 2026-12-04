import { describe, expect, it } from 'vitest';
import { slugify } from '@/lib/slug';

describe('slugify', () => {
  it('Türkçe harfleri ASCII karşılığına çevirir', () => {
    expect(slugify('Kırmızı Çanta İğne')).toBe('kirmizi-canta-igne');
  });
  it('ayırıcıları tek tireye indirir', () => {
    expect(slugify('Glam Bag · M Size · Green')).toBe('glam-bag-m-size-green');
  });
  it('baştaki ve sondaki tireleri atar', () => {
    expect(slugify('  Şeker & Ölçü!  ')).toBe('seker-olcu');
  });
});
