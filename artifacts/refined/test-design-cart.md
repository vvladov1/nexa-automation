# NexaCart — Test Design: Cart and promotion codes

| | |
|---|---|
| Document | Test design, refined |
| Feature | Cart and promotion codes |
| Date | 2026-12-13 |
| Status | Draft; 15 scenarios: 15 Ready |
| Test analysis | [test-analysis.md](test-analysis.md) |
| Test plan | [master-test-plan.md](master-test-plan.md) |
| Account | `trainee03@nexacart.test` (Learner 03); password in TRAINING-TEST-DATA.md "Accounts" |

## Contents

- [1. Summary](#1-summary)
- [2. Basis and conventions](#2-basis-and-conventions)
- [3. Controls checked in the browser](#3-controls-checked-in-the-browser)
  - [3.1 Observations to raise](#31-observations-to-raise)
- [4. Scenario overview](#4-scenario-overview)
- [5. Scenarios](#5-scenarios)
- [6. Coverage](#6-coverage)
  - [6.1 High conditions](#61-high-conditions)
  - [6.2 Medium and Low conditions](#62-medium-and-low-conditions)
- [7. Quality check](#7-quality-check)
- [8. Appendix: Product Owner decisions](#8-appendix-product-owner-decisions)

## 1. Summary

- **Scenarios:** 15 (the limit is 15): 2 Smoke, 12 Regression and 1 Exploratory; 7 Positive, 2 Negative and 6 Boundary.
- **Status:** 15 Ready, 0 Blocked, 0 Needs instructor approval. [S-11](#s-11) became Ready when open question [B-02](test-analysis.md#b-02) was settled as [D-27](#d-27).
- **Priority:** 12 High, 3 Medium.
- **Coverage:** all 23 High conditions from the test analysis have a scenario (section 6).
- **Browser check:** the cart, product, account and checkout pages were checked on 2026-12-13, so the scenarios use only controls that exist (section 3). No actual results are recorded in this document.

## 2. Basis and conventions

| Source | File |
|---|---|
| Test analysis | `artifacts/refined/test-analysis.md` (conditions [C-01](test-analysis.md#c-01) to [C-41](test-analysis.md#c-41), findings [B-01](test-analysis.md#b-01) to [B-15](test-analysis.md#b-15)) |
| Test plan | `artifacts/refined/master-test-plan.md` |
| Product Requirements | `ai-powered-testing-course-main/docs/requirements/PRODUCT-REQUIREMENTS.md` |
| Training Execution Contract | `ai-powered-testing-course-main/docs/requirements/TRAINING-EXECUTION-CONTRACT.md` |
| Training Test Data | `ai-powered-testing-course-main/docs/requirements/TRAINING-TEST-DATA.md` |
| Product Owner decisions | `Course-december-day2/requirements/DECISIONS.md` (copied in section 8; authoritative where sources differ) |

- **Expected results** come from DECISIONS.md first, then PRODUCT-REQUIREMENTS.md and TRAINING-TEST-DATA.md. If the application behaves differently, the expected result stays and the difference is reported [DECISIONS.md footer].
- **Money values** are calculated in cents, half up to the cent [DECISIONS.md [D-03](#d-03)], from the prices in TRAINING-TEST-DATA.md.
- **Products** (reset catalogue): Halo Mini Smart Speaker €59.99 (stock 24), Luma Smart Bulb Starter Kit €44.99 (stock 12), EchoWave Noise Cancelling Headphones €179.99 (stock 8), KeyPro Mechanical Keyboard €129.99 (stock 18), Orbit 5G Smartphone €499.99 (stock 5), Vector Wireless Controller €69.99 (stock 0).
- **Environment:** https://nexacart.automationaid.eu/ in Chromium [DECISIONS.md [D-16](#d-16)]. Checkout only up to the Review step; never continue to payment [DECISIONS.md [D-25](#d-25)].
- **Open points** are not decided here. A scenario that needs one says "open question" and is Blocked.
- **Decisions [D-17](#d-17) to [D-26](#d-26)** are used as written in DECISIONS.md. The Product Owner has not yet confirmed them (open question [B-01](test-analysis.md#b-01) in the test analysis); if one changes, re-check the scenarios in section 6.2.
- **Steps** are short and do not contain automation code.

## 3. Controls checked in the browser

Checked on 2026-12-13 as a guest and as `trainee03@nexacart.test`. No order was placed and payment was not opened.

| Page | Controls that exist | Used by |
|---|---|---|
| Header | "Cart (n)" link with the item count; "Checkout" link once the cart has items; "Sign out" button when signed in | [S-01](#s-01), [S-12](#s-12) |
| Catalogue | Product cards with name, price and stock text ("n in stock" or "Out of stock"); no add-to-cart button on the cards | [S-03](#s-03) |
| Product page | "Quantity" number field and "Add to cart" button; for an out-of-stock product the field and the button (labelled "Unavailable") are disabled | [S-01](#s-01) to [S-15](#s-15) |
| Cart | Per line: "Quantity" number field (a change is applied when you leave the field; there is no Update button) and "Remove" button. Order summary: "Subtotal", "Promotion code" field with "Apply" button, applied code shown with its own "Remove" button, "Discount", "Total before shipping", note "Shipping and tax are calculated at checkout", "Proceed to checkout" link | [S-01](#s-01), [S-02](#s-02), [S-04](#s-04) to [S-12](#s-12), [S-15](#s-15) |
| Account | "Email address" and "Password" fields, "Sign in" button | [S-05](#s-05), [S-12](#s-12) |
| Checkout | Steps "1. Address, 2. Delivery, 3. Review, 4. Payment". Address: Recipient, Street address, City, Postal code, Country, Phone, "Continue to delivery". Delivery: "Standard delivery" and "Express delivery" options, "Back", "Review order". Review: items with quantities, delivery method, address, Subtotal, Discount, Shipping, Tax (20%), "Total before payment", "Back", "Continue to payment" | [S-13](#s-13), [S-14](#s-14) |

### 3.1 Observations to raise

These are differences between the page and the test basis, found while checking controls. They are not test results.

| ID | Observation | Relevant source |
|---|---|---|
| <a id="o-01"></a>O-01 | Product page and delivery option say "Free over €75"; DECISIONS.md [D-06](#d-06) says free "from €75". The exact €75.00 subtotal cannot be built, so this cannot be tested. | DECISIONS.md [D-06](#d-06), [D-17](#d-17) |
| <a id="o-02"></a>O-02 | The checkout order is Address, Delivery, Review, Payment, as in TRAINING-EXECUTION-CONTRACT.md. PRODUCT-REQUIREMENTS.md US-09 AC1 puts Payment before Review. The Review step shows no payment method, but US-09 AC5 lists it. | PRODUCT-REQUIREMENTS.md US-09 AC1, AC5; open question [B-03](test-analysis.md#b-03) |
| <a id="o-03"></a>O-03 | Catalogue cards have no add-to-cart button; products are added from the product page. PRODUCT-REQUIREMENTS.md US-01 AC4 only says out-of-stock products "cannot be added". | PRODUCT-REQUIREMENTS.md US-01 AC4 |
| <a id="o-04"></a>O-04 | `trainee03@nexacart.test` has no saved address. A signed-in checkout would need an address created in Account first, so checkout scenarios use a guest. | TRAINING-EXECUTION-CONTRACT.md "Customer checkout flow" |

---

## 4. Scenario overview

| ID | Title | Suite | Type | Priority | Status | Conditions |
|---|---|---|---|---|---|---|
| <a id="s-01"></a>S-01 | Cart item count and subtotal follow adds, quantity changes and removals | Smoke | Positive | High | Ready | [C-01](test-analysis.md#c-01), [C-02](test-analysis.md#c-02), [C-03](test-analysis.md#c-03), [C-04](test-analysis.md#c-04) |
| <a id="s-02"></a>S-02 | Cart quantity is limited to 1 up to available stock | Regression | Boundary | High | Ready | [C-05](test-analysis.md#c-05), [C-06](test-analysis.md#c-06), [C-07](test-analysis.md#c-07), [C-08](test-analysis.md#c-08) |
| <a id="s-03"></a>S-03 | Out-of-stock product cannot be added to the cart | Regression | Negative | Medium | Ready | [C-09](test-analysis.md#c-09) |
| <a id="s-04"></a>S-04 | Guest applies and removes WELCOME10 | Smoke | Positive | High | Ready | [C-11](test-analysis.md#c-11), [C-17](test-analysis.md#c-17), [C-24](test-analysis.md#c-24) |
| <a id="s-05"></a>S-05 | Signed-in customer applies WELCOME10 and the discount follows the quantity | Regression | Positive | High | Ready | [C-18](test-analysis.md#c-18), [C-31](test-analysis.md#c-31) |
| <a id="s-06"></a>S-06 | SAVE20 below and above the €200 minimum, typed in lower case with spaces | Regression | Boundary | High | Ready | [C-19](test-analysis.md#c-19), [C-20](test-analysis.md#c-20), [C-23](test-analysis.md#c-23) |
| <a id="s-07"></a>S-07 | A new valid code replaces the current one; the same code again changes nothing | Regression | Positive | High | Ready | [C-25](test-analysis.md#c-25), [C-26](test-analysis.md#c-26), [C-28](test-analysis.md#c-28) |
| <a id="s-08"></a>S-08 | Refused codes give their reason and keep the current code | Regression | Negative | High | Ready | [C-21](test-analysis.md#c-21), [C-22](test-analysis.md#c-22), [C-27](test-analysis.md#c-27) |
| <a id="s-09"></a>S-09 | SAVE20 is re-checked when the cart changes | Regression | Boundary | High | Ready | [C-29](test-analysis.md#c-29), [C-30](test-analysis.md#c-30) |
| <a id="s-10"></a>S-10 | WELCOME10 discount with half a cent is rounded up | Regression | Boundary | High | Ready | [C-32](test-analysis.md#c-32) |
| <a id="s-11"></a>S-11 | WELCOME10 rounding on carts with several units | Regression | Boundary | High | Ready | [C-33](test-analysis.md#c-33), [C-34](test-analysis.md#c-34) |
| <a id="s-12"></a>S-12 | Cart and code at sign-in and sign-out | Regression | Positive | Medium | Ready | [C-12](test-analysis.md#c-12), [C-13](test-analysis.md#c-13), [C-14](test-analysis.md#c-14), [C-15](test-analysis.md#c-15), [C-16](test-analysis.md#c-16) |
| <a id="s-13"></a>S-13 | Checkout review totals with a code, Standard and Express delivery | Regression | Positive | High | Ready | [C-36](test-analysis.md#c-36), [C-37](test-analysis.md#c-37), [C-40](test-analysis.md#c-40), [C-41](test-analysis.md#c-41) |
| <a id="s-14"></a>S-14 | Checkout Standard delivery below and above the €75 free-delivery threshold | Regression | Boundary | High | Ready | [C-38](test-analysis.md#c-38), [C-39](test-analysis.md#c-39) |
| <a id="s-15"></a>S-15 | Exploratory: cart summary stays consistent through many changes | Exploratory | Positive | Medium | Ready | [C-01](test-analysis.md#c-01), [C-02](test-analysis.md#c-02), [C-11](test-analysis.md#c-11), [C-31](test-analysis.md#c-31) |

---

## 5. Scenarios

### S-01 Cart item count and subtotal follow adds, quantity changes and removals

| Field | Value |
|---|---|
| ID | [S-01](#s-01) |
| Suite | Smoke |
| Type | Positive |
| Technique | Equivalence partitioning |
| Requirement | US-07 AC1, US-07 AC2; [D-13](#d-13) |
| Conditions | [C-01](test-analysis.md#c-01), [C-02](test-analysis.md#c-02), [C-03](test-analysis.md#c-03), [C-04](test-analysis.md#c-04) |
| Preconditions | Guest; header shows "Cart (0)" |
| Data | Halo Mini Smart Speaker €59.99; Luma Smart Bulb Starter Kit €44.99 |
| Priority | High |
| Status | Ready |
| Source of expected result | PRODUCT-REQUIREMENTS.md US-07 AC1, AC2; DECISIONS.md [D-13](#d-13) |

**Steps**

1. Add 1 Halo Mini Smart Speaker from its product page.
2. Add 1 Luma Smart Bulb Starter Kit from its product page.
3. In the cart, set the Halo Mini Smart Speaker quantity to 2 and leave the field.
4. Select "Remove" on the Luma Smart Bulb Starter Kit line.

**Expected result**

1. Header shows "Cart (1)".
2. Header shows "Cart (2)"; cart subtotal €104.98.
3. Header shows "Cart (3)" (units, not lines); subtotal €164.97.
4. Luma Smart Bulb Starter Kit line is gone; header shows "Cart (2)"; subtotal €119.98.

### S-02 Cart quantity is limited to 1 up to available stock

| Field | Value |
|---|---|
| ID | [S-02](#s-02) |
| Suite | Regression |
| Type | Boundary |
| Technique | Boundary value analysis; equivalence partitioning for invalid input |
| Requirement | US-07 AC3; [D-12](#d-12), [D-21](#d-21) |
| Conditions | [C-05](test-analysis.md#c-05), [C-06](test-analysis.md#c-06), [C-07](test-analysis.md#c-07), [C-08](test-analysis.md#c-08) |
| Preconditions | Guest; empty cart. Note the stock shown on the Orbit 5G Smartphone product page as N (reset baseline: 5). Stock is shared, so use the shown value (open question [B-06](test-analysis.md#b-06) does not change the expected result) |
| Data | Orbit 5G Smartphone €499.99; quantities N, N + 1, 0, −1, 1.5, "abc" |
| Priority | High |
| Status | Ready |
| Source of expected result | PRODUCT-REQUIREMENTS.md US-07 AC3; DECISIONS.md [D-12](#d-12), [D-21](#d-21) |

**Steps**

1. Add 1 Orbit 5G Smartphone and open the cart.
2. Set the quantity to N and leave the field.
3. Set the quantity to N + 1 and leave the field.
4. Set the quantity to 0 and leave the field.
5. Set the quantity to −1, then 1.5, then "abc", leaving the field each time.

**Expected result**

1. One Orbit 5G Smartphone line, quantity 1, subtotal €499.99.
2. Quantity N accepted; header shows "Cart (N)"; subtotal N × €499.99 (€2,499.95 when N = 5).
3. A refusal message is shown; quantity stays N; subtotal unchanged.
4. A refusal message is shown; quantity stays N; the line stays in the cart.
5. Each value gives a refusal message; quantity stays N; subtotal unchanged. The message content is not asserted (open question [B-09](test-analysis.md#b-09)).

### S-03 Out-of-stock product cannot be added to the cart

| Field | Value |
|---|---|
| ID | [S-03](#s-03) |
| Suite | Regression |
| Type | Negative |
| Technique | Equivalence partitioning |
| Requirement | US-01 AC4, US-03 AC4 |
| Conditions | [C-09](test-analysis.md#c-09) |
| Preconditions | Guest; header shows "Cart (0)" |
| Data | Vector Wireless Controller €69.99, stock 0 |
| Priority | Medium |
| Status | Ready |
| Source of expected result | PRODUCT-REQUIREMENTS.md US-01 AC4, US-03 AC4; TRAINING-TEST-DATA.md catalogue |

**Steps**

1. Open the catalogue and find the Vector Wireless Controller card.
2. Open the Vector Wireless Controller product page.
3. Try to add it to the cart.

**Expected result**

1. The product is visible and shows "Out of stock".
2. The page shows "Out of stock"; the Quantity field and the add button are disabled.
3. Nothing is added; header still shows "Cart (0)".

### S-04 Guest applies and removes WELCOME10

| Field | Value |
|---|---|
| ID | [S-04](#s-04) |
| Suite | Smoke |
| Type | Positive |
| Technique | State transition testing |
| Requirement | US-08 AC2, US-08 AC4, US-07 AC6; [D-02](#d-02), [D-04](#d-04), [D-26](#d-26) |
| Conditions | [C-11](test-analysis.md#c-11), [C-17](test-analysis.md#c-17), [C-24](test-analysis.md#c-24) |
| Preconditions | Guest; empty cart |
| Data | 1 Luma Smart Bulb Starter Kit (€44.99); code WELCOME10 |
| Priority | High |
| Status | Ready |
| Source of expected result | PRODUCT-REQUIREMENTS.md US-08 AC2, AC4, US-07 AC6; DECISIONS.md [D-02](#d-02), [D-03](#d-03), [D-04](#d-04), [D-26](#d-26) |

**Steps**

1. Add 1 Luma Smart Bulb Starter Kit and open the cart.
2. Enter WELCOME10 in "Promotion code" and select "Apply".
3. Select "Remove" next to the applied code.

**Expected result**

1. Subtotal €44.99; total €44.99; no discount.
2. Applied code WELCOME10 is shown; subtotal stays €44.99; discount €4.50; total €40.49; no shipping amount and no tax amount in the cart.
3. No applied code; no discount; total €44.99.

### S-05 Signed-in customer applies WELCOME10 and the discount follows the quantity

| Field | Value |
|---|---|
| ID | [S-05](#s-05) |
| Suite | Regression |
| Type | Positive |
| Technique | State transition testing |
| Requirement | US-08 AC2; [D-02](#d-02), [D-03](#d-03), [D-10](#d-10) |
| Conditions | [C-18](test-analysis.md#c-18), [C-31](test-analysis.md#c-31) |
| Preconditions | Signed in as `trainee03@nexacart.test`; the account cart is empty and has no code |
| Data | Halo Mini Smart Speaker €59.99; code WELCOME10 |
| Priority | High |
| Status | Ready |
| Source of expected result | PRODUCT-REQUIREMENTS.md US-08 AC2; DECISIONS.md [D-02](#d-02), [D-03](#d-03), [D-10](#d-10) |

**Steps**

1. Add 1 Halo Mini Smart Speaker and open the cart.
2. Apply WELCOME10.
3. Set the quantity to 2 and leave the field.

**Expected result**

1. Subtotal €59.99.
2. WELCOME10 applied; discount €6.00; total €53.99.
3. WELCOME10 still applied; subtotal €119.98; discount €12.00; total €107.98.

### S-06 SAVE20 below and above the €200 minimum, typed in lower case with spaces

| Field | Value |
|---|---|
| ID | [S-06](#s-06) |
| Suite | Regression |
| Type | Boundary |
| Technique | Boundary value analysis (nearest reachable values, [D-17](#d-17)) |
| Requirement | US-08 AC2, US-08 AC3; [D-01](#d-01), [D-08](#d-08), [D-11](#d-11), [D-17](#d-17), [D-23](#d-23) |
| Conditions | [C-19](test-analysis.md#c-19), [C-20](test-analysis.md#c-20), [C-23](test-analysis.md#c-23) |
| Preconditions | Guest; empty cart |
| Data | Below: 1 Halo Mini Smart Speaker + 3 Luma Smart Bulb Starter Kit = €194.96. Above: 2 Halo Mini Smart Speaker + 2 Luma Smart Bulb Starter Kit = €209.96. Codes "SAVE20" and " save20 " (lower case, leading and trailing spaces) |
| Priority | High |
| Status | Ready |
| Source of expected result | DECISIONS.md [D-01](#d-01), [D-08](#d-08), [D-11](#d-11), [D-17](#d-17), [D-23](#d-23); PRODUCT-REQUIREMENTS.md US-08 AC2, AC3 |

**Steps**

1. Build the €194.96 cart and apply SAVE20.
2. Set Halo Mini Smart Speaker to 2 and Luma Smart Bulb Starter Kit to 2 (€209.96).
3. Apply " save20 ".

**Expected result**

1. SAVE20 is refused; the message states the €200 minimum is not met; no discount; total €194.96.
2. Subtotal €209.96; no code applied.
3. SAVE20 applied; discount €20.00; total €189.96.

### S-07 A new valid code replaces the current one; the same code again changes nothing

| Field | Value |
|---|---|
| ID | [S-07](#s-07) |
| Suite | Regression |
| Type | Positive |
| Technique | State transition testing |
| Requirement | US-08 AC1; [D-08](#d-08), [D-09](#d-09), [D-24](#d-24) |
| Conditions | [C-25](test-analysis.md#c-25), [C-26](test-analysis.md#c-26), [C-28](test-analysis.md#c-28) |
| Preconditions | Guest; cart 2 Halo Mini Smart Speaker + 2 Luma Smart Bulb Starter Kit (€209.96); no code |
| Data | Codes WELCOME10 and SAVE20 |
| Priority | High |
| Status | Ready |
| Source of expected result | PRODUCT-REQUIREMENTS.md US-08 AC1; DECISIONS.md [D-08](#d-08), [D-09](#d-09), [D-24](#d-24) |

**Steps**

1. Apply WELCOME10.
2. Apply SAVE20.
3. Apply WELCOME10.
4. Apply WELCOME10 again.

**Expected result**

1. WELCOME10 applied; discount €21.00; total €188.96.
2. SAVE20 is the only applied code (its minimum is met on the €209.96 subtotal before discount); discount €20.00; total €189.96.
3. WELCOME10 is the only applied code; discount €21.00; total €188.96.
4. No change: WELCOME10 applied once; discount €21.00; total €188.96; no error message.

### S-08 Refused codes give their reason and keep the current code

| Field | Value |
|---|---|
| ID | [S-08](#s-08) |
| Suite | Regression |
| Type | Negative |
| Technique | Equivalence partitioning (invalid, expired, minimum not met) |
| Requirement | US-08 AC3; [D-09](#d-09), [D-23](#d-23) |
| Conditions | [C-21](test-analysis.md#c-21), [C-22](test-analysis.md#c-22), [C-27](test-analysis.md#c-27) |
| Preconditions | Guest; cart 1 Luma Smart Bulb Starter Kit (€44.99) with WELCOME10 applied |
| Data | Codes INVALIDCODE, EXPIRED2025, SAVE20 |
| Priority | High |
| Status | Ready |
| Source of expected result | PRODUCT-REQUIREMENTS.md US-08 AC3; DECISIONS.md [D-09](#d-09), [D-23](#d-23); TRAINING-TEST-DATA.md "Promotion codes" |

**Steps**

1. Apply INVALIDCODE.
2. Apply EXPIRED2025.
3. Apply SAVE20.

**Expected result**

1. Refused; the message states the code is invalid; WELCOME10 still applied; discount €4.50; total €40.49.
2. Refused; the message states the code is expired; WELCOME10 still applied; discount €4.50; total €40.49.
3. Refused; the message states the €200 minimum is not met; WELCOME10 still applied; discount €4.50; total €40.49.

### S-09 SAVE20 is re-checked when the cart changes

| Field | Value |
|---|---|
| ID | [S-09](#s-09) |
| Suite | Regression |
| Type | Boundary |
| Technique | State transition testing with boundary value analysis |
| Requirement | [D-01](#d-01), [D-10](#d-10), [D-23](#d-23) |
| Conditions | [C-29](test-analysis.md#c-29), [C-30](test-analysis.md#c-30) |
| Preconditions | Guest; cart 2 Halo Mini Smart Speaker + 2 Luma Smart Bulb Starter Kit (€209.96) with SAVE20 applied |
| Data | Luma Smart Bulb Starter Kit quantity 3, then 1 |
| Priority | High |
| Status | Ready |
| Source of expected result | DECISIONS.md [D-01](#d-01), [D-10](#d-10), [D-23](#d-23) |

**Steps**

1. Set Luma Smart Bulb Starter Kit to 3 and leave the field.
2. Set Luma Smart Bulb Starter Kit to 1 and leave the field.

**Expected result**

1. Subtotal €254.95; SAVE20 still applied; discount €20.00; total €234.95.
2. Subtotal €164.97; SAVE20 removed; a message states it is no longer valid; no discount; total €164.97.

### S-10 WELCOME10 discount with half a cent is rounded up

| Field | Value |
|---|---|
| ID | [S-10](#s-10) |
| Suite | Regression |
| Type | Boundary |
| Technique | Boundary value analysis (rounding at half a cent) |
| Requirement | [D-03](#d-03), [D-27](#d-27) |
| Conditions | [C-32](test-analysis.md#c-32) |
| Preconditions | Guest; empty cart |
| Data | 5 Luma Smart Bulb Starter Kit = €224.95; WELCOME10 (10% = €22.495) |
| Priority | High |
| Status | Ready |
| Source of expected result | DECISIONS.md [D-02](#d-02), [D-03](#d-03), [D-27](#d-27) |

**Steps**

1. Add Luma Smart Bulb Starter Kit with quantity 5 and open the cart.
2. Apply WELCOME10.

**Expected result**

1. Subtotal €224.95.
2. Discount €22.50 (not €22.49); total €202.45. The discount is 10% of the whole subtotal, rounded once [DECISIONS.md [D-27](#d-27)].

### S-11 WELCOME10 rounding on carts with several units

| Field | Value |
|---|---|
| ID | [S-11](#s-11) |
| Suite | Regression |
| Type | Boundary |
| Technique | Boundary value analysis (rounding once on the whole subtotal) |
| Requirement | [D-02](#d-02), [D-03](#d-03), [D-27](#d-27) |
| Conditions | [C-33](test-analysis.md#c-33), [C-34](test-analysis.md#c-34) |
| Preconditions | Guest; empty cart |
| Data | 6 Luma Smart Bulb Starter Kit = €269.94; 12 Luma Smart Bulb Starter Kit + 3 Halo Mini Smart Speaker = €719.85 (uses all 12 Luma Smart Bulb Starter Kit); WELCOME10 |
| Priority | High |
| Status | Ready |
| Source of expected result | DECISIONS.md [D-02](#d-02), [D-03](#d-03), [D-27](#d-27) |

**Steps**

1. Build the €269.94 cart and apply WELCOME10.
2. Build the €719.85 cart and apply WELCOME10.

**Expected result**

1. Subtotal €269.94; discount €26.99 (10% = €26.994, rounded half up once; not €27.00 from per-unit rounding); total €242.95.
2. Subtotal €719.85; discount €71.99 (10% = €71.985, rounded half up once; not €71.98 from half-to-even, not €72.00 from per-unit rounding); total €647.86.

### S-12 Cart and code at sign-in and sign-out

| Field | Value |
|---|---|
| ID | [S-12](#s-12) |
| Suite | Regression |
| Type | Positive |
| Technique | State transition testing |
| Requirement | US-07 AC4, US-07 AC5; [D-14](#d-14), [D-22](#d-22) |
| Conditions | [C-12](test-analysis.md#c-12), [C-13](test-analysis.md#c-13), [C-14](test-analysis.md#c-14), [C-15](test-analysis.md#c-15), [C-16](test-analysis.md#c-16) |
| Preconditions | The `trainee03@nexacart.test` account cart holds 1 KeyPro Mechanical Keyboard with WELCOME10 applied (set up while signed in, then signed out). Browser is a guest |
| Data | Guest cart: 2 Halo Mini Smart Speaker + 2 Luma Smart Bulb Starter Kit (€209.96) with SAVE20 |
| Priority | Medium |
| Status | Ready |
| Source of expected result | PRODUCT-REQUIREMENTS.md US-07 AC4, AC5; DECISIONS.md [D-14](#d-14), [D-22](#d-22) |

**Steps**

1. As a guest, build the guest cart, apply SAVE20, then reload the cart page.
2. Sign in as `trainee03@nexacart.test` and open the cart.
3. Select "Sign out" and open the cart.
4. Sign in again as `trainee03@nexacart.test` and open the cart.

**Expected result**

1. Guest cart unchanged after reload: 2 Halo Mini Smart Speaker + 2 Luma Smart Bulb Starter Kit, SAVE20 applied, total €189.96.
2. Only the account cart: 1 KeyPro Mechanical Keyboard; header "Cart (1)"; subtotal €129.99; WELCOME10 applied; discount €13.00; total €116.99. Guest items and SAVE20 are not there (no merge).
3. Header "Cart (0)"; the cart is empty.
4. 1 KeyPro Mechanical Keyboard with WELCOME10; discount €13.00; total €116.99.

### S-13 Checkout review totals with a code, Standard and Express delivery

| Field | Value |
|---|---|
| ID | [S-13](#s-13) |
| Suite | Regression |
| Type | Positive |
| Technique | Equivalence partitioning (delivery method × code) |
| Requirement | US-09 AC5; [D-04](#d-04), [D-05](#d-05), [D-06](#d-06), [D-19](#d-19), [D-20](#d-20), [D-25](#d-25) |
| Conditions | [C-36](test-analysis.md#c-36), [C-37](test-analysis.md#c-37), [C-40](test-analysis.md#c-40), [C-41](test-analysis.md#c-41) |
| Preconditions | Guest; empty cart. Stop at the Review step; never select "Continue to payment" [D-25] |
| Data | Cart A: 1 Orbit 5G Smartphone (€499.99) + WELCOME10. Cart B: 1 EchoWave Noise Cancelling Headphones + 1 KeyPro Mechanical Keyboard (€309.98) + SAVE20. Address: Alex Morgan, 21 Innovation Street, Sofia, 1000, Bulgaria, +359 88 123 4567 |
| Priority | High |
| Status | Ready |
| Source of expected result | DECISIONS.md [D-04](#d-04), [D-05](#d-05), [D-06](#d-06), [D-19](#d-19), [D-20](#d-20), [D-25](#d-25); PRODUCT-REQUIREMENTS.md US-09 AC5; TRAINING-TEST-DATA.md "Delivery address" |

**Steps**

1. Build cart A, proceed to checkout, enter the address, choose "Standard delivery", select "Review order".
2. Select "Back", choose "Express delivery", select "Review order".
3. Change the cart to cart B (remove the Orbit 5G Smartphone line, add the two products, apply SAVE20), check out with "Express delivery" to the Review step.

**Expected result**

1. Items: Orbit 5G Smartphone × 1; Standard delivery and the address shown; subtotal €499.99; discount €50.00; shipping €0.00; tax €90.00; total €539.99.
2. Express delivery shown; shipping €14.99; tax €93.00; total €557.98.
3. Items: EchoWave Noise Cancelling Headphones × 1, KeyPro Mechanical Keyboard × 1; subtotal €309.98; discount €20.00; shipping €14.99; tax €60.99; total €365.96. Payment method display on the Review step is not asserted (open question [B-03](test-analysis.md#b-03), observation [O-02](#o-02)).

### S-14 Checkout Standard delivery below and above the €75 free-delivery threshold

| Field | Value |
|---|---|
| ID | [S-14](#s-14) |
| Suite | Regression |
| Type | Boundary |
| Technique | Boundary value analysis (nearest reachable values, [D-17](#d-17)) |
| Requirement | [D-05](#d-05), [D-06](#d-06), [D-17](#d-17), [D-19](#d-19), [D-20](#d-20) |
| Conditions | [C-38](test-analysis.md#c-38), [C-39](test-analysis.md#c-39) |
| Preconditions | Guest; empty cart; no code. Stop at the Review step [D-25] |
| Data | Below: 1 Halo Mini Smart Speaker = €59.99. Above: 2 Luma Smart Bulb Starter Kit = €89.98. Address as in [S-13](#s-13) |
| Priority | High |
| Status | Ready |
| Source of expected result | DECISIONS.md [D-05](#d-05), [D-06](#d-06), [D-17](#d-17), [D-19](#d-19), [D-20](#d-20) |

**Steps**

1. Build the €59.99 cart, check out with "Standard delivery" to the Review step.
2. Change the cart to the €89.98 cart, check out with "Standard delivery" to the Review step.

**Expected result**

1. Shipping €6.99; tax €13.40; total €80.38.
2. Shipping €0.00; tax €18.00; total €107.98. Whether the €75 threshold is compared before or after a discount is not distinguishable here (open question [B-08](test-analysis.md#b-08)); the exact €75.00 subtotal is not reachable ([O-01](#o-01)).

### S-15 Exploratory: cart summary stays consistent through many changes

| Field | Value |
|---|---|
| ID | [S-15](#s-15) |
| Suite | Exploratory |
| Type | Positive |
| Technique | Exploratory testing, 30-minute time box, charter-based |
| Requirement | US-07 AC1, US-07 AC6; [D-02](#d-02), [D-03](#d-03), [D-04](#d-04), [D-10](#d-10), [D-13](#d-13), [D-26](#d-26) |
| Conditions | [C-01](test-analysis.md#c-01), [C-02](test-analysis.md#c-02), [C-11](test-analysis.md#c-11), [C-31](test-analysis.md#c-31) |
| Preconditions | Guest; empty cart |
| Data | Any mix of the five in-stock products; WELCOME10 and SAVE20 |
| Priority | Medium |
| Status | Ready |
| Source of expected result | DECISIONS.md [D-02](#d-02), [D-03](#d-03), [D-04](#d-04), [D-10](#d-10), [D-13](#d-13), [D-26](#d-26); PRODUCT-REQUIREMENTS.md US-07 AC1, AC6 |

**Charter:** explore the cart summary while adding, changing and removing lines and applying, replacing and removing codes, to find states where the figures disagree.

**Steps**

1. Make at least 15 cart changes in varied order, including codes.
2. After each change, compare the header count and the order summary with your own calculation.
3. Record each session note and any difference.

**Expected result**

1. After every change: header count = number of units; subtotal = sum of price × quantity; discount follows [D-02](#d-02) and [D-03](#d-03) for the applied code, or is removed per [D-10](#d-10); total = subtotal − discount; no shipping or tax amount in the cart.
2. Points that touch open questions (empty cart [B-05](test-analysis.md#b-05), re-applying a removed code [B-11](test-analysis.md#b-11), inner spaces [B-10](test-analysis.md#b-10)) are noted as questions, not as defects.

---

## 6. Coverage

### 6.1 High conditions

All 23 High conditions in test-analysis.md have a scenario.

| High condition | Scenario |
|---|---|
| [C-01](test-analysis.md#c-01) | [S-01](#s-01), [S-15](#s-15) |
| [C-02](test-analysis.md#c-02) | [S-01](#s-01), [S-15](#s-15) |
| [C-05](test-analysis.md#c-05) | [S-02](#s-02) |
| [C-06](test-analysis.md#c-06) | [S-02](#s-02) |
| [C-07](test-analysis.md#c-07) | [S-02](#s-02) |
| [C-11](test-analysis.md#c-11) | [S-04](#s-04), [S-15](#s-15) |
| [C-17](test-analysis.md#c-17) | [S-04](#s-04) |
| [C-18](test-analysis.md#c-18) | [S-05](#s-05) |
| [C-19](test-analysis.md#c-19) | [S-06](#s-06) |
| [C-20](test-analysis.md#c-20) | [S-06](#s-06) |
| [C-24](test-analysis.md#c-24) | [S-04](#s-04) |
| [C-25](test-analysis.md#c-25) | [S-07](#s-07) |
| [C-26](test-analysis.md#c-26) | [S-07](#s-07) |
| [C-27](test-analysis.md#c-27) | [S-08](#s-08) |
| [C-29](test-analysis.md#c-29) | [S-09](#s-09) |
| [C-30](test-analysis.md#c-30) | [S-09](#s-09) |
| [C-31](test-analysis.md#c-31) | [S-05](#s-05), [S-15](#s-15) |
| [C-32](test-analysis.md#c-32) | [S-10](#s-10) |
| [C-34](test-analysis.md#c-34) | [S-11](#s-11) |
| [C-36](test-analysis.md#c-36) | [S-13](#s-13) |
| [C-37](test-analysis.md#c-37) | [S-13](#s-13) |
| [C-38](test-analysis.md#c-38) | [S-14](#s-14) |
| [C-40](test-analysis.md#c-40) | [S-13](#s-13) |

### 6.2 Medium and Low conditions

| Condition | Scenario | Note |
|---|---|---|
| [C-03](test-analysis.md#c-03), [C-04](test-analysis.md#c-04) | [S-01](#s-01) | |
| [C-08](test-analysis.md#c-08) | [S-02](#s-02) | |
| [C-09](test-analysis.md#c-09) | [S-03](#s-03) | |
| [C-10](test-analysis.md#c-10) | — | Not designed: product page quantity range (Medium); limit of 15 scenarios. Candidate for the next design round |
| [C-12](test-analysis.md#c-12), [C-13](test-analysis.md#c-13), [C-14](test-analysis.md#c-14), [C-15](test-analysis.md#c-15), [C-16](test-analysis.md#c-16) | [S-12](#s-12) | |
| [C-21](test-analysis.md#c-21), [C-22](test-analysis.md#c-22) | [S-08](#s-08) | |
| [C-23](test-analysis.md#c-23) | [S-06](#s-06) | |
| [C-28](test-analysis.md#c-28) | [S-07](#s-07) | |
| [C-33](test-analysis.md#c-33) | [S-11](#s-11) | |
| [C-35](test-analysis.md#c-35) | — | Review only, no scenario [D-18] |
| [C-39](test-analysis.md#c-39) | [S-14](#s-14) | |
| [C-41](test-analysis.md#c-41) | [S-13](#s-13) | Payment method display not asserted ([B-03](test-analysis.md#b-03)) |

Scenarios that use [D-17](#d-17) to [D-26](#d-26) (re-check if the Product Owner changes them, open question [B-01](test-analysis.md#b-01)): [S-02](#s-02), [S-04](#s-04), [S-06](#s-06), [S-07](#s-07), [S-08](#s-08), [S-09](#s-09), [S-11](#s-11), [S-12](#s-12), [S-13](#s-13), [S-14](#s-14), [S-15](#s-15).

## 7. Quality check

| # | Check | Result |
|---|---|---|
| 1 | Every scenario has an expected result | **Pass**: 15 of 15 |
| 2 | Every High condition has a scenario | **Pass**: 23 of 23 (section 6.1) |
| 3 | Scenario IDs are unique and continuous | **Pass**: [S-01](#s-01) to [S-15](#s-15), no gaps |
| 4 | Counts are correct | **Pass**: suites 2 Smoke + 12 Regression + 1 Exploratory = 15; types 7 Positive + 2 Negative + 6 Boundary = 15; status 15 Ready + 0 Blocked + 0 Needs instructor approval = 15; priority 12 High + 3 Medium = 15 |
| 5 | At most 15 scenarios | **Pass**: 15 |
| 6 | Only controls that exist are used | **Pass**: every control in the steps is listed in section 3 |
| 7 | No Playwright code and no actual results | **Pass** |
| 8 | Open points are not decided | **Pass**: [B-02](test-analysis.md#b-02) was settled as [D-27](#d-27) before [S-11](#s-11) was made Ready; [B-03](test-analysis.md#b-03), [B-08](test-analysis.md#b-08) and [B-09](test-analysis.md#b-09) are named where they apply and not asserted |

---

## 8. Appendix: Product Owner decisions

Copied from [requirements/DECISIONS.md](../../requirements/DECISIONS.md) on 2026-12-13 so that decision references in this document can link to them. DECISIONS.md stays the authoritative version.

<a id="dec-header"></a>Product Owner: Slav Astinov. Authoritative for cart and promotion testing.

| ID | Topic | Decision |
|---|---|---|
| <a id="d-01"></a>D-01 | SAVE20 | €20 off, item subtotal €200 or more |
| <a id="d-02"></a>D-02 | Who and what codes apply to | WELCOME10 (10%, no minimum) and SAVE20: every product, guests and customers, repeat use |
| <a id="d-03"></a>D-03 | Rounding | Half up to the cent |
| <a id="d-04"></a>D-04 | Cart total | Subtotal minus discount, never below €0; shipping and tax at checkout |
| <a id="d-05"></a>D-05 | Tax | Prices exclude tax; 20% on subtotal minus discount plus shipping |
| <a id="d-06"></a>D-06 | Shipping | Standard free from €75 subtotal, else €6.99; Express €14.99 |
| <a id="d-07"></a>D-07 | Discount reach | Products only, capped at subtotal |
| <a id="d-08"></a>D-08 | Minimum compared with | Item subtotal before discount |
| <a id="d-09"></a>D-09 | Second code | New valid code replaces; refused code keeps the current one |
| <a id="d-10"></a>D-10 | Cart changes | Re-check the code; remove it with a message if no longer valid |
| <a id="d-11"></a>D-11 | Code input | Ignore case and surrounding spaces |
| <a id="d-12"></a>D-12 | Invalid quantity | 0 or above stock is refused with a message; quantity unchanged |
| <a id="d-13"></a>D-13 | Item count | Number of units |
| <a id="d-14"></a>D-14 | Guest cart at sign-in | Saved account cart is shown; no merge |
| <a id="d-15"></a>D-15 | Category codes, "no eligible products" | Deferred; mark as Blocked |
| <a id="d-16"></a>D-16 | Environment | https://nexacart.automationaid.eu/, Chromium, own trainee account; admin and checkout only when assigned |
| <a id="d-17"></a>D-17 | Exact €200 and €75 boundaries | Test nearest cart totals just below and just above each; exact boundary is accepted residual risk |
| <a id="d-18"></a>D-18 | €0 floor ([D-04](#d-04)) and cap ([D-07](#d-07)) | Verified by review only; accepted residual risk |
| <a id="d-19"></a>D-19 | Free-shipping threshold basis | €75 compared with item subtotal before discount |
| <a id="d-20"></a>D-20 | Tax rounding | Round discount to the cent first; then 20% on subtotal minus discount plus shipping, rounded once half up |
| <a id="d-21"></a>D-21 | Other invalid quantity | Negative, decimal or non-numeric is refused with a message; quantity unchanged |
| <a id="d-22"></a>D-22 | Sign-in and sign-out cart | At sign-in the guest cart and its code are discarded; account cart keeps its own code, re-checked per [D-10](#d-10); after sign-out the guest cart is empty |
| <a id="d-23"></a>D-23 | Refusal and removal messages | Message states the reason: invalid, expired, minimum €200 not met, or no longer valid; exact wording not asserted |
| <a id="d-24"></a>D-24 | Same code entered again | No change: applied once, no doubled discount, no error |
| <a id="d-25"></a>D-25 | Checkout assignment | Checkout assigned up to the review step, without payment |
| <a id="d-26"></a>D-26 | Cart lines | Cart shows only subtotal, discount and total; a shipping or tax line in the cart is a defect |
| <a id="d-27"></a>D-27 | Percentage discount rounding level | WELCOME10 10% is calculated once on the whole item subtotal with exact values (no rounding per line or per unit); only the result is rounded half up to the cent |
| <a id="d-28"></a>D-28 | Trainee account | `trainee03@nexacart.test` (Learner 03) is the own trainee account of [D-16](#d-16) for every signed-in test; password in TRAINING-TEST-DATA.md "Accounts" |

<a id="dec-footer"></a>If the application behaves differently from a decision, keep the expected result and report it.

D-17 to D-26 were added on 2026-12-13. They resolve open questions Q1–Q10 of `artifacts/refined/master-test-plan.md`, using the recommended options.

D-27 was added on 2026-12-13. It answers open question [B-02](test-analysis.md#b-02) of `artifacts/refined/test-analysis.md`.

D-28 was added on 2026-12-13 to record the account chosen for this work.
