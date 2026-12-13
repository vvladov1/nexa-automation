# S-01 Implementation handoff

| | |
|---|---|
| Role | Automation Engineer (step 3 of 5) |
| Scenario | S-01 Cart item count and subtotal follow adds, quantity changes and removals [TD S-01] |
| Inputs | `automation/handoffs/S-01/01-analysis.md` (Result: GO); `automation/handoffs/S-01/02-discovery.md` (Result: GO); TD S-01; CLAUDE.md section 6 |
| Date | 2026-12-13 |
| Setup approval | First-scenario setup (package.json, tsconfig.json, `npm install -D @playwright/test typescript @types/node`, `npx playwright install chromium`) approved by the user on 2026-12-13, passed on by the Orchestrator |

## 1. Files created or changed

All new; nothing outside `automation/` was touched. No Git configuration changed.

| File | Content |
|---|---|
| `automation/package.json` | Private package; devDependencies `@playwright/test` ^1.66.0, `typescript` ^7.0.2, `@types/node` ^26.6.12 (written by npm install); scripts `typecheck`, `list` |
| `automation/package-lock.json` | Written by `npm install` |
| `automation/tsconfig.json` | strict, `module`/`moduleResolution` `nodenext`, noEmit; includes config, tests, pages, data |
| `automation/playwright.config.ts` | Chromium project only; baseURL `https://nexacart.automationaid.eu/`; output to `results/test-output`, HTML report `results/html-report`, JSON `results/results.json`; trace/screenshot on failure; retries 0; `fullyParallel: false`; no timeout overrides |
| `automation/data/products.ts` | Halo Mini Smart Speaker (5999 cents, stock 24) and Luma Smart Bulb Starter Kit (4499 cents, stock 12) with TTD source; slugs from discovery row 5 |
| `automation/data/account.ts` | trainee03 e-mail [DEC D-28] and `traineePassword()` that reads `NEXACART_TRAINEE_PASSWORD` and throws a clear error if unset. **Not used by S-01** (guest); added for later signed-in specs |
| `automation/pages/header.ts` | `Header`: cart link, Shop link. Header "Checkout" link not exposed [DEC D-25] |
| `automation/pages/catalogue.ts` | `CataloguePage`: goto `/products`, card, openProduct (heading link, `exact: true`) |
| `automation/pages/product.ts` | `ProductPage`: quantity, Add to cart, added status (not asserted), h1 heading |
| `automation/pages/cart.ts` | `CartPage`: items region, line by product name, line quantity, line Remove, subtotal, `setLineQuantity` (fill + Tab). "Proceed to checkout" not exposed [DEC D-25] |
| `automation/tests/s-01-cart-count-subtotal.spec.ts` | The S-01 test |

Side effect: `npx playwright test --list` ran the configured reporters and wrote `automation/results/html-report/index.html` and `automation/results/results.json` describing the listing only (no test was executed). The Execution Agent's run will overwrite them.

## 2. Mapping: TD step to assertion

File: `automation/tests/s-01-cart-count-subtotal.spec.ts`.

| TD step | Assertion in code (file:line) | Analysis row (01-analysis section 2) |
|---|---|---|
| Pre | `expect(header.cartLink).toHaveText('Cart (0)')` (:28) | Pre: "Cart (0)" |
| 1 | `expect(header.cartLink).toHaveText('Cart (1)')` (:36) | 1: "Cart (1)" |
| 2 | `expect(header.cartLink).toHaveText('Cart (2)')` (:45) | 2: "Cart (2)" |
| 2 | `expect(cart.subtotal).toHaveText('€104.98')` (:48) | 2: subtotal €104.98 |
| 3 | `expect(header.cartLink).toHaveText('Cart (3)')` (:55) | 3: "Cart (3)" |
| 3 | `expect(cart.subtotal).toHaveText('€164.97')` (:57) | 3: subtotal €164.97 |
| 4 | `expect(cart.lineHeading(luma.name)).toHaveCount(0)` (:63) | 4: Luma line absent |
| 4 | `expect(header.cartLink).toHaveText('Cart (2)')` (:65) | 4: "Cart (2)" |
| 4 | `expect(cart.subtotal).toHaveText('€119.98')` (:67) | 4: subtotal €119.98 |

9 of 9 analysis assertions implemented; none added. Two navigation checks (:33, :42, `product.heading(...)` visible) only confirm the right product page is open [discovery section 3 "Open product page"]; they are not result assertions. The optional step-1 subtotal (€59.99) is **not** asserted (not agreed by the user; 01-analysis section 2).

Wait strategy: web-first assertions only, on the signals in discovery section 3 (header text, subtotal text, line count 0). Step 3 does `fill('2')` then `press('Tab')` as TD section 3 describes, then waits on "Cart (3)" and "€164.97" [discovery O-S01-1]. The subtotal is asserted after opening the cart via the header link (step 2), which is where TD reads it.

## 3. Checks

| # | Check | Result |
|---|---|---|
| 1 | Locators only from 02-discovery | Pass: rows 1, 3, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16. No CSS/XPath, no `nth()` |
| 2 | No fixed waits | Pass: grep for `waitForTimeout`, `setTimeout`, `sleep` finds nothing |
| 3 | No API/route/DB | Pass: grep for `route`, `request`, `fetch`, `evaluate` finds nothing |
| 4 | Expected values copied from 01-analysis with source comments | Pass: each assertion has a comment citing TD/PRD/DEC/TTD/TA and the analysis row |
| 5 | Data from `automation/data/` with TTD source; password from env | Pass: product names from `data/products.ts`; no password used by S-01; `data/account.ts` reads the env var and fails clearly |
| 6 | Isolation | Pass: one test, fresh Playwright context (guest), no serial, no dependency on other tests |
| 7 | Checkout stops at Review | Pass: no checkout locator exists in the page objects; "Checkout"/"Proceed to checkout"/"Continue to payment" never clicked |
| 8 | Chromium only | Pass: single `chromium` project; `fullyParallel: false` |
| 9 | Title starts with scenario ID; steps named after TD step numbers | Pass: "S-01 …"; steps "Pre", "TD step 1" … "TD step 4" |
| 10 | tsc and --list | Pass (below) |

### `npx tsc --noEmit` (TypeScript 7.0.2)

First attempt failed on my own tsconfig: `tsconfig.json(5,25): error TS5108: Option 'moduleResolution=node10' has been removed.` Fixed by using `nodenext`. Second run:

```
(no output) exit=0
```

### `npx playwright test --list` (Playwright 1.66.0)

```
Listing tests:
  [chromium] › s-01-cart-count-subtotal.spec.ts:19:1 › S-01 Cart item count and subtotal follow adds, quantity changes and removals
Total: 1 test in 1 file
exit=0
```

Chromium: `npx playwright install chromium` completed; browser present at the Playwright cache (chromium-1259, Chrome for Testing 160.0.8195.19).

The test was **not** run against the site.

## 4. Deviations from discovery

| Item | Discovery proposal | Implemented | Reason |
|---|---|---|---|
| Line-gone assertion (step 4) | `page.getByRole('region', { name: 'Cart items' }).getByRole('heading', { name: 'Luma Smart Bulb Starter Kit' })` + `toHaveCount(0)` | Same, with `exact: true` on the heading name | Avoids substring matches; the product names are distinct, so no behaviour change |
| Cart line filter (row 12) | heading `{ name, exact: true }` | Same | — |
| Route back to catalogue before step 2 | Header "Shop" or "← Back to products" (rows 3, 10) | Header "Shop" | Either was offered; Shop is in the header on every page |
| Subtotal (row 16) | `getByTestId('cart-subtotal')` | Same | Discovery: no accessible label on the value; test id is the proposed locator |

No locator outside discovery was used.

## 5. Notes for the Execution Agent

- Run from `automation/`: `npx playwright test tests/s-01-cart-count-subtotal.spec.ts`. No environment variable needed (guest).
- Environment precondition (01-analysis B-06): at least 2 Halo and 1 Luma in stock; otherwise report an environment failure, not a test result.
- The test leaves 2 Halo Mini Smart Speaker in a guest cart of a context that is discarded at the end; no shared account state.

Result: GO
