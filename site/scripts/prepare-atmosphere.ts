// Seçili Instagram kareleri → public/atmosfer/<ad>-{800,1600}.jpg
// Sadece üzerinde yazı olmayan kareler seçildi. post07 (640 px) düşük çözünürlüklü olduğu için çıkarıldı.
import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { ATMOSPHERE_WIDTHS } from '../src/lib/images';

const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(ROOT, '../kaynak/instagram');
const OUT = path.join(ROOT, 'public/atmosfer');

export const ATMOSFER = [
  '2026-09-15_post26_1',
  '2026-09-18_post25_1',
  '2026-10-08_post20_1',
  '2026-10-13_post19_1',
  '2026-10-17_post18_1',
  '2026-11-14_post06_1',
  '2026-11-22_post02_1',
];

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  for (const name of ATMOSFER) {
    for (const w of ATMOSPHERE_WIDTHS) {
      await sharp(path.join(SRC, `${name}.jpg`)).rotate()
        .resize({ width: w })
        .jpeg({ quality: 80, mozjpeg: true })
        .toFile(path.join(OUT, `${name}-${w}.jpg`));
    }
  }
  console.log(`atmosfer: ${ATMOSFER.length} kare`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
