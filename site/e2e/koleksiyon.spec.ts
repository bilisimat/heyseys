import { expect, test } from '@playwright/test';

test('tüm koleksiyon: 24 kart, tükenen sonda', async ({ page }) => {
  await page.goto('/tr/koleksiyon/');
  const cards = page.getByTestId('product-card');
  await expect(cards).toHaveCount(24);
  await expect(cards.last()).toContainText('Tükendi');
});

test('kategori filtresi', async ({ page }) => {
  await page.goto('/tr/koleksiyon/bereler/');
  const texts = await page.getByTestId('product-card').allTextContents();
  expect(texts.length).toBeGreaterThan(0);
  for (const t of texts) expect(t).toMatch(/Beanie/);
});

test('indirimli fiyat', async ({ page }) => {
  await page.goto('/tr/koleksiyon/');
  const card = page.getByTestId('product-card').filter({ hasText: 'Puffy Clutch Bag' });
  await expect(card).toContainText('950 TL');
  await expect(card.locator('s')).toContainText('1.550 TL');
});

test('yurt dışı modunda fiyat görünmez', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('heyseys-prefs', JSON.stringify({ state: { region: 'intl' }, version: 0 })));
  await page.goto('/tr/koleksiyon/');
  await expect(page.getByTestId('product-card')).toHaveCount(24);
  await expect(page.locator('main')).not.toContainText(/\d\s?TL|₺/);
});

test('ürün kartı ürün sayfasına gider', async ({ page }) => {
  await page.goto('/en/koleksiyon/');
  const href = await page.getByTestId('product-card').filter({ hasText: 'Golden Haze' }).getByRole('link').first().getAttribute('href');
  expect(href).toBe('/en/urun/golden-haze/');
});
