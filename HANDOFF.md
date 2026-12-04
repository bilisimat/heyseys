# heysey's e-ticaret sitesi: devir notu

**Tarih:** 4 Aralık 2026
**Durum:** 1. aşama (taslak) bitti ve `main`'e birleştirildi; önizleme linki yayında. Sırada 2. aşama var.
**Git:** Tek dal `main`. `faz-1-taslak` dalı fast-forward ile birleştirilip silindi. Birleştirmeden sonra testler yeniden çalıştırıldı: birim 118/118, uçtan uca 44/44, lint temiz. **Uzak repo:** https://github.com/bilisimat/heyseys (herkese açık, `origin`). Ek bir yerel yedek de var; bkz. §4.

Başka bir bilgisayarda Claude Code ile devam ederken bu dosyayı ilk iş olarak okut (bkz. §11).

---

## 1. Proje

- **Müşteri:** heysey's. El yapımı örgü çanta, bere ve aksesuar markası (Instagram `@heyseys_bag`).
- **Biz:** Markaya site yapan ajansız.
- **Amaç:** Shopier ve Etsy komisyonundan kurtulmak için markanın kendi mağazası.
- **Tasarım belgesi (spec):** `docs/tasarim/2026-12-04-heyseys-site-tasarim.md`. Tüm kararların kaynağı burası; 16 bölüm.
- **1. aşamanın planı:** `docs/superpowers/plans/2026-12-04-heyseys-taslak.md`. 10 görev, hepsi tamamlandı.
- **Görsel kaynaklar:**
  - `tasarım-dili.pdf`: markanın tasarım dili, "Playful Threads".
  - `logo.png`: gerçek logo.
  - `kaynak/shopier/`: ürün verisi.
  - `kaynak/instagram/`: gönderi metinleri ve fotoğraflar.

### Kullanıcıyla kesinleşen kararlar

| Konu | Karar |
|---|---|
| Altyapı | Shopify yok; özel kod (Next.js) |
| Ödeme | iyzico API, gömülü ödeme formu, taksit açık |
| Diller | TR (varsayılan) + EN |
| Yurt dışı | Satış Etsy'den; sitede "Yurt dışı" seçilince Etsy bandı ve ürünün Etsy linki gösterilir |
| Stok | Panelden yönetilecek; "tükendi" işareti panelden |
| Satış tipi | Ürün hem stoktan hem sipariş üzerine satılabiliyor |
| Charm | Sadece çantalara eklenir; ayrıntısı taslaktan sonra konuşulacak |
| Analitik | Umami (çerezsiz, kendi sunucumuzda) |
| Stok ayırma | 10 dakika; yalnızca ödeme ekranındaki kişi sayısı stoğu aşarsa |
| Üyelik | Yok |
| Fatura | Elle kesiliyor |
| Kargo takip no | Panelden girilecek |
| Fiyat ve görseller | Shopier'den alındı |
| Sunucu | Türkiye'de VPS önerildi, onay bekliyor |

---

## 2. Yapılanlar (1. aşama)

Next.js ile statik bir site. Panel, veritabanı ve gerçek ödeme henüz yok; ürünler `site/src/data/products.json` dosyasından geliyor.

**Sayfalar** (`/tr/...` ve `/en/...`):
- Ana sayfa: açılış alanı, kayan bant, seçkiler, kategoriler, "nasıl yapılıyor", Instagram mozaiği, hikâye girişi.
- Koleksiyon: `/koleksiyon/`, ayrıca `/koleksiyon/cantalar|bereler|aksesuarlar/`.
- Ürün detayı `/urun/<slug>/`, 24 ürün. Üç durumu var: stokta, sipariş üzerine, tükendi.
- Sepet `/sepet/`. Sepet tarayıcıda tutuluyor; eski sepet güncel stokla uzlaştırılıyor.
- Ödeme `/odeme/`: form doğrulama, kurumsal fatura, onay kutuları ve KVKK linki. iyzico alanı yer tutucu.
- Sipariş sonucu `/siparis/tamam/`: taslak sipariş numarası.
- Hikâyemiz `/hikayemiz/`.
- Yasal sayfalar `/yasal/<sayfa>/`: on-bilgilendirme, mesafeli-satis, iade-ve-kargo, kvkk, cerez, iletisim. Hepsi "avukat onayı bekliyor" uyarılı taslak.
- 404 sayfası.

**Hareket ve animasyon:**
- `motion` kütüphanesi: açılış koreografisi, imleçle derinlik, kaydırmaya bağlı paralaks, kelime kelime koyulaşan metin, mıknatıslı butonlar.
- CSS ile kaydırınca beliren öğeler (`RevealScript`) ve sayfalar arası geçiş animasyonu (view transitions).
- "Hareketi azalt" ayarında animasyonlar kapanıyor.

**Kalite:**
- Birim testleri: 19 dosya, 118 test (Vitest).
- Uçtan uca testler: 7 dosya, 44 test (Playwright).
- Lint temiz.
- Tüm dalın kod incelemesi yapıldı. Kritik bulgu çıkmadı; 6 önemli bulgu testlerle düzeltildi.

---

## 3. Önizleme linki

**https://claude.ai/artifact/8Qn8NaNzqkGgMgsQcF5hpn**

- Claude hesabına bağlı ve şimdilik yalnızca hesap sahibine açık; paylaşmak için sayfadaki Share menüsü.
- Teknik bilgiler: slug `3c01e34d-1ddf-4ba8-810e-25bfd6155c93`, son sürüm `1796416015-ee99`. Güncellemeden önce `get_artifact` ile canlı sürümü al.

**Neden ayrı bir önizleme paketi var:** Artifact sunucusu siteyi `/_f/<sürüm>/` alt klasöründen sunuyor ve `_` ile başlayan yolları reddediyor. Normal `out/` çıktısı orada çalışmaz.

**Önizlemeyi güncelleme:**
1. `cd site && npm run preview:build`. Bu komut sırayla:
   - `NEXT_PUBLIC_PORTABLE=1` ile derler;
   - `scripts/make-portable.ts` ile `preview/` paketini üretir (`_next` → `nx`, her HTML'e göreli `<base>`, RSC `.txt` dosyaları atlanır);
   - `scripts/check-export.ts preview --portable` ile paketi kontrol eder;
   - sonunda normal derlemeyi (`out/`) geri üretir.
2. `site/preview/` altındaki dosyaları `publish_files` ile aynı slug'a yayınla. Paket şu an 248 dosya; tek çağrıda en fazla 256 gidiyor.
   - Yalnızca kod değiştiyse `mode: patch` yeterli: HTML'leri, adı değişen JS/CSS parçalarını gönder, eskiyenleri `remove` ile sil.
   - Emin değilsen `mode: replace` kullanıp hepsini gönder.
3. Linki Chrome'da aç ve şu akışı dene: ana sayfa → ürün → sepete ekle → sepet → ödeme.

---

## 4. Başka bilgisayara taşıma ve kurulum

**En kolay yol: GitHub'dan klonla.** Repo `https://github.com/bilisimat/heyseys` adresinde, herkese açık.
```bash
git clone https://github.com/bilisimat/heyseys.git
```
Push için yeni bilgisayarda `bilisimat` hesabıyla `gh auth login` yapılmalı. Repo herkese açık olduğu için müşteriye ait gizli bilgiler (iyzico anahtarları, sunucu şifreleri, `.env` dosyaları) **asla commit'lenmemeli**; `.env*` zaten `.gitignore`'da.

**Klondan eksik gelenler:** `kaynak/**/*.jpg`, yani Instagram ve Shopier ham fotoğrafları. Bunlar yalnızca `npm run data` için gerekli; gerekirse eski klasörden ayrıca kopyala.

Proje klasörü OneDrive Masaüstü'nde olduğu için OneDrive ile de senkronlanıyor. Klasörü doğrudan taşımak da mümkün.

**Klasörü taşıma** (OneDrive ya da USB/zip):
- **Kopyalanacaklar:** Klasörün kendisi, `.git` dahil.
- **Kopyalanmasına gerek olmayanlar:** `site/node_modules` (en ağır klasör; Windows'a özel ikili dosyalar içeriyor), `site/out`, `site/preview`, `site/test-results`, `site/tsconfig.tsbuildinfo`. Yeni bilgisayarda komutlarla yeniden üretilir.
- **İki bilgisayarda aynı anda çalışma.** OneDrive `.git` klasörünü dosya dosya senkronladığı için çakışma çıkabilir. Bir bilgisayarda işi bitirip senkronun tamamlanmasını bekledikten sonra diğerinde devam et.

**Git yedeği:** Klasör kökündeki `heyseys-git-yedek.bundle` dosyası tüm git geçmişini tek dosyada tutuyor ve `.gitignore` ile repo dışında. `.git` klasörü bozulursa ya da eksik gelirse:
```bash
git bundle verify heyseys-git-yedek.bundle      # sağlam mı
git clone -b main heyseys-git-yedek.bundle heyseys-yeni
```
Bu yedek yalnızca git'teki dosyaları içerir; aşağıdaki git dışı dosyaları ayrıca kopyala.

**Git'te olmayan ama klasörde olanlar:**
- `kaynak/**/*.jpg` (Instagram ve Shopier ham fotoğrafları, yaklaşık 177 dosya). Yalnızca `npm run data` ile veri ve görselleri yeniden üretmek için gerekli; işlenmiş görseller `site/public/` altında ve git'te.
- `site/node_modules`, `site/out`, `site/preview`, `site/test-results`. Yeni bilgisayarda yeniden üretilir.

**Yeni bilgisayarda:**
```bash
# Node 24 (bu makinede v24.21.0)
cd site
npm ci
npx playwright install chromium   # uçtan uca testler için
npm run test                      # birim testleri
npm run build                     # out/ üretir (statik çıktı)
npm run e2e                       # out/'a karşı çalışır, sunucuyu kendisi açar (port 4173)
npm run dev                       # geliştirme sunucusu
```

**Dikkat:**
- `npm run build` `out/` klasörünü silip yeniden yazar. `serve:out` açıkken derlersen sunucu çöker.
- `site/AGENTS.md`: Next.js 16.5'in API'leri eğitim verisindekinden farklı olabilir. Kod yazmadan önce `node_modules/next/dist/docs/` altındaki rehbere bakılmalı.
- Claude'un bu bilgisayardaki hafızası (kullanıcı tercihleri) diğer makineye taşınmaz; gerekli olanlar §11'de.

---

## 5. Komutlar (`site/package.json`)

| Komut | İş |
|---|---|
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Statik çıktı → `out/` |
| `npm run test` | Vitest birim testleri |
| `npm run e2e` | Playwright (önce `build`) |
| `npm run lint` | ESLint |
| `npm run serve:out` | `out/` klasörünü 4173 portunda sunar |
| `npm run data` | Shopier verisini içe aktarır, logo ve atmosfer görsellerini üretir |
| `npm run preview:build` | Önizleme paketi (`preview/`) |
| `npx tsx scripts/prepare-icon.ts` | Logodan sekme ikonu ve iOS ikonunu üretir |

---

## 6. Mimari ve kod haritası

- **Next.js ayarları:** 16.5 App Router, `output: 'export'`, `trailingSlash`, `images.unoptimized`, Turbopack, `experimental.globalNotFound`.
- **Kök layout'lar:**
  - `src/app/(kok)/`: `/` adresi `tr/`'ye yönlendirir.
  - `src/app/[locale]/`: asıl site.
  - `src/app/global-not-found.tsx`: 404.
- **Dil:** next-intl 4. Metinler `site/messages/tr.json` ve `en.json` içinde; satır sonları CRLF, düzenlerken koru.
- **Veri:**
  - `src/data/products.json`: 24 ürün.
  - `src/data/products.ts`: yükleyici.
  - `src/data/copy.ts`: ortak açıklama ve bakım metinleri.
  - `src/data/legal.ts`: yasal taslaklar.
  - `src/data/atmosphere.ts`: Instagram görselleri.
- **Mağaza ayarları:** `src/config/shop.ts`. Kargo 100 TL, ücretsiz kargo eşiği 2.000 TL, stoktan gönderim 1–3 iş günü, sipariş üzerine 15 gün. Hepsi yer tutucu; gerçek değerler marka sahibinden gelecek.
- **İş kuralları** (`src/lib/`, saf fonksiyonlar, testli):
  - `availability`: stok, sipariş üzerine ve tükendi durumu; en fazla adet.
  - `pricing`: kargo ve toplam.
  - `cart-resolve`: eski sepeti güncel stokla uzlaştırır.
  - `checkout-validation`: TR telefon, e-posta, 10 haneli vergi no, onaylar.
  - `draft-order`: HS-xxxxxx numarası, `sessionStorage`.
  - `slug`: Türkçe karakterleri dönüştürür.
  - `region`: saat diliminden TR/yurt dışı tahmini.
  - `catalog`: seçkiler, görünür kategoriler.
  - `legal-format`: yasal metin biçimi.
- **Durum:** zustand + persist.
  - `src/store/cart.ts`: anahtar `heyseys-cart`.
  - `src/store/prefs.ts`: anahtar `heyseys-prefs` (bölge seçimi).
  - Depolama `src/lib/safe-storage.ts` üzerinden:
    - localStorage çalışmazsa bellekte tutulur ve aynı sekmede `window.name` ile korunur;
    - başka sekme değişiklik yaparsa (`storage`/`pageshow` olayları) depo yeniden okunur.
- **Linkler:** Tüm iç linkler düz `<a href={lp(locale, '/yol/')}>` ve `url()` ile yazılır (`src/lib/url.ts`). `NEXT_PUBLIC_PORTABLE=1` iken yollar göreli olur. Sayfa geçişleri tam sayfa yüklemesi. `src/components/Link.tsx` ve `src/i18n/navigation.ts` artık kullanılmıyor.
- **Bileşenler:** `src/components/`
  - `shell`: başlık, alt bilgi, duyuru bandı, bölge ve dil seçici, mobil menü.
  - `home`, `product`, `checkout`, `story`, `ui`.
  - `motion`: Parallax, ScrollWords, Magnetic, RevealScript.
- **Tasarım değişkenleri:** `src/app/globals.css` (`@theme`). Ana renkler: krem `#f8f9ee`, lime `#b4d334`, mor `#6543c7`, lavanta `#e8e0f8`, mürekkep `#292439`. Fontlar Manrope ve DM Sans (`src/app/fonts.ts`).
- **Sadece taslak için demo değişiklikler:** `scripts/demo-overrides.ts`. Durumları göstermek için:
  - Golden Haze stok 0 (sipariş üzerine);
  - Berry Crush Beanie stok 0 (tükendi);
  - Daisy Charm'ın Etsy linki yok.

  **Yayından önce kaldırılmalı.**

---

## 7. Uygulama sırasında verilen kararlar (plandan sapmalar)

Her birinin yanında, yanlış çıkarsa maliyeti var.

1. **Animasyon kütüphanesi:** `motion` eklendi; "hareketi azalt" ayarında animasyonlar kapanıyor. Maliyet: yaklaşık 40 KB ek JS, zayıf telefonlarda takılma riski.
2. **Sayfa geçişleri:** Önizleme sunucusu yüzünden iç linkler düz `<a>`; geçişler tam sayfa yüklemesi ve CSS view transitions. Maliyet: uygulama hissi veren yumuşak geçiş yok; Chrome dışında geçiş animasyonu yok.
   - 2. aşamada normal derlemede istemci tarafı yönlendirmeye dönmek düşünülebilir. Yalnızca önizleme derlemesinde düz `<a>` kalabilir.
3. **Ürün ölçüleri ve görseller:** Ölçülere "iç derinlik" alanı eklendi; MacBook kılıfının kendi açıklama bloğu var. Ürün görselleri tam 400/750 px, atmosfer görselleri 800/1600 px. Maliyet: yok.
4. **404:** `global-not-found` ve deneysel bir ayarla yapıldı; Türkçe ağırlıklı, altında İngilizce satır var. Maliyet: ileriki Next sürümünde ayar değişebilir; dile özel 404 yok.
5. **Ana sayfa açılışı:** Instagram fotoğrafı ve üstünde "Öne çıkan" ürün kartı (Lovely Bag x Sunset Pop). Maliyet: marka yalnızca ürün fotoğrafı isterse tek satır değişir.
6. **İngilizce alıntılar:** Markanın İngilizce Instagram cümleleri Türkçe sayfada çevrilmeden alıntılanıyor. Maliyet: Türkçe sayfada İngilizce metin.
7. **Önizleme paketi:** Ayrı bir derleme (`preview/`) ve ayrı bir kontrol (`check-export --portable`). Maliyet: önizleme, sunucuya konacak sürümden farklı bir derleme; gerçek sunucuda `out/` kullanılır.
8. **Engelli depolama:** Site verileri engelliyse sepet `window.name` ile korunuyor; içinde yalnızca ürün ve adet var, kişisel veri yok. Maliyet: eski tarayıcılarda, aynı sekmede sonra açılan bir site bu bilgiyi görebilir.
9. **Malzeme bilgisi:** "Geri dönüştürülmüş penye ip" yalnızca çantalar için söyleniyor; bereler %41 merino, %59 poliamid. Maliyet: yok.
10. **Favicon:** Next.js'in varsayılan ikonu yerine marka logosu kullanılıyor (`public/icon-192.png`, `public/apple-touch-icon.png`). Maliyet: yok.

---

## 8. Bilinen küçük sorunlar (sonraya bırakıldı)

**Sepet ve ödeme**
- [ ] Başlıktaki sepet rozeti uzlaştırılmamış satırları sayıyor; eski sepette yanlış sayı görünebilir (`CartButton.tsx:17`).
- [ ] Eski sepet ödeme sayfasında tamamen boşalırsa bildirim çıkmıyor; bildirim hangi ürünün etkilendiğini de söylemiyor (`CheckoutForm.tsx`).
- [ ] Sipariş verilince sepet yönlendirmeden önce temizleniyor; bir an "Sepetin boş" yazısı görünüyor.
- [ ] Kayıtlı sepette sayı olmayan bir adet değeri NaN'a dönüp sonsuz döngüye yol açabilir (`cart-resolve.ts:30`). Kalıcı depoya `version` ve `migrate` eklenmeli.

**Ürün sayfası**
- [ ] Gönderim süresi satırı sepette zaten olan adetleri hesaba katmıyor (`BuyBox.tsx:47`).
- [ ] Stok 10'un üstündeyse satılabilecek adet 10'da kalıyor (`availability.ts:6`).
- [ ] Üstü çizili eski fiyatın ekran okuyucu için açıklaması yok; `compareAtPrice` 0 olursa ekrana "0" basılır.
- [ ] "Sepete eklendi" bildirimi ekran okuyucuya duyurulmayabilir ve 4.5 saniyede kapanıyor; adet kutusu silinince 1'e atlıyor.

**İçerik**
- [ ] Yurt dışı modunda duyuru bandı hâlâ "2.000 TL üzeri ücretsiz kargo" diyor.
- [ ] 2.000 TL, "15 iş günü" ve "1–3 iş günü" `messages/*.json` içine elle yazılmış; `config/shop.ts`'ten gelmiyor.
- [ ] Türkçe sayfadaki İngilizce alıntılarda `lang="en"` yok.

**Erişilebilirlik**
- [ ] Mobil menüde odak tuzağı yok; menü açılış animasyonu "hareketi azalt"ta da çalışıyor (`MobileMenu.tsx`).
- [ ] Odak başlıktayken kaydırınca başlık gizleniyor (`Header.tsx:52`).
- [ ] Kontrastı düşük metinler: mor zeminde `text-white/45`, `/65` ve lime başlıklar (`Footer.tsx`); beyaz zeminde "Ücretsiz" yazısı (`OrderSummary.tsx:82`).

**Önizleme araçları**
- [ ] `build-preview` bir adımda hata verirse `out/` göreli yollu kalıyor (`try/finally` yok).
- [ ] `check-export` yalnızca `src`/`srcset` kontrol ediyor; `<link href>` ve CSS `url()` denetlenmiyor.

**Performans ve kod**
- [ ] Yaklaşık 15 sürekli CSS animasyonu ekran dışındayken de çalışıyor; `backdrop-blur` ve tüm `.kapsul` butonlarında `will-change` var. Zayıf telefonda pil ve akıcılık riski.
- [ ] Parallax, InstagramMosaic, HowItsMade ve ImageStrip'te sunucu/istemci uyuşmazlığı var: "hareketi azalt" ayarında öğeler kaymış ama hareketsiz konumda kalıyor, HowItsMade çizgisi görünmüyor.
- [ ] Kullanılmayan dosyalar: `components/Link.tsx`, `i18n/navigation.ts`.
- [ ] JS paketi sıkıştırılmamış halde yaklaşık 1.1 MB; sayfa başına ölçülmedi.

---

## 9. Sıradaki işler

**Hemen:**
1. Önizleme linkini marka sahibine göster ve geri bildirim topla.
2. Yeni iş için `main`'den yeni bir dal aç (ör. `faz-2-panel`).

**Tasarım belgesindeki aşamalar (§14):**
- **2. Panel ve veri:**
  - Payload + Postgres;
  - ürün ve sipariş yapıları;
  - Shopier içe aktarımı;
  - marka sahibi hesabı, Türkçe panel (stok ve "tükendi" panelden);
  - `products.json` yerine veritabanı;
  - demo değişikliklerin kaldırılması.
- **3. Ödeme:**
  - iyzico Ödeme Formu (gömülü, taksitli);
  - 10 dakikalık stok ayırma;
  - sipariş e-postaları;
  - sipariş takip sayfası;
  - "Gelince haber ver".
- **4. Yayın:**
  - avukat onaylı yasal metinler;
  - Türkiye'de VPS (Docker: Next.js + Payload + Postgres, günlük yedek);
  - alan adı `heyseys.com` ve `heyseys.com.tr` (4 Aralık itibarıyla `heyseys.com` boştu);
  - iyzico canlı ortamı;
  - Umami.
- **5. Sonra:** e-fatura (ör. Paraşüt), kargo entegrasyonu, gerekirse Etsy ile stok eşitleme.

**Marka sahibinden beklenenler (§15):**
- iyzico hesabı (başvuru hemen başlamalı; takvimi belirliyor).
- Avukat kontrolü (hemen başlamalı).
- Sunucunun Türkiye'de olmasına onay.
- Kargo firması, gerçek kargo ücreti ve ücretsiz kargo eşiği.
- Stoklu ürünlerde gerçek gönderim süresi (taslakta 1–3 iş günü varsayıldı).
- Satıcı bilgileri (yasal sayfalarda "Marka sahibinden alınacak" yazan alanlar).
- Charm'ın çantaya nasıl ekleneceği ve fiyatı; zincir askı satılacak mı.
- Adında eylül tarihli kargo notu olan ürünler hâlâ satışta mı.
- Hikâyemiz için kuruluş bilgisi (kim, ne zaman, nerede). Taslaktaki metin Instagram'dan derlendi.

---

## 10. Çalışma yöntemi

- Planlar `docs/superpowers/plans/`, tasarım belgeleri `docs/tasarim/` altında.
- Her iş önce test yazılarak (TDD) yapıldı, her görev ayrı bir commit oldu.
- Commit mesajları Türkçe; `feat:`, `fix:`, `chore:`, `docs:` önekleri kullanılıyor.
- Plandan sapmalar "karar" olarak kayda geçti (bkz. §7).
- Görsel kontrol için `site/scripts/shots.mjs` (Playwright ile ekran görüntüsü):
  - `CART` ortam değişkeni sepeti doldurur;
  - `SWEEP=1` sayfayı baştan sona kaydırır.

---

## 11. Claude Code ile devam ederken

**Kullanıcı tercihleri** (Claude'un bu bilgisayardaki hafızasından; yeni makineye taşınmaz):
- Kullanıcı bir ajans; markalara site yapıyor. Hazır platform (Shopify) istemiyor; özel kod ve iyzico API tercih ediyor.
- Seçenekleri ve önerileri **tabloyla** sun.
- Yanıtlar Türkçe ve doğru Türkçe karakterlerle yazılsın.
- Push, merge ve yayınlama gibi geri alınması zor işlerden önce onay al.
- Kullanıcının kişisel bilgilerini dış servislere gönderme.

**Yeni oturumda ilk mesaj için öneri:**

> `HANDOFF.md` dosyasını ve `docs/tasarim/2026-12-04-heyseys-site-tasarim.md` tasarım belgesini oku. heysey's sitesinin 1. aşaması bitti; [yapılacak iş] ile devam edeceğiz.
