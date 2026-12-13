# S-01 UI Discovery handoff

| | |
|---|---|
| Role | UI Explorer (step 2 of 5) |
| Scenario | S-01 Cart item count and subtotal follow adds, quantity changes and removals |
| Input | `automation/handoffs/S-01/01-analysis.md` (Result: GO) |
| Date / time | 2026-12-13, about 12:28 to 12:29 UTC (taken from the Playwright MCP snapshot timestamps) |
| Browser / user | Chromium (Playwright MCP), guest, not signed in |
| Base URL | `https://nexacart.automationaid.eu/` [DEC D-16] |

Evidence folder: `automation/handoffs/S-01/evidence/`.

## 1. Environment checks

| Check | Result | Evidence |
|---|---|---|
| `/health` | Responds: `{"status":"ok","service":"nexacart","environment":"production"}` | snapshot only (plain JSON text) |
| Home page | Loads; header shows "Cart (0)" as a guest | `evidence/01-home-cart0.png` |
| Catalogue baseline (TTD "Catalogue baseline after reset") | "6 products found". Prices and stock match TTD: EchoWave Noise Cancelling Headphones €179.99, 8 in stock; Halo Mini Smart Speaker €59.99, 24 in stock; KeyPro Mechanical Keyboard €129.99, 18 in stock; Luma Smart Bulb Starter Kit €44.99, 12 in stock; Orbit 5G Smartphone €499.99, 5 in stock; Vector Wireless Controller €69.99, Out of stock | `evidence/02-catalogue-baseline.png` |
| Stock differences | None seen | same |
| Console | One error only: 404 on `/favicon.ico` (not related to S-01) | console log |

S-01 needs 2 Halo (24 in stock) and 1 Luma (12 in stock): precondition met.

## 2. Locator table

All locators were produced by Playwright MCP's own codegen when the element was clicked or hovered, or read from the accessibility snapshot. `data-testid` values below are **present** on the page (seen in the codegen output); role-based alternatives are given first where they are unique.

| # | Control or message | Page | Role and name (or label) | Proposed locator | Evidence |
|---|---|---|---|---|---|
| 1 | Header cart link with item count | Header (all pages) | link "Cart (n)", e.g. "Cart (0)", "Cart (1)" | `page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: /^Cart \(\d+\)$/ })`; assert with `toHaveText('Cart (2)')` or `toHaveAccessibleName('Cart (2)')`. `data-testid="header-cart"` is present: `page.getByTestId('header-cart')` | `01-home-cart0.png`, `04-…-cart1.png`, `05-…-cart2.png`, `07-…-cart3…png`, `08-…-cart2…png` |
| 2 | Header "Checkout" link (not used by S-01; appears once the cart has items) | Header | link "Checkout" | Not to be used [DEC D-25]; listed only because it appears after the first add | `04-product-halo-after-add-cart1.png` |
| 3 | Shop navigation (route to catalogue) | Header | link "Shop" (URL `/products`) | `page.getByRole('link', { name: 'Shop' })` | snapshot |
| 4 | Product card (catalogue) | Catalogue `/products` | article containing heading level 2 with link "<product name>", price (strong) and stock text | `page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Halo Mini Smart Speaker' }) })` | `02-catalogue-baseline.png` |
| 5 | **Way to open a product page** (was "not seen") | Catalogue → Product page | Each card has two links to the product page: the image link "View <product name>" and the heading link "<product name>". URL slugs: `/products/halo-mini-smart-speaker`, `/products/luma-smart-bulb-starter-kit` | `page.getByRole('link', { name: 'Halo Mini Smart Speaker', exact: true }).click()` (heading link; `exact: true` needed because "View Halo Mini Smart Speaker" also matches otherwise). Alternative: `page.getByRole('link', { name: 'View Halo Mini Smart Speaker' })` | `02-catalogue-baseline.png`; product page `03-product-halo-before-add.png` |
| 6 | Product page heading (confirms the right page is open) | Product page | heading level 1 "Halo Mini Smart Speaker" / "Luma Smart Bulb Starter Kit" | `page.getByRole('heading', { level: 1, name: 'Halo Mini Smart Speaker' })` | `03-product-halo-before-add.png` |
| 7 | "Quantity" number field (default value "1") | Product page | spinbutton "Quantity" | `page.getByRole('spinbutton', { name: 'Quantity' })` (or `page.getByLabel('Quantity')`); unique on the product page | `03-product-halo-before-add.png` |
| 8 | "Add to cart" button | Product page | button "Add to cart" | `page.getByRole('button', { name: 'Add to cart' })`. `data-testid="add-to-cart"` is present: `page.getByTestId('add-to-cart')` | `04-product-halo-after-add-cart1.png` |
| 9 | **Feedback after "Add to cart"** (was "not seen") | Product page | Stays on the product page (URL unchanged). A status element appears below the form with the exact text **"Halo Mini Smart Speaker was added to your cart."** (for Luma: **"Luma Smart Bulb Starter Kit was added to your cart."**). Header changes to "Cart (1)" / "Cart (2)" and a "Checkout" link appears | `page.getByRole('status').filter({ hasText: 'was added to your cart' })`, or `page.getByRole('status')` with `toHaveText('Halo Mini Smart Speaker was added to your cart.')`. Not asserted in S-01 (01-analysis control 10); usable as a wait signal | `04-product-halo-after-add-cart1.png`, `05-product-luma-after-add-cart2.png` |
| 10 | "← Back to products" link (route back to catalogue) | Product page | link "← Back to products" | `page.getByRole('link', { name: '← Back to products' })` (or header "Shop") | snapshot |
| 11 | Cart items region | Cart `/cart` | region "Cart items" | `page.getByRole('region', { name: 'Cart items' })` | `06-cart-step2-subtotal-104.98.png` |
| 12 | **Cart line, scoped by product name** (was "not seen") | Cart | article (no accessible name) inside region "Cart items"; contains brand paragraph ("Halo"), heading level 2 with link "Halo Mini Smart Speaker", unit price (strong, "€59.99"), spinbutton "Quantity", button "Remove". `data-testid="cart-item-<slug>"` is present, e.g. `cart-item-halo-mini-smart-speaker`, `cart-item-luma-smart-bulb-starter-kit` | Proposed (role-based): `const line = (name) => page.getByRole('region', { name: 'Cart items' }).getByRole('article').filter({ has: page.getByRole('heading', { name, exact: true }) })`. Alternative: `page.getByTestId('cart-item-halo-mini-smart-speaker')` | `06-cart-step2-subtotal-104.98.png` |
| 13 | Product name on a cart line | Cart | heading level 2 containing link "<product name>" | `line.getByRole('heading', { name: 'Halo Mini Smart Speaker' })`. Line-gone assertion (step 4): `await expect(page.getByRole('region', { name: 'Cart items' }).getByRole('heading', { name: 'Luma Smart Bulb Starter Kit' })).toHaveCount(0)` (or `expect(page.getByTestId('cart-item-luma-smart-bulb-starter-kit')).toHaveCount(0)`) | `06-…png`, `08-cart-step4-luma-removed-cart2-119.98.png` |
| 14 | Cart line "Quantity" number field | Cart | spinbutton "Quantity" (one per line; not unique on the page) | `line('Halo Mini Smart Speaker').getByRole('spinbutton', { name: 'Quantity' })` (codegen: `page.getByTestId('cart-item-halo-mini-smart-speaker').getByRole('spinbutton', { name: 'Quantity' })`) | `07-cart-step3-halo-qty2-cart3-164.97.png` |
| 15 | Cart line "Remove" button | Cart | button "Remove" (one per line; not unique on the page) | `line('Luma Smart Bulb Starter Kit').getByRole('button', { name: 'Remove' })` (codegen: `page.getByTestId('cart-item-luma-smart-bulb-starter-kit').getByRole('button', { name: 'Remove' })`) | `08-cart-step4-luma-removed-cart2-119.98.png` |
| 16 | "Subtotal" value in the order summary | Cart | complementary (no accessible name) with heading "Order summary"; row text "Subtotal" + strong value "€104.98". No label association between "Subtotal" and the value. `data-testid="cart-subtotal"` is present on the value | `page.getByTestId('cart-subtotal')` with `toHaveText('€104.98')`. Role-only alternative is weaker: `page.getByRole('complementary').filter({ has: page.getByRole('heading', { name: 'Order summary' }) })` + `toContainText('Subtotal€104.98')` (not recommended) | `06-…-104.98.png`, `07-…-164.97.png`, `08-…-119.98.png` |
| 17 | "Total before shipping" value (not asserted in S-01) | Cart | strong next to text "Total before shipping"; `data-testid="cart-total"` present | `page.getByTestId('cart-total')` (for information only; S-04 territory) | `06-…png` |
| 18 | Empty-cart state (used only for cleanup check) | Cart | heading level 1 "Your cart is empty."; paragraph "Browse the catalogue and add a product to get started."; link "Browse products" | `page.getByRole('heading', { name: 'Your cart is empty.' })` | `09-cart-empty-cleanup.png` |

Messages asserted by S-01: none. Messages seen (quoted exactly):
- Product page, status region below Quantity / Add to cart: "Halo Mini Smart Speaker was added to your cart." and "Luma Smart Bulb Starter Kit was added to your cart."
- Cart, after "Remove": no message is shown; the line disappears.
- Cart, after a quantity change: no message is shown.
- An empty `alert` element is present in the page at all times (live region, no text seen during this session).

## 3. Update signals

| Action | How it is committed | Visible signal that the update is finished |
|---|---|---|
| Open product page from catalogue | Click the heading link "<product name>" | URL `/products/<slug>` and heading level 1 "<product name>" visible |
| Add to cart (product page) | Click "Add to cart" (quantity field left at default "1") | Status text "<product name> was added to your cart." appears AND header link text changes to the new count ("Cart (1)", then "Cart (2)"). Wait with `await expect(headerCart).toHaveText('Cart (1)')` |
| Open cart | Click header "Cart (n)" link | URL `/cart`; region "Cart items" visible with one article per line |
| Change cart line quantity (step 3) | Per TD section 3: applied when you leave the field. Observed: after Playwright `fill('2')`, the header and subtotal already showed the new values while the field still had focus; pressing Tab afterwards changed nothing further (see O-S01-1) | Header link text "Cart (3)" and `cart-subtotal` "€164.97" (also "Total before shipping" €164.97). Proposed test sequence: `fill('2')`, then `press('Tab')` (or `blur`), then `await expect(headerCart).toHaveText('Cart (3)')` and `await expect(subtotal).toHaveText('€164.97')`. No spinner or message was seen |
| Remove a cart line (step 4) | Click the line's "Remove" button (no confirmation dialog) | The line's article is removed from region "Cart items"; header link text becomes "Cart (2)"; subtotal "€119.98". Wait with `await expect(lumaLine).toHaveCount(0)` plus the header and subtotal assertions |
| Remove last line (cleanup) | Click "Remove" | Heading "Your cart is empty." and header "Cart (0)"; "Checkout" header link disappears |

Values seen during the walk-through (for information; S-01 expected results come from TD/01-analysis): Cart (1) after step 1; Cart (2) and Subtotal €104.98 after step 2; Cart (3) and Subtotal €164.97 after step 3; Luma line gone, Cart (2), Subtotal €119.98 after step 4. The optional step-1 subtotal was not checked (not agreed).

## 4. Observations (differences from TD section 3 or expected results)

| ID | Observation | Relevant source | Evidence |
|---|---|---|---|
| O-S01-1 | Quantity commit timing: TD section 3 says a cart quantity change "is applied when you leave the field". In this session the header count ("Cart (3)") and Subtotal (€164.97) were already updated right after Playwright's `fill('2')`, while the field still had focus; the following Tab caused no further change. Whether the app reacts to the `input` event or to something else could not be told from the UI. Does not change any expected result; the test should still leave the field (Tab) to follow TD and then wait on the header/subtotal text | TD section 3 "Cart" | `07-cart-step3-halo-qty2-cart3-164.97.png`; snapshot after `fill` (field marked active, Subtotal €164.97, Cart (3)) |
| O-S01-2 | Order summary without a promotion code shows "Subtotal", "Promotion code" field + "Apply", "Total before shipping", the note and "Proceed to checkout", but **no "Discount" row**. TD section 3 lists "Discount" among the order summary controls; presumably it appears only when a code is applied (not checked; no code used). Not used by S-01 | TD section 3 "Cart" | `06-cart-step2-subtotal-104.98.png` |
| O-S01-3 | Cart lines show the **unit price** (e.g. €59.99 on the Halo line at quantity 2), not a line total. Not asserted by S-01 | TD section 3 (line contents not listed) | `07-cart-step3-halo-qty2-cart3-164.97.png` |
| O-S01-4 | Catalogue stock text did not change while a product was in the guest cart (Halo still "24 in stock" with 1 Halo in cart). Information only for B-06; stock is not asserted in S-01 | TA B-06 | snapshot of `/products` after step 1 |

No observation affects an asserted step of S-01.

## 5. Cleanup

Both lines were removed through the UI. Final state: `/cart` shows "Your cart is empty." and header "Cart (0)" (`evidence/09-cart-empty-cleanup.png`). No sign-in, no admin, no checkout page opened, no promotion code used.

## 6. Note for the Automation Engineer

- All three "not seen" controls are now confirmed (rows 5, 9, 12–13).
- Cart lines are scoped by product name via the article's heading (proposed role-based locator in row 12); `data-testid="cart-item-<slug>"` exists as a fallback. The Subtotal value has no accessible label, so `getByTestId('cart-subtotal')` is the proposed locator for it.
- Wait on header text and subtotal text with web-first assertions; no fixed waits are needed.

Proposed status: keep **Ready** (all controls exist and have stable locators).

Result: GO
