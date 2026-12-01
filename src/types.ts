export interface LineItem {
  sku: string;
  unitPriceCents: number;
  quantity: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
}

export interface Order {
  id: string;
  customerId: string;
  items: LineItem[];
  discountPercent: number;
}
