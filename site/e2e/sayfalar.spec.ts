import { expect, test, type Page } from '@playwright/test';

test('ana sayfa: başlık ve koleksiyon linki (tr)', async ({ page }) => {
  await page.goto('/tr/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Renkli bir ilmek hikâyesi.');
  await page.getByRole('main').getByRole('link', { name: 'Koleksiyonu keşfet' }).first().click();
  await expect(page).toHaveURL(/\/tr\/koleksiyon\/$/);
});

test('ana sayfa: başlık (en)', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('A colourful story, stitch by stitch.');
});

test('ana sayfada seçkiler tükenmemiş 6 ürün', async ({ page }) => {
  await page.goto('/tr/');
  const picks = page.getByTestId('picks').getByTestId('product-card');
  await expect(picks).toHaveCount(6);
  await expect(picks.filter({ hasText: 'Tükendi' })).toHaveCount(0);
});

test('Hikâyemiz: markanın kendi metni', async ({ page }) => {
  await page.goto('/tr/hikayemiz/');
  await expect(page.getByRole('main')).toContainText('doğadan, denizden ve yazın en güzel renklerinden ilham alan');
});

test('yasal sayfalar taslak uyarısı taşır; iletişimde e-posta düz metin', async ({ page }) => {
  for (const slug of ['mesafeli-satis', 'on-bilgilendirme', 'kvkk', 'iade-ve-kargo', 'cerez', 'iletisim']) {
    await page.goto(`/tr/yasal/${slug}/`);
    await expect(page.getByRole('main')).toContainText('Taslak metin, avukat onayı bekliyor');
  }
  await expect(page.getByRole('main')).toContainText('heyseys@outlook.com');
  await expect(page.getByRole('main').locator('a[href^="mailto:"]')).toHaveCount(0);
});

test('iade sayfası: 14 gün cayma, değişim yok, ücretsiz iade', async ({ page }) => {
  await page.goto('/tr/yasal/iade-ve-kargo/');
  const main = page.getByRole('main');
  await expect(main).toContainText('14 gün');
  await expect(main).toContainText('Değişim yapılmaz');
  await expect(main).toContainText('anlaşmalı kargo kodu');
});

test('bilinmeyen adres: 404 sayfası ve koleksiyon linki', async ({ page }) => {
  const res = await page.goto('/tr/yok/');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('404').first()).toBeVisible();
  await page.getByRole('link', { name: 'Koleksiyonu keşfet' }).click();
  await expect(page).toHaveURL(/\/tr\/koleksiyon\/$/);
});

/** Aynı sitedeki tüm sayfaları gezer: 200, konsol hatası yok, 360 px'te yatay taşma yok. */
test('tarama: tüm sayfalar 360 px genişlikte sorunsuz', async ({ page }) => {
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 360, height: 780 });
  const errors: string[] = [];
  let current = '';
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`${current}: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`${current}: ${e.message}`));

  const origin = new URL(page.url() === 'about:blank' ? 'http://localhost:4173' : page.url()).origin;
  const queue = ['/tr/', '/en/'];
  const seen = new Set(queue);
  const problems: string[] = [];

  while (queue.length) {
    const path = queue.shift()!;
    current = path;
    const res = await page.goto(path, { waitUntil: 'load' });
    if (res?.status() !== 200) problems.push(`${path}: HTTP ${res?.status()}`);
    await settle(page);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > 360) problems.push(`${path}: scrollWidth ${sw}`);

    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).href));
    for (const h of hrefs) {
      const u = new URL(h);
      if (u.origin !== origin) continue;
      const p = u.pathname;
      if (!/^\/(tr|en)\//.test(p) || seen.has(p)) continue;
      seen.add(p);
      queue.push(p);
    }
  }

  expect(seen.size).toBeGreaterThan(40);
  expect(problems, problems.join('\n')).toEqual([]);
  expect(errors, errors.join('\n')).toEqual([]);
});

async function settle(page: Page) {
  // görseller ve gecikmeli belirmeler yerleşsin
  await page.waitForLoadState('networkidle').catch(() => {});
}
