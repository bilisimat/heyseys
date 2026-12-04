// public/logo.png → sekme ikonu (public/icon-192.png, saydam) ve iOS ana ekran ikonu
// (public/apple-touch-icon.png, krem zemin). Kullanım: npx tsx scripts/prepare-icon.ts
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(__dirname, '..');
const LOGO = path.join(ROOT, 'public', 'logo.png');
const KREM = { r: 0xf8, g: 0xf9, b: 0xee, alpha: 1 };
const SAYDAM = { r: 0, g: 0, b: 0, alpha: 0 };

async function square(size: number, pad: number, background: typeof KREM, file: string) {
  const inner = size - pad * 2;
  const logo = await sharp(LOGO).resize({ width: inner, height: inner, fit: 'contain', background: SAYDAM }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: logo }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(ROOT, 'public', file));
}

async function main() {
  await square(192, 4, SAYDAM, 'icon-192.png');
  await square(180, 18, KREM, 'apple-touch-icon.png');
  console.log('ikonlar hazır');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
