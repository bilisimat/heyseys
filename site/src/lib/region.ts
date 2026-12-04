export type Region = 'tr' | 'intl';

// Statik taslakta IP bilgisi yok; bölge saat diliminden tahmin edilir.
// 2. aşamada sunucu IP'ye göre karar verecek.
export function guessRegion(timeZone: string | undefined): Region {
  if (!timeZone) return 'tr';
  return timeZone === 'Europe/Istanbul' ? 'tr' : 'intl';
}
