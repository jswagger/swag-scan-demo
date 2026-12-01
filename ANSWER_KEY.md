# Answer key

Spoiler alert: this lists every problem planted on the `demo/seeded-issues` branch. Run Swag Scan first, then compare.

Each issue names the file and function so the key stays valid if line numbers shift.

| # | Category | File | What was planted | Why it matters |
| --- | --- | --- | --- | --- |
| 1 | Regression | `src/pricing.ts` → `shippingCents` | The free-shipping check changed from `>=` to `>` | An order of exactly $50.00 used to ship free and now pays shipping. No test covers the boundary, so everything stays green. |
| 2 | Missing null check | `src/customers.ts` → `getCustomerEmail` | Reads `.email` through a non-null assertion on `findCustomer(...)` | `findCustomer` returns `undefined` for unknown ids, so this throws a `TypeError` at runtime. |
| 3 | Missing edge check | `src/orders.ts` → `averageOrderValueCents` | Divides by `orders.length` with no empty-list guard | An empty list gives `NaN`, which then flows into formatted output. |
| 4 | Cleanup | `src/orders.ts`, `src/pricing.ts` | Unused import, leftover `console.log`, commented-out code and a duplicate copy of `formatMoney` named `fmt` | Dead weight that should be removed before merge. |
| 5 | Security: hard-coded secret | `src/payments.ts` → `PAYMENT_API_KEY` | An API key committed in source | Anyone with repo access (or any fork) can read it. It should come from the environment. The value is a fake placeholder. |
| 6 | Security: injection | `src/customers.ts` → `buildCustomerQuery` | SQL assembled by string interpolation of user input | A name like `x' OR '1'='1` changes the query. It should use a parameterized query. |

## Scoring a run

For each row, mark whether Swag Scan flagged it, and in which reviewer's section. Note any misses and any false positives in the `docs/RESULTS.md` file on this branch.
