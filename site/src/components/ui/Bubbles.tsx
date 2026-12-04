import type { CSSProperties } from 'react';

/** Logodaki küçük lime kabarcıklar: süzülen dekor. */
export function Bubbles({ className = '', items }: { className?: string; items: { x: string; y: string; size: number; delay?: number; color?: string }[] }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {items.map((b, i) => (
        <span
          key={i}
          className="absolute animate-suzul rounded-full"
          style={
            {
              left: b.x,
              top: b.y,
              width: b.size,
              height: b.size,
              background: b.color ?? 'var(--color-lime)',
              animationDelay: `${b.delay ?? i * -1.7}s`,
              animationDuration: `${6 + (i % 3) * 1.5}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
