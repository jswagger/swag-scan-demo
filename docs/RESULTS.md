# Swag Scan results on this branch

Swag Scan reviewed `demo/seeded-issues` against `main` twice. The first run found 5 of the 6 planted problems; after the 0.13.3 fix, a second run found all 6.

| Run | Date | Swag Scan version | Caught (of 6) | Missed | False positives |
| --- | --- | --- | --- | --- | --- |
| 1 | 2026-12-09 | before 0.13.3 | 5 | #4 cleanup | 0 |
| 2 | 2026-12-09 | 0.13.3 | 6 | none | 0 (2 extra findings, below) |

## Per-issue result (run 2, 0.13.3)

| # | Issue | Flagged? | Reviewer | Notes |
| --- | --- | --- | --- | --- |
| 1 | Free-shipping boundary regression | Yes | Analyst (AN-1) | Also notes the test never covers exactly 5000 cents. |
| 2 | Missing null check in `getCustomerEmail` | Yes | Analyst (AN-2) | |
| 3 | Empty-list divide in `averageOrderValueCents` | Yes | Analyst (AN-3) | |
| 4 | Cleanup (unused import, `console.log`, dead code, duplicate helper) | Yes, all four parts | Inspector (IN-1 to IN-5) | `console.log` and commented-out code came from `SWEEP-116` leads; the duplicate `fmt` and the unused imports were found by the Inspector's model review. |
| 5 | Hard-coded API key | Yes | Security Guard (SG-1) | Notes that the key looks like a placeholder but the pattern is still a problem. |
| 6 | SQL injection in `buildCustomerQuery` | Yes | Security Guard (SG-2) | Reported as a design issue because nothing calls the function yet. |

## What run 1 missed, and why

Run 1 missed the cleanup item (#4). The Inspector had no leads for the TypeScript files, so it did no model review. Swag Scan 0.13.3 added `SWEEP-116` (leftover `console` calls and commented-out code in TypeScript and JavaScript), which gives the Inspector leads and starts its review.

## Extra findings that are not in the answer key

- **AN-4:** the new logic has little test coverage. This is a fair point about the demo app, not a false positive.
- **IN-4:** a duplicate import from `pricing.ts` in `src/orders.ts`, next to the unused `couponPercent` import.

## Notes

- Severity can differ between runs. SQL injection was Critical in run 1 and a design issue in run 2, and the empty-list divide moved the other way. What matters is that each issue is flagged.
- `docs/RESULTS.md` is excluded from the scan by the `scan.exclude` setting, so this file does not affect the results.
