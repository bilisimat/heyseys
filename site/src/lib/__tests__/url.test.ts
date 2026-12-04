import { describe, expect, it } from 'vitest';
import { swapLocale, toHref } from '@/lib/url';

describe('toHref', () => {
  it('normal derlemede yol aynen kalır', () => expect(toHref('/tr/koleksiyon/', false)).toBe('/tr/koleksiyon/'));
  it('taşınabilir derlemede yol göreli olur', () => expect(toHref('/tr/koleksiyon/', true)).toBe('tr/koleksiyon/'));
  it('kök yol taşınabilir derlemede ./ olur', () => expect(toHref('/', true)).toBe('./'));
  it('dış adres değişmez', () => expect(toHref('https://heyseys.etsy.com', true)).toBe('https://heyseys.etsy.com'));
});

describe('swapLocale', () => {
  it('önizleme önekli yolda dil bölümünü değiştirir', () =>
    expect(swapLocale('/_f/1796410496-fa42/tr/hikayemiz/', 'tr', 'en')).toBe('/_f/1796410496-fa42/en/hikayemiz/'));
  it('kök dil yolu', () => expect(swapLocale('/tr/', 'tr', 'en')).toBe('/en/'));
  it('sonda eğik çizgi olmadan', () => expect(swapLocale('/tr', 'tr', 'en')).toBe('/en'));
  it('dil bölümü yoksa null', () => expect(swapLocale('/baska/', 'tr', 'en')).toBeNull());
});
