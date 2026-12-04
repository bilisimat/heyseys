'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { guessRegion, type Region } from '@/lib/region';
import { safeStorage, syncAcrossTabs } from '@/lib/safe-storage';
import { useHydrated } from '@/lib/use-hydrated';

const PREFS_KEY = 'heyseys-prefs';

interface PrefsState {
  /** null: ziyaretçi henüz seçmedi, tahmin kullanılır */
  region: Region | null;
  setRegion(r: Region): void;
}

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      region: null,
      setRegion: (region) => set({ region }),
    }),
    { name: PREFS_KEY, storage: createJSONStorage(() => safeStorage) },
  ),
);

syncAcrossTabs(PREFS_KEY, () => usePrefs.persist.rehydrate());

/** Sunucu çıktısında ve ilk boyamada 'tr' döner; yüklendikten sonra seçim ya da tahmin. */
export function useRegion(): Region {
  const hydrated = useHydrated();
  const chosen = usePrefs((s) => s.region);
  if (!hydrated) return 'tr';
  if (chosen) return chosen;
  let tz: string | undefined;
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    tz = undefined;
  }
  return guessRegion(tz);
}
