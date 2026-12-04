// logo.png (gri zeminli) → public/logo.png (640 px) ve logo-sm.png (320 px), saydam zeminli.
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(ROOT, '../logo.png');
const HARD = 18; // bu uzaklığın altı tamamen saydam
const SOFT = 46; // HARD..SOFT arası yumuşak kenar

async function main() {
  const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const ch = info.channels;
  const [br, bg, bb] = [data[0], data[1], data[2]];
  for (let i = 0; i < data.length; i += ch) {
    const d = Math.hypot(data[i] - br, data[i + 1] - bg, data[i + 2] - bb);
    if (d < HARD) data[i + 3] = 0;
    else if (d < SOFT) data[i + 3] = Math.round((255 * (d - HARD)) / (SOFT - HARD));
  }
  const keyed = await sharp(data, { raw: { width: info.width, height: info.height, channels: ch } })
    .png()
    .toBuffer();
  const trimmed = await sharp(keyed).trim({ threshold: 1 }).png().toBuffer();
  for (const [w, name] of [[640, 'logo.png'], [320, 'logo-sm.png']] as const) {
    await sharp(trimmed).resize({ width: w }).png({ compressionLevel: 9 }).toFile(path.join(ROOT, 'public', name));
  }
  console.log('logo hazır');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
