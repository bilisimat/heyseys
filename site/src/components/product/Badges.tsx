import { useTranslations } from 'next-intl';
import { availability } from '@/lib/availability';
import type { Product } from '@/lib/types';

type BadgeKey = 'tukendi' | 'siparis' | 'yeni' | 'limited' | 'indirim';

const STYLE: Record<BadgeKey, string> = {
  tukendi: 'bg-murekkep text-white',
  siparis: 'bg-lavanta text-mor-koyu',
  yeni: 'bg-lime text-murekkep',
  limited: 'bg-mor text-white',
  indirim: 'bg-seftali text-murekkep',
};

export function badgeKeys(p: Product): BadgeKey[] {
  const a = availability(p).kind;
  const keys: BadgeKey[] = [];
  if (a === 'tukendi') keys.push('tukendi');
  if (a === 'siparis') keys.push('siparis');
  if (p.tags.includes('yeni')) keys.push('yeni');
  if (p.tags.includes('limited')) keys.push('limited');
  if (p.compareAtPrice && p.compareAtPrice > p.price) keys.push('indirim');
  return keys;
}

export function Badges({ product, className = '' }: { product: Product; className?: string }) {
  const t = useTranslations('product.badges');
  const keys = badgeKeys(product);
  if (!keys.length) return null;
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {keys.map((k) => (
        <li
          key={k}
          className={`rounded-full px-2.5 py-1 font-baslik text-[11.5px] leading-none font-bold tracking-[0.01em] shadow-[0_6px_14px_-8px_rgb(41_36_57/0.5)] ${STYLE[k]}`}
        >
          {t(k)}
        </li>
      ))}
    </ul>
  );
}
