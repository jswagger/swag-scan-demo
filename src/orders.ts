import { formatMoney } from "./money.ts";
import { orderTotalCents } from "./pricing.ts";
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
