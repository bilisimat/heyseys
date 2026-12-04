import type { CopyKey, Locale } from '@/lib/types';

// Ürün metinleri, Shopier açıklamalarından temizlenerek alındı (zincir/charm notları,
// hazırlık ve kargo bölümleri çıkarıldı; bunları arayüz ürünün durumuna göre gösterir).
// İngilizce metinler çeviridir; kaynakta olmayan bir iddia eklenmedi.

type T = Record<Locale, string>;
export interface CopyBlock {
  about: T;
  features?: Record<Locale, string[]>;
  care: T;
  note?: T;
}

const cantaCare: T = {
  tr: 'Günlük temizlik için yumuşak, hafif nemli bir bezle silin. Gerekirse elde ve soğuk suyla nazikçe temizleyin. Çamaşır makinesinde yıkamayın, kurutma makinesi kullanmayın. Şeklini koruması için düz bir zeminde kurumaya bırakın. Ağartıcı ve sert kimyasallardan, uzun süre doğrudan güneş ışığından uzak tutun.',
  en: 'For everyday cleaning, wipe with a soft, slightly damp cloth. If needed, hand-clean gently in cold water. Do not machine wash or tumble dry. Dry flat to keep its shape. Keep away from bleach, harsh chemicals and long periods of direct sunlight.',
};

const elYapimiNot: T = {
  tr: 'El yapımı üretim nedeniyle ölçülerde ±1–2 cm, örgü dokusunda küçük farklılıklar olabilir. Renkler ekran ayarlarına göre gerçek tondan biraz farklı görünebilir.',
  en: 'Being handmade, sizes may vary by ±1–2 cm and the stitch texture may differ slightly. Colours may look a little different depending on your screen.',
};

const bereAbout: T = {
  tr: 'Yumuşacık dokusu ve renkli çizgileriyle kış kombinlerine eğlenceli bir dokunuş. Her biri elde örülür; renk geçişleri nedeniyle her bere kendine özgü bir görünüme sahip olabilir. Renkli, enerjik ve sıcacık bir heysey’s dokunuşu.',
  en: 'Soft to the touch and full of colour, a playful finish for winter outfits. Each one is knitted by hand, and the colour changes in the yarn give every beanie a look of its own. Colourful, cheerful and cosy: a little heysey’s touch.',
};

const bereNot: T = {
  tr: 'Görseldeki renklerle hazırlanır; iplerin renk geçişleri nedeniyle desen birebir aynı olmayabilir. El yapımı olduğu için ölçülerde yaklaşık 1–2 cm farklılık olabilir.',
  en: 'Made in the colours shown; because of the colour changes in the yarn, the pattern may not match exactly. Being handmade, sizes may vary by about 1–2 cm.',
};

export const copy: Record<CopyKey, CopyBlock> = {
  canta: {
    about: {
      tr: 'Her heysey’s çantası tamamen el yapımıdır ve özenle üretilir. %100 el emeğiyle, geri dönüştürülmüş penye ip kullanılarak örülür. Dayanıklı malzemesi sayesinde formunu uzun süre korur, hafif yapısıyla günlük kullanıma uygundur. Her parça elde örüldüğü için küçük farklılıklar taşır; çantanızı benzersiz kılan da bu.',
      en: 'Every heysey’s bag is entirely handmade with care. It is crocheted 100% by hand from recycled t-shirt yarn. The sturdy material keeps its shape for a long time, and it is light enough for every day. Because each piece is made by hand, it carries small differences, and that is what makes your bag one of a kind.',
    },
    care: cantaCare,
    note: elYapimiNot,
  },
  kilif: {
    about: {
      tr: 'Tamamen el yapımı, özenle üretilmiş bir heysey’s parçası. %100 el emeğiyle, geri dönüştürülmüş penye ip kullanılarak örülür. Dayanıklı malzemesi sayesinde formunu uzun süre korur. 13 inç dizüstü bilgisayarlar için.',
      en: 'A heysey’s piece, entirely handmade with care. Crocheted 100% by hand from recycled t-shirt yarn, its sturdy material keeps its shape for a long time. For 13-inch laptops.',
    },
    care: cantaCare,
    note: elYapimiNot,
  },
  bere: {
    about: bereAbout,
    care: {
      tr: 'İçerik: %41 Avustralya merino yünü, %59 poliamid. Yumuşaklığını ve formunu korumak için elde, soğuk ya da ılık suda (en fazla 30°C) nazikçe yıkayın. Makinede yıkayacaksanız yün ya da hassas programı seçin, sıkmayı en aza indirin. Ağartıcı kullanmayın, sıkarak ya da burarak kurutmayın, kurutma makinesine atmayın. Düz bir yüzeye serip doğal ortamda kurutun.',
      en: 'Content: 41% Australian merino wool, 59% polyamide. To keep it soft and in shape, hand wash gently in cold or lukewarm water (max 30°C). If machine washing, use a wool or delicate cycle with minimal spin. Do not bleach, wring or twist, or tumble dry. Dry flat at room temperature.',
    },
    note: bereNot,
  },
  'bere-kisa': {
    about: bereAbout,
    care: { tr: '', en: '' },
    note: bereNot,
  },
  'red-statement': {
    about: {
      tr: 'Cesur renkler, eğlenceli dokular ve biraz da heysey’s enerjisi! Canlı kırmızı rengi, hacimli dokusu ve siyah-beyaz örgü askısıyla dikkat çeken bu özel tasarım, kombinlerine iddialı bir dokunuş katmak için elde hazırlandı.',
      en: 'Bold colours, playful textures and a dose of heysey’s energy! With its vivid red, voluminous texture and black-and-white knitted strap, this special design was made by hand to give your outfits a statement touch.',
    },
    features: {
      tr: ['Türkiye’de el emeğiyle üretildi', 'Canlı kırmızı, hacimli ve dokulu tasarım', 'Siyah-beyaz kontrast örgü omuz askısı', 'Penye ip', 'Limited Edition, sınırlı üretim'],
      en: ['Handmade in Türkiye', 'Vivid red, voluminous, textured design', 'Black-and-white contrast knitted shoulder strap', 'T-shirt yarn', 'Limited Edition, small batch'],
    },
    care: { tr: '', en: '' },
  },
  'daisy-charm': {
    about: {
      tr: 'Elde örülmüş papatya charm. Kişiselleştirme için bize Instagram’dan yazın; davetleriniz için toplu sipariş de alıyoruz.',
      en: 'A hand-crocheted daisy charm. Message us on Instagram to personalise it; we also take bulk orders for events.',
    },
    care: { tr: '', en: '' },
  },
  genel: {
    about: {
      tr: 'Elde örülmüş bir heysey’s parçası. El yapımı olduğu için her biri küçük farklılıklar taşır.',
      en: 'A hand-crocheted heysey’s piece. Being handmade, each one carries small differences.',
    },
    care: { tr: '', en: '' },
    note: elYapimiNot,
  },
};
