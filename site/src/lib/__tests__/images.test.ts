import { describe, expect, it } from 'vitest';
import { imageSources } from '@/lib/images';

describe('imageSources', () => {
  it('ürün görseli: 1200 ana kaynak, 600/1200 srcSet', () => {
    expect(imageSources('/urunler/golden-haze/01')).toEqual({
      src: '/urunler/golden-haze/01-1200.jpg',
      srcSet: '/urunler/golden-haze/01-600.jpg 600w, /urunler/golden-haze/01-1200.jpg 1200w',
    });
  });
  it('atmosfer görseli: 800/1600', () => {
    expect(imageSources('/atmosfer/a', [800, 1600]).srcSet).toBe('/atmosfer/a-800.jpg 800w, /atmosfer/a-1600.jpg 1600w');
  });
  it('taşınabilir derlemede yollar göreli', () => {
    expect(imageSources('/urunler/x/01', [600, 1200], true)).toEqual({
      src: 'urunler/x/01-1200.jpg',
      srcSet: 'urunler/x/01-600.jpg 600w, urunler/x/01-1200.jpg 1200w',
    });
  });
});
