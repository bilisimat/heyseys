import { describe, expect, it } from 'vitest';
import { validateCheckout, type CheckoutInput } from '@/lib/checkout-validation';

const valid: CheckoutInput = {
  firstName: 'Ayşe',
  lastName: 'Yılmaz',
  email: 'ayse@posta.com',
  phone: '05321234567',
  city: 'İstanbul',
  district: 'Kadıköy',
  address: 'Moda Cad. No: 1 D: 2',
  invoiceType: 'bireysel',
  acceptPreInfo: true,
  acceptContract: true,
};

describe('validateCheckout', () => {
  it('geçerli form', () => expect(validateCheckout(valid)).toEqual({}));
  it('boşluklu cep telefonu geçerli', () => expect(validateCheckout({ ...valid, phone: '0532 123 45 67' })).toEqual({}));
  it('+90 ile cep telefonu geçerli', () => expect(validateCheckout({ ...valid, phone: '+90 532 123 45 67' })).toEqual({}));
  it('sabit hat geçersiz', () => expect(validateCheckout({ ...valid, phone: '0212 123 45 67' }).phone).toBe('checkout.errors.phone'));
  it('alan adı uzantısız e-posta geçersiz', () => expect(validateCheckout({ ...valid, email: 'a@b' }).email).toBe('checkout.errors.email'));
  it('boş zorunlu alan', () =>
    expect(validateCheckout({ ...valid, firstName: '  ', address: '' })).toMatchObject({
      firstName: 'checkout.errors.required',
      address: 'checkout.errors.required',
    }));
  it('kurumsal faturada şirket bilgileri zorunlu', () =>
    expect(validateCheckout({ ...valid, invoiceType: 'kurumsal' })).toMatchObject({
      companyName: 'checkout.errors.required',
      taxOffice: 'checkout.errors.required',
      taxNumber: 'checkout.errors.taxNumber',
    }));
  it('kurumsal fatura tam', () =>
    expect(validateCheckout({ ...valid, invoiceType: 'kurumsal', companyName: 'X', taxOffice: 'Y', taxNumber: '1234567890' })).toEqual({}));
  it('sözleşme onayı zorunlu', () => expect(validateCheckout({ ...valid, acceptContract: false }).acceptContract).toBe('checkout.errors.consent'));
  it('ön bilgilendirme onayı zorunlu', () => expect(validateCheckout({ ...valid, acceptPreInfo: false }).acceptPreInfo).toBe('checkout.errors.consent'));
});
