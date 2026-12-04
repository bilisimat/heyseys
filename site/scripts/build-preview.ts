/**
 * Önizleme paketi: göreli linklerle derle (NEXT_PUBLIC_PORTABLE=1), preview/ klasörüne dönüştür, doğrula.
 * Ardından normal derlemeyi geri al ki out/ yerel testler için mutlak yollu kalsın.
 * Kullanım: npm run preview:build
 */
import { execSync } from 'node:child_process';

const run = (cmd: string, env: Record<string, string> = {}) =>
  execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } });

run('npx next build', { NEXT_PUBLIC_PORTABLE: '1' });
run('npx tsx scripts/make-portable.ts out preview');
run('npx tsx scripts/check-export.ts preview --portable');
run('npx next build');
