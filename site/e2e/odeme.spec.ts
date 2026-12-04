import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const products: { id: string; name: string }[] = JSON.parse(readFileSync(path.join(__dirname, '../src/data/products.json'), 'utf8'));
function id(name: string): string {
  const p = products.find((x) => x.name === name);
  if (!p) throw new Error(`products.json içinde bulunamadı: ${name}`);
  return p.id;
}

/** Sepeti bir kez doldurur (sonraki sayfa yüklemelerinde tekrar doldurmaz). */
async function seedCart(page: Page, lines: { name: string; qty: number }[], region?: 'intl') {
  const cart = JSON.stringify({ state: { lines: lines.map((l) => ({ productId: id(l.name), qty: l.qty })) }, version: 0 });
  await page.addInitScript(
    ([c, r]) => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('heyseys-cart', c as string);
      if (r) localStorage.setItem('heyseys-prefs', JSON.stringify({ state: { region: r }, version: 0 }));
    },
    [cart, region ?? ''],
  );
}

async function fillCheckout(page: Page) {
  await page.getByLabel('Ad', { exact: true }).fill('Ayşe');
  await page.getByLabel('Soyad').fill('Yılmaz');
  await page.getByLabel('E-posta').fill('ayse@posta.com');
  await page.getByLabel('Cep telefonu').fill('0532 123 45 67');
  await page.getByLabel('İl', { exact: true }).fill('İstanbul');
  await page.getByLabel('İlçe').fill('Kadıköy');
  await page.getByLabel('Açık adres').fill('Moda Cad. No: 1 D: 2');
  await page.getByLabel(/Ön bilgilendirme formunu/).check();
  await page.getByLabel(/Mesafeli satış sözleşmesini/).check();
}

test('tam akış: sepet → ödeme → sipariş sonucu', async ({ page }) => {
  await seedCart(page, [
    { name: 'Golden Haze', qty: 1 },
    { name: 'Glam Bag · M Size · Green', qty: 1 },
  ]);
  await page.goto('/tr/sepet/');
  await expect(page.getByTestId('subtotal')).toHaveText('2.900 TL');
  await expect(page.getByTestId('shipping')).toHaveText('Ücretsiz');
  await expect(page.getByTestId('cart-dispatch')).toContainText('15 iş günü içinde kargoda');
  await page.getByRole('link', { name: 'Ödemeye geç' }).click();
  await expect(page).toHaveURL(/\/tr\/odeme\/$/);
  await fillCheckout(page);
  await page.getByRole('button', { name: 'Siparişi tamamla (taslak)' }).click();
  await expect(page).toHaveURL(/\/tr\/siparis\/tamam\/$/);
  await expect(page.getByTestId('order-number')).toHaveText(/^HS-\d{6}$/);
  await expect(page.getByRole('link', { name: 'Sepet, boş' })).toBeAttached();
});

test('kargo eşiği altında kargo ücreti eklenir', async ({ page }) => {
  await seedCart(page, [{ name: 'Twister Bag · Kırmızı', qty: 1 }]);
  await page.goto('/tr/sepet/');
  await expect(page.getByTestId('shipping')).toHaveText('100 TL');
  await expect(page.getByTestId('total')).toHaveText('950 TL');
});

test('adet değişince ara toplam güncellenir, ürün silinebilir', async ({ page }) => {
  await seedCart(page, [{ name: 'Twister Bag · Kırmızı', qty: 1 }, { name: 'Daisy Charm', qty: 1 }]);
  await page.goto('/tr/sepet/');
  await expect(page.getByTestId('subtotal')).toHaveText('1.125 TL');
  await page.getByTestId('cart-line').filter({ hasText: 'Daisy Charm' }).getByRole('button', { name: 'Bir artır' }).click();
  await expect(page.getByTestId('subtotal')).toHaveText('1.400 TL');
  await page.getByTestId('cart-line').filter({ hasText: 'Twister Bag' }).getByRole('button', { name: /Kaldır/ }).click();
  await expect(page.getByTestId('cart-line')).toHaveCount(1);
  await expect(page.getByTestId('subtotal')).toHaveText('550 TL');
});

test('ödeme sayfasında taslak uyarısı', async ({ page }) => {
  await seedCart(page, [{ name: 'Golden Haze', qty: 1 }]);
  await page.goto('/tr/odeme/');
  await expect(page.getByText('Taslak: gerçek ödeme alınmaz').first()).toBeVisible();
  await expect(page.getByText(/iyzico ödeme formu burada açılacak/)).toBeVisible();
});

test('eski sepet: tükenen ürün çıkarılır, bildirim gösterilir', async ({ page }) => {
  await seedCart(page, [{ name: 'Berry Crush Beanie', qty: 1 }, { name: 'Golden Haze', qty: 1 }]);
  await page.goto('/tr/sepet/');
  await expect(page.getByText(/Bazı ürünler artık mevcut değil/)).toBeVisible();
  await expect(page.getByTestId('cart-line')).toHaveCount(1);
  await expect(page.getByTestId('cart-line')).not.toContainText('Berry Crush Beanie');
});

test('boş sepetle ödeme: boş sepet mesajı, form yok', async ({ page }) => {
  await page.goto('/tr/odeme/');
  await expect(page.getByText('Sepetin boş')).toBeVisible();
  await expect(page.getByRole('main').getByRole('link', { name: 'Koleksiyonu keşfet' })).toBeVisible();
  await expect(page.locator('form#odeme')).toHaveCount(0);
});

test('yurt dışı modunda ödeme: form yok, Etsy bilgisi; Türkiye’ye dönünce sepet geri gelir', async ({ page }) => {
  await seedCart(page, [{ name: 'Golden Haze', qty: 1 }], 'intl');
  await page.goto('/tr/odeme/');
  await expect(page.locator('form#odeme')).toHaveCount(0);
  await expect(page.getByRole('main').getByRole('link', { name: /Etsy/ })).toBeVisible();
  await page.getByRole('button', { name: 'Türkiye teslimatına geç' }).click();
  await expect(page.locator('form#odeme')).toBeVisible();
  await expect(page.getByTestId('order-summary')).toContainText('Golden Haze');
});

test('eksik zorunlu alan: alan yanında hata, sayfa değişmez', async ({ page }) => {
  await seedCart(page, [{ name: 'Golden Haze', qty: 1 }]);
  await page.goto('/tr/odeme/');
  await page.getByLabel('Ad', { exact: true }).fill('Ayşe');
  await page.getByLabel('Cep telefonu').fill('0212 123 45 67');
  await page.getByRole('button', { name: 'Siparişi tamamla (taslak)' }).click();
  await expect(page).toHaveURL(/\/tr\/odeme\/$/);
  await expect(page.getByText('Bu alanı doldur.').first()).toBeVisible();
  await expect(page.getByText('Geçerli bir cep telefonu numarası yaz (05xx xxx xx xx).')).toBeVisible();
  await expect(page.getByText('Devam etmek için onaylaman gerekiyor.').first()).toBeVisible();
});
