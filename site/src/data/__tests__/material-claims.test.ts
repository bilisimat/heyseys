import { describe, expect, it } from 'vitest';
import en from '../../../messages/en.json';
import tr from '../../../messages/tr.json';

// Bereler %41 merino / %59 poliamid: "geri dönüştürülmüş penye ip" yalnızca çantalar için doğru.
function strings(v: unknown): string[] {
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(strings);
  if (v && typeof v === 'object') return Object.values(v).flatMap(strings);
  return [];
}

describe('malzeme iddiaları', () => {
  for (const [locale, m] of [['tr', tr], ['en', en]] as const) {
    it(`${locale}: penye/geri dönüştürülmüş ip iddiası çantalarla sınırlı`, () => {
      const claims = strings(m).filter((s) => /penye|geri dönüştürülmüş|recycled|cotton yarn|t-shirt yarn/i.test(s));
      expect(claims.length).toBeGreaterThan(0);
      for (const s of claims) expect(s).toMatch(/çanta|bag/i);
    });
  }
  it('en: "penye ip" pamuk ip değil, t-shirt ipi', () => {
    expect(strings(en).filter((s) => /cotton yarn/i.test(s))).toEqual([]);
  });
});
