import { STOCK_DISPATCH } from '@/config/shop';
import type { Dispatch, Locale } from './types';

const trNumber = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 });
const enNumber = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 });

export function formatPrice(n: number, locale: Locale): string {
  return locale === 'tr' ? `${trNumber.format(n)} TL` : `₺${enNumber.format(n)}`;
}

export function formatDispatch(d: Dispatch, locale: Locale): string {
  const { min, max } = STOCK_DISPATCH;
  if (d.kind === 'stock') {
    return locale === 'tr' ? `${min}–${max} iş günü içinde kargoda` : `Ships within ${min}–${max} business days`;
  }
  return locale === 'tr' ? `${d.days} iş günü içinde kargoda` : `Ships within ${d.days} business days`;
}
