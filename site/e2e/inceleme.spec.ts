import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

// Son kod incelemesinin bulguları: her biri önce bu testlerle yeniden üretildi.
const tr = JSON.parse(readFileSync(path.join(__dirname, '../messages/tr.json'), 'utf8'));
const products: { id: string; name: string }[] = JSON.parse(readFileSync(path.join(__dirname, '../src/data/products.json'), 'utf8'));

const firstWord = (tr.story.p1 as string).split(' ')[0];
const storyWord = (page: import('@playwright/test').Page) => page.locator('p span', { hasText: new RegExp(`^${firstWord}$`) }).first();
const opacity = (page: import('@playwright/test').Page) => storyWord(page).evaluate((el) => getComputedStyle(el).opacity);

test.describe('Hikâyemiz metni', () => {
  test('azaltılmış harekette tam görünür', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/tr/hikayemiz/');
    await page.waitForLoadState('networkidle');
    await expect.poll(() => opacity(page)).toBe('1');
  });

  test.describe('JavaScript kapalıyken', () => {
    test.use({ javaScriptEnabled: false });
    test('tam görünür', async ({ page }) => {
      await page.goto('/tr/hikayemiz/');
      expect(await opacity(page)).toBe('1');
    });
  });
});

test('iki sekmeden eklenen ürünlerin ikisi de sepette kalır', async ({ context }) => {
  const a = await context.newPage();
  await a.goto('/tr/urun/golden-haze/');
  const b = await context.newPage();
  await b.goto('/tr/urun/daisy-charm/');

  await a.getByRole('button', { name: 'Sepete ekle' }).click();
  await expect(a.getByRole('link', { name: /Sepet, 1 ürün/ })).toBeVisible();
  await b.getByRole('button', { name: 'Sepete ekle' }).click();

  await b.goto('/tr/sepet/');
  await expect(b.getByTestId('cart-line')).toHaveCount(2);
});

test('site verileri engelliyken sepet sayfalar arasında korunur', async ({ page }) => {
  await page.addInitScript(() => {
    for (const k of ['localStorage', 'sessionStorage']) {
      Object.defineProperty(window, k, {
        get() {
          throw new DOMException('engelli', 'SecurityError');
        },
      });
    }
  });
  await page.goto('/tr/urun/golden-haze/');
  await page.getByRole('button', { name: 'Sepete ekle' }).click();
  await page.getByRole('link', { name: 'Sepete git' }).click();
  await expect(page).toHaveURL(/\/tr\/sepet\/$/);
  await expect(page.getByTestId('cart-line')).toHaveCount(1);
});

for (const locale of ['tr', 'en'] as const) {
  test(`ödeme formunda KVKK aydınlatma metni bağlantısı var (${locale})`, async ({ page }) => {
    const id = products.find((p) => p.name === 'Golden Haze')!.id;
    await page.addInitScript((c) => localStorage.setItem('heyseys-cart', c), JSON.stringify({ state: { lines: [{ productId: id, qty: 1 }] }, version: 0 }));
    await page.goto(`/${locale}/odeme/`);
    await expect(page.locator(`form#odeme a[href$="/${locale}/yasal/kvkk/"]`)).toBeVisible();
  });
}

for (const p of ['/tr/', '/bu-sayfa-yok/']) {
  test(`sekme ikonu markanın logosu: ${p}`, async ({ page, request }) => {
    await page.goto(p);
    const hrefs = await page.locator('link[rel="icon"]').evaluateAll((ls) => ls.map((l) => (l as HTMLLinkElement).href));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const h of hrefs) {
      expect(h).not.toMatch(/^data:|favicon/);
      const r = await request.get(h);
      expect(r.status()).toBe(200);
      expect(r.headers()['content-type']).toContain('image/png');
    }
  });
}
