import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FLAT_SHIPPING_CENTS,
  applyDiscount,
  couponPercent,
  orderTotalCents,
  shippingCents,
  subtotalCents,
} from "../src/pricing.ts";

const items = [
  { sku: "A", unitPriceCents: 1000, quantity: 2 },
  { sku: "B", unitPriceCents: 250, quantity: 4 },
];

test("subtotal sums price x quantity", () => {
  assert.equal(subtotalCents(items), 3000);
});

test("discount is clamped and rounded", () => {
  assert.equal(applyDiscount(1000, 10), 900);
  assert.equal(applyDiscount(1000, 150), 0);
  assert.equal(applyDiscount(1000, -5), 1000);
  assert.equal(applyDiscount(999, 33), 669);
});

test("shipping is charged below the threshold and free above it", () => {
  assert.equal(shippingCents(4999), FLAT_SHIPPING_CENTS);
  assert.equal(shippingCents(10000), 0);
});

test("order total adds shipping after discount", () => {
  assert.equal(orderTotalCents(items, 0), 3000 + FLAT_SHIPPING_CENTS);
  assert.equal(orderTotalCents([{ sku: "C", unitPriceCents: 6000, quantity: 1 }], 0), 6000);
});

test("coupon codes map to discounts", () => {
  assert.equal(couponPercent("welcome10"), 10);
  assert.equal(couponPercent("nope"), 0);
});
