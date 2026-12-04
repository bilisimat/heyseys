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
if (Number(scrollTo)) { await page.mouse.wheel(0, Number(scrollTo)); }
// tüm belirme animasyonlarını bitir
await page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.setAttribute('data-in', '')));
await page.waitForTimeout(1800);
await page.screenshot({ path: out, fullPage: full === '1' });
console.log('scrollWidth', await page.evaluate(() => document.documentElement.scrollWidth), 'errors', JSON.stringify(errors));
await browser.close();
