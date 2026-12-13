# S-10 Test Analysis handoff

| | |
|---|---|
| Role | Test Analyst (step 1 of 5) |
| Scenario | S-10 WELCOME10 discount with half a cent is rounded up [TD section 4, section 5 S-10] |
| Suite / type / technique / priority | Regression / Boundary / Boundary value analysis (rounding at half a cent) / High [TD S-10] |
| Conditions | C-32 [TA] |
| Backlog status at start | **Ready** [`automation/AUTOMATION-BACKLOG.md` section 2, row S-10: "Guest, stateless; 5 of 12 Luma Smart Bulb Starter Kit"] |
| Date | 2026-12-13 |

## 1. Sources read (2026-12-13)

| Tag | File | Parts used |
|---|---|---|
| — | `CLAUDE.md` | Sections 1–5 |
| — | `.claude/agents/test-analyst.md` | Role, checks, output format |
| TD | `artifacts/refined/test-design-cart.md` | Section 2, section 3 ("Header", "Product page", "Cart"), section 3.1 (O-01 to O-04), section 4, S-10 (also S-04, S-11 for comparison), section 6 |
| TA | `artifacts/refined/test-analysis.md` | C-32 (and C-33 for comparison); B-01 to B-15 |
| DEC | `requirements/DECISIONS.md` | D-02, D-03, D-04, D-07, D-09, D-12, D-13, D-16, D-18, D-25, D-26, D-27, D-28; footer |
| PRD | `../ai-powered-testing-course-main/docs/requirements/PRODUCT-REQUIREMENTS.md` | US-03 AC3, AC4; US-07 AC1, AC3, AC6; US-08 AC1–AC5 |
| TTD | `../ai-powered-testing-course-main/docs/requirements/TRAINING-TEST-DATA.md` | "Important", "Promotion codes", "Catalogue baseline after reset", "Shared-environment rules" |
| TEC | `../ai-powered-testing-course-main/docs/requirements/TRAINING-EXECUTION-CONTRACT.md` | Working rules 1–3, 5; "Automation consequence" |
| — | `automation/handoffs/S-01/02-discovery.md` | Rows 1, 5–9, 12, 16–18; update signals; O-S01-1 to O-S01-4 (browser evidence 2026-12-13 ~12:28–12:29 UTC, guest, Chromium) |
| — | `automation/handoffs/S-04/02-discovery.md` | Rows R1–R8, 9–18; section 2.3; update signals; O-S04-1 to O-S04-5 (browser evidence 2026-12-13 ~12:44–12:45 UTC, guest, Chromium) |
| — | `automation/handoffs/S-04/01-analysis.md` | Format and precedent (precondition assertion, notes A/B) |
| — | `automation/AUTOMATION-BACKLOG.md`, `automation/AUTOMATION-RUN-LOG.md` | Status of S-10; log entry format |

All source files were present and readable.

## 2. Assertion table

Money recalculated independently in integer cents from the TTD price: Luma Smart Bulb Starter Kit = 4499 cents [TTD "Catalogue baseline after reset"].

- Subtotal = sum of price × quantity [PRD US-07 AC1, AC6]: 5 × 4499 = **22495 cents = €224.95**.
- WELCOME10 = 10% of the whole item subtotal, calculated once with exact values, only the result rounded half up to the cent [DEC D-02, D-03, D-27]: 22495 × 10 / 100 = 2249.5 cents → half up → **2250 cents = €22.50** (not 2249 = €22.49).
- Cart total = subtotal − discount, never below €0; shipping and tax at checkout [DEC D-04]: 22495 − 2250 = **20245 cents = €202.45** (≥ 0, floor not reached; cap D-07 not reached since 2250 ≤ 22495).

| Step | What to assert | Expected value | Recalculation (cents) | TD value | Match | Source |
|---|---|---|---|---|---|---|
| Pre | Guest; header item count (empty cart) | "Cart (0)" | — | Guest; empty cart | Yes | TD S-10 preconditions; DEC D-13 (same precondition check as S-04) |
| 1 | Cart subtotal after adding 5 Luma Smart Bulb Starter Kit | €224.95 | 5 × 4499 = 22495 | €224.95 | Yes | TD S-10 exp. 1; PRD US-07 AC1, AC6; TTD catalogue; TA C-32 |
| 2 | Discount amount after applying WELCOME10 | €22.50 (displayed form "-€22.50", see note A) | 22495 × 10 / 100 = 2249.5 → half up → 2250 | €22.50 (not €22.49) | Yes | TD S-10 exp. 2; DEC D-02, D-03, D-27; PRD US-08 AC2; TA C-32 |
| 2 | Cart total ("Total before shipping") | €202.45 | 22495 − 2250 = 20245 | €202.45 | Yes | TD S-10 exp. 2; DEC D-04; PRD US-08 AC2; TA C-32 |

**Summary:** 4 assertions (1 precondition + 3 step assertions). 3 money values (22495, 2250, 20245) recalculated in cents; all match TD and TA C-32. The rounding case 2249.5 → 2250 (half up) matches TD €22.50. No mismatch.

Not asserted (not in TD S-10 expected results; proposed only, add if the Orchestrator agrees):
- Header count "Cart (5)" after step 1 (DEC D-13 would give 5). Usable as a wait signal after Add to cart.
- Cart line quantity "5" and cart line unit price €44.99 (O-S01-3).
- Subtotal unchanged (€224.95) after Apply (PRD US-07 AC6), and "Applied: WELCOME10" shown (PRD US-08 AC2). Both are S-04's subject; usable as wait signals.
- No shipping/tax amount in the cart (DEC D-26). Not in TD S-10, so D-26 and B-01 are not touched.
- Any message after Add to cart or Apply (no source requires one).
- SAVE20 is not involved. The €224.95 subtotal would meet the SAVE20 €200 minimum [DEC D-01, D-08], but S-10 applies only WELCOME10 and no second code, so D-01, D-08, D-09 and D-24 are not exercised.

**Note A: discount display sign.** The cart shows the discount with a leading minus, "-€4.50" in S-04 [O-S04-1; S-04 02-discovery row 14b]. The expected value stays €22.50; matching the displayed form "-€22.50" (e.g. `/^[-−]€22\.50$/`) is presentation only, as in S-04. A displayed "-€22.49" must fail.

**Note B: what S-10 does and does not discriminate (information, not a stop).** With this data:
- Half up on the whole subtotal gives 2250 (€22.50); truncation / half down gives 2249 (€22.49). S-10 discriminates these, which is the point of C-32 [TD S-10 "not €22.49"].
- Half-to-even on the whole subtotal also gives 2250 (2250 is even), and per-unit rounding gives 5 × round(449.9) = 5 × 450 = 2250. So S-10 does **not** tell half up from half-to-even, nor whole-subtotal from per-unit rounding. Those are C-33 / C-34 (TD S-11, currently Deferred [backlog]). This does not change the S-10 expected result; noted for coverage only.

## 3. Data table

| Item | Value | Source |
|---|---|---|
| Base URL | `https://nexacart.automationaid.eu/` | DEC D-16; CLAUDE.md 3.8 |
| Browser | Chromium | DEC D-16 |
| User | Guest (not signed in); no account and no password needed | TD S-10 preconditions; DEC D-02 (guests) |
| Product | Luma Smart Bulb Starter Kit, €44.99 (4499 cents), reset stock 12, product page `/products/luma-smart-bulb-starter-kit` | TTD "Catalogue baseline after reset"; TD S-10 data; S-01 02-discovery row 5; S-04 02-discovery R2 |
| Quantity | 5, entered in the product page "Quantity" field before "Add to cart" (one add of 5 units, not five adds of 1) | TD S-10 step 1 and data ("5 Luma Smart Bulb Starter Kit") |
| Stock needed | 5 of 12 Luma (reset baseline). Precondition only: the product page must show at least 5 available (S-04 discovery saw "In stock — 12 available") | TTD catalogue; TA B-06; backlog row S-10 |
| Promotion code | `WELCOME10`, typed exactly in upper case, no spaces | TTD "Promotion codes"; DEC D-02; TD S-10 data |
| Discount rule | 10% of the whole item subtotal, once, exact values, result half up to the cent; no minimum | DEC D-02, D-03, D-27 |
| Codes not used | SAVE20, EXPIRED2025, INVALIDCODE, SMART15 | TD S-10 data; TTD "Promotion codes" |
| Cleanup (not asserted, proposed) | Remove the code with its own "Remove" first, then remove the Luma line, so the guest cart is empty. Emptying a cart while a code is applied would touch B-05 | Proposed; TA B-05; S-04 02-discovery section 5 |

All data is synthetic and from TTD [TTD "Important"; CLAUDE.md 3.2]. No password is used or copied.

## 4. Controls and messages

"Seen" = listed in TD section 3 and confirmed with a locator in S-01 or S-04 02-discovery (2026-12-13, guest, Chromium). "Not seen" = the control, input behaviour or state S-10 needs has not been observed in any recorded browser session.

| # | Name | Page | Used in step | Seen / not seen | Basis |
|---|---|---|---|---|---|
| 1 | "Cart (n)" header link (count; opens cart) | Header | Pre (assert "Cart (0)"), 1 (open cart) | **seen** | TD section 3 "Header"; S-01 02-discovery row 1 (`header-cart`); S-04 R1 |
| 2 | Way to open the Luma product page (catalogue heading link / `/products/luma-smart-bulb-starter-kit`) | Catalogue → Product page | 1 | **seen** | S-01 02-discovery row 5; S-04 R2 |
| 3 | Product page stock text ("In stock — 12 available") | Product page | Precondition only (not asserted) | **seen** | S-04 02-discovery section 1 "Stock differences" |
| 4 | "Quantity" number field on the product page (control itself, default "1") | Product page | 1 | **seen** | TD section 3 "Product page"; S-01 02-discovery row 7; S-04 R3 |
| 5 | **Entering 5 in the product page "Quantity" field and adding: the field accepts 5 (fill or spin) and "Add to cart" adds 5 units in one action** | Product page → Cart | 1 | **not seen** | Every recorded session left the field at its default "1" (S-01 02-discovery section 3 "quantity field left at default '1'"; S-04 section 3). How the value is committed (fill vs. arrows, any max attribute) and that the cart then holds one Luma line with quantity 5 are unconfirmed |
| 6 | **Feedback after "Add to cart" with quantity 5** (status text, header count "Cart (5)") as wait signal | Product page | 1 (wait signal only, not asserted) | **not seen** | Status "<name> was added to your cart." and header update seen only for quantity 1 (S-01 rows 9; S-04 R4). Whether the text or count differs for 5 units is unknown |
| 7 | "Add to cart" button | Product page | 1 | **seen** | TD section 3; S-01 02-discovery row 8 (`add-to-cart`) |
| 8 | Luma cart line (article / `cart-item-luma-smart-bulb-starter-kit`) and its "Remove" button | Cart | Cleanup only | **seen** | TD section 3 "Cart"; S-01 rows 12, 15; S-04 R5 |
| 9 | "Subtotal" value (`cart-subtotal`) | Cart | 1 | **seen** | TD section 3 "Cart"; S-01 row 16; S-04 R6 |
| 10 | Order summary region (complementary, heading "Order summary") | Cart | 2 (scope) | **seen** | S-04 02-discovery row 9 |
| 11 | "Promotion code" field | Cart | 2 | **seen** | TD section 3 "Cart"; S-04 row 10 |
| 12 | "Apply" button (`apply-promo`) | Cart | 2 | **seen** | TD section 3 "Cart"; S-04 row 11 |
| 13 | Applied code display "Applied: WELCOME10" | Cart | 2 (wait signal only, not asserted) | **seen** | TD section 3 "Cart"; S-04 row 12 |
| 14 | "Discount" row and value (shown as "-€x.xx") | Cart | 2 (assert €22.50) | **seen** | TD section 3 "Cart"; S-04 rows 14a–14b; O-S04-1 |
| 15 | "Total before shipping" value (`cart-total`) | Cart | 2 | **seen** | TD section 3 "Cart"; S-01 row 17; S-04 R7 |
| 16 | Status message after Apply "WELCOME10 applied: 10% off your order." | Cart | 2 (wait signal only, not asserted) | **seen** | S-04 row 16 |
| 17 | Remove button of the applied code; message after code removal | Cart | Cleanup only | **seen** | TD section 3 "Cart"; S-04 rows 13, 17 |
| 18 | Empty cart state "Your cart is empty." | Cart | Cleanup check only | **seen** | S-01 row 18; S-04 R8 |
| 19 | Header "Checkout" link, "Proceed to checkout" link | Header, Cart | Not used | — | Must not be used; S-10 is not a checkout scenario [DEC D-25] |

Messages asserted by S-10: none.

Not seen: items 5 and 6 only. Item 5 is on the path to an asserted value (step 1 subtotal), so it must be confirmed before implementation. Item 6 is a wait signal only.

## 5. Open questions and observations touched

| ID | What it is | Touches S-10? | Step | Handling |
|---|---|---|---|---|
| B-01 | D-17 to D-26 not confirmed by the PO | No: S-10 uses D-02, D-03, D-04, D-27 only (D-26 is not in TD S-10's expected result) | — | Not applicable (backlog section 1 also lists S-10 as not using D-17–D-26) |
| B-02 | Rounding level of WELCOME10 | Settled as DEC D-27 | 2 | Asserted per D-27. See note B: S-10's data gives the same result at every rounding level |
| B-04 | Meaning of "repeat use" | No: code applied once | — | Not applicable |
| B-05 | Code behaviour when the cart is emptied | Only if cleanup empties the cart while the code is applied | Cleanup | **Not asserted.** Avoided by removing the code before the line (data table) |
| B-06 | Shared stock; whether other carts reduce available stock | Yes, as a precondition: 5 of 12 Luma needed | 1 | **Not asserted; does not block.** The expected values do not depend on stock as long as at least 5 are available. If the product page shows fewer than 5 available, or the add of 5 is refused, report an environment precondition failure, not a product defect and not a pass. O-S01-4 (catalogue stock unchanged while an item sat in the guest cart) suggests carts do not reduce stock, but that is an observation, not an answer to B-06 |
| B-09 | Quantity refusal message content | No: 5 is within stock; no refusal expected | — | Not applicable |
| B-10 | Inner spaces in a code | No: code typed exactly | — | Not applicable |
| B-13 | TTD "eligible orders" vs DEC "every product, no minimum" | Yes: WELCOME10 on Luma | 2 | Settled: DEC D-02 authoritative; asserted per DEC |
| B-14 | €0 floor not reachable | No: total €202.45 | — | Not applicable (D-18 review only) |
| O-S04-1 | Discount displayed with a leading minus ("-€4.50") | Yes | 2 | **Asserted, presentation only.** Expected value €22.50 unchanged; match the displayed "-€22.50" (note A) |
| O-S04-2 | Status message after Apply | Yes | 2 | **Not asserted.** Wait signal only |
| O-S04-3, O-S01-2 | Discount row absent when no code is applied | Indirectly | 1 | **Not asserted** (TD S-10 exp. 1 states only the subtotal) |
| O-S04-4 | Promotion field and Apply stay visible while a code is applied | No | — | Not applicable |
| O-S04-5 | No data-testid on Discount value / Order summary | Yes | 2 | Locator matter only; scope to the Order summary as in S-04 |
| O-S01-1 | Cart quantity applied before leaving the field | No: quantity is set on the product page, not in the cart | — | Not applicable |
| O-S01-3 | Cart lines show unit price, not line total | Indirectly | 1 | **Not asserted.** The line shows €44.99, not €224.95; assert the subtotal via `cart-subtotal`, not the line |
| O-S01-4 | Stock text unchanged while item in guest cart | Indirectly (B-06) | 1 | Information only |
| O-01, O-02, O-04 | €75 wording; checkout step order; trainee03 has no address | No: no checkout, no sign-in | — | Not applicable |
| O-03 | Products are added only from the product page | Yes: step 1 | 1 | **Not asserted.** Navigation only; route confirmed (control 2) |

No asserted step depends on an open question. B-06 is an environment precondition, not an open point about the expected result.

## 6. Mandatory checks

| # | Check | Result | Basis |
|---|---|---|---|
| 1 | Backlog status is Ready or Needs browser discovery | **Pass**: Ready | Backlog row S-10 |
| 2 | Every expected value traces to DEC/PRD/TTD and recalculates in cents, half up | **Pass**: 22495 (€224.95); 2249.5 → 2250 (€22.50, not €22.49); 20245 (€202.45); all match TD S-10 and TA C-32 | Section 2 |
| 3 | Not ambiguous, stateful, paired, review-only, admin or instructor-controlled | **Pass**: guest cart, no sign-in, no order, no payment, no setup from another scenario; WELCOME10 allows guests and repeat use [DEC D-02]; B-06 is a precondition only (section 5) | CLAUDE.md 3.5; TEC "Automation consequence" |
| 4 | Data from TTD only; synthetic; password not copied | **Pass** | Section 3 |
| 5 | Checkout stops at Review | **Pass**: not a checkout scenario; "Proceed to checkout" and header "Checkout" are not used | DEC D-25 |
| 6 | Controls and messages listed, seen / not seen | **Done**: 17 seen, 2 not seen (items 5 and 6) | Section 4 |

## 7. Notes for the next role (UI Explorer)

Proposed, as a guest in Chromium:
1. On the Luma product page, record the available stock and the "Quantity" field's attributes (min/max if visible), then set it to 5 and record how the value is committed (e.g. `fill('5')` accepted as is).
2. Select "Add to cart"; record the status text and header count ("Cart (5)" expected per D-13, not asserted) as wait signals, and confirm the cart then has one Luma line with quantity 5.
3. In the cart, apply `WELCOME10` and record the Discount value text and `cart-total`, so the engineer can match the displayed form (O-S04-1).
4. Clean up: remove the code with its own "Remove", then remove the Luma line; leave the cart empty.

None of these change an expected result. The explorer reports values seen but does not judge pass/fail.

Proposed status for the Reporter: keep **Ready** (all controls are in TD section 3; the only gap is the product page quantity-5 input behaviour, which the UI Explorer confirms next). If the product page field cannot take 5, or "Add to cart" does not add 5 units in one action, the proposed status becomes **Needs browser discovery**; if fewer than 5 Luma are available, report an environment precondition failure (B-06).

Result: GO
