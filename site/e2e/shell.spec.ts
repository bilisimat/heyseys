import { expect, test } from '@playwright/test';

test('menüde sadece ürünü olan kategoriler var', async ({ page }) => {
  await page.goto('/tr/');
  const nav = page.getByRole('navigation', { name: 'Ana menü' });
  await expect(nav.getByRole('link', { name: 'Çantalar' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Atkılar' })).toHaveCount(0);
});

test('dil değişince aynı sayfada kalınır', async ({ page }) => {
  await page.goto('/tr/hikayemiz/');
  await page.getByRole('link', { name: 'EN', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/hikayemiz\/$/);
});

test('yurt dışı seçilince bant çıkar, sepet gizlenir, tercih kalır', async ({ page }) => {
  await page.goto('/tr/');
  await page.getByRole('button', { name: /Teslimat/ }).click();
  await page.getByRole('menuitemradio', { name: 'Yurt dışı' }).click();
  await expect(page.getByText('Yurt dışı siparişlerimizi Etsy üzerinden alıyoruz')).toBeVisible();
  await expect(page.getByRole('link', { name: /Sepet/ })).toHaveCount(0);
  await page.reload();
  await expect(page.getByText('Yurt dışı siparişlerimizi Etsy üzerinden alıyoruz')).toBeVisible();
});

test('alt bilgide iletişim e-postası düz metin olarak yazılı', async ({ page }) => {
  await page.goto('/tr/');
  await expect(page.locator('footer')).toContainText('heyseys@outlook.com');
  await expect(page.locator('footer')).toContainText("© heysey's");
});

test('mobilde menü butonla açılır', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/tr/');
  await page.getByRole('button', { name: 'Menüyü aç' }).click();
  await expect(page.getByRole('dialog').getByRole('link', { name: 'Bereler' })).toBeVisible();
});
