import '../globals.css';

// Sadece "/" için kök layout: ziyaretçiyi varsayılan dile yönlendirir.
export default function KokLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
