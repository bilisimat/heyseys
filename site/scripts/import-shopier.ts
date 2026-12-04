// kaynak/shopier/urunler.json → src/data/products.json + public/urunler/<slug>/<NN>-{400,750}.jpg
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { applyDemoOverrides } from './demo-overrides';
import { toProducts, type ShopierRow } from './shopier-transform';
import { PRODUCT_WIDTHS } from '../src/lib/images';

const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.resolve(ROOT, '../kaynak/shopier');
const OUT_JSON = path.join(ROOT, 'src/data/products.json');
const OUT_IMG = path.join(ROOT, 'public/urunler');

async function main() {
  const rows: ShopierRow[] = JSON.parse(await readFile(path.join(SOURCE, 'urunler.json'), 'utf8'));
  const products = applyDemoOverrides(toProducts(rows));

  await rm(OUT_IMG, { recursive: true, force: true });
  let count = 0;
  for (const [i, product] of products.entries()) {
    const dir = path.join(OUT_IMG, product.slug);
    await mkdir(dir, { recursive: true });
    for (const [n, rel] of rows[i].gorseller.entries()) {
      const src = path.join(SOURCE, rel);
      const base = path.join(dir, String(n + 1).padStart(2, '0'));
      for (const w of PRODUCT_WIDTHS) {
        // tam genişlik: srcSet'teki "w" tanımlayıcısı gerçek genişlik olmalı
        await sharp(src).rotate().resize({ width: w })
          .jpeg({ quality: 82, mozjpeg: true }).toFile(`${base}-${w}.jpg`);
        count++;
      }
    }
  }
  await mkdir(path.dirname(OUT_JSON), { recursive: true });
  await writeFile(OUT_JSON, JSON.stringify(products, null, 1) + '\n');
  console.log(`ürün: ${products.length}, görsel dosyası: ${count}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
