import { isEmail } from './email';

export interface CheckoutInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  district: string;
  address: string;
  postalCode?: string;
  invoiceType: 'bireysel' | 'kurumsal';
  companyName?: string;
  taxOffice?: string;
  taxNumber?: string;
  acceptPreInfo: boolean;
  acceptContract: boolean;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutInput, string>>;

const REQUIRED: (keyof CheckoutInput)[] = ['firstName', 'lastName', 'email', 'phone', 'city', 'district', 'address'];

/** Değerler mesaj anahtarıdır (checkout.errors.*). Boş nesne: form geçerli. */
export function validateCheckout(i: CheckoutInput): CheckoutErrors {
  const e: CheckoutErrors = {};
  const blank = (v: unknown) => typeof v !== 'string' || v.trim() === '';

  for (const k of REQUIRED) if (blank(i[k])) e[k] = 'checkout.errors.required';

  if (!e.email && !isEmail(i.email)) e.email = 'checkout.errors.email';
  if (!e.phone && !/^(\+90|0)?5\d{9}$/.test(i.phone.replace(/[\s()-]/g, ''))) e.phone = 'checkout.errors.phone';

  if (i.invoiceType === 'kurumsal') {
    if (blank(i.companyName)) e.companyName = 'checkout.errors.required';
    if (blank(i.taxOffice)) e.taxOffice = 'checkout.errors.required';
    if (!/^\d{10}$/.test((i.taxNumber ?? '').replace(/\s/g, ''))) e.taxNumber = 'checkout.errors.taxNumber';
  }

  if (!i.acceptPreInfo) e.acceptPreInfo = 'checkout.errors.consent';
  if (!i.acceptContract) e.acceptContract = 'checkout.errors.consent';
  return e;
}
