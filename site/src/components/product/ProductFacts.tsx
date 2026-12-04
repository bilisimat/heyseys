import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { IconPlus } from '@/components/icons';
import type { CopyBlock } from '@/data/copy';
import type { Locale, Measurements } from '@/lib/types';

const ORDER: (keyof Measurements)[] = ['widthCm', 'heightCm', 'depthCm', 'baseCm', 'strapCm'];

function Item({ title, open = false, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details className="akordeon group border-b border-cizgi" open={open}>
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-baslik text-[17px] font-bold [&::-webkit-details-marker]:hidden">
        {title}
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_var(--color-cizgi)] transition-[transform,background-color] duration-300 ease-yay group-open:rotate-45 group-open:bg-lime">
          <IconPlus className="size-4" />
        </span>
      </summary>
      <div className="pb-6 text-[15.5px] leading-relaxed text-murekkep/85">{children}</div>
    </details>
  );
}

export function ProductFacts({ block, measurements, locale }: { block: CopyBlock; measurements: Measurements; locale: Locale }) {
  const t = useTranslations('product.facts');
  const sizes = ORDER.filter((k) => measurements[k] !== undefined);
  const nf = new Intl.NumberFormat(locale === 'tr' ? 'tr-TR' : 'en-GB');

  return (
    <div className="mt-10 border-t border-cizgi">
      <Item title={t('about')} open>
        <p>{block.about[locale]}</p>
        {block.features && (
          <ul className="mt-4 flex flex-col gap-2">
            {block.features[locale].map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-mor" />
                {f}
              </li>
            ))}
          </ul>
        )}
      </Item>

      {sizes.length > 0 && (
        <Item title={t('size')}>
          <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {sizes.map((k) => (
              <div key={k} className="rounded-[14px] bg-white p-3.5 shadow-[inset_0_0_0_1px_var(--color-cizgi)]">
                <dt className="text-[12.5px] font-semibold text-murekkep-soluk">{t(k)}</dt>
                <dd className="mt-1 font-baslik text-[20px] font-bold tracking-[-0.02em] text-murekkep">
                  {t('cm', { value: nf.format(measurements[k]!) })}
                </dd>
              </div>
            ))}
          </dl>
          {block.note && <p className="mt-4 text-[14px] text-murekkep-soluk">{block.note[locale]}</p>}
        </Item>
      )}

      {block.care[locale] && (
        <Item title={t('care')}>
          <p>{block.care[locale]}</p>
        </Item>
      )}

      {block.note && sizes.length === 0 && (
        <Item title={t('note')}>
          <p>{block.note[locale]}</p>
        </Item>
      )}
    </div>
  );
}
