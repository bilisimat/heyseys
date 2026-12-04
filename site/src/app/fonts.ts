import { DM_Sans, Manrope } from 'next/font/google';

// latin-ext olmadan ğ, ş, İ gibi Türkçe harfler yedek fonta düşer.
export const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const dmSans = DM_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});
