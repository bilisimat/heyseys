import { FREE_SHIPPING_MIN, SHIPPING_FEE } from '@/config/shop';
import { lineDispatch, longestDispatch } from './availability';
import type { Dispatch, Product } from './types';

export function shippingFee(subtotal: number): number {
  if (subtotal <= 0 || subtotal >= FREE_SHIPPING_MIN) return 0;
  return SHIPPING_FEE;
}

export function cartTotals(items: { product: Product; qty: number }[]): {
  subtotal: number;
  shipping: number;
  total: number;
  dispatch: Dispatch;
} {
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const shipping = shippingFee(subtotal);
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
    dispatch: longestDispatch(items.map((i) => lineDispatch(i.product, i.qty))),
  };
}
