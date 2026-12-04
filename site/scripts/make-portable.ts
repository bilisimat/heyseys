/**
 * Statik çıktıyı (out/) alt klasörden sunulabilir hale getirir (önizleme linki için).
 * Önizleme sunucusu siteyi /_f/<sürüm>/ altında sunuyor ve "_" ile başlayan yolları reddediyor:
 *  - _next/ → nx/, "/_next/" geçen her yer → "nx/" (HTML, JS; CSS'te dosyaya göre göreli)
 *  - her HTML'e derinliğine göre <base href="../.."> (iç linkler NEXT_PUBLIC_PORTABLE=1 ile göreli üretilir)
 *  - RSC .txt dosyaları ve "_" önekli diğer yollar atlanır (sayfalar arası geçiş tam sayfa yüklemedir)
 * Kullanım: npx tsx scripts/make-portable.ts [kaynak=out] [hedef=preview]
 */
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const NEXT = '/_next/';

export function portablePath(rel: string): string | null {
  const parts = rel.split('/');
  if (parts[0] === '_next') parts[0] = 'nx';
  if (parts.some((p) => p.startsWith('_'))) return null;
  if (rel.endsWith('.txt')) return null;
  return parts.join('/');
}

const depth = (rel: string) => rel.split('/').length - 1;

export function baseHref(rel: string): string {
  const d = depth(rel);
  return d === 0 ? './' : '../'.repeat(d);
}

export function rewriteHtml(html: string, rel: string): string {
  const withBase = html.replace(/<head([^>]*)>/, `<head$1><base href="${baseHref(rel)}"/>`);
  return withBase.split(NEXT).join('nx/');
}

export function rewriteCss(css: string, rel: string): string {
  return css.split(NEXT).join(`${'../'.repeat(depth(rel))}nx/`);
}

export function rewriteJs(js: string): string {
  return js.split(NEXT).join('nx/');
}

function walk(dir: string, root = dir): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full, root) : [path.relative(root, full).split(path.sep).join('/')];
  });
}

function main() {
  const [src = 'out', dest = 'preview'] = process.argv.slice(2);
  rmSync(dest, { recursive: true, force: true });
  let n = 0;
  for (const rel of walk(src)) {
    const to = portablePath(rel);
    if (!to) continue;
    const from = path.join(src, rel);
    const target = path.join(dest, to);
    mkdirSync(path.dirname(target), { recursive: true });
    if (rel.endsWith('.html')) writeFileSync(target, rewriteHtml(readFileSync(from, 'utf8'), to));
    else if (rel.endsWith('.css')) writeFileSync(target, rewriteCss(readFileSync(from, 'utf8'), to));
    else if (rel.endsWith('.js')) writeFileSync(target, rewriteJs(readFileSync(from, 'utf8')));
    else copyFileSync(from, target);
    n++;
  }
  console.log(`${dest}/: ${n} dosya`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) main();
