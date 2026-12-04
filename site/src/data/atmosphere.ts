// Instagram'dan seçilen atmosfer kareleri (bkz. scripts/prepare-atmosphere.ts). w/h: 800 px sürümün boyutu.
export const ATMOSPHERE = [
  { base: '/atmosfer/2026-09-15_post26_1', w: 800, h: 1001 },
  { base: '/atmosfer/2026-09-18_post25_1', w: 800, h: 1067 },
  { base: '/atmosfer/2026-10-08_post20_1', w: 800, h: 800 },
  { base: '/atmosfer/2026-10-13_post19_1', w: 800, h: 1067 },
  { base: '/atmosfer/2026-10-17_post18_1', w: 800, h: 800 },
  { base: '/atmosfer/2026-11-14_post06_1', w: 800, h: 1061 },
  { base: '/atmosfer/2026-11-22_post02_1', w: 800, h: 977 },
] as const;
export type Atmosphere = (typeof ATMOSPHERE)[number];
