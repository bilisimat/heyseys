// Geliştirme aracı: alt klasörden sunulan önizleme paketinde temel akış.
// node scripts/preview-smoke.mjs <kök URL, ör. http://localhost:4174/_f/123/>
import { chromium } from '@playwright/test';
const root = process.argv[2];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 860 }, timezoneId: 'Europe/Istanbul' });
const errors = [];
const bad = [];
page.on('console', (m) => m.type() === 'error' && errors.push(`${new URL(page.url()).pathname}: ${m.text()}`));
page.on('pageerror', (e) => errors.push(`${new URL(page.url()).pathname}: ${e.message}`));
page.on('response', (r) => r.status() >= 400 && bad.push(`${r.status()} ${new URL(r.url()).pathname}`));
const step = (s) => console.log('•', s, '→', new URL(page.url()).pathname);

await page.goto(root, { waitUntil: 'networkidle' });
step('kök yönlendirme');
const imgs = await page.$$eval('img', (is) => is.filter((i) => i.complete && i.naturalWidth > 0).length + '/' + is.length);
console.log('  yüklenen görseller (ilk ekran):', imgs, '| font:', await page.evaluate(() => document.fonts.check('700 20px Manrope')));
await page.getByRole('main').getByRole('link', { name: 'Koleksiyonu keşfet' }).first().click();
await page.waitForLoadState('networkidle');
step('koleksiyon');
await page.getByTestId('product-card').filter({ hasText: 'Glam Bag · Beige' }).getByRole('link').first().click();
await page.waitForLoadState('networkidle');
step('ürün');
await page.getByRole('button', { name: 'Sepete ekle' }).click();
await page.waitForTimeout(800);
console.log('  sepet düğmesi:', await page.locator('[data-cart-button]').getAttribute('aria-label'));
await page.getByRole('link', { name: 'Sepete git' }).click();
await page.waitForLoadState('networkidle');
step('sepet');
console.log('  ara toplam:', await page.getByTestId('subtotal').textContent());
await page.getByRole('link', { name: 'EN', exact: true }).click();
await page.waitForLoadState('networkidle');
step('dil değişimi');
await page.goto(root + 'tr/hikayemiz/', { waitUntil: 'networkidle' });
step('hikâyemiz');
console.log('hatalı yanıtlar:', JSON.stringify(bad));
console.log('konsol hataları:', JSON.stringify(errors));
await browser.close();
