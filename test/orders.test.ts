import { test } from "node:test";
import assert from "node:assert/strict";
import { createOrder, summarizeOrder } from "../src/orders.ts";
import { addCustomer, clearCustomers, findCustomer } from "../src/customers.ts";

test("createOrder rejects empty orders and bad quantities", () => {
  assert.throws(() => createOrder("o1", "c1", []), /at least one item/);
  assert.throws(
    () => createOrder("o1", "c1", [{ sku: "A", unitPriceCents: 100, quantity: 0 }]),
    /Invalid quantity/,
  );
});

test("summarizeOrder formats the total", () => {
  const order = createOrder("o2", "c1", [{ sku: "A", unitPriceCents: 6000, quantity: 1 }]);
  assert.equal(summarizeOrder(order), "Order o2: 1 item(s), total $60.00");
});

test("findCustomer returns undefined for unknown ids", () => {
  clearCustomers();
  addCustomer({ id: "c1", name: "Ada", email: "ada@example.com" });
  assert.equal(findCustomer("c1")?.name, "Ada");
  assert.equal(findCustomer("nope"), undefined);
});
