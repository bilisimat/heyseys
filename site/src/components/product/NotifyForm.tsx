'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useId, useState, type FormEvent } from 'react';
import { Daisy, IconCheck } from '@/components/icons';
import { isEmail } from '@/lib/email';

/** Tükenen ürün için "Gelince haber ver". Taslakta hiçbir yere gönderilmez. */
export function NotifyForm() {
  const t = useTranslations('product');
  const id = useId();
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setError(true);
      return;
    }
    setError(false);
    setDone(true);
  };

  return (
    <div className="relative overflow-hidden rounded-[18px] bg-lavanta p-5 sm:p-6">
      <Daisy className="pointer-events-none absolute -top-6 -right-6 size-24 animate-[spin_30s_linear_infinite] opacity-70" petal="#fff" />
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-start gap-3"
            role="status"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mor text-white">
              <IconCheck className="size-4" />
            </span>
            <div>
              <p className="font-semibold text-murekkep">{t('notify.thanks')}</p>
              <p className="mt-1 text-[13px] text-mor-koyu/80">{t('notify.draft')}</p>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" noValidate onSubmit={submit} exit={{ opacity: 0, y: -8 }} className="relative">
            <p className="max-w-[34ch] font-semibold text-mor-koyu">{t('soldOutNote')}</p>
            <label htmlFor={id} className="mt-4 block text-[13px] font-semibold text-murekkep">
              {t('notify.label')}
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                id={id}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('notify.placeholder')}
                aria-invalid={error || undefined}
                aria-describedby={error ? `${id}-err` : undefined}
                className={`h-12 min-w-0 flex-1 rounded-full bg-white px-5 text-[16px] outline-none transition-shadow focus:shadow-[0_0_0_2.5px_var(--color-mor)] ${
                  error ? 'shadow-[0_0_0_2px_#c23a5b]' : 'shadow-[0_0_0_1px_var(--color-cizgi)]'
                }`}
              />
              <button type="submit" className="kapsul kapsul-mor shrink-0">
                {t('notify.button')}
              </button>
            </div>
            {error && (
              <p id={`${id}-err`} className="mt-2 text-[13.5px] font-semibold text-[#a32a49]">
                {t('notify.error')}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
