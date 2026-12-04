import { toHref } from './url';

// Ürün görselleri iki boyutta üretilir: <base>-600.jpg ve <base>-1200.jpg
// Atmosfer görselleri: <base>-800.jpg ve <base>-1600.jpg
export function imageSources(
  base: string,
  widths: [number, number] = [600, 1200],
  portable?: boolean,
): { src: string; srcSet: string } {
  const [small, large] = widths;
  const at = (w: number) => toHref(`${base}-${w}.jpg`, portable);
  return {
    src: at(large),
    srcSet: `${at(small)} ${small}w, ${at(large)} ${large}w`,
  };
}
