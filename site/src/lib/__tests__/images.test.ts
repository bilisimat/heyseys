import { describe, expect, it } from 'vitest';
import { imageSources } from '@/lib/images';

describe('imageSources', () => {
  it('ürün görseli: 750 ana kaynak, 400/750 srcSet (Shopier kaynakları 750 px)', () => {
    expect(imageSources('/urunler/golden-haze/01')).toEqual({
      src: '/urunler/golden-haze/01-750.jpg',
      srcSet: '/urunler/golden-haze/01-400.jpg 400w, /urunler/golden-haze/01-750.jpg 750w',
    });
  });
  it('atmosfer görseli: 800/1600', () => {
    expect(imageSources('/atmosfer/a', [800, 1600]).srcSet).toBe('/atmosfer/a-800.jpg 800w, /atmosfer/a-1600.jpg 1600w');
  });
  it('taşınabilir derlemede yollar göreli', () => {
    expect(imageSources('/urunler/x/01', undefined, true)).toEqual({
      src: 'urunler/x/01-750.jpg',
      srcSet: 'urunler/x/01-400.jpg 400w, urunler/x/01-750.jpg 750w',
    });
  });
});
