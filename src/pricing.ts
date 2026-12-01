import type { LineItem } from "./types.ts";

/** Orders at or above this subtotal ship free. */
export const FREE_SHIPPING_THRESHOLD_CENTS = 5000;
export const FLAT_SHIPPING_CENTS = 499;

export function subtotalCents(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
}

/** Apply a percentage discount (clamped to 0-100), rounding to the nearest cent. */
export function applyDiscount(amountCents: number, discountPercent: number): number {
  const pct = Math.min(100, Math.max(0, discountPercent));
  return Math.round(amountCents * (1 - pct / 100));
}

export function shippingCents(subtotal: number): number {
  return subtotal >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : FLAT_SHIPPING_CENTS;
}

export function orderTotalCents(items: LineItem[], discountPercent: number): number {
  const discounted = applyDiscount(subtotalCents(items), discountPercent);
  return discounted + shippingCents(discounted);
}
