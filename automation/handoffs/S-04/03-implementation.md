# S-04 Implementation handoff

| | |
|---|---|
| Role | Automation Engineer (step 3 of 5) |
| Scenario | S-04 Guest applies and removes WELCOME10 [TD S-04] |
| Inputs | `automation/handoffs/S-04/01-analysis.md` (Result: GO); `automation/handoffs/S-04/02-discovery.md` (Result: GO); S-01 `02-discovery.md` (header, catalogue, product page); TD S-04; CLAUDE.md section 6 |
| Date | 2026-12-13 |
| Setup | None: Playwright, TypeScript and Chromium already installed (S-01); nothing reinstalled |

## 1. Files created or changed

Nothing outside `automation/` was touched. No Git configuration changed. The S-01 spec was not changed.

| File | Change |
|---|---|
| `automation/tests/s-04-guest-welcome10.spec.ts` | **New**: the S-04 test |
| `automation/pages/cart.ts` | **Extended (additive only)**: `total` (`cart-total`), `summary` (complementary with heading "Order summary"), `promoCodeInput`, `applyPromoButton` (`apply-promo`), `appliedCodeParagraph`, `removePromoButton` (scoped to the "Applied:" paragraph), `discountLabel`, `summaryMoneyAmounts`, `promoStatus` (wait signal only; not used by the S-04 spec), `appliedCode(code)`, `forbiddenSummaryLabels()`, `applyPromoCode(code)`, `removePromoCode()`. Existing S-01 members (`items`, `subtotal`, `line`, `lineHeading`, `lineQuantity`, `lineRemoveButton`, `setLineQuantity`, `removeLine`, `goto`) unchanged. "Proceed to checkout" still not exposed [DEC D-25] |
| `automation/data/promotions.ts` | **New**: `WELCOME10`, 10% [TTD "Promotion codes"; DEC D-02, D-03, D-27] |

Reused unchanged: `pages/header.ts`, `pages/catalogue.ts`, `pages/product.ts`, `data/products.ts` (Luma, 4499 cents).

Side effect: `npx playwright test --list` rewrote the listing-only `automation/results/html-report/` and `automation/results/results.json` (no test executed).

## 2. Mapping: TD step to assertion

File: `automation/tests/s-04-guest-welcome10.spec.ts`. 12 of 12 analysis assertions implemented; none added beyond them, none adjusted.

| TD step | Assertion in code (file:line) | Analysis row (01-analysis section 2) |
|---|---|---|
| Pre | `expect(header.cartLink).toHaveText('Cart (0)')` (:37) | Pre: guest, "Cart (0)" |
| 1 | `expect(cart.subtotal).toHaveText('€44.99')` (:47) | 1: subtotal €44.99 |
| 1 | `expect(cart.total).toHaveText('€44.99')` (:49) | 1: total €44.99 (equals subtotal) |
| 1 | `expect(cart.discountLabel).toHaveCount(0)` (:51) | 1: no discount (note A: Discount row absent) |
| 2 | `expect(cart.appliedCodeParagraph).toHaveCount(1)` (:60) + `appliedCodeParagraph.getByText('WELCOME10', { exact: true })` visible (:61) | 2: applied code WELCOME10 shown |
| 2 | `expect(cart.subtotal).toHaveText('€44.99')` (:63) | 2: subtotal unchanged €44.99 |
| 2 | `expect(cart.discountLabel).toHaveCount(1)` (:65) + `summary.getByText(/^[-−]€4\.50$/)` visible (:66) | 2: discount €4.50 (450 cents) |
| 2 | `expect(cart.total).toHaveText('€40.49')` (:58) | 2: total €40.49 (4049 cents) |
| 2 | Money set: `summaryMoneyAmounts` count 3 (:71); `allTextContents()` length 3 and `arrayContaining(['€44.99', /^[-−]€4\.50$/, '€40.49'])` (:73-:75). Labels: `forbiddenSummaryLabels()` count 0 (:78); exact "Shipping" / "Tax" / "Tax (20%)" count 0 (:79-:81) | 2: no shipping amount and no tax amount (note B points 1 and 2; DEC D-26) |
| 3 | `expect(cart.appliedCodeParagraph).toHaveCount(0)` (:90) + `appliedCode('WELCOME10')` count 0 (:91) | 3: no applied code |
| 3 | `expect(cart.discountLabel).toHaveCount(0)` (:93) | 3: no discount (Discount row absent, O-S04-3) |
| 3 | `expect(cart.total).toHaveText('€44.99')` (:88) | 3: total restored €44.99 |

Not result assertions: :42 product heading visible (navigation check); :44 "Cart (1)" (wait signal after Add to cart, discovery section 3); :98 "Cart (0)" (wait signal after cleanup).

Not asserted (per 01-analysis "Not asserted"): status messages after Apply / Remove, subtotal after step 3, cart line content.

Notes:
- **Discount sign (O-S04-1):** the expected amount stays €4.50 [DEC D-02, D-03, D-27]. The displayed leading minus is matched as presentation only with `/^[-−]€4\.50$/` (hyphen-minus or U+2212).
- **D-26 check:** scoped to the Order summary only, so the cart line unit price €44.99 (O-S01-3) is not counted. The money locator is anchored (`/^[-−]?€\d+\.\d{2}$/`), so only the value elements match, not their row containers. Since the three expected amounts are distinct and the length is exactly 3, `arrayContaining` makes it an exact, order-independent set. The label regex `/^\s*(shipping|tax)(\s*\(\s*\d+\s*%\s*\))?\s*:?\s*$/i` is anchored, so "Total before shipping" and "Shipping and tax are calculated at checkout." do not match. No `page.evaluate`.
- **Wait strategy:** web-first assertions only. After Apply and after Remove the first assertion is on `cart-total` (€40.49 / €44.99), which discovery section 3 lists as the update signal; the status messages are not used.
- **Cleanup:** the code is removed (step 3) before the Luma line is removed, so B-05 is not touched. The context is discarded anyway.

## 3. Checks

| # | Check | Result |
|---|---|---|
| 1 | Locators only from 02-discovery | Pass: S-04 rows R1 (role variant used by existing `Header`), R2-R7, 9-15; S-01 rows 1, 3, 5-9. No CSS/XPath, no `nth()` |
| 2 | No fixed waits | Pass: grep for `waitForTimeout`, `setTimeout`, `sleep` finds nothing |
| 3 | No API/route/DB | Pass: grep for `route`, `request`, `fetch`, `evaluate` finds nothing |
| 4 | Expected values copied from 01-analysis with source comments | Pass: every assertion has a TD/PRD/DEC/TTD/TA + 01-analysis row comment |
| 5 | Data from `automation/data/` with TTD source; password from env | Pass: product from `data/products.ts`, code from new `data/promotions.ts`; guest, no password used |
| 6 | Isolation | Pass: one test, fresh guest context, no serial, no dependency on S-01 |
| 7 | Checkout stops at Review | Pass: no checkout locator exists; nothing checkout-related clicked (grep only finds the comment in `pages/cart.ts`) |
| 8 | Chromium only | Pass: config unchanged (single `chromium` project, `fullyParallel: false`) |
| 9 | Title starts with scenario ID; steps named after TD step numbers | Pass: "S-04 …"; steps "Pre", "TD step 1" to "TD step 3", "Cleanup (not asserted)" |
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
Total: 2 tests in 2 files
list exit=0
```

The test was **not** run against the site.

## 4. Deviations from discovery

| Item | Discovery proposal | Implemented | Reason |
|---|---|---|---|
| Header cart link (R1) | `getByTestId('header-cart')` or role link `/^Cart \(\d+\)$/` in "Main navigation" | Role variant (existing `Header`) | Reuse of the S-01 page object; both are offered by discovery |
| Discount value (14b) | `summary.getByText('-€4.50', { exact: true })` | `summary.getByText(/^[-−]€4\.50$/)` | O-S04-1: the code point of the minus was not confirmed; regex tolerates hyphen-minus or U+2212, as discovery and the Orchestrator proposed. Amount unchanged |
| Money set (15) | `summary.getByText(/^-?€\d+\.\d{2}$/)`, count 3 | Same with `[-−]?` plus `allTextContents()` value check | Same reason (sign); value check added to make the set exact (01-analysis note B point 1) |
| Applied code (12) | `summary.getByText('WELCOME10', { exact: true })` | Step 2: scoped further to the "Applied:" paragraph (also discovery row 12); step 3: both the paragraph and the summary-scoped code, count 0 | Combination of the two discovery locators; stricter, no new selector |
| Wait after Apply / Remove | Status text or `cart-total` | `cart-total` | Status texts are not required by any source (O-S04-2); discovery offers `cart-total` as an alternative |
| Shipping/Tax labels | Not given as a locator (01-analysis note B point 2) | Anchored regex + exact "Shipping", "Tax", "Tax (20%)" via `getByText`, count 0, scoped to `summary` | Derived from the quoted summary text in discovery section 2.3; text matching only, no layout selector |

## 5. Notes for the Execution Agent

- Run from `automation/`: `npx playwright test tests/s-04-guest-welcome10.spec.ts`. No environment variable needed (guest).
- Environment precondition (01-analysis B-06): at least 1 Luma in stock; otherwise report an environment failure.
- WELCOME10 allows repeated use by guests [DEC D-02]; the test leaves no code applied and an empty guest cart.

Result: GO
