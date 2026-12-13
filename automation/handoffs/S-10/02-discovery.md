# S-10 UI Discovery handoff

| | |
|---|---|
| Role | UI Explorer (step 2 of 5) |
| Scenario | S-10 WELCOME10 discount with half a cent is rounded up |
| Input | `automation/handoffs/S-10/01-analysis.md` (Result: GO); locators reused from `automation/handoffs/S-01/02-discovery.md` and `automation/handoffs/S-04/02-discovery.md` |
| Date / time | 2026-12-13, about 12:56 UTC (from the Playwright MCP snapshot timestamps, 12:55:59 to 12:56:36 UTC) |
| Browser / user | Chromium (Playwright MCP), guest, not signed in |
| Base URL | `https://nexacart.automationaid.eu/` [DEC D-16] |
| Code used | `WELCOME10` only, typed exactly [TTD "Promotion codes"]; no other code tried |

Evidence folder: `automation/handoffs/S-10/evidence/`.

## 1. Environment checks

| Check | Result | Evidence |
|---|---|---|
| `/health` | Responds: `{"status":"ok","service":"nexacart","environment":"production"}` | snapshot only (plain JSON text) |
| Home page | Loads; header "Cart (0)" as a guest | `evidence/01-home-cart0.png` |
| Catalogue (TTD "Catalogue baseline after reset") | "6 products found". Names and prices match TTD. **Stock differs from TTD** (see O-S10-1): EchoWave Noise Cancelling Headphones €179.99, "108 in stock"; Halo Mini Smart Speaker €59.99, "124 in stock"; KeyPro Mechanical Keyboard €129.99, "118 in stock"; Luma Smart Bulb Starter Kit €44.99, "112 in stock"; Orbit 5G Smartphone €499.99, "105 in stock"; Vector Wireless Controller €69.99, "Out of stock" | `evidence/02-catalogue-stock-differs.png` (full page) |
| Stock differences | Every in-stock product shows TTD stock + 100 (8→108, 24→124, 18→118, 12→112, 5→105); Vector still "Out of stock". Not changed or restored by the explorer | same |
| Luma product page stock | "In stock — 112 available" | `evidence/03-product-luma-qty5-before-add.png` |
| Console | 0 errors, 0 warnings during this session | console log |

S-10 needs 5 Luma; 112 shown as available: precondition met (B-06 only as precondition, 01-analysis section 5).

## 2. Locator table

Locators come from Playwright MCP codegen (click/hover/type) or the accessibility snapshot.

Shorthand (from S-04, proposed): `const summary = page.getByRole('complementary').filter({ has: page.getByRole('heading', { name: 'Order summary' }) });`

### 2.1 Reused from S-01 / S-04 (re-confirmed briefly in this session)

| # | Control | Page | Role and name | Proposed locator | Evidence |
|---|---|---|---|---|---|
| R1 | Header cart link | Header | link "Cart (n)" in navigation "Main navigation"; seen "Cart (0)", "Cart (5)", "Cart (0)" | `page.getByTestId('header-cart')` (codegen on click) | `01-…`, `04-…`, `08-…png` |
| R2 | Shop link / Luma heading link | Header / Catalogue | link "Shop"; link "Luma Smart Bulb Starter Kit" → `/products/luma-smart-bulb-starter-kit` | `page.getByRole('link', { name: 'Shop' })`; `page.getByRole('link', { name: 'Luma Smart Bulb Starter Kit', exact: true })` (codegen) | `02-…png` |
| R3 | Product heading | Product page | heading level 1 "Luma Smart Bulb Starter Kit" | `page.getByRole('heading', { level: 1, name: 'Luma Smart Bulb Starter Kit' })` | `03-…png` |
| R4 | Add to cart | Product page | button "Add to cart" | `page.getByTestId('add-to-cart')` (codegen) | `04-…png` |
| R5 | Luma cart line and its Remove | Cart | article in region "Cart items"; button "Remove" | `page.getByTestId('cart-item-luma-smart-bulb-starter-kit')` / `.getByRole('button', { name: 'Remove' })` (S-01/S-04). Note: in this session codegen produced a bare `page.getByRole('button', { name: 'Remove' })` because the code had already been removed (only one Remove on the page); keep the scoped form | `05-…`, `08-…png` |
| R6 | Subtotal value | Cart | strong next to "Subtotal" | `page.getByTestId('cart-subtotal')` | `05-…`, `06-…`, `07-…png` |
| R7 | Total before shipping value | Cart | strong next to "Total before shipping" | `page.getByTestId('cart-total')` (confirmed by codegen on hover; it is the element showing "€202.46" after Apply) | `05-…`, `06-…`, `07-…png` |
| R8 | Promotion code field | Cart | textbox "Promotion code" (placeholder "Enter code") | `page.getByRole('textbox', { name: 'Promotion code' })` (codegen, fill) | `05-…png` |
| R9 | Apply | Cart | button "Apply" | `page.getByTestId('apply-promo')` (codegen) | `06-…png` |
| R10 | Applied code + its Remove | Cart, Order summary | paragraph "Applied:" + strong "WELCOME10" + button "Remove" | `summary.getByRole('paragraph').filter({ hasText: 'Applied:' })` and `.getByRole('button', { name: 'Remove' })` (codegen: `page.getByRole('complementary').getByRole('button', { name: 'Remove' })`) | `06-…png` |
| R11 | Discount value | Cart, Order summary | strong "-€22.50" next to "Discount"; no data-testid (codegen fell back to `page.getByText('-€')`) | `summary.getByText('-€22.50', { exact: true })` or regex per 01-analysis note A `/^[-−]€22\.50$/` | `06-…png` |
| R12 | Status after Apply / after code removal | Cart, Order summary | status | `summary.getByRole('status')` | `06-…`, `07-…png` |
| R13 | Empty cart state | Cart | heading level 1 "Your cart is empty." | `page.getByRole('heading', { name: 'Your cart is empty.' })` | `08-…png` |

### 2.2 S-10 items that were "not seen" (01-analysis controls 5 and 6)

| # | Control or message | Page | Role and name (or label) | Proposed locator | Evidence |
|---|---|---|---|---|---|
| 5a | **Quantity field accepts 5** | Product page | spinbutton "Quantity", default "1". After `fill('5')` the snapshot shows `spinbutton "Quantity" [active]: "5"`; value kept as "5" after clicking Add to cart. The accessibility snapshot exposes **no min, max or step attributes** (only role, name and value); the attributes could not be read further without page scripting, which the role forbids. No validation message appeared | `page.getByRole('spinbutton', { name: 'Quantity' })` with `fill('5')` (codegen); `toHaveValue('5')` | `03-product-luma-qty5-before-add.png` |
| 5b | **One "Add to cart" adds 5 units** | Product page → Cart | One click on "Add to cart" with Quantity "5": header "Cart (0)" → **"Cart (5)"**; cart has **one** article in region "Cart items" (Luma), its spinbutton "Quantity" shows **"5"**, unit price "€44.99" (O-S01-3); Subtotal **"€224.95"** | Line: `page.getByTestId('cart-item-luma-smart-bulb-starter-kit')` → `toHaveCount(1)`; `line.getByRole('spinbutton', { name: 'Quantity' })` → `toHaveValue('5')`; `page.getByRole('region', { name: 'Cart items' }).getByRole('article')` → `toHaveCount(1)`; `page.getByTestId('cart-subtotal')` → `toHaveText('€224.95')` | `04-product-luma-after-add-cart5.png`, `05-cart-luma-qty5-subtotal-224.95.png` |
| 6 | **Feedback after adding 5** | Product page, status element below Quantity / Add to cart | status, exact text **"Luma Smart Bulb Starter Kit was added to your cart."** (identical to the quantity-1 text in S-01/S-04; the quantity is not mentioned). At the same time header becomes "Cart (5)" and a header "Checkout" link appears (not to be used, DEC D-25). URL unchanged | `page.getByRole('status')` → `toHaveText('Luma Smart Bulb Starter Kit was added to your cart.')`; better wait signal: `expect(page.getByTestId('header-cart')).toHaveText('Cart (5)')` | `04-product-luma-after-add-cart5.png` |

### 2.3 Order summary text, quoted exactly (accessibility snapshot, DOM order)

**After adding 5 Luma, before Apply** — `evidence/05-cart-luma-qty5-subtotal-224.95.png`
```
heading "Order summary"
"Subtotal"               strong "€224.95"
"Promotion code"         textbox "Promotion code" (placeholder "Enter code")   button "Apply"
"Total before shipping"  strong "€224.95"
paragraph "Shipping and tax are calculated at checkout."
link "Proceed to checkout"
```

**After Apply WELCOME10** — `evidence/06-cart-after-apply-welcome10-total-202.46.png`
```
heading "Order summary"
"Subtotal"               strong "€224.95"
"Promotion code"
  paragraph: "Applied:"  strong "WELCOME10"  button "Remove"
  textbox "Promotion code" (empty, placeholder "Enter code")   button "Apply"
  status "WELCOME10 applied: 10% off your order."
"Discount"               strong "-€22.50"
"Total before shipping"  strong "€202.46"
paragraph "Shipping and tax are calculated at checkout."
link "Proceed to checkout"
```

Shown versus 01-analysis expectation (recorded, not judged): Subtotal shown "€224.95" (expected €224.95); Discount shown "-€22.50" (expected €22.50, displayed form "-€22.50"); **Total before shipping shown "€202.46" (expected €202.45)**. See O-S10-2.

**After removing the code** — `evidence/07-cart-after-code-removed-224.95.png`
```
heading "Order summary"
"Subtotal"               strong "€224.95"
"Promotion code"
  textbox "Promotion code" (placeholder "Enter code")   button "Apply"
  status "WELCOME10 removed. Your undiscounted total has been restored."
"Total before shipping"  strong "€224.95"
paragraph "Shipping and tax are calculated at checkout."
link "Proceed to checkout"
```

Messages seen (quoted exactly; none asserted by S-10):
- Product page, status below the form: "Luma Smart Bulb Starter Kit was added to your cart."
- Cart, Order summary status after Apply: "WELCOME10 applied: 10% off your order."
- Cart, Order summary status after code removal: "WELCOME10 removed. Your undiscounted total has been restored."
- Cart, after removing the line: no message; empty-cart heading "Your cart is empty."

## 3. Update signals

| Action | How it is committed | Visible signal that the update is finished |
|---|---|---|
| Set Quantity 5 (product page) | `getByRole('spinbutton', { name: 'Quantity' }).fill('5')`; no Tab or Enter needed. Value is read when "Add to cart" is clicked (no change in header or page before the click) | Field `toHaveValue('5')` |
| Add to cart with 5 | Click "Add to cart" once | Status "Luma Smart Bulb Starter Kit was added to your cart." AND header "Cart (5)" (appear together). Proposed wait: `await expect(page.getByTestId('header-cart')).toHaveText('Cart (5)')` (the status text is the same as for 1 unit, so it does not prove the quantity) |
| Open cart | Click header "Cart (5)" | URL `/cart`; one Luma article; `cart-subtotal` "€224.95" |
| Apply WELCOME10 | `fill('WELCOME10')` in textbox "Promotion code", click "Apply"; field is cleared afterwards; no reload, no spinner | Together: status "WELCOME10 applied: 10% off your order."; "Applied:" paragraph with "WELCOME10"; Discount row "-€22.50"; `cart-total` changes "€224.95" → "€202.46". Proposed wait: `await expect(summary.getByRole('status')).toHaveText('WELCOME10 applied: 10% off your order.')`, then the value assertions. Do NOT wait on `cart-total` reaching the expected €202.45 as the "update finished" signal: with the value seen it would only time out; wait on the status text, then assert |
| Remove the code (cleanup) | Click Remove in the "Applied:" paragraph | Status "WELCOME10 removed. Your undiscounted total has been restored."; Discount row and "Applied:" gone; `cart-total` "€224.95" |
| Remove the Luma line (cleanup) | Click the line's Remove | Heading "Your cart is empty."; header "Cart (0)"; header "Checkout" link gone |

## 4. Observations (differences from TD, DEC or expected results)

| ID | Observation | Relevant source | Evidence |
|---|---|---|---|
| O-S10-1 | **Stock differs from the TTD baseline**: each in-stock product shows TTD stock + 100 (EchoWave 108, Halo 124, KeyPro 118, Luma 112, Orbit 105); Vector "Out of stock" as in TTD. S-01 and S-04 discovery (about 12:28 and 12:44 UTC the same day) saw the TTD values (Luma 12). Cause not known from the UI (possibly an instructor-side change; assumption). Not restored. Does not block S-10 (5 of 112 Luma) but affects any scenario that asserts or depends on stock numbers (e.g. B-06, quantity-limit scenarios) | TTD "Catalogue baseline after reset"; TA B-06 | `02-catalogue-stock-differs.png`; `03-…png` ("In stock — 112 available") |
| O-S10-2 | **Total before shipping after WELCOME10 shows "€202.46"**, while 01-analysis / TD S-10 expect €202.45 (22495 − 2250 = 20245 cents) [DEC D-02, D-03, D-04, D-27]. Subtotal "€224.95" and Discount "-€22.50" are shown as expected. The displayed total is not equal to displayed Subtotal minus displayed Discount (224.95 − 22.50 = 202.45). The value is consistent with subtracting an unrounded discount of 2249.5 cents and rounding the result half up (20245.5 → 20246) — an assumption, not verified. The explorer does not judge pass/fail and does not change the expected result (CLAUDE.md 4.1, 4.5); with the current application a test asserting €202.45 is expected to fail on the total, which the Execution Agent should classify (candidate product defect against DEC D-04/D-27) | TD S-10 exp. 2; 01-analysis section 2; DEC D-03, D-04, D-27 | `06-cart-after-apply-welcome10-total-202.46.png`; snapshot `strong "€202.46"` on `cart-total` (codegen hover `getByTestId('cart-total')`) |
| O-S10-3 | The Quantity spinbutton's min/max/step attributes are not visible in the accessibility snapshot; not readable without page scripting (forbidden). The value 5 was accepted without any message | 01-analysis section 7 note 1 | `03-…png` |
| O-S10-4 | The add-to-cart status text does not include the quantity ("Luma Smart Bulb Starter Kit was added to your cart." for 5 units, same as for 1). Use the header count "Cart (5)" as the quantity-aware wait signal. Not asserted | 01-analysis control 6 | `04-…png` |

## 5. Cleanup

Code removed with its own "Remove" first (B-05 avoided), then the Luma line removed. Final state: `/cart` shows "Your cart is empty.", header "Cart (0)", no code applied (`evidence/08-cart-empty-cleanup.png`). No sign-in, no admin, no checkout page opened, no other promotion code used. Stock data not changed.

## 6. Note for the Automation Engineer

- The two not-seen items are confirmed: `fill('5')` on the product page Quantity, one click on Add to cart gives one Luma line with quantity 5 and header "Cart (5)".
- Wait after Add to cart on `header-cart` "Cart (5)"; wait after Apply on the status text "WELCOME10 applied: 10% off your order.", then assert subtotal, discount and total. Keep the expected total €202.45 (O-S10-2); do not adapt it to the €202.46 seen.
- Cleanup: remove the code via the "Applied:" paragraph's Remove, then the line via `cart-item-luma-smart-bulb-starter-kit` Remove.

Proposed status: keep **Ready** (all controls exist and have stable locators). O-S10-2 is a likely product defect for the Execution Agent and Reporter to classify, not a reason to stop discovery; O-S10-1 should be raised with the Orchestrator/instructor as an environment difference.

Result: GO
