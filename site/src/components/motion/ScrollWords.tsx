'use client';

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';
import { useHydrated } from '@/lib/use-hydrated';

/** Metin, kaydırdıkça kelime kelime koyulaşır (okuma hızına eşlik eden bir "mürekkep" efekti). */
export function ScrollWords({
  text,
  className,
  accentFrom,
  as: Tag = 'p',
}: {
  text: string;
  className?: string;
  /** Bu sıradaki kelimeden itibaren mor vurgulu */
  accentFrom?: number;
  as?: 'p' | 'blockquote' | 'h2';
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  // Sunucu HTML'i ve ilk (hidrasyon) boyaması solukluk içermez: JS'siz ziyaretçi ve
  // azaltılmış hareket tercihi olan kullanıcı metni tam görür. Efekt yalnızca yüklemeden sonra açılır.
  const animate = useHydrated() && !reduced;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.45'] });
  const words = text.split(' ');
  const MotionTag = motion[Tag];

  return (
    <MotionTag ref={ref as never} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} animate={animate} accent={accentFrom !== undefined && i >= accentFrom}>
          {w}
        </Word>
      ))}
    </MotionTag>
  );
}

function Word({ children, progress, range, animate, accent }: { children: string; progress: MotionValue<number>; range: [number, number]; animate: boolean; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span style={animate ? { opacity } : undefined} className={accent ? 'text-mor' : undefined}>
        {children}
      </motion.span>{' '}
    </>
  );
}
