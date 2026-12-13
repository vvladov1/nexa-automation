# S-04 Test Analysis handoff

| | |
|---|---|
| Role | Test Analyst (step 1 of 5) |
| Scenario | S-04 Guest applies and removes WELCOME10 [TD section 4, section 5 S-04] |
| Suite / type / technique / priority | Smoke / Positive / State transition testing / High [TD S-04] |
| Conditions | C-11, C-17, C-24 [TA] |
| Backlog status at start | **Ready** [`automation/AUTOMATION-BACKLOG.md` section 2, row S-04] |
| Date | 2026-12-13 |

## 1. Sources read (2026-12-13)

| Tag | File | Parts used |
|---|---|---|
| — | `CLAUDE.md` | Sections 1–5 |
| — | `.claude/agents/test-analyst.md` | Role, checks, output format |
| TD | `artifacts/refined/test-design-cart.md` | Section 2, section 3 ("Cart", "Header", "Product page"), section 3.1 (O-01 to O-04), section 4, S-04 |
| TA | `artifacts/refined/test-analysis.md` | C-11, C-17, C-24; B-01 to B-15 |
| DEC | `requirements/DECISIONS.md` | D-02, D-03, D-04, D-07, D-10, D-16, D-23, D-25, D-26, D-27, D-28; footer |
| PRD | `../ai-powered-testing-course-main/docs/requirements/PRODUCT-REQUIREMENTS.md` | US-07 AC6; US-08 AC1–AC5 |
| TTD | `../ai-powered-testing-course-main/docs/requirements/TRAINING-TEST-DATA.md` | "Important", "Promotion codes", "Catalogue baseline after reset" |
| TEC | `../ai-powered-testing-course-main/docs/requirements/TRAINING-EXECUTION-CONTRACT.md` | Working rules 1–3, "Automation consequence" |
| — | `automation/handoffs/S-01/02-discovery.md` | Locator table rows 1, 5–8, 11–12, 16–18; section 3 update signals; O-S01-2, O-S01-3 (browser evidence 2026-12-13 ~12:28–12:29 UTC, guest, Chromium) |
| — | `automation/handoffs/S-01/05-report.md` | Section 3.2 (O-S01-2), section 5 note for S-04 |
| — | `automation/AUTOMATION-BACKLOG.md`, `automation/AUTOMATION-RUN-LOG.md` | Status of S-04; log entry format |

All source files were present and readable.

## 2. Assertion table

Money recalculated independently in integer cents from the TTD price: Luma Smart Bulb Starter Kit = 4499 cents [TTD "Catalogue baseline after reset"].

- WELCOME10 = 10% of the whole item subtotal, calculated once with exact values, result rounded half up to the cent [DEC D-02, D-03, D-27]: 10% × 4499 = 449.9 cents → half up → **450 cents = €4.50**.
- Cart total = subtotal − discount, never below €0; shipping and tax at checkout [DEC D-04]: 4499 − 450 = **4049 cents = €40.49** (≥ 0, floor not reached; cap D-07 not reached since 450 ≤ 4499).
- Without a code: total = subtotal = **4499 cents = €44.99** [DEC D-04; PRD US-08 AC4].

| Step | What to assert | Expected value | Recalculation (cents) | TD value | Match | Source |
|---|---|---|---|---|---|---|
| Pre | Guest; header item count (empty cart) | "Cart (0)" | — | Guest; empty cart | Yes | TD S-04 preconditions; DEC D-13 |
| 1 | Cart subtotal after adding 1 Luma | €44.99 | 1 × 4499 = 4499 | €44.99 | Yes | TD S-04 exp. 1; PRD US-07 AC1, AC6; TTD catalogue |
| 1 | Cart total ("Total before shipping") | €44.99 | 4499 − 0 = 4499 | €44.99 | Yes | TD S-04 exp. 1; DEC D-04 |
| 1 | No discount shown | No discount amount (see note A) | 0 | "no discount" | Yes | TD S-04 exp. 1; DEC D-04 |
| 2 | Applied code is shown | "WELCOME10" | — | "Applied code WELCOME10 is shown" | Yes | TD S-04 exp. 2; PRD US-08 AC2; DEC D-02; TA C-17 |
| 2 | Subtotal unchanged (excludes discount) | €44.99 | 4499 | €44.99 | Yes | TD S-04 exp. 2; PRD US-07 AC6; TA C-11 |
| 2 | Discount amount | €4.50 | 4499 × 10 / 100 = 449.9 → half up → 450 | €4.50 | Yes | TD S-04 exp. 2; PRD US-08 AC2; DEC D-02, D-03, D-27; TA C-17 |
| 2 | Cart total | €40.49 | 4499 − 450 = 4049 | €40.49 | Yes | TD S-04 exp. 2; PRD US-08 AC2; DEC D-04; TA C-11, C-17 |
| 2 | No shipping amount and no tax amount in the cart | No Shipping row/amount, no Tax row/amount (see note B) | — | "no shipping amount and no tax amount in the cart" | Yes | TD S-04 exp. 2; DEC D-04, D-26; PRD US-07 AC6; TA C-11 |
| 3 | No applied code shown | WELCOME10 no longer shown as applied | — | "No applied code" | Yes | TD S-04 exp. 3; PRD US-08 AC4; TA C-24 |
| 3 | No discount shown | No discount amount (see note A) | 0 | "no discount" | Yes | TD S-04 exp. 3; PRD US-08 AC4; TA C-24 |
| 3 | Cart total restored | €44.99 | 4499 − 0 = 4499 | €44.99 | Yes | TD S-04 exp. 3; PRD US-08 AC4; DEC D-04; TA C-24 |

**Summary:** 12 assertions (1 precondition + 11 step assertions). 7 money values (3 distinct: 4499, 450, 4049) recalculated in cents; all match TD. The only rounding case is 449.9 → 450 (half up), matching TD €4.50. No mismatch.

Not asserted (not in TD S-04 expected results):
- Subtotal after step 3 (would be €44.99). **Proposed:** add only if the Orchestrator agrees; not in TD.
- Any confirmation message after "Apply" or after "Remove" of the code. Neither TD, PRD nor DEC requires one (D-23 covers refusal and removal-by-re-check messages only).
- Content of the cart line (unit price €44.99, O-S01-3).

**Note A: asserting "no discount" observably (steps 1 and 3).** TD gives "no discount" without saying how it looks. Browser evidence: with no code applied, the order summary shows **no "Discount" row at all** [O-S01-2; `automation/handoffs/S-01/evidence/06-cart-step2-subtotal-104.98.png`]. Proposed assertion: the Discount value in the order summary is absent (count 0), plus total = subtotal = €44.99. The UI Explorer must confirm the state after step 3 (Remove code). If after removal the page shows a "Discount" row with "€0.00" instead of no row, that is still "no discount" in value terms; proposed: record it as an observation for the Orchestrator and assert the value €0.00 / absence as confirmed in discovery, not invent a form now. The expected result itself is not changed.

**Note B: asserting "no shipping amount and no tax amount in the cart" observably (step 2) [DEC D-26].** The cart legitimately contains the words "shipping" and "tax" in two places that are not amounts: the total label "Total before shipping" and the note "Shipping and tax are calculated at checkout" [TD section 3 "Cart"; S-01 02-discovery row 17, O-S01-2]. A plain text search for "Shipping"/"Tax" would therefore give false failures. Proposed observable assertion, all scoped to the cart page after Apply:
1. **Order summary money values are exactly the three allowed ones.** In the order summary (complementary region with heading "Order summary", S-01 02-discovery row 16), collect every money amount (text matching `€\d`): the set must be exactly {€44.99 subtotal, €4.50 discount, €40.49 total} with count 3. A shipping or tax amount (e.g. €6.99, €14.99, €0.00 shipping, or any 20% tax figure) would add a fourth amount and fail. [DEC D-26: "Cart shows only subtotal, discount and total".]
2. **No row labelled Shipping or Tax.** In the order summary there is no label whose text is "Shipping", "Tax", "Tax (20%)" or similar (row label exact match), the only "shipping"/"tax" text allowed being "Total before shipping" and the note "Shipping and tax are calculated at checkout". (The checkout Review page uses the labels "Shipping" and "Tax (20%)" [TD section 3 "Checkout"], so those are the labels to exclude.)
3. **Cart items region** holds only the line unit price €44.99 (O-S01-3) and no other money amount.
4. Supplementary (proposed, only if discovery shows `data-testid` naming like `cart-subtotal`/`cart-total`): no element with a `data-testid` containing "shipping" or "tax" on the cart page (count 0).

Points 1 and 2 need the UI Explorer to record the **full text of the order summary after Apply** (labels and amounts) so the Automation Engineer can write an exact, non-brittle check. Same check is proposed (not required by TD) for steps 1 and 3 with the two amounts {€44.99, €44.99}.

## 3. Data table

| Item | Value | Source |
|---|---|---|
| Base URL | `https://nexacart.automationaid.eu/` | DEC D-16; CLAUDE.md 3.8 |
| Browser | Chromium | DEC D-16 |
| User | Guest (not signed in); no account and no password needed | TD S-04 preconditions; DEC D-02 (guests) |
| Product | Luma Smart Bulb Starter Kit, €44.99 (4499 cents), reset stock 12, product page `/products/luma-smart-bulb-starter-kit` | TTD "Catalogue baseline after reset"; TD S-04 data; S-01 02-discovery row 5 |
| Quantity | 1 (product page default) | TD S-04 step 1 |
| Promotion code | `WELCOME10`, typed exactly in upper case, no spaces (case/space handling D-11 is S-06's subject, not S-04's) | TTD "Promotion codes"; DEC D-02; TD S-04 data |
| Discount rule | 10% of item subtotal, once, half up to the cent; no minimum | DEC D-02, D-03, D-27 |
| Max units needed | Luma 1 (of 12) | TD S-04; TTD catalogue |
| Cleanup (not asserted) | After step 3 (code already removed), remove the Luma line so the guest cart is empty. The code must be removed **before** the cart is emptied, which the scenario already does; emptying a cart with a code applied would touch B-05 | Proposed; TA B-05 |

All data is synthetic and from TTD [TTD "Important"; CLAUDE.md 3.2]. No password is used or copied.

## 4. Controls and messages

"Seen" = listed in TD section 3 and, where noted, confirmed with a locator in S-01 02-discovery (2026-12-13). "Not seen" = not listed in TD section 3, or listed but contradicted / not confirmed by browser evidence for the state S-04 needs.

| # | Name | Page | Used in step | Seen / not seen | Basis |
|---|---|---|---|---|---|
| 1 | "Cart (n)" header link (count; opens cart) | Header | Pre (assert), 1 (open cart) | **seen** | TD section 3 "Header"; 02-discovery row 1 (`header-cart`) |
| 2 | Way to open the Luma product page (catalogue heading link / `/products/luma-smart-bulb-starter-kit`) | Catalogue → Product page | 1 | **seen** | 02-discovery row 5, evidence `05-product-luma-after-add-cart2.png` |
| 3 | "Quantity" number field (default 1) | Product page | 1 | **seen** | TD section 3 "Product page"; 02-discovery row 7 |
| 4 | "Add to cart" button and its status message "<name> was added to your cart." (wait signal only, not asserted) | Product page | 1 | **seen** | TD section 3; 02-discovery rows 8–9 |
| 5 | Cart line for Luma (article scoped by heading; `cart-item-luma-smart-bulb-starter-kit`) and its "Remove" button | Cart | Cleanup only | **seen** | TD section 3 "Cart"; 02-discovery rows 12, 15 |
| 6 | "Subtotal" value (`cart-subtotal`) | Cart | 1, 2 | **seen** | TD section 3 "Cart"; 02-discovery row 16 |
| 7 | "Total before shipping" value (`cart-total`) | Cart | 1, 2, 3 | **seen** | TD section 3 "Cart"; 02-discovery row 17 (present, not asserted in S-01) |
| 8 | Note "Shipping and tax are calculated at checkout" | Cart | 2 (context for note B) | **seen** | TD section 3 "Cart"; O-S01-2 |
| 9 | Order summary region (complementary, heading "Order summary") | Cart | 2 (scope for note B) | **seen** | 02-discovery row 16 |
| 10 | "Promotion code" input field | Cart | 2 | **seen** | TD section 3 "Cart"; O-S01-2 (field present without a code). Exact accessible name/locator not recorded in 02-discovery |
| 11 | "Apply" button | Cart | 2 | **seen** | TD section 3 "Cart"; O-S01-2. Locator not recorded |
| 12 | **Applied code display** ("WELCOME10" shown as applied): where and how it appears | Cart | 2 (assert), 3 (assert absent) | **not seen** | Listed in TD section 3, but no code was applied in any recorded browser session of this pipeline; location, text form and locator unknown (orchestrator note; 05-report section 5) |
| 13 | **"Remove" button of the applied code** (distinct from each cart line's "Remove") | Cart | 3 | **not seen** | Listed in TD section 3, not seen in 02-discovery. Needs a locator that cannot hit the cart-line "Remove" (both are buttons named "Remove") |
| 14 | **"Discount" row / value** | Cart | 2 (assert €4.50); 1, 3 (assert absent, note A) | **not seen** | Listed in TD section 3, but O-S01-2 shows no Discount row without a code, so TD's list did not hold for the no-code state; presence and locator after Apply unconfirmed; state after Remove unknown |
| 15 | **Full order summary content after Apply** (all labels and money amounts) | Cart | 2 (note B: no shipping/tax amount) | **not seen** | Needed for the exact-set check in note B; never recorded with a code applied |
| 16 | **Update signal after "Apply"** (what shows the code has been applied: discount row appears, total changes, message, spinner) | Cart | 2 | **not seen** | Not in TD section 3 or 02-discovery |
| 17 | **Update signal after removing the code** | Cart | 3 | **not seen** | Not in TD section 3 or 02-discovery |
| 18 | **Message after "Apply" / after code "Remove"** (success or info text, if any; not asserted) | Cart | 2, 3 (not asserted) | **not seen** | Not in TD section 3; no source requires one. Record only, so the test is not confused by it (e.g. the always-present empty `alert` live region, 02-discovery section 2) |
| 19 | Header "Checkout" link, "Proceed to checkout" link | Header, Cart | Not used | — | Must not be used; S-04 is not a checkout scenario [DEC D-25] |

Messages asserted by S-04: none.

## 5. Open questions and observations touched

| ID | What it is | Touches S-04? | Step | Handling |
|---|---|---|---|---|
| B-01 | D-17 to D-26 not confirmed by the PO | Yes: step 2 uses D-26 (no shipping/tax line in cart) | 2 | **Asserted as written.** Per CLAUDE.md 3.5 and TD section 2, B-01 alone does not make the scenario ambiguous; noted in the backlog. If D-26 changes, the Reporter re-checks step 2 |
| B-04 | Meaning of "repeat use" | No: the code is applied once, removed, and not re-applied | — | Not applicable |
| B-05 | Code behaviour when the cart is emptied | Only if cleanup empties the cart while a code is applied | Cleanup | **Not asserted.** Avoided: the code is removed in step 3 before the line is removed in cleanup (data table) |
| B-06 | Shared stock | Indirectly: 1 Luma of 12 needed | 1 | **Not asserted.** If stock shows 0 Luma, report an environment precondition failure |
| B-07 | End of guest session | No: no reload or new session | — | Not applicable |
| B-10 | Inner spaces / other characters in a code | No: code typed exactly as `WELCOME10` | — | Not applicable |
| B-13 | TTD "eligible orders" vs DEC "every product, no minimum" | Yes: WELCOME10 on Luma | 2 | Settled: DEC D-02 is authoritative; asserted per DEC |
| B-14 | €0 floor not reachable | No: total €40.49 | — | Not applicable (D-18 review only) |
| O-S01-2 | No "Discount" row without a code; appearance after a code is applied not seen | Yes | 1, 2, 3 | **Asserted, but locator pending.** Does not change any expected value; it affects how "discount €4.50" and "no discount" are located (controls 12–14). For steps 1 and 3 it supports the proposed absence check (note A). UI Explorer must confirm before implementation |
| O-S01-3 | Cart lines show unit price, not line total | Yes (indirectly) | 2 | **Not asserted.** The €44.99 unit price on the line must not be counted as a summary amount in note B (scope the check to the order summary) |
| O-S01-1 | Quantity applied before leaving the field | No: quantity not changed in the cart | — | Not applicable |
| O-01, O-02, O-04 | €75 wording; checkout step order; trainee03 has no address | No: no checkout, no sign-in | — | Not applicable |
| O-03 | Adding only from the product page | Yes: step 1 | 1 | **Not asserted.** Navigation only; route already confirmed (control 2) |

No asserted step depends on an open question. O-S01-2 is a locator/presentation gap, not an open point about the expected result.

## 6. Mandatory checks

| # | Check | Result | Basis |
|---|---|---|---|
| 1 | Backlog status is Ready or Needs browser discovery | **Pass**: Ready | Backlog row S-04 |
| 2 | Every expected value traces to DEC/PRD/TTD and recalculates in cents, half up | **Pass**: 449.9 → 450 (€4.50); 4049 (€40.49); 4499 (€44.99); all match TD | Section 2 |
| 3 | Not ambiguous, stateful, paired, review-only, admin or instructor-controlled | **Pass**: guest cart, no sign-in, no order, no stock consumed, no setup from another scenario; WELCOME10 allows repeat use for guests [DEC D-02]; B-01 does not block [CLAUDE.md 3.5] | Section 5 |
| 4 | Data from TTD only; synthetic; password not copied | **Pass** | Section 3 |
| 5 | Checkout stops at Review | **Pass**: not a checkout scenario; "Proceed to checkout" and header "Checkout" are not used | DEC D-25 |
| 6 | Controls and messages listed, seen / not seen | **Done**: 11 seen, 7 not seen (controls 12–18) | Section 4 |

## 7. Notes for the next role (UI Explorer)

Proposed, as a guest in Chromium, with 1 Luma in the cart:
1. Before Apply: record the full order summary (confirm no Discount row, as O-S01-2) and the accessible name/locator of the "Promotion code" field and "Apply" button.
2. Apply `WELCOME10`: record where the applied code appears and its exact text; the Discount row, its label and value locator (e.g. a `data-testid` like `cart-discount`, if present); the full order summary text (all labels and money amounts) for note B; any message; and the visible signal that the update is finished.
3. Remove the code: record the locator of the code's "Remove" button so it cannot match the cart line's "Remove"; the order summary afterwards (Discount row absent or "€0.00"); any message; the update signal.
4. Clean up: remove the Luma line; leave the cart empty.

None of these change an expected result. Controls 12–14 are used by asserted steps, so they must be confirmed before implementation.

Proposed status for the Reporter: keep **Ready** (all controls are listed in TD section 3; the pipeline's next step is discovery). If the UI Explorer cannot locate the applied code, the code's Remove button or the Discount value, the proposed status becomes **Needs browser discovery**.

Result: GO
