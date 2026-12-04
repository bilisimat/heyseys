// Ürün görselleri iki boyutta üretilir: <base>-600.jpg ve <base>-1200.jpg
// Atmosfer görselleri: <base>-800.jpg ve <base>-1600.jpg
export function imageSources(base: string, widths: [number, number] = [600, 1200]): { src: string; srcSet: string } {
  const [small, large] = widths;
  return {
    src: `${base}-${large}.jpg`,
    srcSet: `${base}-${small}.jpg ${small}w, ${base}-${large}.jpg ${large}w`,
  };
}
