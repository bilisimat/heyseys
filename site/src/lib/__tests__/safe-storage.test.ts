import { afterEach, describe, expect, it } from 'vitest';
import { safeStorage } from '@/lib/safe-storage';

const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
function setLocalStorage(value: unknown) {
  Object.defineProperty(globalThis, 'localStorage', { value, configurable: true, writable: true });
}
afterEach(() => {
  if (original) Object.defineProperty(globalThis, 'localStorage', original);
  else delete (globalThis as { localStorage?: unknown }).localStorage;
});

describe('safeStorage', () => {
  it('localStorage hata fırlatırsa bellekte çalışmaya devam eder', () => {
    const boom = () => {
      throw new Error('SecurityError');
    };
    setLocalStorage({ getItem: boom, setItem: boom, removeItem: boom });
    safeStorage.setItem('k', 'v');
    expect(safeStorage.getItem('k')).toBe('v');
    safeStorage.removeItem('k');
    expect(safeStorage.getItem('k')).toBeNull();
  });

  it('localStorage yoksa bellekte çalışır', () => {
    setLocalStorage(undefined);
    safeStorage.setItem('a', '1');
    expect(safeStorage.getItem('a')).toBe('1');
  });

  it('localStorage çalışıyorsa ona yazar', () => {
    const map = new Map<string, string>();
    setLocalStorage({
      getItem: (k: string) => map.get(k) ?? null,
      setItem: (k: string, v: string) => void map.set(k, v),
      removeItem: (k: string) => void map.delete(k),
    });
    safeStorage.setItem('x', 'y');
    expect(map.get('x')).toBe('y');
    expect(safeStorage.getItem('x')).toBe('y');
  });
});
