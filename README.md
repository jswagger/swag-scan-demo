# swag-scan-demo

A tiny TypeScript order desk built to demo [Swag Scan](https://github.com/jswagger/swag-scan), the pre-PR review tool for Claude Code.

`main` is clean. The branch `demo/seeded-issues` adds a "coupons and customer lookup" feature with **six deliberately planted problems**: a regression, two missing-check bugs, a cleanup item and two security issues. Swag Scan reviews the branch diff against `main`, so you can see what it catches before a teammate has to.

## Try it

1. Install Swag Scan by following the steps in its [README](https://github.com/jswagger/swag-scan#readme).
2. Clone this repo and switch to the demo branch:

   ```bash
   git clone https://github.com/jswagger/swag-scan-demo.git
   cd swag-scan-demo
   git switch demo/seeded-issues
   ```

3. Open the folder in Claude Code and set the target branch to `main`:

   ```
   /swag-scan:config
   ```

   Swag Scan compares your branch against a saved target branch. If you have used Swag Scan elsewhere, yours may be set to something else (such as `test`), and this repo has no branch with that name.

4. Run the review:

   ```
   /swag-scan:run
   ```

5. When the report is ready, compare it with [ANSWER_KEY.md](ANSWER_KEY.md).

> Want an unbiased run? Don't open the answer key until after the scan.

## The app

A zero-dependency order desk: line items, percentage discounts, shipping rules and a customer lookup.

| File | What it does |
| --- | --- |
| `src/pricing.ts` | Subtotals, discounts, shipping and order totals |
| `src/orders.ts` | Order creation, validation and summaries |
| `src/customers.ts` | In-memory customer store |
| `src/money.ts` | Cents to dollar-string formatting |

Requires Node 22.18 or newer (it runs TypeScript directly).

```bash
npm test          # 7 tests on main
npm run typecheck # needs the `typescript` package installed globally
```

## License

MIT
