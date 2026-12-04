/**
 * Dalgalı "ilmek" çizgisi: sitenin tekrar eden motifi. Görünür olunca soldan sağa dikilir
 * (CSS: [data-stitch] + [data-in], bkz. globals.css ve RevealScript).
 */
export function Stitch({
  className = '',
  color = 'var(--color-lime)',
  waves = 40,
  amplitude = 7,
}: {
  className?: string;
  color?: string;
  waves?: number;
  amplitude?: number;
}) {
  // Sabit dalga boyu: geniş bir çizim, kutu genişliği kadarı görünür (dar ekranda sıkışmaz).
  const w = waves * 86;
  const h = amplitude * 2 + 6;
  const step = w / waves;
  let d = `M0 ${h / 2}`;
  for (let i = 0; i < waves; i++) {
    const x = i * step;
    const up = i % 2 === 0 ? -amplitude : amplitude;
    d += ` Q${x + step / 2} ${h / 2 + up * 2} ${x + step} ${h / 2}`;
  }
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMinYMid slice"
      aria-hidden="true"
      className={`block w-full ${className}`}
      style={{ height: h }}
      data-stitch=""
      data-reveal=""
    >
      <path d={d} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeDasharray="11 9" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
