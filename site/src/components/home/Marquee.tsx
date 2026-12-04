import { useTranslations } from 'next-intl';
import { Daisy } from '@/components/icons';

/** Çapraz iki şerit: lime ve mor bantlar ters yönlerde kayar. Dekoratif (aynı metin tekrarlanır). */
export function Marquee() {
  const t = useTranslations('home');
  const words = t.raw('marquee') as string[];
  const row = (petal: string) =>
    [0, 1].map((copy) => (
      <span key={copy} className="flex shrink-0 items-center">
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="px-[0.45em]">{w}</span>
            <Daisy className="size-[0.7em] shrink-0" petal={petal} />
          </span>
        ))}
      </span>
    ));

  return (
    <section aria-hidden="true" className="relative overflow-x-clip py-14 lg:py-20">
      <div className="relative -mx-[6%] w-[112%] rotate-[3deg] bg-mor py-3 text-white/90 lg:py-4">
        <div className="flex w-max animate-kayan font-baslik text-[clamp(22px,3vw,40px)] font-extrabold tracking-[-0.03em] [animation-direction:reverse] [animation-duration:52s]">
          {row('var(--color-lime)')}
        </div>
      </div>
      <div className="relative -mx-[6%] -mt-[clamp(22px,2.6vw,40px)] w-[112%] -rotate-[2.5deg] bg-lime py-4 text-murekkep shadow-[0_24px_50px_-30px_rgb(41_36_57/0.5)] lg:py-5">
        <div className="flex w-max animate-kayan font-baslik text-[clamp(28px,4.2vw,58px)] font-extrabold tracking-[-0.04em] [animation-duration:44s]">
          {row('#fff')}
        </div>
      </div>
    </section>
  );
}
