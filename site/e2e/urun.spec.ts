import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const products: { name: string; slug: string }[] = JSON.parse(
  readFileSync(path.join(__dirname, '../src/data/products.json'), 'utf8'),
);
function slug(name: string): string {
  const p = products.find((x) => x.name === name);
  if (!p) throw new Error(`products.json içinde bulunamadı: ${name}`);
  return p.slug;
}
const intl = (page: Page) =>
  page.addInitScript(() => localStorage.setItem('heyseys-prefs', JSON.stringify({ state: { region: 'intl' }, version: 0 })));

test('stokta, sipariş üzerine açık: gönderim satırı ve adet 1..10', async ({ page }) => {
  await page.goto(`/tr/urun/${slug('Glam Bag · M Size · Green')}/`);
  await expect(page.getByTestId('dispatch')).toHaveText('Stokta · 1–3 iş günü içinde kargoda');
  const qty = page.getByLabel('Adet');
  await expect(qty).toHaveAttribute('min', '1');
  await expect(qty).toHaveAttribute('max', '10');
});

test('stokta, sipariş üzerine kapalı: adet stokla sınırlı', async ({ page }) => {
  await page.goto(`/tr/urun/${slug('Daisy Charm')}/`);
  await expect(page.getByLabel('Adet')).toHaveAttribute('max', '18');
});

test('sipariş üzerine: gönderim satırı, sepete ekleyince sayı 1', async ({ page }) => {
  await page.goto(`/tr/urun/${slug('Golden Haze')}/`);
  await expect(page.getByTestId('dispatch')).toHaveText('Sipariş üzerine örülür · 15 iş günü içinde kargoda');
  await page.getByRole('button', { name: 'Sepete ekle' }).click();
  await expect(page.getByRole('link', { name: 'Sepet, 1 ürün' })).toBeVisible();
});

test('tükendi: sepete ekle yok, haber ver formu doğrular', async ({ page }) => {
  await page.goto(`/tr/urun/${slug('Berry Crush Beanie')}/`);
  await expect(page.getByTestId('dispatch')).toHaveText('Tükendi');
  await expect(page.getByRole('button', { name: 'Sepete ekle' })).toHaveCount(0);
  const email = page.getByLabel('E-posta adresin');
  await email.fill('yanlis');
  await page.getByRole('button', { name: 'Gelince haber ver' }).click();
  await expect(page.getByText('Geçerli bir e-posta adresi yaz.')).toBeVisible();
  await email.fill('ornek@posta.com');
  await page.getByRole('button', { name: 'Gelince haber ver' }).click();
  await expect(page.getByText(/^Teşekkürler/)).toBeVisible();
});

test('yurt dışı: Etsy linki var, sepete ekle yok', async ({ page }) => {
  await intl(page);
  await page.goto(`/tr/urun/${slug('Golden Haze')}/`);
  await expect(page.getByRole('link', { name: "Etsy'de satın al" })).toHaveAttribute('href', 'https://heyseys.etsy.com');
  await expect(page.getByRole('button', { name: 'Sepete ekle' })).toHaveCount(0);
});

test('yurt dışı: Etsy linki olmayan ürün gönderilmiyor', async ({ page }) => {
  await intl(page);
  await page.goto(`/tr/urun/${slug('Daisy Charm')}/`);
  await expect(page.getByText('Bu ürün yurt dışına gönderilmiyor')).toBeVisible();
  await expect(page.getByRole('link', { name: "Etsy'de satın al" })).toHaveCount(0);
});

test('galeri: İleri/Geri butonları ve ok tuşları, görseller alt metinli', async ({ page }) => {
  await page.goto(`/tr/urun/${slug('Golden Haze')}/`);
  const gallery = page.getByRole('region', { name: 'Ürün görselleri' });
  const count = gallery.getByTestId('gallery-count');
  await expect(count).toHaveText('1 / 3');
  await gallery.getByRole('button', { name: 'Sonraki görsel' }).click();
  await expect(count).toHaveText('2 / 3');
  await gallery.getByTestId('gallery-track').focus();
  await page.keyboard.press('ArrowRight');
  await expect(count).toHaveText('3 / 3');
  await page.keyboard.press('ArrowLeft');
  await expect(count).toHaveText('2 / 3');
  await gallery.getByRole('button', { name: 'Önceki görsel' }).click();
  await expect(count).toHaveText('1 / 3');
  const alts = await gallery.getByTestId('gallery-track').locator('img').evaluateAll((els) => els.map((e) => e.getAttribute('alt')));
  expect(alts).toHaveLength(3);
  for (const a of alts) expect(a).toMatch(/Golden Haze/);
});

test('diğer ürünler: tükenmemiş, ürünün kendisi değil', async ({ page }) => {
  await page.goto(`/tr/urun/${slug('Golden Haze')}/`);
  const related = page.getByTestId('related').getByTestId('product-card');
  await expect(related).toHaveCount(4);
  for (const t of await related.allTextContents()) {
    expect(t).not.toContain('Golden Haze');
    expect(t).not.toContain('Tükendi');
  }
});
