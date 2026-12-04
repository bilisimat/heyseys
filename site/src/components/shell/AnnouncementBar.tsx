import { useTranslations } from 'next-intl';
import { Daisy } from '@/components/icons';

// Mor duyuru şeridi: PDF'teki "El yapımı / Kendine özgü" bandı, sonsuz kayan yazı olarak.
export function AnnouncementBar() {
  const t = useTranslations('announce');
  const items = t.raw('items') as string[];
  const run = [...items, ...items, ...items];

  return (
    <div className="relative z-50 overflow-hidden bg-mor text-white" style={{ viewTransitionName: 'duyuru' }}>
      <p className="sr-only">{items.join(' · ')}</p>
      <div aria-hidden="true" className="flex w-max animate-kayan py-[9px] hover:[animation-play-state:paused]">
        {[0, 1].map((half) => (
          <ul key={half} className="flex shrink-0 items-center">
            {run.map((item, i) => (
              <li key={i} className="flex items-center gap-5 pr-5 text-[12.5px] font-semibold tracking-[0.02em] whitespace-nowrap">
                <Daisy className="size-[14px] animate-[spin_9s_linear_infinite]" petal="#fff" />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
