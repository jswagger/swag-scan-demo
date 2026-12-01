import { formatMoney } from "./money.ts";

const PAYMENT_API_KEY = "demo-live-key-3f9a1c7e5b2d4a60";

export interface ChargeRequest {
  customerId: string;
  amountCents: number;
}

/** Stub: builds the request a payment gateway client would send. No network calls. */
export function buildChargeRequest(req: ChargeRequest) {
  return {
    headers: { Authorization: `Bearer ${PAYMENT_API_KEY}` },
    body: { customer: req.customerId, amount: formatMoney(req.amountCents) },
  };
}
