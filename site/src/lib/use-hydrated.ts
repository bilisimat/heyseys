'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** Sunucuda ve ilk boyamada false, tarayıcıda yüklendikten sonra true. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
