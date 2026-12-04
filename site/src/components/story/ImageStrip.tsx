'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ATMOSPHERE } from '@/data/atmosphere';
import { ATMOSPHERE_WIDTHS, imageSources } from '@/lib/images';

/** Kaydırdıkça yatay akan fotoğraf şeridi. */
export function ImageStrip({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['6%', '-34%']);
  const order = [1, 4, 0, 2, 6, 3, 5];

  return (
    <div ref={ref} className="overflow-x-clip py-6">
      <motion.ul style={reduced ? undefined : { x }} className="flex w-max items-start gap-4 pl-[max(5vw,18px)] lg:gap-6">
        {order.map((i, k) => {
          const a = ATMOSPHERE[i];
          const img = imageSources(a.base, ATMOSPHERE_WIDTHS);
          return (
            <li key={a.base} className={`shrink-0 overflow-hidden bg-lavanta ${k % 2 ? 'mt-10 rounded-[28px]' : 'rounded-t-[999px] rounded-b-[28px]'}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...img}
                sizes="340px"
                alt={alt}
                width={a.w}
                height={a.h}
                loading="lazy"
                className="h-[clamp(240px,30vw,420px)] w-auto object-cover transition-transform duration-[1.2s] ease-akis hover:scale-105"
                style={{ aspectRatio: '3 / 4' }}
              />
            </li>
          );
        })}
      </motion.ul>
    </div>
  );
}
