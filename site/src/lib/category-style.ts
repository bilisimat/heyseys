import type { Category } from './types';

// PDF'teki renkli koleksiyon etiketleri: her kategorinin kendi rengi.
export const CATEGORY_COLOR: Record<Category, { bg: string; ink: string; dot: string }> = {
  cantalar: { bg: 'var(--color-lime)', ink: 'var(--color-murekkep)', dot: 'var(--color-lime)' },
  bereler: { bg: 'var(--color-lavanta)', ink: 'var(--color-mor-koyu)', dot: 'var(--color-mor-acik)' },
  atkilar: { bg: 'var(--color-gunes)', ink: 'var(--color-murekkep)', dot: 'var(--color-gunes)' },
  aksesuarlar: { bg: 'var(--color-seftali)', ink: 'var(--color-murekkep)', dot: 'var(--color-seftali)' },
};
