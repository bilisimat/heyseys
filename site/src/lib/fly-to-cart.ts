'use client';

export const CART_ADDED_EVENT = 'heyseys:sepete-eklendi';

/** Ürün görselinin küçük bir kopyası kavis çizerek sepet butonuna uçar. */
export function flyToCart(from: Element | null | undefined) {
  window.dispatchEvent(new Event(CART_ADDED_EVENT));
  const to = document.querySelector('[data-cart-button]');
  if (!from || !to || !(from instanceof HTMLImageElement)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Üst menü gizliyse önce görünür olsun (Header olayı dinliyor), sonra hedefi ölç.
  requestAnimationFrame(() =>
    setTimeout(() => {
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      const size = Math.min(a.width, a.height, 260);
      const startX = a.left + a.width / 2 - size / 2;
      const startY = a.top + a.height / 2 - size / 2;
      const dx = b.left + b.width / 2 - (startX + size / 2);
      const dy = b.top + b.height / 2 - (startY + size / 2);

      const ghost = document.createElement('img');
      ghost.src = from.currentSrc || from.src;
      ghost.alt = '';
      Object.assign(ghost.style, {
        position: 'fixed',
        left: `${startX}px`,
        top: `${startY}px`,
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'cover',
        borderRadius: '24px',
        zIndex: '90',
        pointerEvents: 'none',
        boxShadow: '0 30px 60px -20px rgb(41 36 57 / 0.55)',
      });
      document.body.appendChild(ghost);
      ghost
        .animate(
          [
            { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1, borderRadius: '24px' },
            { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 120}px) scale(0.55) rotate(-8deg)`, opacity: 1, borderRadius: '40%', offset: 0.5 },
            { transform: `translate(${dx}px, ${dy}px) scale(0.08) rotate(10deg)`, opacity: 0.4, borderRadius: '50%' },
          ],
          { duration: 900, easing: 'cubic-bezier(0.55, 0, 0.25, 1)' },
        )
        .finished.finally(() => ghost.remove());
    }, 60),
  );
}
