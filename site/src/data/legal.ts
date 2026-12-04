import { DEFAULT_PREP_DAYS, FREE_SHIPPING_MIN, SHIPPING_FEE, STOCK_DISPATCH } from '@/config/shop';
import type { Locale } from '@/lib/types';
import type { LegalSlug } from './legal-slugs';

/*
  Yasal sayfa TASLAKLARI. Avukat / mali müşavir onayından önce yayına alınmaz.
  Biçim: bkz. lib/legal-format.ts ("## " başlık, "- " liste, "{{satici}}" satıcı kutusu).
  Satıcı bilgileri (unvan, adres, vergi, MERSİS, KEP) marka sahibinden gelecek.
*/

const tl = (n: number) => `${n.toLocaleString('tr-TR')} TL`;
const ship = `${STOCK_DISPATCH.min}–${STOCK_DISPATCH.max}`;

export const LEGAL: Record<LegalSlug, { title: Record<Locale, string>; body: Record<Locale, string> }> = {
  'mesafeli-satis': {
    title: { tr: 'Mesafeli satış sözleşmesi', en: 'Distance sales agreement' },
    body: {
      tr: `## 1. Taraflar

Bu sözleşme, aşağıda bilgileri yer alan SATICI ile heysey's internet sitesi üzerinden sipariş veren ALICI arasında, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümlerine göre kurulur.

{{satici}}

ALICI bilgileri (ad, soyad, adres, telefon, e-posta) sipariş sırasında ödeme adımında alınır ve sipariş özetinde yer alır.

## 2. Konu

Sözleşmenin konusu, ALICI'nın siparişini verdiği ürünlerin satışı ve teslimidir. Ürünlerin adı, adedi, satış fiyatı, kargo ücreti ve toplam tutar sipariş özetinde gösterilir ve bu sözleşmenin parçasıdır.

## 3. Teslimat

- Stokta bulunan ürünler ${ship} iş günü içinde kargoya verilir.
- Sipariş üzerine örülen ürünler, ürün sayfasında yazan hazırlık süresi içinde (varsayılan ${DEFAULT_PREP_DAYS} iş günü) kargoya verilir.
- Sepette iki türden ürün varsa sipariş tek pakette, en uzun süreye göre gönderilir.
- Teslimat, ALICI'nın ödeme adımında bildirdiği adrese yapılır. Teslimat yasal süre olan 30 günü aşamaz.

## 4. Ödeme

Ödeme, iyzico güvenli ödeme altyapısı üzerinden kredi kartı ya da banka kartı ile alınır. Taksit seçenekleri ödeme formunda gösterilir. Kart bilgileri SATICI tarafından saklanmaz.

## 5. Cayma hakkı

ALICI, ürünü teslim aldığı günden itibaren 14 gün içinde hiçbir gerekçe göstermeden ve cezai şart ödemeden sözleşmeden cayabilir. Cayma bildirimi iletişim sayfasındaki e-posta adresine yazılı olarak yapılır. Ayrıntılar iade ve kargo koşulları sayfasındadır.

## 6. Cayma hakkının kullanılamayacağı durumlar

Mesafeli Sözleşmeler Yönetmeliği'nin 15. maddesinde sayılan durumlar, örneğin ALICI'nın istekleri ya da kişisel ihtiyaçları doğrultusunda hazırlanan ürünler. Sipariş üzerine örülen standart ürünlerin bu kapsama girip girmediği avukat tarafından değerlendirilecektir.

## 7. Uyuşmazlıkların çözümü

Uyuşmazlıklarda, Ticaret Bakanlığı'nca her yıl ilan edilen parasal sınırlar içinde ALICI'nın yerleşim yerindeki ya da işlemin yapıldığı yerdeki Tüketici Hakem Heyetleri, bu sınırların üzerinde Tüketici Mahkemeleri yetkilidir.

## 8. Yürürlük

ALICI, ödeme adımında bu sözleşmeyi okuyup onayladığında sözleşme kurulmuş sayılır.`,
      en: `## 1. Parties

This agreement is made between the SELLER, whose details are given below, and the BUYER who places an order on the heysey's website, under Turkish Consumer Protection Law No. 6502 and the Distance Contracts Regulation.

{{satici}}

The BUYER's details (name, address, phone, email) are collected at checkout and shown in the order summary.

## 2. Subject

The subject of this agreement is the sale and delivery of the products ordered by the BUYER. Product names, quantities, prices, shipping fee and the total are shown in the order summary, which forms part of this agreement.

## 3. Delivery

- In-stock products are shipped within ${ship} business days.
- Made-to-order products are shipped within the preparation time shown on the product page (${DEFAULT_PREP_DAYS} business days by default).
- If the cart contains both, the order ships in one parcel, based on the longest time.
- Delivery is made to the address given at checkout and will not exceed the legal limit of 30 days.

## 4. Payment

Payment is taken by credit or debit card through iyzico's secure payment system. Instalment options are shown in the payment form. The SELLER does not store card details.

## 5. Right of withdrawal

The BUYER may withdraw from this agreement within 14 days of receiving the product, without giving any reason and without penalty. Notice of withdrawal is given in writing to the email address on the contact page. See the returns and shipping page for details.

## 6. Exceptions to the right of withdrawal

The cases listed in Article 15 of the Distance Contracts Regulation, such as goods made to the BUYER's specifications or personal needs. Whether standard made-to-order products fall under this will be reviewed by a lawyer.

## 7. Disputes

Consumer Arbitration Committees or Consumer Courts in Türkiye have jurisdiction, within the monetary limits announced each year by the Ministry of Trade.

## 8. Effect

The agreement is formed when the BUYER reads and accepts it at checkout.`,
    },
  },

  'on-bilgilendirme': {
    title: { tr: 'Ön bilgilendirme formu', en: 'Pre-contract information' },
    body: {
      tr: `## Satıcı

{{satici}}

## Ürün ve fiyat

Siparişteki ürünlerin temel nitelikleri, adetleri ve vergiler dahil satış fiyatları sipariş özetinde yer alır. Fiyatlar Türk lirasıdır.

## Kargo ücreti

Kargo ücreti ${tl(SHIPPING_FEE)}'dir. ${tl(FREE_SHIPPING_MIN)} ve üzeri siparişlerde kargo ücretsizdir. (Yer tutucu değerler, marka sahibi belirleyecek.)

## Gönderim süresi

Her siparişin gönderim süresi o siparişe göre hesaplanır ve sipariş özetinde gösterilir:

- Stokta olan ürünler: ${ship} iş günü içinde kargoda.
- Sipariş üzerine örülen ürünler: ürünün hazırlık süresi içinde (varsayılan ${DEFAULT_PREP_DAYS} iş günü) kargoda.

## Ödeme

Ödeme iyzico güvenli ödeme formu ile alınır; taksit seçenekleri bu formda gösterilir.

## Cayma hakkı

Ürünü teslim aldığın günden itibaren 14 gün içinde cayma hakkını kullanabilirsin. İade kargosu anlaşmalı kargo kodu ile ücretsizdir. Ayrıntılar iade ve kargo koşulları sayfasındadır.

## Şikâyet ve itiraz

Şikâyetlerini iletişim sayfasındaki e-posta adresine yazabilirsin. Uyuşmazlıklarda Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir.`,
      en: `## Seller

{{satici}}

## Products and prices

The main features, quantities and prices (including taxes) of the ordered products are shown in the order summary. Prices are in Turkish lira.

## Shipping fee

Shipping costs ${tl(SHIPPING_FEE)}. Orders of ${tl(FREE_SHIPPING_MIN)} or more ship free. (Placeholder values, to be set by the brand.)

## Dispatch time

Each order's dispatch time is calculated for that order and shown in the order summary:

- In-stock products: shipped within ${ship} business days.
- Made-to-order products: shipped within the product's preparation time (${DEFAULT_PREP_DAYS} business days by default).

## Payment

Payment is taken through iyzico's secure payment form; instalment options are shown there.

## Right of withdrawal

You may withdraw within 14 days of receiving the product. Return shipping is free with a contracted carrier code. See the returns and shipping page for details.

## Complaints

You can send complaints to the email address on the contact page. Consumer Arbitration Committees and Consumer Courts in Türkiye have jurisdiction over disputes.`,
    },
  },

  kvkk: {
    title: { tr: 'KVKK aydınlatma metni', en: 'Privacy notice (KVKK)' },
    body: {
      tr: `## Veri sorumlusu

6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu aşağıda bilgileri yer alan satıcıdır.

{{satici}}

## İşlenen veriler

- Kimlik ve iletişim: ad, soyad, e-posta, telefon.
- Teslimat ve fatura: adres, kurumsal faturada şirket unvanı, vergi dairesi ve numarası.
- Sipariş: satın alınan ürünler, tutarlar, sipariş tarihi.
- "Gelince haber ver" için bırakılan e-posta adresi.

Kart bilgileri heysey's tarafından işlenmez ve saklanmaz; ödeme iyzico tarafından alınır.

## Amaçlar ve hukuki sebepler

Veriler; siparişin alınması, teslimi ve faturalanması (sözleşmenin ifası), yasal saklama yükümlülükleri (hukuki yükümlülük) ve talep edilen bilgilendirmelerin yapılması amacıyla işlenir.

## Aktarım

Veriler yalnızca hizmetin gerektirdiği ölçüde ödeme kuruluşu (iyzico), kargo firması ve mali müşavir ile paylaşılır. Sipariş bildirimleri marka sahibine kişisel veri içermeden gönderilir.

## Haklar

KVKK'nın 11. maddesi kapsamındaki haklarını kullanmak için iletişim sayfasındaki e-posta adresine yazabilirsin.`,
      en: `## Data controller

Under Turkish Personal Data Protection Law No. 6698 (KVKK), the data controller is the seller below.

{{satici}}

## Data we process

- Identity and contact: name, email, phone.
- Delivery and invoicing: address; for company invoices, company name, tax office and number.
- Orders: products bought, amounts, order date.
- Email addresses left for "Notify me".

Card details are not processed or stored by heysey's; payment is taken by iyzico.

## Purposes and legal grounds

Data is processed to take, deliver and invoice orders (performance of contract), to meet legal record-keeping duties (legal obligation) and to send notifications you asked for.

## Sharing

Data is shared only as needed with the payment provider (iyzico), the shipping company and the accountant. Order notifications to the brand owner contain no personal data.

## Your rights

To use your rights under Article 11 of the KVKK, write to the email address on the contact page.`,
    },
  },

  'iade-ve-kargo': {
    title: { tr: 'İade ve kargo koşulları', en: 'Returns and shipping' },
    body: {
      tr: `## Kargo

- Stokta olan ürünler ${ship} iş günü içinde kargoya verilir.
- Sipariş üzerine örülen ürünler, ürün sayfasında yazan hazırlık süresi içinde (varsayılan ${DEFAULT_PREP_DAYS} iş günü) kargoya verilir.
- Karma siparişler tek pakette, en uzun süreye göre gönderilir.
- Kargo ücreti ${tl(SHIPPING_FEE)}; ${tl(FREE_SHIPPING_MIN)} ve üzeri siparişlerde ücretsiz. (Yer tutucu değerler.)
- Kargo firması ve takip numarası, sipariş kargoya verildiğinde e-posta ile iletilir.

## İade

- Ürünü teslim aldığın günden itibaren 14 gün içinde cayma hakkını kullanabilirsin.
- Değişim yapılmaz; iade edilen ürünün bedeli geri ödenir.
- İade, anlaşmalı kargo kodu ile alıcıya ücretsizdir. Kodu iletişim sayfasındaki e-posta adresine yazarak alabilirsin.
- Ürün kullanılmamış ve gönderildiği haliyle geri gönderilmelidir.
- Bedel, ürün bize ulaştıktan sonra en geç 14 gün içinde, ödemeyi yaptığın karta iade edilir.

## El yapımı ürünler hakkında

Her ürün elde örüldüğü için ölçülerde ±1–2 cm ve örgü dokusunda küçük farklılıklar olabilir; renkler ekran ayarlarına göre biraz farklı görünebilir. Bunlar kusur değil, el emeğinin doğasıdır.`,
      en: `## Shipping

- In-stock products are shipped within ${ship} business days.
- Made-to-order products are shipped within the preparation time on the product page (${DEFAULT_PREP_DAYS} business days by default).
- Mixed orders ship in one parcel, based on the longest time.
- Shipping costs ${tl(SHIPPING_FEE)}; free on orders of ${tl(FREE_SHIPPING_MIN)} or more. (Placeholder values.)
- The carrier and tracking number are emailed when your order ships.

## Returns

- You may withdraw within 14 days of receiving the product.
- Exchanges are not offered; returned items are refunded.
- Returns are free for the buyer with a contracted carrier code. Write to the email address on the contact page to get the code.
- Items must be unused and returned as they were sent.
- Refunds are made to the card you paid with, within 14 days of the item reaching us.

## About handmade products

Because each piece is crocheted by hand, sizes may vary by ±1–2 cm and the texture may differ slightly; colours may look a little different depending on your screen. These are not defects but the nature of handmade work.`,
    },
  },

  cerez: {
    title: { tr: 'Çerez politikası', en: 'Cookie policy' },
    body: {
      tr: `## Kısaca

heysey's yalnızca sitenin çalışması için zorunlu olan yerel kayıtları kullanır. Reklam, takip ya da üçüncü taraf çerezi kullanılmaz; bu yüzden çerez onay bandı gösterilmez.

## Kullanılan yerel kayıtlar

- Sepet: sepetindeki ürünler ve adetler.
- Teslimat bölgesi: Türkiye ya da yurt dışı seçimin.
- Son sipariş: sipariş sonucu sayfasını göstermek için, yalnızca tarayıcı oturumu boyunca.

## Analitik

Ziyaret istatistikleri, çerez kullanmayan ve kişisel veri toplamayan bir araçla (Umami) tutulacaktır.

## Kontrol

Tarayıcı ayarlarından yerel kayıtları istediğin zaman silebilirsin; bu durumda sepetin boşalır.`,
      en: `## In short

heysey's only uses local storage that the site needs to work. No advertising, tracking or third-party cookies are used, so no cookie banner is shown.

## Local storage we use

- Cart: the products and quantities in your cart.
- Delivery region: your choice of Türkiye or international.
- Last order: to show the order confirmation page, for the browser session only.

## Analytics

Visit statistics will be collected with a cookieless tool that collects no personal data (Umami).

## Control

You can clear local storage in your browser settings at any time; your cart will then be emptied.`,
    },
  },

  iletisim: {
    title: { tr: 'İletişim ve satıcı bilgileri', en: 'Contact and seller information' },
    body: {
      tr: `## Bize ulaş

Sorular, kişiye özel siparişler, toplu siparişler, iade ve cayma bildirimleri için e-posta ile yazabilir ya da Instagram'dan mesaj atabilirsin.

{{satici}}

## Yanıt süresi

Mesajlarına genellikle 1–2 iş günü içinde dönüyoruz.`,
      en: `## Get in touch

For questions, custom orders, bulk orders, returns and withdrawal notices, email us or send a message on Instagram.

{{satici}}

## Response time

We usually reply within 1–2 business days.`,
    },
  },
};
