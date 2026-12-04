export type LegalBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'seller' };

/**
 * Yasal taslak metinleri için küçük biçim: boş satırla ayrılmış bloklar;
 * "## " başlık, "- " liste öğesi, "{{satici}}" satıcı bilgileri kutusu, gerisi paragraf.
 */
export function parseLegal(body: string): LegalBlock[] {
  return body
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b): LegalBlock => {
      if (b === '{{satici}}') return { type: 'seller' };
      if (b.startsWith('## ')) return { type: 'h2', text: b.slice(3).trim() };
      const lines = b.split('\n').map((l) => l.trim());
      if (lines.every((l) => l.startsWith('- '))) return { type: 'ul', items: lines.map((l) => l.slice(2).trim()) };
      return { type: 'p', text: lines.join(' ') };
    });
}
