import { toHref } from './url';

export const PRODUCT_WIDTHS: [number, number] = [400, 750];
export const ATMOSPHERE_WIDTHS: [number, number] = [800, 1600];

// Görseller tam genişlikte üretilir, srcSet tanımlayıcıları gerçek piksel genişliğidir.
// Ürün: <base>-400.jpg ve <base>-750.jpg (Shopier kaynakları 750 px). Atmosfer: <base>-800.jpg ve <base>-1600.jpg
export function imageSources(
  base: string,
  widths: [number, number] = PRODUCT_WIDTHS,
  portable?: boolean,
): { src: string; srcSet: string } {
  const [small, large] = widths;
  const at = (w: number) => toHref(`${base}-${w}.jpg`, portable);
  return {
    src: at(large),
    srcSet: `${at(small)} ${small}w, ${at(large)} ${large}w`,
  };
}
