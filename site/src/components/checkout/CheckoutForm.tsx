'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { IconArrow, IconCheck } from '@/components/icons';
import { validateCheckout, type CheckoutErrors, type CheckoutInput } from '@/lib/checkout-validation';
import { createDraftOrder, saveLastOrder } from '@/lib/draft-order';
import type { Locale } from '@/lib/types';
import { lp } from '@/lib/url';
import { useCart } from '@/store/cart';
import { useRegion } from '@/store/prefs';
import { CartSkeleton, EmptyCart, IntlCartNotice, AdjustedNotice } from './CartStates';
import { OrderSummary } from './OrderSummary';
import { PaymentPlaceholder } from './PaymentPlaceholder';
import { useResolvedCart } from './useResolvedCart';

const EMPTY: CheckoutInput = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  city: '',
  district: '',
  address: '',
  postalCode: '',
  invoiceType: 'bireysel',
  companyName: '',
  taxOffice: '',
  taxNumber: '',
  acceptPreInfo: false,
  acceptContract: false,
};

export function CheckoutView() {
  const t = useTranslations('checkout');
  const region = useRegion();
  const { hydrated, items, totals, adjustedNotice } = useResolvedCart();

  return (
    <div className="kap pt-10 lg:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-4 [animation:yuksel_0.9s_var(--ease-akis)_both]">
        <h1 className="text-[clamp(44px,7vw,92px)] leading-[0.9] font-extrabold tracking-[-0.05em]">{t('title')}</h1>
        <p className="flex items-center gap-2 rounded-full bg-mor px-4 py-2 font-baslik text-[13.5px] font-bold text-white">
          <span className="size-2 rounded-full bg-lime" />
          {t('draft')}
        </p>
      </div>
      <div className="mt-10 lg:mt-14">
        {!hydrated ? (
          <CartSkeleton />
        ) : region === 'intl' ? (
          <IntlCartNotice />
        ) : items.length === 0 ? (
          <EmptyCart />
        ) : (
          <>
            {adjustedNotice && <AdjustedNotice />}
            <CheckoutForm items={items} totals={totals} />
          </>
        )}
      </div>
    </div>
  );
}

function CheckoutForm({ items, totals }: Pick<ReturnType<typeof useResolvedCart>, 'items' | 'totals'>) {
  const t = useTranslations('checkout');
  const tr = useTranslations();
  const locale = useLocale() as Locale;
  const clear = useCart((s) => s.clear);
  const [v, setV] = useState<CheckoutInput>(EMPTY);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [tried, setTried] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);

  const set = <K extends keyof CheckoutInput>(k: K, value: CheckoutInput[K]) => {
    const next = { ...v, [k]: value };
    setV(next);
    if (tried) setErrors(validateCheckout(next));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const errs = validateCheckout(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        first?.focus({ preventScroll: true });
        first?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
      return;
    }
    const order = createDraftOrder(items, totals);
    saveLastOrder(order);
    clear();
    window.location.assign(lp(locale, '/siparis/tamam/'));
  };

  const err = (k: keyof CheckoutInput) => (errors[k] ? tr(errors[k]!) : undefined);
  const link = (slug: string) =>
    function LegalLink(chunks: ReactNode) {
      return (
        <a href={lp(locale, `/yasal/${slug}/`)} target="_blank" rel="noopener" className="font-semibold text-mor underline decoration-mor/30 underline-offset-4 hover:decoration-mor">
          {chunks}
        </a>
      );
    };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14">
      <form id="odeme" ref={formRef} noValidate onSubmit={submit} className="flex min-w-0 flex-col gap-10">
        <AnimatePresence>
          {tried && Object.keys(errors).length > 0 && (
            <motion.p
              ref={summaryRef}
              role="alert"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-[14px] bg-seftali/35 px-4 py-3 text-[14.5px] font-semibold"
            >
              {t('errorSummary')}
            </motion.p>
          )}
        </AnimatePresence>

        <Fieldset n={1} title={t('contact')}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t('firstName')} value={v.firstName} onChange={(x) => set('firstName', x)} error={err('firstName')} autoComplete="given-name" />
            <Field label={t('lastName')} value={v.lastName} onChange={(x) => set('lastName', x)} error={err('lastName')} autoComplete="family-name" />
            <Field label={t('email')} type="email" inputMode="email" value={v.email} onChange={(x) => set('email', x)} error={err('email')} autoComplete="email" />
            <Field label={t('phone')} type="tel" inputMode="tel" value={v.phone} onChange={(x) => set('phone', x)} error={err('phone')} autoComplete="tel" hint={t('phoneHint')} placeholder="05xx xxx xx xx" />
          </div>
        </Fieldset>

        <Fieldset n={2} title={t('shipping')}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t('city')} value={v.city} onChange={(x) => set('city', x)} error={err('city')} autoComplete="address-level1" />
            <Field label={t('district')} value={v.district} onChange={(x) => set('district', x)} error={err('district')} autoComplete="address-level2" />
            <div className="sm:col-span-2">
              <Field label={t('address')} value={v.address} onChange={(x) => set('address', x)} error={err('address')} autoComplete="street-address" multiline />
            </div>
            <Field label={t('postalCode')} value={v.postalCode ?? ''} onChange={(x) => set('postalCode', x)} autoComplete="postal-code" inputMode="numeric" />
          </div>
        </Fieldset>

        <Fieldset n={3} title={t('invoice')}>
          <div role="radiogroup" aria-label={t('invoice')} className="inline-grid grid-cols-2 gap-1.5 rounded-full bg-white p-1.5 shadow-[inset_0_0_0_1px_var(--color-cizgi)]">
            {(['bireysel', 'kurumsal'] as const).map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={v.invoiceType === k}
                onClick={() => set('invoiceType', k)}
                className={`relative h-11 rounded-full px-6 font-baslik text-[14.5px] font-bold transition-colors ${v.invoiceType === k ? 'text-white' : 'text-murekkep-soluk hover:text-murekkep'}`}
              >
                {v.invoiceType === k && <motion.span layoutId="fatura" className="absolute inset-0 rounded-full bg-murekkep" transition={{ type: 'spring', stiffness: 500, damping: 36 }} />}
                <span className="relative">{t(k)}</span>
              </button>
            ))}
          </div>
          <AnimatePresence initial={false}>
            {v.invoiceType === 'kurumsal' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="grid gap-4 pt-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field label={t('companyName')} value={v.companyName ?? ''} onChange={(x) => set('companyName', x)} error={err('companyName')} autoComplete="organization" />
                  </div>
                  <Field label={t('taxOffice')} value={v.taxOffice ?? ''} onChange={(x) => set('taxOffice', x)} error={err('taxOffice')} />
                  <Field label={t('taxNumber')} value={v.taxNumber ?? ''} onChange={(x) => set('taxNumber', x)} error={err('taxNumber')} inputMode="numeric" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Fieldset>

        <Fieldset n={4} title={t('payment')}>
          <PaymentPlaceholder />
        </Fieldset>

        <Fieldset n={5} title={t('consents')}>
          <div className="flex flex-col gap-3">
            <Check checked={v.acceptPreInfo} onChange={(x) => set('acceptPreInfo', x)} error={err('acceptPreInfo')}>
              {t.rich('preInfo', { link: link('on-bilgilendirme') })}
            </Check>
            <Check checked={v.acceptContract} onChange={(x) => set('acceptContract', x)} error={err('acceptContract')}>
              {t.rich('contract', { link: link('mesafeli-satis') })}
            </Check>
            <p className="px-1 pt-1 text-[13.5px] leading-relaxed text-murekkep-soluk">{t.rich('kvkk', { link: link('kvkk') })}</p>
          </div>
        </Fieldset>

        <button type="submit" className="kapsul kapsul-mor group h-15 w-full text-[17px] lg:hidden">
          {t('submit')}
          <IconArrow className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </form>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <OrderSummary items={items} totals={totals} showItems>
          <button type="submit" form="odeme" className="kapsul kapsul-mor group mt-6 h-14 w-full text-[16px] max-lg:hidden">
            {t('submit')}
            <IconArrow className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
          <a href={lp(locale, '/sepet/')} className="mt-4 block text-center text-[14px] font-semibold text-murekkep-soluk hover:text-mor">
            {t('back')}
          </a>
        </OrderSummary>
      </div>
    </div>
  );
}

function Fieldset({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0" data-reveal="">
      <legend className="flex items-center gap-3 font-baslik text-[22px] font-bold tracking-[-0.02em]">
        <span className="grid size-8 place-items-center rounded-full bg-lime font-baslik text-[14px] font-extrabold text-murekkep">{n}</span>
        {title}
      </legend>
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  hint,
  multiline,
  ...rest
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  multiline?: boolean;
  type?: string;
  inputMode?: 'email' | 'tel' | 'numeric' | 'text';
  autoComplete?: string;
  placeholder?: string;
}) {
  const id = useId();
  const describedBy = [error ? `${id}-e` : '', hint ? `${id}-h` : ''].filter(Boolean).join(' ') || undefined;
  const cls = `w-full rounded-[14px] bg-white px-4 text-[16px] outline-none transition-shadow duration-200 placeholder:text-murekkep-soluk/50 focus:shadow-[0_0_0_2.5px_var(--color-mor)] ${
    error ? 'shadow-[0_0_0_2px_#c23a5b]' : 'shadow-[0_0_0_1px_var(--color-cizgi)] hover:shadow-[0_0_0_1.5px_var(--color-murekkep-soluk)]'
  }`;
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-[13.5px] font-semibold">
        {label}
      </label>
      {multiline ? (
        <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={error ? true : undefined} aria-describedby={describedBy} rows={3} className={`${cls} resize-none py-3`} {...rest} />
      ) : (
        <input id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={error ? true : undefined} aria-describedby={describedBy} className={`${cls} h-13`} {...rest} />
      )}
      {hint && !error && (
        <p id={`${id}-h`} className="mt-1.5 text-[12.5px] text-murekkep-soluk">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-e`} className="mt-1.5 text-[13px] font-semibold text-[#a32a49]">
          {error}
        </p>
      )}
    </div>
  );
}

function Check({ checked, onChange, error, children }: { checked: boolean; onChange: (v: boolean) => void; error?: string; children: ReactNode }) {
  const id = useId();
  return (
    <div>
      <div className={`flex items-start gap-3 rounded-[14px] bg-white p-4 transition-shadow ${error ? 'shadow-[0_0_0_2px_#c23a5b]' : 'shadow-[0_0_0_1px_var(--color-cizgi)]'}`}>
        <span className="relative mt-0.5 grid size-6 shrink-0 place-items-center">
          <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-e` : undefined}
            className="peer absolute inset-0 size-6 cursor-pointer appearance-none rounded-[8px] border-2 border-cizgi bg-white transition-colors checked:border-mor checked:bg-mor focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mor"
          />
          <IconCheck className="pointer-events-none relative size-3.5 scale-50 text-white opacity-0 transition-[transform,opacity] duration-200 ease-yay peer-checked:scale-100 peer-checked:opacity-100" />
        </span>
        <label htmlFor={id} className="cursor-pointer text-[14.5px] leading-relaxed">
          {children}
        </label>
      </div>
      {error && (
        <p id={`${id}-e`} className="mt-1.5 text-[13px] font-semibold text-[#a32a49]">
          {error}
        </p>
      )}
    </div>
  );
}
