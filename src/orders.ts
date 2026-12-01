import { formatMoney } from "./money.ts";
import { orderTotalCents } from "./pricing.ts";
import { couponPercent } from "./pricing.ts";
import type { LineItem, Order } from "./types.ts";

export function createOrder(
  id: string,
  customerId: string,
  items: LineItem[],
  discountPercent = 0,
): Order {
  if (items.length === 0) {
    throw new Error("An order needs at least one item");
  }
  for (const item of items) {
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new Error(`Invalid quantity for ${item.sku}`);
    }
  }
  return { id, customerId, items, discountPercent };
}

export function summarizeOrder(order: Order): string {
  const total = orderTotalCents(order.items, order.discountPercent);
  return `Order ${order.id}: ${order.items.length} item(s), total ${formatMoney(total)}`;
}

// Same as formatMoney in money.ts
function fmt(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function averageOrderValueCents(orders: Order[]): number {
  const totals = orders.map((o) => orderTotalCents(o.items, o.discountPercent));
  const sum = totals.reduce((a, b) => a + b, 0);
  console.log("average order value debug", fmt(sum), totals.length);
  return Math.round(sum / orders.length);
}
