export const LEGAL_SLUGS = ['mesafeli-satis', 'on-bilgilendirme', 'kvkk', 'iade-ve-kargo', 'cerez', 'iletisim'] as const;
export type LegalSlug = (typeof LEGAL_SLUGS)[number];
