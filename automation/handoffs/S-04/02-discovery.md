# S-04 UI Discovery handoff

| | |
|---|---|
| Role | UI Explorer (step 2 of 5) |
| Scenario | S-04 Guest applies and removes WELCOME10 |
| Input | `automation/handoffs/S-04/01-analysis.md` (Result: GO); locators reused from `automation/handoffs/S-01/02-discovery.md` |
| Date / time | 2026-12-13, about 12:44 to 12:45 UTC (from the Playwright MCP snapshot timestamps) |
| Browser / user | Chromium (Playwright MCP), guest, not signed in |
| Base URL | `https://nexacart.automationaid.eu/` [DEC D-16] |
| Code used | `WELCOME10` only, typed exactly [TTD "Promotion codes"]; no other code tried |

Evidence folder: `automation/handoffs/S-04/evidence/`.

## 1. Environment checks

| Check | Result | Evidence |
|---|---|---|
| `/health` | Responds: `{"status":"ok","service":"nexacart","environment":"production"}` | snapshot only (plain JSON text) |
| Home page | Loads; header "Cart (0)" as a guest | `evidence/01-home-cart0.png` |
| Catalogue baseline (TTD "Catalogue baseline after reset") | "6 products found". EchoWave Noise Cancelling Headphones €179.99, 8 in stock; Halo Mini Smart Speaker €59.99, 24 in stock; KeyPro Mechanical Keyboard €129.99, 18 in stock; Luma Smart Bulb Starter Kit €44.99, 12 in stock; Orbit 5G Smartphone €499.99, 5 in stock; Vector Wireless Controller €69.99, Out of stock. Matches TTD | `evidence/02-catalogue-baseline.png` |
| Stock differences | None seen. Luma product page: "In stock — 12 available" | snapshot |
| Console | 0 errors, 0 warnings during this session | console log |

S-04 needs 1 Luma (12 in stock): precondition met.

## 2. Locator table

Locators come from Playwright MCP codegen (click/hover/type) or the accessibility snapshot. Codegen prefers `data-testid` when one exists (it chose `getByTestId` for `apply-promo`, `cart-total`, `add-to-cart`, `header-cart`, `cart-item-<slug>`); where it fell back to role/text, **no data-testid was found** on that element.

Shorthand used below (proposed): `const summary = page.getByRole('complementary').filter({ has: page.getByRole('heading', { name: 'Order summary' }) });` The cart page has exactly one complementary; cart lines live in region "Cart items", not in it.

### 2.1 Reused from S-01 (re-confirmed briefly in this session)

| # | Control | Page | Role and name | Proposed locator | Evidence |
|---|---|---|---|---|---|
| R1 | Header cart link | Header | link "Cart (n)" | `page.getByTestId('header-cart')` (confirmed by codegen) / role link `/^Cart \(\d+\)$/` in navigation "Main navigation" | `01-home-cart0.png`, `03-…-cart1.png` |
| R2 | Luma heading link (catalogue) | Catalogue | link "Luma Smart Bulb Starter Kit" | `page.getByRole('link', { name: 'Luma Smart Bulb Starter Kit', exact: true })` (codegen) → URL `/products/luma-smart-bulb-starter-kit` | `02-catalogue-baseline.png` |
| R3 | Quantity (default "1") | Product page | spinbutton "Quantity" | `page.getByRole('spinbutton', { name: 'Quantity' })` | snapshot |
| R4 | Add to cart + status | Product page | button "Add to cart"; status "Luma Smart Bulb Starter Kit was added to your cart." | `page.getByTestId('add-to-cart')` (codegen); `page.getByRole('status')` | `03-product-luma-added-cart1.png` |
| R5 | Luma cart line and its Remove | Cart | article in region "Cart items"; button "Remove" | `page.getByTestId('cart-item-luma-smart-bulb-starter-kit').getByRole('button', { name: 'Remove' })` (codegen, hover) | `05-…png` |
| R6 | Subtotal value | Cart | strong next to "Subtotal" | `page.getByTestId('cart-subtotal')` (S-01) | `04-…`, `05-…`, `06-…png` |
| R7 | Total before shipping value | Cart | strong next to "Total before shipping" | `page.getByTestId('cart-total')` (confirmed by codegen, hover) | `04-…`, `05-…`, `06-…png` |
| R8 | Empty cart state | Cart | heading level 1 "Your cart is empty." | `page.getByRole('heading', { name: 'Your cart is empty.' })` | `07-cart-empty-cleanup.png` |

### 2.2 S-04 controls and messages (incl. the 7 "not seen" items, controls 12–18 of 01-analysis)

| # | Control or message | Page | Role and name (or label) | Proposed locator | Evidence |
|---|---|---|---|---|---|
| 9 | Order summary region | Cart | complementary (no accessible name), heading level 2 "Order summary". No data-testid (codegen fell back to `getByText('Order summarySubtotal€44.')`) | `summary` (shorthand above) | `04-…png` |
| 10 | Promotion code field | Cart | textbox "Promotion code" (label "Promotion code", placeholder "Enter code"). No data-testid seen (codegen used role) | `page.getByRole('textbox', { name: 'Promotion code' })` (codegen, for `fill`); alt. `page.getByLabel('Promotion code')` | `04-…png` |
| 11 | Apply button | Cart | button "Apply"; `data-testid="apply-promo"` present | `page.getByTestId('apply-promo')` (codegen) or `summary.getByRole('button', { name: 'Apply' })` | `04-…`, `05-…png` |
| 12 | **Applied code display** | Cart, inside Order summary under "Promotion code" | paragraph with text "Applied:" + strong "WELCOME10" + button "Remove". Visible text: "Applied: WELCOME10" (paragraph text content incl. button: "Applied: WELCOME10Remove"). No data-testid | Paragraph: `summary.getByRole('paragraph').filter({ hasText: 'Applied:' })`. Code: `summary.getByText('WELCOME10', { exact: true })` (codegen `page.getByText('WELCOME10', { exact: true })`, unique: the status message contains WELCOME10 but does not match `exact`). Absent after removal: `expect(summary.getByText('Applied:')).toHaveCount(0)` and `expect(summary.getByText('WELCOME10', { exact: true })).toHaveCount(0)` | `05-cart-after-apply-welcome10-40.49.png`; `06-…png` (absent) |
| 13 | **Remove button of the applied code** | Cart, inside the "Applied:" paragraph in Order summary | button "Remove". No data-testid | `summary.getByRole('paragraph').filter({ hasText: 'Applied:' }).getByRole('button', { name: 'Remove' })`. Codegen: `page.getByRole('complementary').getByRole('button', { name: 'Remove' })`. Cannot match the cart-line Remove: cart lines are in region "Cart items", outside the complementary. Do NOT use bare `page.getByRole('button', { name: 'Remove' })` (2 matches while a code is applied) | `05-…png` |
| 14a | **Discount row** (label) | Cart, Order summary between the Promotion code block and "Total before shipping" | generic "Discount" + strong value. Only present while a code is applied. No data-testid on row or value (codegen fell back to `getByText('Discount-€')` for the row and `getByText('-€')` for the value) | Present: `expect(summary.getByText('Discount', { exact: true })).toHaveCount(1)`. Absent (steps 1 and 3): `expect(summary.getByText('Discount', { exact: true })).toHaveCount(0)`. Row text: `expect(summary.getByText(/^Discount/)).toHaveText('Discount-€4.50')` (proposed) | `05-…png`; `04-…`, `06-…png` (absent) |
| 14b | **Discount value** | Cart, Order summary | strong, text exactly **"-€4.50"** (leading minus sign) | `summary.getByText('-€4.50', { exact: true })` → `toBeVisible()`. See O-S04-1 for the sign | `05-…png` |
| 14c | **Discount after removal** | Cart | Row **absent** (no "Discount" label, no "€0.00") | count 0 as in 14a | `06-cart-after-code-removed-44.99.png` |
| 15 | **Full Order summary text** before Apply / after Apply / after removal | Cart | See section 2.3 (quoted) | Exact-set check (proposed): `summary.getByText(/^-?€\d+\.\d{2}$/)` → count 2 before Apply, 3 after Apply, 2 after removal | `04-…`, `05-…`, `06-…png` |
| 16 | **Message after Apply** | Cart, Order summary, directly below the Promotion code input/Apply | status (live region): **"WELCOME10 applied: 10% off your order."** No data-testid (codegen `getByText('WELCOME10 applied: 10% off')`) | `summary.getByRole('status')` → `toHaveText('WELCOME10 applied: 10% off your order.')` | `05-…png` |
| 17 | **Message after code removal** | Cart, same status element, same place | status: **"WELCOME10 removed. Your undiscounted total has been restored."** | `summary.getByRole('status')` → `toHaveText('WELCOME10 removed. Your undiscounted total has been restored.')` | `06-…png` |
| 18 | Empty `alert` element | Cart (whole page) | alert, no text seen in this session | Do not use `getByRole('alert')` as a message locator; it is always present and empty | snapshot |

Messages asserted by S-04 (per 01-analysis): none. Messages seen are recorded above (rows 16, 17) for use as wait signals only.

### 2.3 Order summary text, quoted exactly (accessibility snapshot, DOM order; for the D-26 check)

**Before Apply** (1 Luma, no code) — `evidence/04-cart-before-apply-44.99.png`
```
heading "Order summary"
"Subtotal"               strong "€44.99"
"Promotion code"         textbox "Promotion code" (placeholder "Enter code")   button "Apply"
"Total before shipping"  strong "€44.99"
paragraph "Shipping and tax are calculated at checkout."
link "Proceed to checkout"
```
Money amounts: €44.99, €44.99 (2). No "Discount" row. No status element. No "Shipping" or "Tax" row.

**After Apply WELCOME10** — `evidence/05-cart-after-apply-welcome10-40.49.png`
```
heading "Order summary"
"Subtotal"               strong "€44.99"
"Promotion code"
  paragraph: "Applied:"  strong "WELCOME10"  button "Remove"
  textbox "Promotion code" (empty, placeholder "Enter code")   button "Apply"
  status "WELCOME10 applied: 10% off your order."
"Discount"               strong "-€4.50"
"Total before shipping"  strong "€40.49"
paragraph "Shipping and tax are calculated at checkout."
link "Proceed to checkout"
```
Money amounts: €44.99, -€4.50, €40.49 (3). No "Shipping" or "Tax" row label, no shipping or tax amount. The only "shipping"/"tax" words are "Total before shipping" and the note.

**After removing the code** — `evidence/06-cart-after-code-removed-44.99.png`
```
heading "Order summary"
"Subtotal"               strong "€44.99"
"Promotion code"
  textbox "Promotion code" (placeholder "Enter code")   button "Apply"
  status "WELCOME10 removed. Your undiscounted total has been restored."
"Total before shipping"  strong "€44.99"
paragraph "Shipping and tax are calculated at checkout."
link "Proceed to checkout"
```
Money amounts: €44.99, €44.99 (2). "Applied:" paragraph and "Discount" row gone (not €0.00).

Cart items region in all three states: one article (Luma), unit price "€44.99", Quantity "1", button "Remove"; nothing else changed.

## 3. Update signals

| Action | How it is committed | Visible signal that the update is finished |
|---|---|---|
| Add 1 Luma (product page) | Click "Add to cart" (quantity default 1) | Status "Luma Smart Bulb Starter Kit was added to your cart." and header "Cart (1)" (as S-01) |
| Open cart | Click header "Cart (1)" | URL `/cart`; region "Cart items" with the Luma article; `cart-total` "€44.99" |
| Apply WELCOME10 | `fill('WELCOME10')` in textbox "Promotion code", then click "Apply" (no Enter key tried). The field is cleared after Apply. No spinner seen; page updated immediately (same URL, no reload) | All appear together: status text "WELCOME10 applied: 10% off your order."; "Applied:" paragraph with "WELCOME10"; "Discount" row "-€4.50"; `cart-total` changes €44.99 → "€40.49". Proposed wait: `await expect(summary.getByRole('status')).toHaveText('WELCOME10 applied: 10% off your order.')` then the value assertions (or wait directly on `expect(page.getByTestId('cart-total')).toHaveText('€40.49')`) |
| Remove the code | Click the "Remove" button in the "Applied:" paragraph (no confirmation dialog) | Status text changes to "WELCOME10 removed. Your undiscounted total has been restored."; "Applied:" paragraph and "Discount" row disappear; `cart-total` back to "€44.99". Proposed wait: `await expect(summary.getByRole('status')).toHaveText('WELCOME10 removed. Your undiscounted total has been restored.')`, then `toHaveCount(0)` checks. Note: the status element stays in the DOM with the new text; do not wait for it to disappear |
| Remove the Luma line (cleanup) | Click the line's "Remove" | Heading "Your cart is empty."; header "Cart (0)"; "Checkout" header link gone |

## 4. Observations (differences from TD section 3, DEC or expected results)

| ID | Observation | Relevant source | Evidence |
|---|---|---|---|
| O-S04-1 | The Discount value is displayed with a leading minus: **"-€4.50"** (rendered as "-€4.50"; the character looked like a hyphen-minus in the snapshot and codegen `getByText('-€')`, but the exact code point could not be confirmed without page scripting). TD S-04 and 01-analysis give the discount as "€4.50". The amount matches; only the sign/format differs. Expected result not changed; the Automation Engineer should match the displayed form (e.g. exact "-€4.50", or a regex that tolerates hyphen-minus or U+2212 such as `/^[-−]€4\.50$/`) and the note-B money regex must allow the sign | TD S-04 exp. 2; 01-analysis row "Discount amount" | `05-…png`; snapshot `strong "-€4.50"` |
| O-S04-2 | A status message is shown after Apply ("WELCOME10 applied: 10% off your order.") and after removal ("WELCOME10 removed. Your undiscounted total has been restored."). No source requires them (01-analysis: not asserted). The status element persists after removal with the new text | 01-analysis section 2 "Not asserted"; DEC D-23 | `05-…`, `06-…png` |
| O-S04-3 | After removal the Discount row is **absent** (no "€0.00" row), consistent with the no-code state (O-S01-2). Confirms 01-analysis note A option "absent" | 01-analysis note A; O-S01-2 | `06-…png` |
| O-S04-4 | While a code is applied, the Promotion code field (emptied) and "Apply" stay visible next to "Applied: WELCOME10". Not tested what a second Apply does (not in scope) | TD section 3 "Cart" | `05-…png` |
| O-S04-5 | No data-testid on the applied-code text, the code's Remove button, the Discount row/value, the status message or the Order summary region. data-testids present: `apply-promo`, `cart-total`, `cart-subtotal`, `cart-item-<slug>`, `header-cart`, `add-to-cart`. None containing "shipping", "tax" or "discount" was seen (note B point 4 has nothing to check against beyond `cart-total`) | 01-analysis note B point 4 | codegen output |

No observation changes an expected value. The values seen (€44.99 / -€4.50 / €40.49 / €44.99) agree with the 01-analysis recalculation; the explorer does not judge pass/fail.

## 5. Cleanup

Code removed via its own "Remove" before the Luma line was removed (B-05 avoided). Final state: `/cart` shows "Your cart is empty.", header "Cart (0)", no code applied (`evidence/07-cart-empty-cleanup.png`). No sign-in, no admin, no checkout page opened, no other promotion code used.

## 6. Note for the Automation Engineer

- Scope every promotion locator to `summary` (complementary with heading "Order summary"); the code's Remove is then unambiguous.
- Discount value: assert the displayed "-€4.50" (O-S04-1); absence via `summary.getByText('Discount', { exact: true })` count 0.
- Wait on the status text or on `cart-total`; no fixed waits needed.

Proposed status: keep **Ready** (all controls exist and have stable locators).

Result: GO
