'use client';

import { useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { IconArrow } from '@/components/icons';
import { imageSources, PRODUCT_WIDTHS } from '@/lib/images';
import { url } from '@/lib/url';
import type { Product } from '@/lib/types';

/** Kaydırınca yerine oturan yatay şerit; masaüstünde yanında küçük resimler. */
export function Gallery({ product }: { product: Product }) {
  const t = useTranslations('product.gallery');
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const total = product.images.length;

  // İstenen görsel: yumuşak kaydırma sürerken scrollLeft henüz eski konumdadır.
  const target = useRef(0);
  const busy = useRef<number | null>(null);
  const measured = () => {
    const el = track.current;
    return el ? Math.round(el.scrollLeft / Math.max(1, el.clientWidth)) : 0;
  };
  const settle = () => {
    const el = track.current;
    if (!el) return;
    if (busy.current !== null) {
      // Programla başlatılan kaydırma yarıda kesildiyse (yeni tıklama, hizalama) hedefe tamamla.
      window.clearTimeout(busy.current);
      busy.current = null;
      if (measured() !== target.current) el.scrollTo({ left: target.current * el.clientWidth, behavior: 'auto' });
    } else {
      target.current = measured();
    }
    setIndex(target.current);
  };
  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(total - 1, i));
    target.current = next;
    setIndex(next);
    if (busy.current !== null) window.clearTimeout(busy.current);
    busy.current = window.setTimeout(settle, 900);
    el.scrollTo({ left: next * el.clientWidth, behavior: reduced ? 'auto' : 'smooth' });
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(target.current + (e.key === 'ArrowRight' ? 1 : -1));
    }
  };

  return (
    <section aria-label={t('label')} className="flex gap-4">
      {total > 1 && (
        <ul className="hidden w-[76px] shrink-0 flex-col gap-3 lg:flex">
          {product.images.map((base, i) => {
            return (
              <li key={base}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={t('thumb', { n: i + 1 })}
                  aria-current={index === i ? 'true' : undefined}
                  className={`block aspect-[3/4] w-full overflow-hidden rounded-[12px] bg-white transition-[box-shadow,transform,opacity] duration-200 ease-yay hover:-translate-y-0.5 ${
                    index === i ? 'opacity-100 shadow-[0_0_0_2.5px_var(--color-mor)]' : 'opacity-60 shadow-[0_0_0_1px_var(--color-cizgi)] hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url(`${base}-${PRODUCT_WIDTHS[0]}.jpg`)} alt="" width={400} height={533} className="size-full object-cover" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <div className="relative min-w-0 flex-1">
        <div
          ref={track}
          data-testid="gallery-track"
          tabIndex={0}
          onKeyDown={onKey}
          onScroll={() => {
            if (busy.current === null) {
              target.current = measured();
              setIndex(target.current);
            }
          }}
          onScrollEnd={settle}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[22px] bg-white shadow-[0_0_0_1px_var(--color-cizgi)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {product.images.map((base, i) => (
            <Slide key={base} base={base} alt={t('alt', { name: product.name, n: i + 1, total })} eager={i === 0} />
          ))}
        </div>

        {total > 1 && (
          <>
            <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
              <button
                type="button"
                onClick={() => go(target.current - 1)}
                disabled={index === 0}
                aria-label={t('prev')}
                className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white/90 shadow-[0_10px_30px_-12px_rgb(41_36_57/0.55)] backdrop-blur transition-[transform,opacity] duration-200 ease-yay hover:scale-110 disabled:opacity-0"
              >
                <IconArrow className="size-5 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => go(target.current + 1)}
                disabled={index === total - 1}
                aria-label={t('next')}
                className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white/90 shadow-[0_10px_30px_-12px_rgb(41_36_57/0.55)] backdrop-blur transition-[transform,opacity] duration-200 ease-yay hover:scale-110 disabled:opacity-0"
              >
                <IconArrow className="size-5" />
              </button>
            </div>
            <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-3">
              <div className="flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-2 backdrop-blur" aria-hidden="true">
                {product.images.map((b, i) => (
                  <span
                    key={b}
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-akis ${index === i ? 'w-5 bg-mor' : 'w-1.5 bg-murekkep/25'}`}
                  />
                ))}
              </div>
              <span data-testid="gallery-count" aria-live="polite" className="rounded-full bg-murekkep/85 px-2.5 py-1 font-baslik text-[12px] font-bold text-white tabular-nums backdrop-blur">
                {index + 1} / {total}
              </span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/** Masaüstünde fare ile yakınlaşan görsel. */
function Slide({ base, alt, eager }: { base: string; alt: string; eager: boolean }) {
  const s = imageSources(base);
  const img = useRef<HTMLImageElement>(null);
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !img.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    img.current.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  };
  return (
    <div className="group/slide relative aspect-[3/4] w-full shrink-0 snap-start overflow-hidden lg:max-h-[calc(100svh-9rem)]" onPointerMove={onMove}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={img}
        {...s}
        sizes="(min-width: 1024px) 52vw, 100vw"
        alt={alt}
        width={750}
        height={1000}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        draggable={false}
        className="size-full object-cover transition-transform duration-500 ease-akis [@media(pointer:fine)]:group-hover/slide:scale-[1.6] [@media(pointer:fine)]:group-hover/slide:cursor-zoom-in"
      />
    </div>
  );
}
