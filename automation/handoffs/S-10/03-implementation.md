# S-10 Implementation handoff

| | |
|---|---|
| Role | Automation Engineer (step 3 of 5) |
| Scenario | S-10 WELCOME10 discount with half a cent is rounded up [TD S-10] |
| Inputs | `automation/handoffs/S-10/01-analysis.md` (Result: GO); `automation/handoffs/S-10/02-discovery.md` (Result: GO); S-01 and S-04 `02-discovery.md`; TD S-10; CLAUDE.md section 6 |
| Date | 2026-12-13 |
| Setup | None: tools already installed; nothing reinstalled |

## 1. Files created or changed

Nothing outside `automation/` was touched. No Git configuration changed. The S-01 and S-04 specs and their assertions were not changed.

| File | Change |
|---|---|
| `automation/tests/s-10-welcome10-half-cent.spec.ts` | **New**: the S-10 test |
| `automation/pages/cart.ts` | **Extended (additive only)**: `discountAmount` = `summary.getByText(/^[-−]€\d+\.\d{2}$/)` (the only signed amount in the Order summary). Existing members unchanged |
| `automation/pages/product.ts` | **Extended (additive only)**: `setQuantity(n)` = `quantity.fill(String(n))` [02-discovery S-10 row 5a]. Existing members unchanged |

Reused unchanged: `pages/header.ts`, `pages/catalogue.ts`, `data/products.ts` (Luma, 4499 cents, TTD), `data/promotions.ts` (WELCOME10, TTD). Quantity 5 is a scenario constant in the spec with source TD S-10.

Side effect: `npx playwright test --list` may rewrite listing-only files in `automation/results/` (no test executed).

## 2. Mapping: TD step to assertion

File: `automation/tests/s-10-welcome10-half-cent.spec.ts`. 4 of 4 analysis assertions implemented; none added as results, none adjusted.

| TD step | Assertion in code (file:line) | Analysis row (01-analysis section 2) |
|---|---|---|
| Pre | `expect(header.cartLink).toHaveText('Cart (0)')` (:45) | Pre: guest, "Cart (0)" |
| 1 | `expect(cart.subtotal).toHaveText('€224.95')` (:58) | 1: subtotal €224.95 (5 × 4499 = 22495) |
| 2 | `expect.soft(cart.discountAmount).toHaveText(/^[-−]€22\.50$/)` (:68) | 2: discount €22.50 (2249.5 → half up → 2250; "-€22.49" fails) |
| 2 | `expect.soft(cart.total).toHaveText('€202.45')` (:72) | 2: total €202.45 (22495 − 2250 = 20245) |

Not result assertions (input checks and wait signals from 02-discovery S-10 section 3): :50 product heading visible; :52 Quantity `toHaveValue('5')`; :55 header "Cart (5)" after Add to cart; :64 status "WELCOME10 applied: 10% off your order." after Apply; cleanup :77 status "WELCOME10 removed. Your undiscounted total has been restored.", :78 "Applied:" paragraph count 0, :80 header "Cart (0)".

Design notes:
- **Expected total kept at €202.45** [DEC D-03, D-04, D-27; TD S-10]. Discovery saw €202.46 (O-S10-2); the test is expected to fail on :72. Classification is for the Execution Agent.
- **Wait after Apply** is the status text, not `cart-total` reaching €202.45, so a wrong total fails with its displayed value rather than a vague timeout.
- **Order of evidence:** subtotal (step 1) → discount (:68) → total (:72). Discount and total are `expect.soft`, so both are reported in one run and the test continues to cleanup; the test is still marked failed if either soft assertion fails (failure not hidden).
- **Cleanup:** code removed with its own scoped Remove first, then the Luma line (B-05 avoided). It runs after soft failures. If a hard check before Apply fails (Pre, subtotal, wait signals), no code has been applied and the fresh guest context is discarded, so no shared state is left. No try/finally was used, so a cleanup error can never replace the original failure.
- **Stock** is not read or asserted (B-06 precondition only; O-S10-1 shows TTD + 100).

## 3. Checks

| # | Check | Result |
|---|---|---|
| 1 | Locators only from 02-discovery | Pass: S-10 R1 (role variant of existing `Header`), R2-R12, 5a; S-01 rows 1, 3, 5-9; S-04 rows 9-13. No CSS/XPath, no `nth()` |
| 2 | No fixed waits | Pass: grep for `waitForTimeout`, `setTimeout`, `sleep` finds nothing |
| 3 | No API/route/DB | Pass: grep for `route`, `request`, `fetch`, `evaluate` finds nothing |
| 4 | Expected values copied from 01-analysis with source comments | Pass: €224.95, -€22.50 (sign presentation only), €202.45, each with TD/DEC/PRD/TA + 01-analysis row comment |
| 5 | Data from `automation/data/` with TTD source | Pass: product and code from `data/`; guest, no password used |
| 6 | Isolation | Pass: one test, fresh guest context, no serial, no dependency on S-01/S-04 |
| 7 | Checkout stops at Review | Pass: no checkout locator used or exposed; only a comment mentions checkout |
| 8 | Chromium only | Pass: config unchanged |
| 9 | Title starts with scenario ID; steps named after TD step numbers | Pass: "S-10 …"; steps "Pre", "TD step 1", "TD step 2", "Cleanup (not asserted)" |
| 10 | tsc and --list | Pass (below) |

### `npx tsc --noEmit`

```
(no output) tsc exit=0
```

### `npx playwright test --list`

```
Listing tests:
  [chromium] › s-01-cart-count-subtotal.spec.ts:19:1 › S-01 Cart item count and subtotal follow adds, quantity changes and removals
  [chromium] › s-04-guest-welcome10.spec.ts:28:1 › S-04 Guest applies and removes WELCOME10
  [chromium] › s-10-welcome10-half-cent.spec.ts:36:1 › S-10 WELCOME10 discount with half a cent is rounded up
Total: 3 tests in 3 files
list exit=0
```

The test was **not** run against the site.

## 4. Deviations from discovery

| Item | Discovery proposal | Implemented | Reason |
|---|---|---|---|
| Header cart link (R1) | `getByTestId('header-cart')` | Role link `/^Cart \(\d+\)$/` in "Main navigation" (existing `Header`) | Reuse of the S-01 page object; role variant recorded in S-01 discovery row 1 |
| Add to cart (R4) | `getByTestId('add-to-cart')` | Role button "Add to cart" (existing `ProductPage`) | Reuse; role form recorded in S-01 discovery row 8 |
| Discount value (R11) | `summary.getByText('-€22.50', { exact: true })` or regex `/^[-−]€22\.50$/` | Locator `summary.getByText(/^[-−]€\d+\.\d{2}$/)` (the signed amount, cf. codegen `getByText('-€')`) asserted `toHaveText(/^[-−]€22\.50$/)` | Same matching rule, but a wrong amount (e.g. "-€22.49") then fails with the displayed value instead of "element not found". Amount unchanged |
| Cart line Remove (R5) | `getByTestId('cart-item-luma-smart-bulb-starter-kit')` scoped Remove | Existing `CartPage.removeLine` (article with heading, in region "Cart items") | Reuse of S-01 page object (S-01 discovery rows 12, 15); still scoped to the line |

## 5. Notes for the Execution Agent

- Run from `automation/`: `npx playwright test tests/s-10-welcome10-half-cent.spec.ts`. No environment variable needed (guest).
- Expected outcome with the current application (per O-S10-2): soft failure at :72 (expected "€202.45", received likely "€202.46"); :68 should pass. Classify per your role; the expected value must not be changed.
- Environment precondition (B-06): at least 5 Luma available; otherwise report an environment failure, not a product defect.

Result: GO
