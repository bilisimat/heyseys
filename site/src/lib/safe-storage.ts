import type { StateStorage } from 'zustand/middleware';

// localStorage yoksa ya da hata verirse (korumalı çerçeve, Safari gizli mod) bellekte çalışır.
const memory = new Map<string, string>();

function ls(): Storage | undefined {
  try {
    const s = (globalThis as { localStorage?: Storage }).localStorage;
    return s ?? undefined;
  } catch {
    return undefined;
  }
}

export const safeStorage: StateStorage = {
  getItem(name) {
    try {
      const v = ls()?.getItem(name);
      if (v !== undefined && v !== null) return v;
    } catch {
      /* belleğe düş */
    }
    return memory.get(name) ?? null;
  },
  setItem(name, value) {
    memory.set(name, value);
    try {
      ls()?.setItem(name, value);
    } catch {
      /* bellekte kaldı */
    }
  },
  removeItem(name) {
    memory.delete(name);
    try {
      ls()?.removeItem(name);
    } catch {
      /* bellekte kaldı */
    }
  },
};
