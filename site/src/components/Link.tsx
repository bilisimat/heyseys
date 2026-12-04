import type { AnchorHTMLAttributes } from 'react';
import { url } from '@/lib/url';

/**
 * Site içi link. Bilerek düz <a>: sayfa geçişleri tam yükleme + CSS view transitions ile yapılır,
 * böylece önizleme sunucusunun değişken alt yolunda da çalışır (bkz. src/lib/url.ts).
 */
export function Link({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a href={url(href)} {...rest} />;
}
