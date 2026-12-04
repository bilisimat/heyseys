import type { Metadata } from 'next';
import { url } from './url';

/** Sekme ve ana ekran ikonları: marka logosundan (scripts/prepare-icon.ts). */
export const SITE_ICONS: Metadata['icons'] = {
  icon: [{ url: url('/icon-192.png'), type: 'image/png', sizes: '192x192' }],
  apple: [{ url: url('/apple-touch-icon.png'), sizes: '180x180' }],
};
