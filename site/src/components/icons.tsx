type P = { className?: string };

const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export const IconBag = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line}>
    <path d="M5.2 8.5h13.6l-1.1 10.8a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8L5.2 8.5Z" />
    <path d="M9 10.5V7.2a3 3 0 0 1 6 0v3.3" />
  </svg>
);

export const IconGlobe = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" />
  </svg>
);

export const IconMenu = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line} strokeWidth={2}>
    <path d="M4 7h16M4 12h11M4 17h16" />
  </svg>
);

export const IconClose = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line} strokeWidth={2}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const IconArrow = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line} strokeWidth={2}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconChevron = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line} strokeWidth={2.2}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const IconCheck = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line} strokeWidth={3}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IconInstagram = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </svg>
);

export const IconMail = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="3" />
    <path d="m4.5 7.5 7.5 5.5 7.5-5.5" />
  </svg>
);

export const IconPlus = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line} strokeWidth={2}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconMinus = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line} strokeWidth={2}>
    <path d="M5 12h14" />
  </svg>
);

/** Marka papatyası (Daisy Charm'dan): beyaz yapraklar, güneş sarısı göbek. */
export const Daisy = ({ className, petal = 'currentColor', heart = 'var(--color-gunes)' }: P & { petal?: string; heart?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <g fill={petal}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
        <ellipse key={r} cx="12" cy="5.6" rx="2.6" ry="4.4" transform={`rotate(${r} 12 12)`} />
      ))}
    </g>
    <circle cx="12" cy="12" r="3.4" fill={heart} />
  </svg>
);
