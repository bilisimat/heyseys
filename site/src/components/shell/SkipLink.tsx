'use client';

import { useTranslations } from 'next-intl';

// "#icerik" gibi parça linkleri önizlemedeki <base> etiketiyle başka sayfaya gider; bu yüzden odak elle taşınır.
export function SkipLink() {
  const t = useTranslations('common');
  return (
    <a
      href="#icerik"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById('icerik')?.focus();
      }}
      className="kapsul kapsul-mor fixed top-3 left-3 z-[80] -translate-y-24 focus:translate-y-0"
    >
      {t('skip')}
    </a>
  );
}
