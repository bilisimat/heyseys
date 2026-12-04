'use client';

import { useTranslations } from 'next-intl';
import { useId } from 'react';
import { IconMinus, IconPlus } from '@/components/icons';

export function QtyStepper({
  value,
  max,
  onChange,
  size = 'lg',
  label,
}: {
  value: number;
  max: number;
  onChange: (n: number) => void;
  size?: 'lg' | 'sm';
  label?: string;
}) {
  const t = useTranslations('product');
  const id = useId();
  const clamp = (n: number) => Math.max(1, Math.min(max, Number.isFinite(n) ? Math.round(n) : 1));
  const h = size === 'lg' ? 'h-14' : 'h-10';
  const b = size === 'lg' ? 'size-11' : 'size-8';

  return (
    <div className={`flex ${h} items-center rounded-full bg-white p-1.5 shadow-[inset_0_0_0_1px_var(--color-cizgi)]`}>
      <label htmlFor={id} className="sr-only">
        {label ?? t('qty')}
      </label>
      <button
        type="button"
        aria-label={t('decrease')}
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= 1}
        className={`grid ${b} place-items-center rounded-full transition-[background-color,transform] duration-150 hover:bg-krem active:scale-90 disabled:opacity-30`}
      >
        <IconMinus className="size-4" />
      </button>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        max={max}
        value={value}
        onChange={(e) => onChange(clamp(Number(e.target.value)))}
        className="w-10 [appearance:textfield] bg-transparent text-center font-baslik text-[17px] font-bold tabular-nums outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        aria-label={t('increase')}
        onClick={() => onChange(clamp(value + 1))}
        disabled={value >= max}
        className={`grid ${b} place-items-center rounded-full transition-[background-color,transform] duration-150 hover:bg-krem active:scale-90 disabled:opacity-30`}
      >
        <IconPlus className="size-4" />
      </button>
    </div>
  );
}
