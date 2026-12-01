import type { Customer } from "./types.ts";

const customers = new Map<string, Customer>();

export function addCustomer(customer: Customer): void {
  customers.set(customer.id, customer);
}

/** Returns undefined when no customer has that id. */
export function findCustomer(id: string): Customer | undefined {
  return customers.get(id);
}

export function clearCustomers(): void {
  customers.clear();
}
