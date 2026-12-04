import type { StateStorage } from 'zustand/middleware';

// localStorage yoksa ya da hata verirse (korumalı çerçeve, tüm site verilerini engelleyen tarayıcı)
// bellekte çalışır. Site sayfalar arasında tam sayfa yüklemesiyle geçtiği için bellek her sayfada
// sıfırlanır; bu yüzden bellek, aynı sekmede gezinmeler arasında korunan window.name'e de yazılır.
// Yalnızca sepet/tercih verisi (ürün kimliği, adet, bölge) tutulur, kişisel veri yok.
const NAME_PREFIX = 'heyseys:';

function readWindowName(): [string, string][] {
  try {
    const n = typeof window === 'undefined' ? '' : window.name;
    if (n.startsWith(NAME_PREFIX)) return Object.entries(JSON.parse(n.slice(NAME_PREFIX.length)) as Record<string, string>);
  } catch {
    /* bozuk değer: yok say */
  }
  return [];
}

function writeWindowName() {
  try {
    if (typeof window !== 'undefined') window.name = NAME_PREFIX + JSON.stringify(Object.fromEntries(memory));
  } catch {
    /* yapılacak başka bir şey yok */
  }
}

const memory = new Map<string, string>(readWindowName());

function ls(): Storage | undefined {
  try {
    const s = (globalThis as { localStorage?: Storage }).localStorage;
    return s ?? undefined;
  } catch {
    return undefined;
  }
}

/** localStorage'a yazmayı dener; yazılamazsa false. */
function tryLocal(fn: (s: Storage) => void): boolean {
  try {
    const s = ls();
    if (!s) return false;
    fn(s);
    return true;
  } catch {
    return false;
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
    if (!tryLocal((s) => s.setItem(name, value))) writeWindowName();
  },
  removeItem(name) {
    memory.delete(name);
    if (!tryLocal((s) => s.removeItem(name))) writeWindowName();
  },
};

/**
 * Başka bir sekme aynı anahtarı değiştirdiğinde (ya da sayfa geri/ileri önbelleğinden döndüğünde)
 * depoyu yeniden okur; böylece iki sekmeden eklenen ürünler birbirini ezmez.
 */
export function syncAcrossTabs(key: string, rehydrate: () => unknown) {
  if (typeof window === 'undefined') return;
  window.addEventListener('storage', (e) => {
    if (e.key === key || e.key === null) void rehydrate();
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) void rehydrate();
  });
}
