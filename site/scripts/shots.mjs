// Geliştirme aracı: node scripts/shots.mjs <yol> [genişlik] [çıktı] [tam=1]
// Önce: npm run serve:out
import { chromium } from '@playwright/test';
const [path = '/tr/', width = '1440', out = 'shot.png', full = '0', scrollTo = '0'] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(width), height: Number(width) < 600 ? 800 : 900 }, timezoneId: 'Europe/Istanbul', reducedMotion: 'no-preference' });
const errors = [];
// İsteğe bağlı: CART='[{"productId":"..","qty":1}]' ile sepeti doldur
if (process.env.CART) await page.addInitScript((c) => localStorage.setItem('heyseys-cart', JSON.stringify({ state: { lines: JSON.parse(c) }, version: 0 })), process.env.CART);
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto('http://localhost:4173' + path, { waitUntil: 'networkidle' });
// SWEEP=1: tembel görseller yüklensin diye sayfayı baştan sona kaydır
if (process.env.SWEEP) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForLoadState('networkidle');
}
if (Number(scrollTo)) { await page.evaluate((v) => window.scrollTo(0, v), Number(scrollTo)); await page.waitForTimeout(600); }
// tüm belirme animasyonlarını bitir
await page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.setAttribute('data-in', '')));
await page.waitForTimeout(1800);
await page.screenshot({ path: out, fullPage: full === '1' });
console.log('scrollWidth', await page.evaluate(() => document.documentElement.scrollWidth), 'errors', JSON.stringify(errors));
await browser.close();
