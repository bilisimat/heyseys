import { describe, expect, it } from 'vitest';
import { isEmail } from '@/lib/email';

describe('isEmail', () => {
  it('geçerli adres', () => expect(isEmail('ornek@posta.com')).toBe(true));
  it('baş/son boşluk yok sayılır', () => expect(isEmail('  ornek@posta.com.tr ')).toBe(true));
  it('alan adı uzantısız', () => expect(isEmail('a@b')).toBe(false));
  it('@ yok', () => expect(isEmail('yanlis')).toBe(false));
  it('boşluk içeren', () => expect(isEmail('or nek@posta.com')).toBe(false));
});
