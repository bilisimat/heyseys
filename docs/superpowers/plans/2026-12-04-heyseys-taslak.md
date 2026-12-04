# heysey's — 1. Aşama: Mağaza Taslağı Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Marka sahibine gösterilecek, tıklanabilir, iki dilli bir mağaza taslağı. Bu taslak gerçek Next.js uygulamasının ilk hali olacak. Ürünler Shopier'deki gerçek verilerden gelecek, ödeme sahte olacak.

**Architecture:**
- `site/` klasöründe Next.js 16 App Router ile statik çıktı (`output: 'export'`) alınır.
- Ürünler, bir içe aktarma betiğinin Shopier verisinden ürettiği `src/data/products.json` dosyasından okunur. Payload ve veritabanı 2. aşamada gelecek; bu planda veri katmanı tek bir modülün (`lib/catalog.ts`) arkasında tutulur ki 2. aşamada sadece bu modül değişsin.
- Sepet ve tercihler (dil dışındaki bölge seçimi) tarayıcıda zustand ile tutulur.
- Dil yönetimi next-intl ile yapılır, `/tr` ve `/en` önekleri kullanılır.

**Tech Stack:** Node 24, Next.js 16.5.0, React 19.3, TypeScript, Tailwind CSS 4.3, next-intl 4.16, zustand 5.1, sharp, Vitest 5.1, Playwright 1.65.

**Spec:** `docs/tasarim/2026-12-04-heyseys-site-tasarim.md` (§5–§8, §11'in müşteriye görünen kısmı, §14 madde 1)

**Kapsam dışı (sonraki planlar):**
- Payload paneli ve veritabanı
- iyzico entegrasyonu ve 10 dakikalık ayırma (§9)
- E-postalar
- Sunucu
- Charm'ların çantaya eklenmesi

## Global Constraints

- **Konum ve yapılandırma:** Uygulama `site/` klasöründe. `next.config.ts` içinde `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }` ayarlı. Middleware/proxy yok, çünkü statik çıktıda çalışmaz.
- **Diller:** `tr` (varsayılan) ve `en`. URL'lerde her zaman dil öneki var (`/tr/...`, `/en/...`). `/` adresi `/tr/` adresine yönlenir.
- **Rota adları iki dilde de Türkçe:** `koleksiyon`, `koleksiyon/[kategori]`, `urun/[slug]`, `sepet`, `odeme`, `siparis/tamam`, `hikayemiz`, `yasal/[sayfa]`.
- **Renkler** (tasarım belgesinden aynen): krem `#F8F9EE`, beyaz `#FFFFFF`, lime `#B4D334`, mor `#6543C7`, lavanta `#E8E0F8`, mürekkep `#292439`.
  - Sayfa zemini krem, kartlar beyaz, ana buton mor zemin üstüne beyaz yazı, vurgular lime, ikincil yüzeyler lavanta, metin mürekkep rengi.
- **Yazı tipleri:** Başlıklarda Manrope 700, metinde DM Sans 400–600. İkisi de `next/font/google` ile, `subsets: ['latin', 'latin-ext']` ayarıyla yüklenir. `latin-ext` olmazsa ğ, ş, İ gibi harfler bozulur.
- **Geometri ve hareket:** 18 px köşe yarıçapı, hap şeklinde butonlar, 180 ms geçişler. `prefers-reduced-motion` açıksa hareket kapanır. Buton yazısının zeminle kontrastı en az 4.5:1.
- **Mağaza ayarları** (`src/config/shop.ts`):
  - `SHIPPING_FEE = 100`, `FREE_SHIPPING_MIN = 2000` (ara toplam ≥ 2000 ise kargo ücretsiz; ikisi de yer tutucu)
  - `STOCK_DISPATCH = { min: 1, max: 3 }` (iş günü)
  - `DEFAULT_PREP_DAYS = 15`
  - `MAX_MTO_QTY = 10`
  - `ETSY_SHOP_URL = 'https://heyseys.etsy.com'`
  - `INSTAGRAM_URL = 'https://www.instagram.com/heyseys_bag/'`
  - `CONTACT_EMAIL = 'heyseys@outlook.com'`
- **Dış kaynak yasağı:** Üçüncü taraf script, piksel, analitik ya da dış görsel URL'si yok. Tüm görseller `public/` altında.
- **Metinler:** Kullanıcının gördüğü her metin hem `messages/tr.json` hem `messages/en.json` dosyasında bulunur. Türkçe metinlerde CSS ile büyük harfe çevirme (`text-transform: uppercase`) kullanılmaz, çünkü i/İ dönüşümü bozulur. Gerekirse `toLocaleUpperCase('tr-TR')` kullanılır.
- **Taslak işaretleri:**
  - Ödeme sayfasında görünür bir uyarı: "Taslak: gerçek ödeme alınmaz" / "Draft: no real payment is taken".
  - Yasal sayfalarda: "Taslak metin, avukat onayı bekliyor".
  - Gösterim amaçlı stok değişiklikleri yalnızca `scripts/demo-overrides.ts` dosyasında tutulur.
- **Uydurma içerik yok:** Yorum, referans ya da kuruluş hikâyesi uydurulmaz. Hikâyemiz metni Shopier'deki "Heysey's Hakkında" paragrafından ve Instagram gönderi metinlerinden (`kaynak/instagram/gonderiler.md`) gelir.
- **Fiyat gösterimi:** Türkçede `1.650 TL`, İngilizcede `₺1,650` biçimi kullanılır. Shopier'de müşterinin alıştığı biçim "TL". Kuruş gösterilmez.
- **Git:** Depo `heyseys/` kökünde açılır. Her görevin sonunda commit atılır ve commit mesajı `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` satırıyla biter. `.gitignore` içinde şunlar var: `node_modules/`, `.next/`, `out/`, `kaynak/**/*.jpg`, `*.zip`.

## Review Focus

1. **Eski sepet:** localStorage'daki sepette, sonradan tükenen, gizlenen, silinen ya da stoğu azalan bir ürün olabilir. Bu durumda adet stoğa düşürülür ya da ürün sepetten çıkarılır, kullanıcıya bir bildirim gösterilir, sayfa çökmez. Test: Görev 4 (`resolveCart`) ve Görev 8 (e2e).
2. **localStorage çalışmazsa:** Paylaşım linkinin açıldığı korumalı çerçevede ya da Safari gizli modda localStorage hata verebilir. Site yine çalışmalı, sepet bellekte tutulmalı. Test: Görev 4.
3. **Yurt dışı modunda sepet ve ödeme:** Yurt dışı modundayken sepette ürün varsa ya da `/tr/odeme/` adresine doğrudan girilirse ödeme formu gösterilmez, Etsy bilgisi gösterilir. Sepet boşken `/odeme/` açılırsa boş sepet mesajı çıkar. Türkiye moduna dönülünce sepet aynen geri gelir. Test: Görev 8.
4. **Türkçe karakterler:** `slugify('Kırmızı Çanta İğne') === 'kirmizi-canta-igne'`. Ürün adlarında İ/ı doğru görünür. Test: Görev 2.
5. **360 px genişlik:** En uzun ürün adı ve İngilizce metinlerle hiçbir sayfada yatay kaydırma çıkmamalı. Test: Görev 9 (e2e tarama).

---

### Task 1: Proje iskeleti, tasarım değişkenleri, test altyapısı

**Files:**
- Create: `.gitignore`, `site/` (create-next-app çıktısı)
- Create/Modify: `site/next.config.ts`, `site/src/app/globals.css`, `site/src/app/layout.tsx`, `site/src/app/page.tsx`, `site/src/app/[locale]/layout.tsx`, `site/src/app/[locale]/page.tsx`, `site/src/i18n/routing.ts`, `site/src/i18n/request.ts`, `site/src/i18n/navigation.ts`, `site/messages/tr.json`, `site/messages/en.json`, `site/vitest.config.ts`, `site/playwright.config.ts`
- Test: `site/e2e/smoke.spec.ts`

**Interfaces:**
- Produces:
  - `routing` (`defineRouting({ locales: ['tr','en'], defaultLocale: 'tr', localePrefix: 'always' })`)
  - `Link`, `usePathname`, `useRouter` (`createNavigation(routing)`, `src/i18n/navigation.ts`)
  - Tailwind tema değişkenleri: `--color-krem`, `--color-lime`, `--color-mor`, `--color-lavanta`, `--color-murekkep`, `--radius-card: 18px`, `--font-baslik`, `--font-metin`
  - npm betikleri: `dev`, `build` (statik çıktıyı `out/` klasörüne yazar), `test` (vitest run), `e2e` (playwright test), `serve:out` (`serve out -l 4173`)

- [ ] **Step 1: Uygulamayı oluştur.** `heyseys/` içinde: `npx create-next-app@16.5.0 site --ts --tailwind --app --src-dir --eslint --import-alias "@/*" --use-npm`.
  - Bağımlılıklar: `next-intl@4.16 zustand@5.1`.
  - Geliştirme bağımlılıkları: `vitest@5.1 @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @playwright/test@1.65 serve sharp tsx`.
  - Sonra `npx playwright install chromium` çalıştır.
  - Klasör OneDrive içinde. Kurulum `EPERM`/`EBUSY` hatası verirse kullanıcıdan OneDrive eşitlemesini duraklatmasını iste. Klasörü başka yere taşımaya kendi başına karar verme.
- [ ] **Step 2: Duman testini yaz.** Dosya: `site/e2e/smoke.spec.ts`.

```ts
import { test, expect } from '@playwright/test';
test('kök adres /tr/ adresine yönlenir ve dil doğru', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/tr\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
});
test('/en/ İngilizce ve krem zemin', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe('rgb(248, 249, 238)');
});
```

- [ ] **Step 3: Testi çalıştır ve kaldığını gör.** Önce Playwright'ın `webServer` ayarı: `npm run build && npm run serve:out`, `baseURL: 'http://localhost:4173'`. Çalıştır: `cd site && npm run e2e -- smoke`. Beklenen: FAIL (yönlendirme ve `lang` yok).
- [ ] **Step 4: Uygula.**
  - next-intl'i statik çıktıya göre kur: `[locale]/layout.tsx` içinde `generateStaticParams` ve `setRequestLocale`, `<html lang={locale}>`.
  - Kök `app/page.tsx` `/tr/` adresine yönlensin. Statik çıktıda meta refresh, istemci tarafında `location.replace` ile.
  - Yazı tipleri ve tema değişkenleri `globals.css` içindeki `@theme` bloğunda.
  - Kökte `.gitignore` (Global Constraints'teki liste).
- [ ] **Step 5: Testi çalıştır ve geçtiğini gör.** Çalıştır: `npm run e2e -- smoke`. Beklenen: 2 passed. Ayrıca `out/tr/index.html` ve `out/en/index.html` var olmalı.
- [ ] **Step 6: Commit.** `git init` (heyseys kökünde), `git add -A` (`.gitignore` büyük görselleri dışarıda tutar; önce `git status` ile kontrol et), mesaj: `chore: next.js iskeleti, tasarım değişkenleri, test altyapısı`.

---

### Task 2: Ürün tipleri ve iş kuralları

**Files:**
- Create: `site/src/lib/types.ts`, `site/src/config/shop.ts`, `site/src/lib/slug.ts`, `site/src/lib/availability.ts`, `site/src/lib/pricing.ts`, `site/src/lib/catalog.ts`, `site/src/lib/format.ts`
- Test: `site/src/lib/__tests__/slug.test.ts`, `availability.test.ts`, `pricing.test.ts`, `catalog.test.ts`, `format.test.ts`

**Interfaces:**
- Produces (`types.ts`):

```ts
export type Locale = 'tr' | 'en';
export type Category = 'cantalar' | 'bereler' | 'atkilar' | 'aksesuarlar';
export const CATEGORY_ORDER: Category[] = ['cantalar', 'bereler', 'atkilar', 'aksesuarlar'];
export type Tag = 'yeni' | 'limited' | 'cocuk';
export type CopyKey = string; // src/data/copy.ts anahtarları
export interface Measurements { widthCm?: number; heightCm?: number; strapCm?: number; baseCm?: number }
export interface Product {
  id: string; slug: string; name: string; category: Category;
  price: number; compareAtPrice?: number; tags: Tag[];
  images: string[];            // '/urunler/<slug>/01' gibi temel yol, uzantısız
  copyKey: CopyKey; measurements: Measurements;
  stock: number; madeToOrder: boolean; prepDays: number;
  soldOutManual: boolean; hidden: boolean; etsyUrl?: string;
}
export type Availability =
  | { kind: 'stokta'; maxQty: number }
  | { kind: 'siparis'; maxQty: number; prepDays: number }
  | { kind: 'tukendi' };
export type Dispatch = { kind: 'stock' } | { kind: 'mto'; days: number };
export interface CartLine { productId: string; qty: number }
```

- Produces (fonksiyonlar):
  - `slugify(s: string): string`
  - `availability(p: Product): Availability`
  - `splitQty(p: Product, qty: number): { fromStock: number; madeToOrder: number }`
  - `lineDispatch(p: Product, qty: number): Dispatch`
  - `longestDispatch(ds: Dispatch[]): Dispatch`
  - `shippingFee(subtotal: number): number`
  - `cartTotals(items: { product: Product; qty: number }[]): { subtotal: number; shipping: number; total: number; dispatch: Dispatch }`
  - `listProducts(all: Product[], category?: Category): Product[]` (gizli ürünler çıkarılır, tükenenler sona alınır, geri kalan sıra korunur)
  - `visibleCategories(all: Product[]): Category[]`
  - `getProduct(all: Product[], slug: string): Product | undefined`
  - `formatPrice(n: number, locale: Locale): string`
  - `formatDispatch(d: Dispatch, locale: Locale): string`

- [ ] **Step 1: Kalan testleri yaz.** Testlerde iş kurallarını sabitleyen değerler:

```ts
// slug.test.ts
expect(slugify('Kırmızı Çanta İğne')).toBe('kirmizi-canta-igne');
expect(slugify('Glam Bag · M Size · Green')).toBe('glam-bag-m-size-green');
// availability.test.ts — p(...) yardımcı: varsayılan stock 1, madeToOrder false, prepDays 15
expect(availability(p({ stock: 2 }))).toEqual({ kind: 'stokta', maxQty: 2 });
expect(availability(p({ stock: 0, madeToOrder: true }))).toEqual({ kind: 'siparis', maxQty: 10, prepDays: 15 });
expect(availability(p({ stock: 0 }))).toEqual({ kind: 'tukendi' });
expect(availability(p({ stock: 5, soldOutManual: true }))).toEqual({ kind: 'tukendi' });
expect(availability(p({ stock: 1, madeToOrder: true }))).toEqual({ kind: 'stokta', maxQty: 10 }); // stok+sipariş birlikte
expect(splitQty(p({ stock: 1, madeToOrder: true }), 3)).toEqual({ fromStock: 1, madeToOrder: 2 });
expect(splitQty(p({ stock: 2 }), 5)).toEqual({ fromStock: 2, madeToOrder: 0 });
expect(lineDispatch(p({ stock: 1, madeToOrder: true, prepDays: 15 }), 2)).toEqual({ kind: 'mto', days: 15 });
expect(longestDispatch([{ kind: 'stock' }, { kind: 'mto', days: 15 }, { kind: 'mto', days: 7 }])).toEqual({ kind: 'mto', days: 15 });
expect(longestDispatch([])).toEqual({ kind: 'stock' });
// pricing.test.ts
expect(shippingFee(1999)).toBe(100); expect(shippingFee(2000)).toBe(0); expect(shippingFee(0)).toBe(0);
// catalog.test.ts
// listProducts: hidden çıkar; tükendi olanlar sonda; atkilar ürünü yoksa visibleCategories içinde yok, sıra CATEGORY_ORDER
// format.test.ts
expect(formatPrice(1650, 'tr')).toBe('1.650 TL'); expect(formatPrice(1650, 'en')).toBe('₺1,650');
expect(formatDispatch({ kind: 'stock' }, 'tr')).toBe('1–3 iş günü içinde kargoda');
expect(formatDispatch({ kind: 'mto', days: 15 }, 'en')).toBe('Ships within 15 business days');
```

- [ ] **Step 2: Testleri çalıştır, kaldıklarını gör.** Çalıştır: `npm test`. Beklenen: modüller bulunamadığı için FAIL.
- [ ] **Step 3: Uygula.** Yukarıdaki imzalarla, `config/shop.ts` sabitlerini kullanarak.
  - `formatPrice`: `Intl.NumberFormat` ile, kuruşsuz. Çıktı testteki biçimle aynı değilse boşluk ve sembol yerini elle düzelt. Testteki biçim esastır.
  - `formatDispatch`: tr ve en metinlerini kendi içinde tutar, çünkü saf bir fonksiyon. Arayüz metinleri ise `messages/` dosyalarında.
- [ ] **Step 4: Testleri çalıştır, geçtiklerini gör.** Çalıştır: `npm test`. Beklenen: hepsi PASS.
- [ ] **Step 5: Commit.** Mesaj: `feat: ürün tipleri, stok/gönderim ve fiyat kuralları`.

---

### Task 3: Veri hattı: Shopier'den ürünler, logo, atmosfer görselleri

**Files:**
- Create: `site/scripts/import-shopier.ts`, `site/scripts/shopier-transform.ts` (saf fonksiyonlar), `site/scripts/demo-overrides.ts`, `site/scripts/prepare-logo.ts`, `site/scripts/prepare-atmosphere.ts`, `site/src/data/copy.ts`, `site/src/lib/images.ts`
- Generated (commit edilir): `site/src/data/products.json`, `site/public/urunler/**`, `site/public/logo.png`, `site/public/logo-sm.png`, `site/public/atmosfer/**`
- Test: `site/scripts/__tests__/shopier-transform.test.ts`, `site/scripts/__tests__/logo.test.ts`

**Interfaces:**
- Consumes: `Product`, `Category`, `Tag`, `slugify` (Task 2), `../../kaynak/shopier/urunler.json`, `../../logo.png`
- Produces:
  - `src/data/products.json`: `Product[]`
  - `src/data/copy.ts`: `copy: Record<CopyKey, { about: Record<Locale, string>; care: Record<Locale, string> }>`
  - Görsel dosyaları: `public/urunler/<slug>/<NN>-600.jpg` ve `<NN>-1200.jpg`
  - `imageSources(base: string): { src: string; srcSet: string }` (`src/lib/images.ts`)
  - npm betiği: `data` (`tsx scripts/import-shopier.ts && tsx scripts/prepare-logo.ts && tsx scripts/prepare-atmosphere.ts`)

- [ ] **Step 1: Kalan testleri yaz** (`shopier-transform.test.ts`).

```ts
expect(cleanName('Lovely Bag x Sunset Pop (Tahmini kargoya verilme tarihi 20 Eylül)')).toEqual({ name: 'Lovely Bag x Sunset Pop', tags: [] });
expect(cleanName('Daisy Charm | Ön Sipariş (Tahmini kargoya verilme tarihi 20 Eylül)')).toEqual({ name: 'Daisy Charm', tags: [] });
expect(cleanName('Twister Bag| Kırmızı (Tahmini kargoya verilme tarihi 17 Eylül)')).toEqual({ name: 'Twister Bag · Kırmızı', tags: [] });
expect(cleanName('Glam Bag | LIMITED EDITION ')).toEqual({ name: 'Glam Bag', tags: ['limited'] });
expect(cleanName('Red Statement Shoulder Bag | Limited Edition')).toEqual({ name: 'Red Statement Shoulder Bag', tags: ['limited'] });
expect(cleanName('Glam Bag | M Size | Green')).toEqual({ name: 'Glam Bag · M Size · Green', tags: [] });
expect(categorize('Cherry Olive Beanie')).toBe('bereler');
expect(categorize('Daisy Charm')).toBe('aksesuarlar');
expect(categorize('MacBook Case · 02 (13 inç)')).toBe('aksesuarlar');
expect(categorize('Golden Haze')).toBe('cantalar');
expect(extractMeasurements('Genişlik: 24 cm Yükseklik: 14,5 cm')).toEqual({ widthCm: 24, heightCm: 14.5 });
expect(extractMeasurements('Ölçüler Genişlik: Yükseklik: Taban genişliği:')).toEqual({});
expect(parseTL('1.550 TL')).toBe(1550);
// toProduct: Shopier 'new' etiketi -> 'yeni'; çantalarda madeToOrder true, prepDays 15; diğer kategorilerde madeToOrder false;
// etsyUrl = ETSY_SHOP_URL; aynı slug iki kez çıkarsa ikinciye '-<id>' eklenir
// applyDemoOverrides: Golden Haze stock 0 -> availability 'siparis'; Berry Crush Beanie stock 0 -> 'tukendi'; Daisy Charm etsyUrl undefined
```

  `logo.test.ts`: `public/logo.png` dosyasında (0,0) pikselinin alfa değeri 0, orta pikselin alfa değeri 255 olmalı.

- [ ] **Step 2: Testleri çalıştır, kaldıklarını gör.** Çalıştır: `npm test -- scripts`. Beklenen: FAIL.
- [ ] **Step 3: Saf dönüşümleri uygula.** Dosya: `shopier-transform.ts`, testlerdeki imzalarla. `copyKeyFor(description: string): CopyKey` metni şu kurallarla gruplar:
  - `%100 el emeğiyle` geçiyorsa → `canta-a`
  - `Ürün Bilgileri` ile başlıyorsa → `canta-b`
  - `Fluffy Beanie` → `bere`
  - `LIMITED EDITION Cesur renkler` → `red-statement`
  - `Kişiselleştirme için bana mesaj` → `daisy-charm`
  - boşsa → `genel`
  - Aynı gruptaki metinler ölçüler dışında birbirinden farklıysa (örneğin bere malzeme oranları), farkı taşıyan ürüne ayrı bir anahtar ver.
- [ ] **Step 4: İçe aktarma betiğini, demo ayarlarını ve görsel işlemeyi uygula.**
  - `import-shopier.ts` şunları yapar: `urunler.json` dosyasını okur, `toProduct` uygular, `applyDemoOverrides` uygular, `products.json` yazar.
  - Görseller sharp ile uzun kenarı 600 ve 1200 px olacak şekilde, JPEG kalite 82 ile `public/urunler/<slug>/` altına yazılır.
  - `prepare-logo.ts`: Köşe pikselinin rengine 18 birimden yakın pikseller saydam yapılır, kenarlar kırpılır. Çıktı 640 px genişlikte `logo.png` ve 320 px genişlikte `logo-sm.png`.
  - `prepare-atmosphere.ts`: Şu Instagram karelerini uzun kenarı 1600 px olacak şekilde `public/atmosfer/` altına kopyalar: `2026-09-15_post26_1`, `2026-09-18_post25_1`, `2026-10-08_post20_1`, `2026-10-13_post19_1`, `2026-10-17_post18_1`, `2026-11-09_post07_1`, `2026-11-14_post06_1`, `2026-11-22_post02_1`. Bunlar üzerinde yazı olmayan kareler.
- [ ] **Step 5: Metin bloklarını yaz.** Dosya: `src/data/copy.ts`, her `CopyKey` için.
  - Türkçe metin: Shopier açıklamasından alınır. Şu bölümler çıkarılır: zincir askı/charm notları, "Hazırlık Süresi", "Kargo Bilgileri", "Heysey's Hakkında" (bu paragraf Hikâyemiz'de kullanılacak).
  - İngilizce metin: Türkçe metnin çevirisi. Yeni bir iddia eklenmez.
  - Malzeme bilgisi ancak kaynak metinde geçiyorsa yazılır.
- [ ] **Step 6: Çalıştır ve doğrula.** Çalıştır: `npm run data && npm test`. Beklenen:
  - Testler PASS.
  - `products.json` içinde 24 ürün var. Golden Haze "sipariş üzerine", Berry Crush Beanie "tükendi" durumunda (demo ayarı), diğerleri "stokta".
  - `public/urunler` altında 59 × 2 = 118 görsel var.
- [ ] **Step 7: Commit.** Mesaj: `feat: shopier ürün verisi, görseller, logo ve metin blokları`.

---

### Task 4: Sepet, tercihler, güvenli depolama

**Files:**
- Create: `site/src/lib/safe-storage.ts`, `site/src/lib/region.ts`, `site/src/lib/cart-resolve.ts`, `site/src/lib/use-hydrated.ts`, `site/src/store/cart.ts`, `site/src/store/prefs.ts`
- Test: `site/src/lib/__tests__/safe-storage.test.ts`, `region.test.ts`, `cart-resolve.test.ts`, `site/src/store/__tests__/cart.test.ts`

**Interfaces:**
- Consumes: `Product`, `CartLine`, `availability`, `splitQty`, `cartTotals` (Task 2)
- Produces:
  - `type Region = 'tr' | 'intl'`
  - `guessRegion(timeZone: string | undefined): Region` (`'Europe/Istanbul'` → `'tr'`, diğer her şey → `'intl'`)
  - `safeStorage: StateStorage` (zustand). localStorage hata verirse bellekteki bir Map'e geçer.
  - `resolveCart(lines: CartLine[], all: Product[]): { items: { product: Product; qty: number; split: { fromStock: number; madeToOrder: number } }[]; adjusted: { productId: string; reason: 'removed' | 'soldout' | 'reduced' }[] }`
  - `useCart` (zustand, persist anahtarı `heyseys-cart`): `{ lines: CartLine[]; add(id: string, qty?: number): void; setQty(id: string, qty: number): void; remove(id: string): void; clear(): void }`
  - `usePrefs` (persist anahtarı `heyseys-prefs`): `{ region: Region | null; setRegion(r: Region): void }`
  - `useRegion(): Region` (seçim varsa onu, yoksa `guessRegion(Intl...timeZone)` sonucunu döner)
  - `useHydrated(): boolean`

- [ ] **Step 1: Kalan testleri yaz.**

```ts
// cart-resolve.test.ts
// stok 1, madeToOrder false, sepette 3 → qty 1, adjusted [{reason:'reduced'}]
// hidden ürün → items'ta yok, adjusted [{reason:'removed'}]; bilinmeyen id → 'removed'; tükendi → 'soldout'
// madeToOrder ürün qty 12 → qty 10 (MAX_MTO_QTY), 'reduced'
// safe-storage.test.ts: globalThis.localStorage.setItem hata fırlatacak şekilde taklit edilir → safeStorage.setItem/getItem yine çalışır (bellekten)
// region.test.ts: guessRegion('Europe/Istanbul') === 'tr'; guessRegion('Europe/Berlin') === 'intl'; guessRegion(undefined) === 'tr'
// cart.test.ts: add aynı ürünü iki kez → tek satır qty 2; setQty(id, 0) satırı siler
```

- [ ] **Step 2: Testleri çalıştır, kaldıklarını gör.** Çalıştır: `npm test -- cart region safe-storage`. Beklenen: FAIL.
- [ ] **Step 3: Uygula.**
  - `guessRegion(undefined)` sonucu `'tr'`, çünkü bölge bilinmiyorsa Türkiye varsayılır.
  - Statik taslakta IP bilgisi yok, bölge saat diliminden tahmin edilir. 2. aşamada sunucu IP'yi kullanacak.
  - `useHydrated`: `useEffect` ile `true` döner. Sepet sayısı, fiyat gizleme gibi depoya bağlı her arayüz parçası bundan önce nötr bir yer tutucu gösterir.
- [ ] **Step 4: Testleri çalıştır, geçtiklerini gör.** Çalıştır: `npm test`. Beklenen: PASS.
- [ ] **Step 5: Commit.** Mesaj: `feat: sepet ve bölge durumu, güvenli depolama`.

---

### Task 5: Site kabuğu: üst menü, dil ve bölge seçiciler, yurt dışı bandı, alt bilgi

**Files:**
- Create: `site/src/components/shell/Header.tsx`, `LanguageSwitch.tsx`, `RegionSwitch.tsx`, `IntlBanner.tsx`, `CartButton.tsx`, `Footer.tsx`, `AnnouncementBar.tsx`
- Modify: `site/src/app/[locale]/layout.tsx`, `site/messages/tr.json`, `site/messages/en.json`
- Test: `site/e2e/shell.spec.ts`

**Interfaces:**
- Consumes: `visibleCategories`, `products.json`, `useRegion`, `usePrefs`, `useCart`, `useHydrated`, `Link`
- Produces: `messages` anahtar grupları: `nav.*`, `region.*`, `footer.*`, `common.*`. Bu gruplar sonraki görevlerde genişletilir.

- [ ] **Step 1: e2e testini yaz.**

```ts
test('menüde sadece ürünü olan kategoriler var', async ({ page }) => {
  await page.goto('/tr/');
  const nav = page.getByRole('navigation', { name: 'Ana menü' });
  await expect(nav.getByRole('link', { name: 'Çantalar' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Atkılar' })).toHaveCount(0);
});
test('dil değişince aynı sayfada kalınır', async ({ page }) => {
  await page.goto('/tr/hikayemiz/');
  await page.getByRole('link', { name: 'EN' }).click();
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
```

- [ ] **Step 2: Testi çalıştır, kaldığını gör.** Çalıştır: `npm run e2e -- shell`. Beklenen: FAIL.
- [ ] **Step 3: Uygula.**
  - Duyuru bandı mor zeminli, metni "El yapımı / Kendine özgü" (PDF'teki gibi).
  - Logoda `logo-sm.png` kullanılır.
  - Menüde kategoriler ve Hikâyemiz linki var.
  - Sağ üstte sırasıyla: TR/EN seçici, teslimat bölgesi seçici ("Teslimat: Türkiye / Yurt dışı", erişilebilir bir menü), sepet butonu ve sayısı.
  - Mobilde menü bir "≡" butonuyla açılır.
  - Alt bilgide yasal sayfa linkleri, Instagram linki, iletişim e-postası (düz metin olarak da yazılı) ve "© heysey's" var.
- [ ] **Step 4: Testi çalıştır, geçtiğini gör.** Çalıştır: `npm run e2e -- shell`. Beklenen: PASS.
- [ ] **Step 5: Commit.** Mesaj: `feat: site kabuğu, dil ve teslimat bölgesi seçiciler`.

---

### Task 6: Koleksiyon sayfaları ve ürün kartı

**Files:**
- Create: `site/src/app/[locale]/koleksiyon/page.tsx`, `site/src/app/[locale]/koleksiyon/[kategori]/page.tsx`, `site/src/components/product/ProductCard.tsx`, `Badges.tsx`, `Price.tsx`, `ProductGrid.tsx`
- Test: `site/e2e/koleksiyon.spec.ts`

**Interfaces:**
- Consumes: `listProducts`, `visibleCategories`, `availability`, `formatPrice`, `imageSources`, `useRegion`, `useHydrated`
- Produces:
  - `<Price product={Product} />`: yurt dışı modunda ya da depo yüklenmeden önce hiçbir şey göstermez.
  - `<Badges product={Product} />`: Yeni / Limited / İndirim / Tükendi / Sipariş üzerine etiketleri.
  - `<ProductCard product={Product} />`

- [ ] **Step 1: e2e testini yaz.**

```ts
test('tüm koleksiyon: 24 kart, tükenen sonda', async ({ page }) => {
  await page.goto('/tr/koleksiyon/');
  const cards = page.getByTestId('product-card');
  await expect(cards).toHaveCount(24);
  await expect(cards.last()).toContainText('Tükendi');
});
test('kategori filtresi', async ({ page }) => {
  await page.goto('/tr/koleksiyon/bereler/');
  for (const t of await page.getByTestId('product-card').allTextContents()) expect(t).toMatch(/Beanie/);
});
test('indirimli fiyat', async ({ page }) => {
  await page.goto('/tr/koleksiyon/');
  const card = page.getByTestId('product-card').filter({ hasText: 'Puffy Clutch Bag' });
  await expect(card).toContainText('950 TL'); await expect(card.locator('s')).toContainText('1.550 TL');
});
test('yurt dışı modunda fiyat görünmez', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('heyseys-prefs', JSON.stringify({ state: { region: 'intl' }, version: 0 })));
  await page.goto('/tr/koleksiyon/');
  await expect(page.locator('main')).not.toContainText(/\d\s?TL|₺/);
});
```

- [ ] **Step 2: Testi çalıştır, kaldığını gör.** Çalıştır: `npm run e2e -- koleksiyon`. Beklenen: FAIL.
- [ ] **Step 3: Uygula.**
  - `[kategori]` sayfası `generateStaticParams` içinde yalnızca `visibleCategories` sonucunu üretir.
  - Kartta `<img>` `srcSet` ve `sizes` ile kullanılır, kartın oranı 1:1.
  - Kart üzerine gelince hafifçe esner (180 ms).
- [ ] **Step 4: Testi çalıştır, geçtiğini gör.** Çalıştır: `npm run e2e -- koleksiyon`. Beklenen: PASS.
- [ ] **Step 5: Commit.** Mesaj: `feat: koleksiyon sayfaları ve ürün kartı`.

---

### Task 7: Ürün detay sayfası

**Files:**
- Create: `site/src/app/[locale]/urun/[slug]/page.tsx`, `site/src/components/product/Gallery.tsx`, `BuyBox.tsx`, `NotifyForm.tsx`, `ProductFacts.tsx`, `Related.tsx`
- Test: `site/e2e/urun.spec.ts`

**Interfaces:**
- Consumes: `getProduct`, `availability`, `formatDispatch`, `copy`, `useCart().add`, `useRegion`, `Price`, `Badges`
- Produces: Ürün linkleri `/<locale>/urun/<slug>/` biçiminde. Slug kaynağı `products.json`.

- [ ] **Step 1: e2e testini yaz.** Ürün slug'ları `products.json` dosyasından okunur, bulunamazsa test açık bir hatayla durur.

```ts
// stokta: Glam Bag · M Size · Green (stok 2, sipariş üzerine açık) → "Stokta · 1–3 iş günü içinde kargoda"; adet seçici 1..10
// stokta, sipariş üzerine kapalı: Daisy Charm (stok 18) → adet en fazla 18
// sipariş üzerine: Golden Haze → "Sipariş üzerine örülür · 15 iş günü içinde kargoda"; "Sepete ekle" tıklanınca sepet sayısı 1
// tükendi: Berry Crush Beanie → "Tükendi"; "Gelince haber ver" formu e-posta ile gönderilince "Teşekkürler" mesajı; geçersiz e-postada hata mesajı
// yurt dışı modu: Golden Haze → link "Etsy'de satın al" href 'https://heyseys.etsy.com', "Sepete ekle" yok
// yurt dışı modu: Daisy Charm → "Bu ürün yurt dışına gönderilmiyor"
// galeri: ok tuşları ve İleri/Geri butonlarıyla kaydırılır; görseller alt metinli
```

- [ ] **Step 2: Testi çalıştır, kaldığını gör.** Çalıştır: `npm run e2e -- urun`. Beklenen: FAIL.
- [ ] **Step 3: Uygula.**
  - **Galeri:** Yatay ve kaydırınca yerine oturan (`scroll-snap`) bir şerit. Masaüstünde yanında küçük resimler var.
  - **Satın alma kutusu (BuyBox):** fiyat, etiketler, gönderim satırı, adet seçici, ana buton.
  - **Haber ver formu:** Bir backend'e göndermez, sadece taslak teşekkür mesajını gösterir.
  - **Ürün bilgileri:** `copy[copyKey].about`, ölçüler (varsa), `copy[copyKey].care`.
  - **Diğer ürünler:** Aynı kategoriden, tükenmemiş 4 ürün.
- [ ] **Step 4: Testi çalıştır, geçtiğini gör.** Çalıştır: `npm run e2e -- urun`. Beklenen: PASS.
- [ ] **Step 5: Commit.** Mesaj: `feat: ürün detay sayfası, stok/sipariş/tükendi durumları`.

---

### Task 8: Sepet, ödeme (sahte), sipariş sonucu

**Files:**
- Create: `site/src/app/[locale]/sepet/page.tsx`, `site/src/app/[locale]/odeme/page.tsx`, `site/src/app/[locale]/siparis/tamam/page.tsx`, `site/src/components/checkout/CartView.tsx`, `OrderSummary.tsx`, `CheckoutForm.tsx`, `PaymentPlaceholder.tsx`, `site/src/lib/checkout-validation.ts`, `site/src/lib/draft-order.ts`
- Test: `site/src/lib/__tests__/checkout-validation.test.ts`, `site/e2e/odeme.spec.ts`

**Interfaces:**
- Consumes: `resolveCart`, `cartTotals`, `formatPrice`, `formatDispatch`, `useCart`, `useRegion`, `useHydrated`
- Produces:
  - `interface CheckoutInput { firstName; lastName; email; phone; city; district; address; postalCode?; invoiceType: 'bireysel' | 'kurumsal'; companyName?; taxOffice?; taxNumber?; acceptPreInfo: boolean; acceptContract: boolean }`
  - `validateCheckout(i: CheckoutInput): Partial<Record<keyof CheckoutInput, string>>`. Değerler mesaj anahtarı (`checkout.errors.*`), boş nesne geçerli demek.
  - `createDraftOrder(items, totals): { number: string; createdAt: string; ... }` → sessionStorage `heyseys-last-order`. Sipariş numarası biçimi `HS-` + 6 hane.

- [ ] **Step 1: Kalan birim testlerini yaz.**

```ts
expect(validateCheckout(valid)).toEqual({});
expect(validateCheckout({ ...valid, phone: '0532 123 45 67' })).toEqual({});
expect(validateCheckout({ ...valid, phone: '0212 123 45 67' }).phone).toBe('checkout.errors.phone');
expect(validateCheckout({ ...valid, email: 'a@b' }).email).toBe('checkout.errors.email');
expect(validateCheckout({ ...valid, invoiceType: 'kurumsal' })).toMatchObject({ companyName: 'checkout.errors.required', taxOffice: 'checkout.errors.required', taxNumber: 'checkout.errors.taxNumber' });
expect(validateCheckout({ ...valid, invoiceType: 'kurumsal', companyName: 'X', taxOffice: 'Y', taxNumber: '1234567890' })).toEqual({});
expect(validateCheckout({ ...valid, acceptContract: false }).acceptContract).toBe('checkout.errors.consent');
```

  Telefon kuralı: boşluklar silindikten sonra `^(\+90|0)?5\d{9}$`. Vergi numarası 10 hane.

- [ ] **Step 2: e2e testini yaz.**

```ts
// tam akış: Golden Haze + Glam Bag · M Size · Green sepete → /tr/sepet/: ara toplam 2.900 TL, kargo "Ücretsiz", gönderim "15 iş günü içinde kargoda"
//   → "Ödemeye geç" → formu doldur → onay kutuları → "Siparişi tamamla (taslak)" → /tr/siparis/tamam/ "HS-" numarası görünür, sepet boşalmış
// eşik: sadece Twister Bag · Kırmızı (850 TL) → kargo 100 TL, toplam 950 TL
// ödeme sayfasında "Taslak: gerçek ödeme alınmaz" görünür
// eski sepet: localStorage'a Berry Crush Beanie (tükendi) satırı konur → sepette yok, "Bazı ürünler artık mevcut değil" bildirimi
// boş sepetle /tr/odeme/ → boş sepet mesajı ve koleksiyon linki, form yok
// yurt dışı modunda /tr/odeme/ → form yok, Etsy bilgisi ve link
// eksik zorunlu alanla gönder → alanların yanında hata metinleri, sayfa değişmez
```

- [ ] **Step 3: Testleri çalıştır, kaldıklarını gör.** Çalıştır: `npm test -- checkout && npm run e2e -- odeme`. Beklenen: FAIL.
- [ ] **Step 4: Uygula.**
  - **Sepet sayfası:** ürün satırları, adet değiştirme ve silme, ara toplam, kargo ücreti, "2.000 TL ve üzeri ücretsiz kargo" ilerleme satırı, en uzun gönderim süresi.
  - **Ödeme sayfası:** Tek sütun halinde iletişim, adres, fatura (bireysel/kurumsal) ve onaylar. Ön bilgilendirme ve sözleşme linkleri `/yasal/` sayfalarına gider.
  - **Ödeme yer tutucusu:** Lavanta zeminli bir kutu: "iyzico ödeme formu burada açılacak · Taksit seçenekleri bu formda". Kutuda taslak uyarısı var.
  - Ödeme sayfasında `<form>` gönderimi `preventDefault()` ile durdurulur.
- [ ] **Step 5: Testleri çalıştır, geçtiklerini gör.** Çalıştır: `npm test && npm run e2e -- odeme`. Beklenen: PASS.
- [ ] **Step 6: Commit.** Mesaj: `feat: sepet, taslak ödeme akışı ve sipariş sonucu`.

---

### Task 9: Ana sayfa, Hikâyemiz, yasal sayfalar, 404, dar ekran kontrolü

**Files:**
- Create: `site/src/app/[locale]/page.tsx` (asıl içerik), `site/src/app/[locale]/hikayemiz/page.tsx`, `site/src/app/[locale]/yasal/[sayfa]/page.tsx`, `site/src/app/[locale]/not-found.tsx`, `site/src/components/home/Hero.tsx`, `Picks.tsx`, `CategoryTiles.tsx`, `HowItsMade.tsx`, `InstagramMosaic.tsx`, `site/src/data/legal.ts`
- Test: `site/e2e/sayfalar.spec.ts`

**Interfaces:**
- Consumes: Tüm önceki bileşenler ve `public/atmosfer/*`
- Produces: Yasal sayfa slug'ları: `mesafeli-satis`, `on-bilgilendirme`, `kvkk`, `iade-ve-kargo`, `cerez`, `iletisim` (`legal.ts`: `Record<slug, { title: Record<Locale,string>; body: Record<Locale,string> }>`).

- [ ] **Step 1: e2e testini yaz.**

```ts
// ana sayfa: h1 "Renkli bir ilmek hikâyesi." (tr) / "A colourful story, stitch by stitch." (en); "Koleksiyonu keşfet" → /tr/koleksiyon/
// tarama: /tr/ ve /en/ adreslerinden başlayıp aynı sitedeki tüm linkleri gez → her sayfa 200 döner, konsolda hata yok
// 360 px: taranan her sayfada document.documentElement.scrollWidth <= 360
// yasal sayfalar "Taslak metin, avukat onayı bekliyor" içerir; iletişim sayfasında heyseys@outlook.com düz metin olarak geçer
// bilinmeyen adres /tr/yok/ → 404 sayfası, koleksiyona link
```

- [ ] **Step 2: Testi çalıştır, kaldığını gör.** Çalıştır: `npm run e2e -- sayfalar`. Beklenen: FAIL.
- [ ] **Step 3: Uygula.**
  - **Ana sayfa:** PDF'teki vitrin düzeni temel alınır.
    - Kahraman alanı asimetrik. Solda "HEYSEY'S KOLEKSİYONU", h1, "Kendin gibi, rengârenk." ve mor buton. Sağda lavanta panel içinde ürün fotoğrafı.
    - "Koleksiyondan seçkiler": tükenmemiş 6 ürün ve "Tümünü gör" linki.
    - Renkli kategori etiketleri.
    - "Nasıl örülüyor" bölümü: Stokta / Sipariş üzerine ne demek, tasarım belgesi §8'deki tabloya göre.
    - Instagram mozaiği: `atmosfer` görselleri ve Instagram linki.
    - Hikâyemiz'e kısa bir giriş.
  - **Hikâyemiz:** Shopier'deki "Heysey's Hakkında" paragrafı (TR ve EN çevirisi) ve atmosfer görselleri. Kurucu adı, tarih, şehir gibi kaynakta olmayan bilgiler yazılmaz.
  - **Yasal sayfalar:** Taslak uyarısı ve başlıklar; satıcı bilgileri için boş, etiketli alanlar (unvan, adres, vergi dairesi/no). İade sayfasında tasarım belgesi §11'deki kurallar (14 gün cayma, değişim yok, anlaşmalı kargo kodu ile ücretsiz iade).
- [ ] **Step 4: Testi çalıştır, geçtiğini gör.** Çalıştır: `npm run e2e`. Beklenen: tüm e2e testleri PASS.
- [ ] **Step 5: Commit.** Mesaj: `feat: ana sayfa, hikâyemiz, yasal taslaklar, 404`.

---

### Task 10: Paylaşılabilir önizleme linki

**Files:**
- Create: `site/scripts/check-export.ts` (çıktıyı doğrular)
- Modify: `next.config.ts` (yalnızca gerekirse)

**Interfaces:**
- Consumes: `npm run build` çıktısı `site/out/`

- [ ] **Step 1: Çıktı kontrolünü yaz.** `check-export.ts` şunları kontrol eder:
  - `out/` içinde dosya sayısı ve toplam boyut.
  - `.avif`/`.heic` dosyası yok.
  - Hiçbir HTML dosyasında `http://` ya da `https://` ile başlayan bir `src` yok (dış kaynak yasağı).
  - Bir sorun varsa çıkış kodu 1 olur.
  - Çalıştır: `npx tsx scripts/check-export.ts`. Beklenen: `OK`.
- [ ] **Step 2: Yayınla.**
  - `out/` klasörünü `publish_files` ile yayınla: başlık "heysey's taslak", ikon "shop".
  - Önce artifacts aracının `guide` çağrısını `intent: other` ile yap. Gelen yanıtta özel bir tür önerilirse, bu sitenin kendi dosyaları olduğu için yine `publish_files` kullan.
  - Tek çağrıda en fazla 256 dosya gönderilebiliyor. Kalanlar aynı slug ile `mode: patch` kullanılarak sonraki yayınlarda gönderilir.
- [ ] **Step 3: Tarayıcıda doğrula.** Yayınlanan linki Chrome'da aç. Şunlara bak:
  - Ana sayfa ve görseller yükleniyor mu?
  - Bir ürüne tıklanabiliyor, sepete eklenebiliyor, sepet sayfası açılıyor mu?
  - Konsolda 404 ya da CSP hatası var mı?
  - Mutlak yollar (`/_next/...`) ya da sayfa geçişleri linkte çalışmıyorsa `next.config.ts` ayarlarını değiştirmeye uğraşma. Kullanıcıya ne çalışmadığını açıkça söyle. Taslak yerelde `npm run build && npm run serve:out` ile her zaman açılır.
- [ ] **Step 4: Commit.** Mesaj: `chore: önizleme çıktısı kontrolü`.
