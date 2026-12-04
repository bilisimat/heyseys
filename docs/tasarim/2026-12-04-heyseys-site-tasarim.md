# heysey's e-ticaret sitesi — tasarım belgesi

Tarih: 4 Aralık 2026
Durum: Onay bekliyor

## 1. Amaç ve neden

heysey's, el yapımı örgü çanta, bere ve aksesuar markası. Instagram'da (@heyseys_bag) yaklaşık 6.400 takipçisi var. Bugün satışlar üç kanaldan yapılıyor:

- **Etsy:** yurt dışı satışları.
- **Shopier** ve **Instagram DM:** Türkiye satışları.

Siteyi bir ajans marka adına yapıyor. Günlük yönetimi teknik bilgisi olmayan marka sahibi yapacak.

**Neden:** Türkiye satışlarını komisyon alan kanallardan, yani Shopier ve Etsy'den, markanın kendi sitesine taşımak. Yurt dışı satışları bilerek Etsy'de kalıyor.

**Başarı ölçütleri:**
- Türkiye'den alıcılar siteden TL ile kartla (taksit dahil) alışveriş yapabiliyor.
- Yurt dışı ziyaretçiler Etsy'ye yönleniyor.
- Marka sahibi ürün, stok ve sipariş işlerini geliştiriciye ihtiyaç duymadan panelden yürütebiliyor.

## 2. Hedefler, hedef dışı, anti-hedefler

**Hedefler**
- Marka kimliğine birebir uyan bir mağaza (bkz. §5 Playful Threads).
- TR ve EN içerik.
- Türkiye'ye TL ile satış, iyzico sanal POS üzerinden, taksit seçenekli.
- Marka sahibinin kullanacağı Türkçe bir yönetim paneli: ürün, stok, tükendi, gizleme, Etsy linki, siparişler, kargo takip numarası, "haber ver" talepleri.

**Hedef dışı (ilk sürümde yok)**
- Siteden yurt dışına satış ve döviz ile ödeme. Yurt dışı Etsy'de kalıyor.
- Üyelik ve müşteri hesabı.
- Ayrı bir ön sipariş dönemi ya da ön sipariş kampanyası özelliği. Sipariş üzerine üretim ürün düzeyinde zaten var, bkz. §8.
- Etsy ile otomatik stok eşitleme. Stok panelden elle yönetilecek (S14).
- Reklam pikseli ve üçüncü taraf analitik araçları (Meta Pixel, Google Analytics). Gerekirse ayrı bir iş olarak eklenir (S20).
- e-fatura ve kargo firması API entegrasyonları.
- Shopify, ikas gibi hazır platformlar. Ajans açıkça reddetti, sitenin kendi kodu olacak.

**Anti-hedefler (çalışsa bile başarısızlık sayılır)**
- Kart verisinin bizim sunucumuzdan geçmesi.
- Bir ürünün stoktan fazla satılması.
- Marka sahibinin günlük bir iş için geliştiriciye muhtaç kalması.
- Müşteri kişisel verisinin KVKK yükümlülükleri yerine getirilmeden yurt dışında saklanması.
- Site görünümünün sıradan bir hazır tema gibi durması.

## 3. Kısıtlar

- **İlk taslak bugün çıkacak** (4 Aralık 2026). Marka sahibine gösterilecek.
- Markanın şirketi ve vergi kaydı hazır.
- Ödeme kuruluşu iyzico. Mevcut bir iyzico hesabı yoksa başvuru yapılacak.
- Sitede bulunması zorunlu metinler: mesafeli satış sözleşmesi, ön bilgilendirme formu, KVKK aydınlatma metni, iade koşulları, satıcı bilgileri (unvan, adres, vergi no, iletişim).
- Mevcut iade politikası (Instagram bio'sundan): değişim yok, 14 gün içinde iade.
- Siteyi Claude Code yazacak. Teknoloji seçimi bana bırakıldı.

## 4. Değerlendirilen yaklaşımlar

| Yaklaşım | Artısı | Eksisi | Sonuç |
|---|---|---|---|
| Shopify Basic + iyzico | Ucuz, kolay panel, temanın kodu tamamen açık | Türkiye'de Shopify'ın kendi ödeme sistemi yok, her satışa %2 ek pay | Ajans reddetti |
| ikas Scale | Satıştan pay yok, Türk kargo ve e-fatura bağlantıları hazır | Özel kod tema yalnızca Premium pakette (~₺40.000/ay) | Elendi |
| Next.js + Medusa v2 | Sepet, sipariş ve panel hazır | Türkçe panel sadece topluluk çevirisi; Redis, ayrı arka plan sunucusu ve 2 GB+ bellek gerekiyor; iyzico eklentileri canlıya hazır değil | Elendi |
| **Next.js + Payload CMS v3 (tek uygulama, Postgres)** | Resmî Türkçe panel, alan bazında TR/EN çeviri, tek uygulama, Türkiye'de barındırması kolay | Ürün ve sipariş yapısını ve iyzico akışını kendimiz yazıyoruz (Payload'ın e-ticaret eklentisi beta olduğu için kullanılmıyor) | **Seçildi** (benim kararım, S10) |
| Next.js + sıfırdan panel | Tam kontrol | Paneli yazmak haftalar sürer | Elendi |

## 5. Görsel kimlik: Playful Threads

Kaynak: `tasarım-dili.pdf`, sayfa 2. Bu yön "mevcut kimliğe en yakın" olarak işaretlenmiş ve logo renkleriyle birebir aynı.

| Rol | Renk |
|---|---|
| Sayfa zemini (krem) | `#F8F9EE` |
| Kart / yüzey (beyaz) | `#FFFFFF` |
| Vurgu (lime) | `#B4D334` |
| Ana aksiyon (mor) | `#6543C7` |
| İkincil yüzey (lavanta) | `#E8E0F8` |
| Metin (mürekkep) | `#292439` |

- **Yazı tipleri:** başlıklar Manrope 700, metin DM Sans 400–600. Türkçe karakterlerin hepsi düzgün çıkmalı (İ, ğ, ş, ç).
- **Geometri:** 18 px köşe yuvarlaklığı, hap şeklinde butonlar.
- **Hareket:** 180 ms geçişler, hafif esneme. Renkli koleksiyon etiketleri.
- **Yerleşim:** Asimetrik vitrin. CTA kontrastı en az 4.5:1 (PDF'teki mor buton 6.6:1).
- **Logo:** Gerçek baloncuklu logo kullanılacak (`logo.png`). Elimizdeki dosya gri zeminli bir PNG. Web için şeffaf zeminli ya da vektör (SVG) bir hali çıkarılacak. Menüde, PDF taslağındaki düz "heysey's" yazısı yerine bu logo yer alacak.
- **Görseller:**
  - **Ürün fotoğrafları** Shopier'den gelecek: `kaynak/shopier/`, 24 ürün, 59 görsel, en uzun kenar ~1.333 px, açık zeminde.
  - **Atmosfer, Hikâyemiz ve kampanya görselleri** Instagram'dan gelecek: `kaynak/instagram/`, 33 gönderi, 176 görsel, çoğu 3.024 px.
  - Üzerinde yazı olan Instagram kareleri ürün fotoğrafı olarak kullanılmayacak.
  - PDF'teki çanta illüstrasyonları sadece süs olarak kullanılabilir, ürün fotoğrafının yerine geçmeyecek.

## 6. Site yapısı

**Sayfalar**
- Ana sayfa
- Koleksiyon (kategori filtreli)
- Ürün detay
- Sepet
- Ödeme
- Sipariş sonucu ve sipariş takip
- Hikâyemiz
- İletişim / satıcı bilgileri
- Yasal sayfalar: mesafeli satış sözleşmesi, ön bilgilendirme formu, KVKK aydınlatma metni, iade ve kargo koşulları

**Kategoriler:** Çantalar · Bereler · Atkılar · Aksesuarlar
- İçinde ürün olmayan kategori menüde görünmez. Atkılar şu an Shopier'de yok, sadece Instagram'da görünüyor.
- Çiçek süsler, anahtarlıklar ve MacBook kılıfı Aksesuarlar'a girer.
- Çocuk beresi ayrı kategori değil, Bereler içinde etiketle ayrılır.

## 7. Dil ve teslimat bölgesi

- **Dil:** TR varsayılan, EN ikinci dil. Üstte TR/EN geçişi var. Ürün adı ve açıklaması da iki dilli olacak.
- **Teslimat bölgesi seçici:** "Türkiye / Yurt dışı". Dil seçiminden bağımsız çalışır.
  - İlk ziyarette ziyaretçinin IP'sinden tahmin edilir, müşteri istediği zaman değiştirebilir, seçim hatırlanır.
- **Yurt dışı seçiliyken:**
  - Sepet gizlenir, TL fiyatlar gösterilmez.
  - Üstte ince bir bant çıkar: "Yurt dışı siparişlerimizi Etsy üzerinden alıyoruz."
  - Ürün sayfasında "Sepete ekle" yerine "Etsy'de satın al" butonu olur. Buton, panelde ürüne girilen Etsy linkine gider.
  - Etsy linki olmayan üründe "Bu ürün yurt dışına gönderilmiyor" yazar.
- **Taslakta istisna:** Elimizde ürün bazında Etsy linki yok, çünkü Etsy otomatik erişimi engelliyor. Bu yüzden taslakta tüm "Etsy'de satın al" butonları mağazanın Etsy ana sayfasına (`heyseys.etsy.com`) gider. Gerçek linkleri marka sahibi panelden girer. *(Benim kararım, sadece taslak için.)*

## 8. Ürün ve stok

**Ürün alanları (panelde)**
- Ad (TR/EN) ve açıklama (TR/EN)
- Bakım talimatı (TR/EN)
- Kategori
- Fiyat (TL) ve indirimli fiyat. İndirim varsa eski fiyat üstü çizili gösterilir.
- Etiketler: Yeni, Limited Edition, Çocuk
- Görseller (sıralı)
- Stok adedi
- "Stok bitince sipariş üzerine örülebilir" (aç/kapa) ve hazırlık süresi (iş günü, varsayılan 15)
- Elle "tükendi" işareti
- Gizle / göster
- Etsy linki
- SEO alanları

**Stok ve gönderim (S18):** Marka sahibi iki durumun da yaşandığını söylüyor: bazı ürünler hazır stoktan gidiyor, bazıları sipariş üzerine örülüyor. Shopier'de çanta açıklamalarının hepsinde "siparişiniz üzerine hazırlanmaktadır, hazırlık süresi 15 iş günü" yazıyor. Bu yüzden ürünün durumu stok adedine ve "sipariş üzerine" ayarına göre belirlenir:

| Durum | Ürün sayfasında | Satın alınabilir mi |
|---|---|---|
| Stok > 0 | "Stokta · 1–3 iş günü içinde kargoda" | Evet, en fazla stok adedi kadar |
| Stok = 0, sipariş üzerine açık | "Sipariş üzerine örülür · X iş günü içinde kargoda" | Evet, adet sınırı yok |
| Stok = 0, sipariş üzerine kapalı (ya da elle "tükendi" işaretli) | "Tükendi" | Hayır |

- **Karma sipariş:** Sepette hem stoklu hem sipariş üzerine örülen ürün varsa sipariş tek pakette gider. Bu durumda sepette ve ödeme adımında **en uzun hazırlık süresi** gösterilir. *(Benim kararım.)*
- **Sepete eklenen adet stoğu aşarsa:** Örneğin stok 1 iken 2 adet istenirse ve sipariş üzerine açıksa, ilk adet stoktan gider, ikinci adet sipariş üzerine örülür. Sipariş tek pakette ve en uzun süreyle gönderilir. *(Benim kararım.)*
- **Sadece sipariş üzerine örülen ürünler:** Stok 0 girilir ve "sipariş üzerine" ayarı açık bırakılır.

**Tükenen ürün:**
- Ürün listede kalır ama sona kayar ve üzerinde "Tükendi" etiketi görünür.
- Ürün sayfasındaki buton "Gelince haber ver" olur: müşteri e-postasını bırakır, talepler panelde ürün bazında listelenir.
- Ürün tekrar satılabilir hale gelince bu kişilere e-posta gönderilir. Bu, stok girilmesi ya da "sipariş üzerine" ayarının açılmasıyla olur. *(Benim kararım.)*

**Ön sipariş:** Ayrı bir ön sipariş özelliği yok. Yukarıdaki "sipariş üzerine" ayarı bu işi görür.

**Charm'lar (S19):**
- Charm'lar sadece çantalara ekleniyor.
- Charm'ların sitede nasıl sunulacağı taslaktan sonra konuşulacak: çanta sayfasında "Çantanı tamamla" bölümü mü olur, seçenek mi olur, fiyatı ne olur.
- Taslakta Daisy Charm, Aksesuarlar'da ayrı bir ürün olarak durur.
- Zincir askı da şimdilik kapsam dışı.
- Shopier açıklamalarındaki "zincir askı ve charm ayrıca alınabilir" notları taslağa taşınmaz, çünkü müşteri bunları sitede alamayacak.

**Diğer kanallar:**
- **Shopier:** Site yayına girince kapanır. Instagram bio'sundaki Shopier linki site linkiyle değiştirilir (S9).
- **DM ve pop-up pazar satışları:** Bu satışlarda stoğu marka sahibi panelden düşer. Bunun için panelin ürün listesinde hızlı stok düzenleme olur. *(Benim kararım.)*

**Taslaktaki ürün verisi:**
- Shopier'deki 24 ürün kullanılacak (`kaynak/shopier/urunler.json`), gerçek fiyatlarıyla.
- Ürün adlarının içindeki eski notlar ("Tahmini kargoya verilme tarihi 20 Eylül" gibi) temizlenecek.
- Shopier'deki açıklamalardan bakım talimatı ürün sayfasına taşınacak.
- Taslakta Shopier'deki stoklar kullanılır ve çantaların hepsinde "sipariş üzerine" ayarı açık, hazırlık süresi 15 iş günü olur.
- Üç durumun (stokta, sipariş üzerine, tükendi) hepsini gösterebilmek için birkaç üründe stok elle 0 yapılır. Bunlardan biri de "Tükendi" olarak işaretlenir. Bu ayarlar **sadece taslağı göstermek içindir**, gerçek stok bilgisi değildir. *(Benim kararım.)*

## 9. Sepet ve ayırma (rezervasyon)

- Ayırma sadece **stoktan satılan** adetler için yapılır. Sipariş üzerine örülen adetlerde ayırma ve adet sınırı yoktur.
- Sepete eklemek stok ayırmaz.
- **Ödeme adımı açılınca** sepetteki her ürün için istenen adet **10 dakika** ayrılır.
- **Satılabilir adet** = stok − o anda süren ayırmalar.
- Bir müşteri ancak satılabilir adet bitmişse engellenir. Yani ödeme ekranındaki kişi sayısı stoğu aşmadıkça kimse beklemez. Örnek: Stok 3, iki kişi ödeme adımında. Üçüncü kişi de geçebilir, dördüncü kişi engellenir.
- **Engellenen müşteriye** şu mesaj gösterilir: "Bu ürünün son adetleri şu an başka müşterilerin ödeme adımında. Birkaç dakika sonra tekrar dene."
- **Ödeme başarılı olunca** stok düşer ve ayırma kapanır.
- **Ödeme başarısız olunca ya da 10 dakika dolunca** ayırma düşer.
- **10 dakika dolduktan sonra tamamlanan ödeme:** Stok o sırada yetmiyorsa ödeme otomatik olarak iptal ya da iade edilir, sipariş "stok sorunu" durumuna geçer, müşteriye ve marka sahibine e-posta gider. *(Benim kararım.)*
- Ayırma ve stok düşürme veritabanında, işlem içinde (transaction ile) yapılır. Aynı anda gelen iki istek aynı son adedi alamaz.

## 10. Ödeme (iyzico)

- **iyzico Ödeme Formu, sitenin içine gömülü olarak** kullanılacak. Kart bilgisi iyzico tarafında girilir ve bizim sunucumuza hiç uğramaz.
- **Ödeme sayfasının korunması:**
  - Bu sayfada hiçbir üçüncü taraf kodu olmaz (analitik, reklam pikseli, sohbet aracı vb.).
  - Sıkı bir içerik güvenlik politikası (CSP) uygulanır.
  - Gerekçe: 2025'ten beri gömülü ödeme formu kullanan siteler, ödeme sayfasını zararlı kod eklenmesine karşı korumak zorunda.
  - Canlıya almadan önce iyzico'dan uygunluk teyidi alınacak.
- **Taksit:** Açık. Vade farkını müşteri öder, tek çekim fiyatı değişmez. Taksit oranları iyzico panelinden ayarlanır.
- **Ödemenin doğrulanması:**
  1. iyzico'nun `callbackUrl` adresine gönderdiği token alınır.
  2. Bu token ile sunucu tarafında ödeme sonucu sorgulanır (Checkout Form retrieve).
  3. Şunlar kontrol edilir: `paymentStatus`, `fraudStatus`, `paidPrice`'ın siparişle eşleşmesi, `basketId` ve `conversationId`, yanıt imzası (HMAC).
  4. Sipariş ancak doğrulanmış bir sonuçla "ödendi" olur.
  5. Aynı token iki kez işlenirse ikinci kez sipariş oluşturulmaz.
- **Kütüphane:** Resmî `iyzipay` Node.js SDK'sı.
- **Ortamlar:** Önce iyzico test ortamı (sandbox), sonra canlı ortam. Anahtarlar ortam değişkenlerinde tutulur.

## 11. Sipariş, müşteri, kargo, fatura

- **Üyelik yok**, misafir alışverişi var. Ödeme adımında ad, soyad, e-posta, telefon, adres istenir. Fatura bilgisi istenir, kurumsal fatura seçeneği de olur.
- **Onay kutuları:** Ön bilgilendirme formu ve mesafeli satış sözleşmesi ödeme adımında onaylatılır. KVKK aydınlatma metnine link verilir.
- **E-postalar:**
  - Müşteriye: sipariş alındı (özet, tahmini kargoya veriliş tarihi ve sipariş takip linki), kargoya verildi (firma ve takip numarası).
  - Marka sahibine: yeni sipariş. Bu e-posta müşterinin kişisel verisini içermez, sadece sipariş numarası, tutar ve panel linki olur. Gerekçe: Markanın e-posta adresi (`heyseys@outlook.com`) yurt dışında barındırılıyor. Müşteri adı ya da adresi bu adrese gönderilirse veri yurt dışına çıkmış olur. *(Benim kararım.)*
- **Sipariş takip sayfası:** E-postadaki tahmin edilemeyen gizli bir linkle açılır.
- **Panelde siparişler:**
  - Liste ve sipariş detayı.
  - Durumlar: ödendi → hazırlanıyor → kargoda → teslim edildi. Ayrıca iptal, iade ve stok sorunu durumları.
  - Sipariş üzerine örülen ürünlerde "hazırlanıyor" durumu 15 iş güne kadar sürebilir. Panel her siparişin tahmini kargoya veriliş tarihini gösterir ve listeyi bu tarihe göre sıralar.
  - Kargo firması ve takip numarası alanı. Takip numarası girilince "kargoya verildi" e-postası otomatik gider.
  - "Fatura kesildi" işareti. *(Benim kararım.)*
- **Fatura:** e-arşiv faturayı ilk sürümde marka sahibi kendi muhasebe programından elle keser.
- **Kargo ücreti:** Sabit ücret, belli bir tutarın üzerinde ücretsiz. Her ikisi panelden ayarlanır.
  - Taslakta yer tutucu değerler kullanılır: ₺100 kargo ücreti, ₺2.000 üzeri ücretsiz.
- **Kargo firması:** Henüz belli değil (§15).
- **İade:**
  - 14 gün içinde cayma hakkı var, değişim yok.
  - İade, anlaşmalı kargo kodu ile alıcıya ücretsiz olur. Gerekçe: Instagram'daki "iade kargo alıcıya aittir" kuralı mesafeli satış yönetmeliğiyle çelişebilir, avukat ya da muhasebeci kontrol edecek.

## 12. Yasal metinler

- Taslaklarını biz hazırlarız: mesafeli satış sözleşmesi, ön bilgilendirme formu, KVKK aydınlatma metni, iade ve kargo koşulları, çerez bilgilendirme metni.
- **Gönderim süresi:** Ön bilgilendirme formu ve sözleşme her siparişin gönderim süresini o siparişe göre gösterir: stoklu ürünlerde 1–3 iş günü, sipariş üzerine örülenlerde ürünün hazırlık süresi.
- **Çerezler:** Sitede yalnızca zorunlu çerezler ya da yerel kayıtlar kullanılır: sepet, dil ve bölge seçimi, oturum. Bu yüzden çerez onay bandı gerekmez. Çerez bilgilendirme metni yine de yayınlanır.
- Markanın avukatı ya da muhasebecisi onaylar.
- Satıcı bilgileri (unvan, adres, vergi dairesi ve numarası, MERSİS/KEP varsa) marka sahibinden alınır.
- Taslak sitede bu sayfalar yer tutucu metinle durur.

## 13. Barındırma ve alan adı

- **Sunucu: Türkiye'de bir VPS** *(önerildi, onay bekliyor, S17)*.
  - Docker ile çalışır: Next.js + Payload tek uygulama, yanında Postgres.
  - Her gün otomatik yedek alınır.
  - Ürün görselleri aynı sunucuda tutulur.
- **E-posta:** Sipariş e-postaları Türkiye'deki bir sağlayıcıdan gönderilir.
- **Analitik (S20):** Aynı sunucuda çalışan, çerez kullanmayan Umami kurulur. Meta Pixel ve Google Analytics kullanılmaz.
- **Gerekçe:** Bu iki kararla müşteri verisi yurt dışına çıkmaz. 2024'te değişen KVKK kurallarına göre yurt dışına aktarım için her sağlayıcıyla Kurul'un standart sözleşmesini değiştirmeden imzalamak ve 5 iş günü içinde Kurum'a bildirmek gerekiyor. Bu yük böylece doğmaz.
- **Karşılığı:** Sunucunun güncellemesi ve yedeklerin takibi ajansta.
- **Alan adı:** Ana adres `heyseys.com` (4 Aralık itibarıyla kayıtlı değil), `heyseys.com.tr` de alınıp ana adrese yönlendirilir.

## 14. Aşamalar

1. **Taslak (bugün):**
   - Next.js uygulamasının ilk hali, gerçek tasarımla.
   - Shopier'deki 24 ürün yerel bir JSON dosyasından gelir. Payload ve veritabanı henüz yok.
   - Çalışan kısımlar: TR/EN geçişi, Türkiye/Yurt dışı seçici, koleksiyon filtresi, sepet (tarayıcıda tutulur), ödeme adımları (ödeme sahte, gerçek ödeme alınmaz), Hikâyemiz, yasal sayfaların yer tutucuları.
   - Mobil uyumlu.
   - Marka sahibine göstermek için statik çıktısı alınıp özel bir link olarak yayınlanır. Link başta sadece ajansa görünür.
2. **Panel ve veri:**
   - Payload ve Postgres eklenir.
   - Ürün ve sipariş yapıları kurulur.
   - Shopier ürünleri içeri aktarılır.
   - Marka sahibi hesabı açılır, Türkçe panel hazırlanır.
3. **Ödeme:** iyzico Ödeme Formu, ayırma (rezervasyon) mantığı, e-postalar, sipariş takip sayfası, "Gelince haber ver".
4. **Yayın:** Yasal metinler, sunucu, alan adı, iyzico canlı ortamı ve uygunluk teyidi, canlıya geçiş.
5. **Sonra:** e-fatura (ör. Paraşüt) ve kargo firması entegrasyonları. Gerekirse Etsy ile stok eşitleme.

## 15. Açık konular (marka sahibinden gelecek)

- **Yayın tarihi:** En kısa sürede (S21). Takvimi bizim dışımızdaki iki adım belirliyor: iyzico başvurusunun onayı ve avukatın kontrolü. İkisi de hemen başlamalı.
- **Taslaktan sonra konuşulacak:** charm'ların çantaya nasıl ekleneceği ve fiyatı (S19), zincir askının satılıp satılmayacağı.
- S17: Sunucunun Türkiye'de olması (öneri, onay bekliyor).
- Stoklu ürünlerin gönderim süresi: Belgede 1–3 iş günü varsaydım, marka sahibi doğrulamalı.
- Kargo firması.
- Gerçek kargo ücreti ve ücretsiz kargo eşiği.
- Markanın açılmış bir iyzico hesabı var mı?
- Adında eylül tarihli kargo notu olan ürünler hâlâ satışta mı?
- Satıcı bilgileri (yasal metinler için).
- Hikâyemiz için: markayı kim, ne zaman, nerede kurdu? Taslakta Instagram'dan çıkarılan bilgilerle bir metin yazılır, marka sahibi düzeltir.

## 16. Uygulamayı yapana bırakılanlar

Uygulamayı yapan şu konularda kendi kararını verir:
- Klasör yapısı, bileşenlerin bölünmesi, durum yönetimi
- Test yaklaşımı
- Animasyon ayrıntıları
- SEO meta etiketleri ve yapılandırılmış veri (structured data)
- Görsellerin optimize edilmesi
- IP'den ülke tahmininin yöntemi
- Hata sayfaları
- Ana sayfanın bölüm sırası (PDF'teki vitrin düzeni temel alınır)
- EN çevirilerin ilk taslağı
