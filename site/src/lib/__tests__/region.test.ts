import { describe, expect, it } from 'vitest';
import { guessRegion } from '@/lib/region';

describe('guessRegion', () => {
  it('İstanbul saat dilimi Türkiye', () => expect(guessRegion('Europe/Istanbul')).toBe('tr'));
  it('başka saat dilimi yurt dışı', () => expect(guessRegion('Europe/Berlin')).toBe('intl'));
  it('bilinmiyorsa Türkiye varsayılır', () => expect(guessRegion(undefined)).toBe('tr'));
});
