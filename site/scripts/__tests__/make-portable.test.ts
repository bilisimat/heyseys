import { describe, expect, it } from 'vitest';
import { baseHref, portablePath, rewriteCss, rewriteHtml, rewriteJs } from '../make-portable';

describe('portablePath', () => {
  it('_next klasörü nx olur', () => expect(portablePath('_next/static/chunks/a.js')).toBe('nx/static/chunks/a.js'));
  it('sayfalar ve görseller aynen kalır', () => {
    expect(portablePath('tr/urun/x/index.html')).toBe('tr/urun/x/index.html');
    expect(portablePath('urunler/x/01-400.jpg')).toBe('urunler/x/01-400.jpg');
  });
  it('RSC .txt dosyaları ve _ önekli yollar atlanır', () => {
    expect(portablePath('tr/index.txt')).toBeNull();
    expect(portablePath('tr/__next.!abc/x.txt')).toBeNull();
    expect(portablePath('_not-found/index.html')).toBeNull();
    expect(portablePath('__next._tree.txt')).toBeNull();
  });
});

describe('baseHref', () => {
  it('kökteki sayfa', () => expect(baseHref('index.html')).toBe('./'));
  it('derindeki sayfa köke çıkar', () => expect(baseHref('tr/urun/x/index.html')).toBe('../../../'));
});

describe('rewriteHtml', () => {
  const html = '<!DOCTYPE html><html lang="tr"><head><meta charSet="utf-8"/><script src="/_next/static/chunks/a.js"></script></head><body><script>self.__next_f.push([1,"I:[\\"/_next/static/chunks/b.js\\"]"])</script></body></html>';
  it('<base> head başına eklenir, /_next/ yolları nx/ olur', () => {
    const out = rewriteHtml(html, 'tr/koleksiyon/index.html');
    expect(out).toContain('<head><base href="../../"/><meta charSet="utf-8"/>');
    expect(out).toContain('src="nx/static/chunks/a.js"');
    expect(out).toContain('\\"nx/static/chunks/b.js\\"');
    expect(out).not.toContain('/_next/');
  });
});

describe('rewriteCss / rewriteJs', () => {
  it('CSS içindeki mutlak yol dosyaya göre görelidir', () =>
    expect(rewriteCss('a{background:url(/_next/static/media/x.png)}', 'nx/static/chunks/a.css')).toBe('a{background:url(../../../nx/static/media/x.png)}'));
  it('göreli CSS yolu değişmez', () => expect(rewriteCss('url(../media/f.woff2)', 'nx/static/chunks/a.css')).toBe('url(../media/f.woff2)'));
  it('Turbopack parça taban yolu', () =>
    expect(rewriteJs('A="string"==typeof TURBOPACK_CHUNK_BASE_PATH?TURBOPACK_CHUNK_BASE_PATH:"/_next/"')).toBe('A="string"==typeof TURBOPACK_CHUNK_BASE_PATH?TURBOPACK_CHUNK_BASE_PATH:"nx/"'));
});
