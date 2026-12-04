import type { Locale } from './types';

// Önizleme (artifact) sunucusu dosyaları değişken bir alt yolda sunar; orada tüm iç linkler
// göreli olmalı ve her HTML'e göreli bir <base> eklenir (scripts/make-portable.ts).
// Normal derlemede yollar mutlak kalır.
const PORTABLE = process.env.NEXT_PUBLIC_PORTABLE === '1';

export function toHref(path: string, portable: boolean = PORTABLE): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  if (!portable) return path;
  const rel = path.slice(1);
  return rel === '' ? './' : rel;
}

/** Site içi yol: url('/tr/koleksiyon/') */
export const url = (path: string) => toHref(path);

/** Dile göre site içi yol: lp('tr', '/koleksiyon/') → '/tr/koleksiyon/' */
export const lp = (locale: Locale, path = '/') => toHref(`/${locale}${path}`);

/** Gerçek adres çubuğu yolunda dil bölümünü değiştirir; bulamazsa null. */
export function swapLocale(pathname: string, from: Locale, to: Locale): string | null {
  const re = new RegExp(`/${from}(?=/|$)`);
  if (!re.test(pathname)) return null;
  return pathname.replace(re, `/${to}`);
}
