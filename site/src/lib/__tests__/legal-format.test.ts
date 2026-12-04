import { describe, expect, it } from 'vitest';
import { parseLegal } from '@/lib/legal-format';

describe('parseLegal', () => {
  it('başlık, paragraf, liste ve satıcı bloğu', () => {
    const body = `## 1. Taraflar\n\nBirinci satır\nikinci satır.\n\n- bir\n- iki\n\n{{satici}}\n\nSon.`;
    expect(parseLegal(body)).toEqual([
      { type: 'h2', text: '1. Taraflar' },
      { type: 'p', text: 'Birinci satır ikinci satır.' },
      { type: 'ul', items: ['bir', 'iki'] },
      { type: 'seller' },
      { type: 'p', text: 'Son.' },
    ]);
  });
  it('boş metin boş liste döner', () => expect(parseLegal('  \n\n ')).toEqual([]));
});
