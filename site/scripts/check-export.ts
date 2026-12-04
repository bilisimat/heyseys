/**
 * Statik çıktıyı doğrular. Sorun varsa çıkış kodu 1.
 * Kullanım: npx tsx scripts/check-export.ts [klasör=out] [--portable]
 *  - dosya sayısı ve toplam boyut
 *  - .avif/.heic yok
 *  - HTML'de dış kaynak (src/srcSet http(s)://) yok
 *  --portable: "_" önekli yol yok, "/_next/" kalmadı, her HTML'de <base> var
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const portable = args.includes('--portable');
const dir = args.find((a) => !a.startsWith('--')) ?? 'out';
const BATCH = 256;

function walk(d: string): string[] {
  return readdirSync(d).flatMap((n) => {
    const full = path.join(d, n);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = walk(dir);
const rel = (f: string) => path.relative(dir, f).split(path.sep).join('/');
const problems: string[] = [];
let bytes = 0;

for (const f of files) {
  const r = rel(f);
  bytes += statSync(f).size;
  if (/\.(avif|heic)$/i.test(r)) problems.push(`desteklenmeyen görsel biçimi: ${r}`);
  if (portable && r.split('/').some((p) => p.startsWith('_'))) problems.push(`"_" önekli yol: ${r}`);

  if (/\.(html|css|js)$/.test(r)) {
    const text = readFileSync(f, 'utf8');
    if (r.endsWith('.html')) {
      const ext = text.match(/\s(?:src|srcSet)="https?:\/\/[^"]*"/gi);
      if (ext) problems.push(`dış kaynak: ${r} → ${ext[0].trim()}`);
      if (portable && !text.includes('<base href=')) problems.push(`<base> yok: ${r}`);
    }
    if (portable && text.includes('/_next/')) problems.push(`"/_next/" kalmış: ${r}`);
  }
}

console.log(`${dir}/: ${files.length} dosya, ${(bytes / 1024 / 1024).toFixed(1)} MB${portable ? `, ${Math.ceil(files.length / BATCH)} yayın parçası (${BATCH}'lık)` : ''}`);
if (problems.length) {
  console.error(problems.slice(0, 30).join('\n'));
  if (problems.length > 30) console.error(`… ve ${problems.length - 30} sorun daha`);
  process.exit(1);
}
console.log('OK');
