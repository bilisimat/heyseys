'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** Sunucuda ve ilk boyamada null; tarayıcıda gerçek adres çubuğu yolu. */
export function useLocationPath(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => null,
  );
}
