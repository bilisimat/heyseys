import type { Metadata } from 'next';
import { SITE_ICONS } from '@/lib/site-icons';

export const metadata: Metadata = { title: "heysey's", icons: SITE_ICONS };

// Statik çıktıda sunucu yönlendirmesi yok: meta refresh + istemci yönlendirmesi.
// Yol göreli ("tr/"), böylece site bir alt klasörde yayınlansa da çalışır.
// React 19, <meta> etiketini <head> içine taşır.
export default function KokSayfa() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=tr/" />
      <script dangerouslySetInnerHTML={{ __html: "location.replace('tr/')" }} />
      <p style={{ padding: 24 }}>
        <a href="tr/">heysey&apos;s</a>
      </p>
    </>
  );
}
