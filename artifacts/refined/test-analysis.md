# NexaCart — Test Analysis: Cart and promotion codes

| | |
|---|---|
| Document | Test analysis, refined |
| Feature | Cart and promotion codes |
| Date | 2026-12-13 |
| Status | Draft; 11 open questions (section 3) |
| Test plan | [master-test-plan.md](master-test-plan.md) |
| Account | `trainee03@nexacart.test` (Learner 03) [TTD "Accounts"; DEC [D-16](#d-16)] |

## Contents

- [1. Summary](#1-summary)
- [2. Scope and test basis](#2-scope-and-test-basis)
  - [2.1 Sources](#21-sources)
  - [2.2 Acceptance criteria analysed](#22-acceptance-criteria-analysed)
  - [2.3 Conventions](#23-conventions)
- [3. Test basis review](#3-test-basis-review)
- [4. Test conditions](#4-test-conditions)
  - [4.1 Cart contents and figures](#41-cart-contents-and-figures)
  - [4.2 Cart persistence and sign-in](#42-cart-persistence-and-sign-in)
  - [4.3 Applying, refusing and removing codes](#43-applying-refusing-and-removing-codes)
  - [4.4 One code per cart and replacement](#44-one-code-per-cart-and-replacement)
  - [4.5 Re-checking the code after cart changes](#45-re-checking-the-code-after-cart-changes)
  - [4.6 Discount amount and rounding](#46-discount-amount-and-rounding)
  - [4.7 Checkout review step (up to review, without payment)](#47-checkout-review-step-up-to-review-without-payment)
- [5. Test data reference](#5-test-data-reference)
- [6. Traceability](#6-traceability)
  - [6.1 Acceptance criteria](#61-acceptance-criteria)
  - [6.2 Decisions](#62-decisions)
- [7. Coverage check](#7-coverage-check)
  - [7.1 Check results](#71-check-results)
  - [7.2 Risk coverage](#72-risk-coverage)
  - [7.3 Gaps and residual risk](#73-gaps-and-residual-risk)
  - [7.4 Dependency on unconfirmed decisions](#74-dependency-on-unconfirmed-decisions)
- [8. Appendix: Product Owner decisions](#8-appendix-product-owner-decisions)

## 1. Summary

- **Feature analysed:** the cart and promotion codes, PRD US-07 and US-08, plus the parts of US-01, US-03 and US-09 that the master test plan puts in scope [master-test-plan.md §3.1].
- **Test basis review:** 15 findings: 2 High, 5 Medium and 8 Low. 11 findings are still open questions; 4 are settled by decisions [D-02](#d-02), [D-15](#d-15), [D-18](#d-18) and [D-27](#d-27) (section 3).
- **Test conditions:** 41 conditions: 23 High, 17 Medium and 1 Low priority (section 4).
- **Coverage:** every acceptance criterion of US-07 and US-08 maps to at least one condition, or is deferred with a reason (section 6).
- **Coverage check:** all 8 checks pass; 2 findings have no condition yet ([B-04](#b-04), [B-05](#b-05)). See section 7.
- **Still open:** the order of the checkout steps ([B-03](#b-03)) affects High-priority conditions. The rounding level of the WELCOME10 discount ([B-02](#b-02)) was settled on 2026-12-13 as [D-27](#d-27).

## 2. Scope and test basis

### 2.1 Sources

| Tag | File |
|---|---|
| **PRD** | `ai-powered-testing-course-main/docs/requirements/PRODUCT-REQUIREMENTS.md` |
| **TEC** | `ai-powered-testing-course-main/docs/requirements/TRAINING-EXECUTION-CONTRACT.md` |
| **TTD** | `ai-powered-testing-course-main/docs/requirements/TRAINING-TEST-DATA.md` |
| **DEC** | `Course-december-day2/requirements/DECISIONS.md` (copied in section 8; authoritative where sources differ) |
| **MTP** | `artifacts/refined/master-test-plan.md` |
| **Derived** | Arithmetic on prices and stock in TTD; no new behaviour |

### 2.2 Acceptance criteria analysed

| Story | Criteria | Why |
|---|---|---|
| US-07 Maintain a shopping cart | AC1–AC6 | Feature under analysis [PRD] |
| US-08 Apply promotion codes | AC1–AC5 | Feature under analysis [PRD] |
| US-01 Browse the catalog | AC4 | Cart entry point [MTP §3.1] |
| US-03 View product details | AC3–AC4 | Cart entry point [MTP §3.1] |
| US-09 Complete checkout | AC5 | Checkout up to the review step [DEC [D-25](#d-25); MTP §3.1] |
| US-15 Manage promotions and orders | AC1–AC2 | Deferred: admin only when assigned [DEC [D-16](#d-16); MTP §3.2] |

### 2.3 Conventions

- Expected results come from DEC first, then PRD and TTD [DEC [header](#dec-header)].
- Money values are calculated in cents with half-up rounding [DEC [D-03](#d-03)]. Each expected value can be recalculated from TTD prices.
- Conditions that rely on [D-17](#d-17) to [D-26](#d-26) depend on open question [B-01](#b-01).
- Signed-in conditions use the trainee03 account (`trainee03@nexacart.test`); no other learner account is used [TTD "Accounts", "Shared-environment rules" item 2; DEC [D-16](#d-16)].
- Priority comes from the master test plan's risks (R1–R10) [MTP §4].
- No test steps are given here; they belong to test design [MTP §2].

---

## 3. Test basis review

Severity: **High** = changes the expected result of a High-priority condition; **Medium** = changes coverage or a Medium-priority result; **Low** = clarification or already settled.

| ID | Finding | Requirement | Severity | Assumption or question |
|---|---|---|---|---|
| <a id="b-01"></a>B-01 | [D-17](#d-17) to [D-26](#d-26) were added using recommended options to close the master plan's questions; the file does not record the Product Owner's confirmation. | DEC [D-17](#d-17)–[D-26](#d-26) (note under the table) | High | **Question:** Does the Product Owner confirm [D-17](#d-17) to [D-26](#d-26)? Until then, conditions that use them may change. |
| <a id="b-02"></a>B-02 | The level at which the 10% WELCOME10 discount is rounded is not defined. The result differs by level: 6×Luma (€269.94) gives €26.99 rounded once on the subtotal but €27.00 rounded per unit; 1×Halo + 5×Luma (€284.94) gives €28.49 on the subtotal but €28.50 per line [Derived]. | DEC [D-02](#d-02), [D-03](#d-03), [D-20](#d-20) | High | Settled: 10% of the exact item subtotal, calculated once, rounded half up to the cent; no rounding per line or per unit [DEC [D-27](#d-27)]. No question. |
| <a id="b-03"></a>B-03 | The order of the checkout steps differs between sources. PRD lists address, delivery method, payment, review; TEC lists address, delivery, review, then payment. [D-25](#d-25) assigns checkout "up to the review step, without payment". | PRD US-09 AC1, AC5; TEC "Customer checkout flow"; DEC [D-25](#d-25) | Medium | **Question:** Can the review step be reached without selecting or entering a payment method? If not, which payment method may be selected without submitting it? |
| <a id="b-04"></a>B-04 | "Repeat use" of WELCOME10 and SAVE20 is not defined: reuse across orders, across carts, or after removal from the same cart. Reuse across orders needs a submitted order, and payment is not assigned. | DEC [D-02](#d-02), [D-25](#d-25) | Medium | **Question:** What does "repeat use" cover? Reuse across orders is deferred while payment is not assigned. |
| <a id="b-05"></a>B-05 | Behaviour of a code when its cart is emptied is not defined. WELCOME10 has no minimum, so [D-10](#d-10) does not clearly remove it. | DEC [D-02](#d-02), [D-10](#d-10); PRD US-07 AC2 | Medium | **Question:** Is the code kept, removed with a message, or removed silently when the last item is removed? |
| <a id="b-06"></a>B-06 | "Available stock" is not defined in the shared environment: whether other learners' carts or orders reduce it. Stock-boundary data (e.g. Orbit 5G stock 5) may change during a cycle. | PRD US-07 AC3, US-03 AC3; DEC [D-12](#d-12); TTD catalogue | Medium | **Assumption:** stock is shared and can change [MTP §8 A1]. **Question:** Do items in other carts reduce available stock, or only submitted orders? |
| <a id="b-07"></a>B-07 | The end of an "active browser session" for the guest cart is not defined (tab close, browser close, time-out). | PRD US-07 AC4 | Medium | **Question:** What ends the guest session? Until answered, only persistence within one open browser is tested. |
| <a id="b-08"></a>B-08 | [D-19](#d-19) (free-shipping threshold compared before discount) cannot be told apart from "after discount" with seeded codes. No reachable subtotal of €75 or more falls below €75 after WELCOME10 (the nearest is €89.98 → €80.98), and SAVE20 needs €200 [Derived]. | DEC [D-06](#d-06), [D-19](#d-19) | Low | **Question:** Is this accepted as residual risk, like [D-17](#d-17)? |
| <a id="b-09"></a>B-09 | The content of the quantity refusal message is not defined. [D-23](#d-23) covers promotion codes only. | DEC [D-12](#d-12), [D-21](#d-21), [D-23](#d-23) | Low | **Question:** Must the message state the reason (e.g. "only 5 in stock"), or is any visible refusal message enough? |
| <a id="b-10"></a>B-10 | [D-11](#d-11) covers case and surrounding spaces only. Spaces inside a code or extra characters (e.g. "SAVE 20") are not defined. | DEC [D-11](#d-11) | Low | **Question:** Are inner spaces and other characters treated as an invalid code? |
| <a id="b-11"></a>B-11 | Re-applying a code after [D-10](#d-10) removed it, once the cart qualifies again, is not defined. | DEC [D-10](#d-10) | Low | **Assumption** in the master plan [MTP §8 A5]. **Question:** Can the removed code be applied again? |
| <a id="b-12"></a>B-12 | [D-22](#d-22) says the account cart's code is "re-checked per [D-10](#d-10)", but [D-10](#d-10) is triggered by cart changes. It is not stated whether a re-check also happens at sign-in. | DEC [D-10](#d-10), [D-22](#d-22) | Low | **Question:** Is the account cart's code re-checked at sign-in, or only at the next cart change? |
| <a id="b-13"></a>B-13 | TTD describes WELCOME10 as "10% discount on eligible orders"; DEC says every product, no minimum. | TTD "Promotion codes"; DEC [D-02](#d-02) | Low | Settled: DEC is authoritative [DEC [header](#dec-header)]. No question. |
| <a id="b-14"></a>B-14 | US-08 AC5 (total never below zero) cannot be triggered with seeded codes: WELCOME10 is 10% and SAVE20 needs €200 [Derived]. | PRD US-08 AC5; DEC [D-04](#d-04), [D-07](#d-07) | Low | Settled: verified by review only [DEC [D-18](#d-18)]. No question. |
| <a id="b-15"></a>B-15 | The "no eligible products" refusal reason and category eligibility have no seeded data. | PRD US-08 AC3, US-15 AC2 | Low | Settled: Blocked [DEC [D-15](#d-15)]. No question. |

---

## 4. Test conditions

Data uses the reset catalogue: Halo €59.99, Luma €44.99, EchoWave €179.99, KeyPro €129.99, Orbit 5G €499.99 (stock 5), Vector Wireless Controller €69.99 (stock 0) [TTD]. Short names are used below.

### 4.1 Cart contents and figures

| ID | Requirement | Condition | Priority | Data | Observable expected result |
|---|---|---|---|---|---|
| <a id="c-01"></a>C-01 | PRD US-07 AC1 | Adding an in-stock product updates item count and subtotal | High (R8) | Empty cart; add 1×Halo, then 1×Luma | Count 1 → 2; subtotal €59.99 → €104.98 |
| <a id="c-02"></a>C-02 | PRD US-07 AC1; DEC [D-13](#d-13) | Item count is the number of units, not lines | High (R8) | 2×Halo + 1×Luma (2 lines) | Count 3; subtotal €164.97 |
| <a id="c-03"></a>C-03 | PRD US-07 AC2 | Changing a line's quantity updates count and subtotal | Medium (R8) | 1×Halo → quantity 3 | Count 3; subtotal €179.97 |
| <a id="c-04"></a>C-04 | PRD US-07 AC2 | Removing a line updates count and subtotal | Medium (R8) | 1×Halo + 1×Luma; remove Luma | Count 1; subtotal €59.99; Luma line gone |
| <a id="c-05"></a>C-05 | PRD US-07 AC3; DEC [D-12](#d-12) | Quantity equal to available stock is accepted | High (R5) | Orbit 5G, quantity = stock shown (baseline 5) | Quantity 5 accepted; subtotal €2,499.95 ([B-06](#b-06)) |
| <a id="c-06"></a>C-06 | PRD US-07 AC3; DEC [D-12](#d-12) | Quantity above available stock is refused | High (R5) | Orbit 5G at 1, change to stock + 1 (baseline 6) | Refusal message shown; quantity stays 1; subtotal €499.99 |
| <a id="c-07"></a>C-07 | DEC [D-12](#d-12) | Quantity 0 is refused | High (R5) | 1×Halo, change to 0 | Refusal message shown; quantity stays 1; line still in cart |
| <a id="c-08"></a>C-08 | DEC [D-21](#d-21) | Negative, decimal and non-numeric quantity is refused | Medium (R5) | 1×Halo, change to −1, 1.5, "abc" | Refusal message shown each time; quantity stays 1 ([B-09](#b-09)) |
| <a id="c-09"></a>C-09 | PRD US-01 AC4, US-03 AC4 | Out-of-stock product cannot be added to the cart | Medium (R5) | Vector Wireless Controller (stock 0) | Product visible with out-of-stock state; no way to add it; cart count unchanged |
| <a id="c-10"></a>C-10 | PRD US-03 AC3 | Product page quantity selection runs from 1 to available stock | Medium (R5) | Orbit 5G (baseline stock 5) | Quantities 1–5 selectable; 0 and 6 not selectable ([B-06](#b-06)) |
| <a id="c-11"></a>C-11 | PRD US-07 AC6; DEC [D-04](#d-04), [D-26](#d-26) | Cart subtotal excludes discount, shipping and tax; cart shows only subtotal, discount and total | High (R8) | 1×Luma + WELCOME10 | Subtotal €44.99; discount €4.50; total €40.49; no shipping or tax line |

### 4.2 Cart persistence and sign-in

| ID | Requirement | Condition | Priority | Data | Observable expected result |
|---|---|---|---|---|---|
| <a id="c-12"></a>C-12 | PRD US-07 AC4 | Guest cart persists during the active browser session | Medium (R6) | Guest; 1×Halo; navigate and reload in the same browser | Cart still 1×Halo, subtotal €59.99 ([B-07](#b-07)) |
| <a id="c-13"></a>C-13 | PRD US-07 AC5 | Signed-in cart is available after signing out and in again | Medium (R6) | trainee03; 2×Halo | After sign-in: 2×Halo, count 2, subtotal €119.98 |
| <a id="c-14"></a>C-14 | DEC [D-14](#d-14), [D-22](#d-22) | At sign-in the saved account cart is shown; the guest cart is discarded, not merged | Medium (R6) | trainee03 account cart 1×KeyPro; guest cart 1×Luma | After sign-in: only 1×KeyPro; count 1; subtotal €129.99 |
| <a id="c-15"></a>C-15 | DEC [D-22](#d-22) | At sign-in the guest cart's code is discarded; the account cart keeps its own code | Medium (R6) | trainee03 account cart 1×KeyPro + WELCOME10; guest cart 2×Halo + 2×Luma + SAVE20 | After sign-in: WELCOME10 applied, discount €13.00, total €116.99; SAVE20 not applied ([B-12](#b-12)) |
| <a id="c-16"></a>C-16 | DEC [D-22](#d-22) | After sign-out the guest cart is empty | Medium (R6) | trainee03 signed in with a non-empty cart; sign out | Cart count 0; cart is empty |

### 4.3 Applying, refusing and removing codes

| ID | Requirement | Condition | Priority | Data | Observable expected result |
|---|---|---|---|---|---|
| <a id="c-17"></a>C-17 | PRD US-08 AC2; DEC [D-02](#d-02) | WELCOME10 applies to a guest cart with no minimum | High (R1) | Guest; 1×Luma €44.99 | Code WELCOME10 shown; discount €4.50; total €40.49 |
| <a id="c-18"></a>C-18 | PRD US-08 AC2; DEC [D-02](#d-02) | WELCOME10 applies to a signed-in customer's cart | High (R1) | trainee03; 1×Halo €59.99 | Code shown; discount €6.00; total €53.99 |
| <a id="c-19"></a>C-19 | PRD US-08 AC2; DEC [D-01](#d-01), [D-17](#d-17) | SAVE20 applies at the nearest reachable subtotal above €200 | High (R3) | 2×Halo + 2×Luma = €209.96 | Code SAVE20 shown; discount €20.00; total €189.96 |
| <a id="c-20"></a>C-20 | PRD US-08 AC3; DEC [D-01](#d-01), [D-17](#d-17), [D-23](#d-23) | SAVE20 is refused at the nearest reachable subtotal below €200, with the minimum reason | High (R3) | 1×Halo + 3×Luma = €194.96 | Refusal message states the €200 minimum is not met; no discount; total €194.96 |
| <a id="c-21"></a>C-21 | PRD US-08 AC3; DEC [D-23](#d-23) | An invalid code is refused with the invalid reason | Medium (R7) | INVALIDCODE; 1×Luma | Message states the code is invalid; no discount; total €44.99 |
| <a id="c-22"></a>C-22 | PRD US-08 AC3; DEC [D-23](#d-23) | An expired code is refused with the expired reason | Medium (R7) | EXPIRED2025; 1×Luma | Message states the code is expired; no discount; total €44.99 |
| <a id="c-23"></a>C-23 | DEC [D-11](#d-11) | Code input ignores case and surrounding spaces | Medium (R7) | " welcome10 " on 1×Luma; "Save20" on €209.96 | Accepted as WELCOME10 (discount €4.50) and SAVE20 (discount €20.00) ([B-10](#b-10)) |
| <a id="c-24"></a>C-24 | PRD US-08 AC4 | Removing a code restores the undiscounted total | High (R8) | 1×Luma + WELCOME10; remove the code | No code shown; no discount; total €44.99 |

### 4.4 One code per cart and replacement

| ID | Requirement | Condition | Priority | Data | Observable expected result |
|---|---|---|---|---|---|
| <a id="c-25"></a>C-25 | PRD US-08 AC1; DEC [D-08](#d-08), [D-09](#d-09) | SAVE20 replaces WELCOME10, and its minimum is compared with the subtotal before discount | High (R3, R4) | €209.96 with WELCOME10 (discount €21.00, total €188.96); then SAVE20 | SAVE20 accepted and the only code; discount €20.00; total €189.96 |
| <a id="c-26"></a>C-26 | PRD US-08 AC1; DEC [D-09](#d-09) | A valid code replaces the current one even when its discount is smaller | High (R4) | €209.96 with SAVE20; then WELCOME10 | WELCOME10 is the only code; discount €21.00; total €188.96 |
| <a id="c-27"></a>C-27 | DEC [D-09](#d-09), [D-23](#d-23) | A refused code keeps the current code | High (R4) | 1×Luma + WELCOME10; then INVALIDCODE, EXPIRED2025, SAVE20 | Each refused with its reason; WELCOME10 still applied; discount €4.50; total €40.49 |
| <a id="c-28"></a>C-28 | DEC [D-24](#d-24) | Entering the applied code again changes nothing | Medium (R4) | 1×Luma + WELCOME10; enter WELCOME10 again | Code applied once; discount €4.50; total €40.49; no error message |

### 4.5 Re-checking the code after cart changes

| ID | Requirement | Condition | Priority | Data | Observable expected result |
|---|---|---|---|---|---|
| <a id="c-29"></a>C-29 | DEC [D-01](#d-01), [D-10](#d-10), [D-23](#d-23) | SAVE20 is removed with a message when the subtotal falls below €200 | High (R2) | €209.96 + SAVE20; remove 1×Luma (subtotal €164.97) | SAVE20 removed; message states it is no longer valid; no discount; total €164.97 ([B-11](#b-11)) |
| <a id="c-30"></a>C-30 | DEC [D-10](#d-10) | SAVE20 stays applied when the subtotal stays at or above €200 | High (R2) | €209.96 + SAVE20; add 1×Luma (subtotal €254.95) | SAVE20 still applied; discount €20.00; total €234.95 |
| <a id="c-31"></a>C-31 | DEC [D-02](#d-02), [D-03](#d-03), [D-10](#d-10) | WELCOME10 is recalculated after a quantity change | High (R1, R2) | 1×Luma + WELCOME10; quantity → 2 (subtotal €89.98) | WELCOME10 still applied; discount €9.00; total €80.98 |

### 4.6 Discount amount and rounding

| ID | Requirement | Condition | Priority | Data | Observable expected result |
|---|---|---|---|---|---|
| <a id="c-32"></a>C-32 | DEC [D-03](#d-03) | A discount with half a cent is rounded up | High (R1) | 5×Luma = €224.95 + WELCOME10 (10% = €22.495) | Discount €22.50 (not €22.49); total €202.45 |
| <a id="c-33"></a>C-33 | DEC [D-03](#d-03), [D-27](#d-27) | Half up is used, not round-half-to-even | Medium (R1) | 12×Luma + 3×Halo = €719.85 + WELCOME10 (10% = €71.985) | Discount €71.99 (not €71.98 from half-to-even, not €72.00 from per-unit rounding); total €647.86. Uses all Luma stock ([B-06](#b-06)) |
| <a id="c-34"></a>C-34 | DEC [D-02](#d-02), [D-03](#d-03), [D-27](#d-27) | The discount on a multi-unit cart is 10% of the whole subtotal, rounded once | High (R1) | 6×Luma = €269.94 + WELCOME10 (10% = €26.994) | Discount €26.99 (not €27.00 from per-unit rounding); total €242.95 |
| <a id="c-35"></a>C-35 | PRD US-08 AC5; DEC [D-04](#d-04), [D-07](#d-07), [D-18](#d-18) | The discount never exceeds the subtotal and the cart total never goes below €0 | Low (R1) | None reachable with seeded codes ([B-14](#b-14)) | Verified by review only [DEC [D-18](#d-18)] |

### 4.7 Checkout review step (up to review, without payment)

| ID | Requirement | Condition | Priority | Data | Observable expected result |
|---|---|---|---|---|---|
| <a id="c-36"></a>C-36 | PRD US-09 AC5; DEC [D-04](#d-04), [D-05](#d-05), [D-06](#d-06), [D-20](#d-20), [D-25](#d-25) | Review totals with WELCOME10 and free Standard shipping | High (R9) | 1×Orbit 5G €499.99 + WELCOME10; Standard | Subtotal €499.99; discount €50.00; shipping €0.00; tax €90.00; total €539.99 ([B-03](#b-03)) |
| <a id="c-37"></a>C-37 | DEC [D-05](#d-05), [D-06](#d-06), [D-20](#d-20) | Express costs €14.99 at any subtotal, and shipping is taxed | High (R9) | Same cart; Express | Shipping €14.99; tax €93.00; total €557.98 |
| <a id="c-38"></a>C-38 | DEC [D-05](#d-05), [D-06](#d-06), [D-17](#d-17) | Standard shipping below €75 is charged and taxed | High (R9) | 1×Halo €59.99, no code; Standard | Shipping €6.99; tax €13.40; total €80.38 |
| <a id="c-39"></a>C-39 | DEC [D-06](#d-06), [D-17](#d-17), [D-19](#d-19) | Standard shipping is free at the nearest reachable subtotal above €75 | Medium (R9) | 2×Luma €89.98, no code; Standard | Shipping €0.00; tax €18.00; total €107.98 ([B-08](#b-08)) |
| <a id="c-40"></a>C-40 | DEC [D-01](#d-01), [D-05](#d-05), [D-20](#d-20) | Tax is 20% of subtotal − SAVE20 + Express shipping | High (R9) | 1×EchoWave + 1×KeyPro = €309.98 + SAVE20; Express | Discount €20.00; shipping €14.99; tax €60.99; total €365.96 |
| <a id="c-41"></a>C-41 | PRD US-09 AC5; DEC [D-25](#d-25) | The review step shows the cart's items, quantities, delivery address and delivery method | Medium (R9) | Any cart above; TTD delivery address | Items and quantities match the cart; TTD address and chosen method shown. Payment method display is open ([B-03](#b-03)) |

---

## 5. Test data reference

All values are derived from TTD prices and stock, calculated in cents, half up [DEC [D-03](#d-03)].

| Purpose | Cart | Subtotal | Note |
|---|---|---:|---|
| Nearest below €75 | 1×Halo | €59.99 | No reachable subtotal between €59.99 and €89.98 [Derived] |
| Nearest above €75 | 2×Luma | €89.98 | |
| Nearest below €200 | 1×Halo + 3×Luma | €194.96 | Exact €200.00 is unreachable [MTP §4.1; DEC [D-17](#d-17)] |
| Nearest above €200 | 2×Halo + 2×Luma | €209.96 | WELCOME10 on this cart = €21.00 |
| Half-cent tie | 5×Luma | €224.95 | 10% = €22.495 |
| Half up vs half-even | 12×Luma + 3×Halo | €719.85 | 10% = €71.985; uses all 12 Luma |
| Rounding on the whole subtotal | 6×Luma | €269.94 | 10% = €26.994 → €26.99 [DEC [D-27](#d-27)] |
| Stock boundary | Orbit 5G | €499.99 each | Baseline stock 5; check the shown stock first ([B-06](#b-06)) |
| Out of stock | Vector Wireless Controller | — | Stock 0 |
| Customer account | `trainee03@nexacart.test` | — | Learner 03; password in TTD "Accounts". Signed-in conditions [C-13](#c-13) to [C-16](#c-16) and [C-18](#c-18) use this account [DEC [D-16](#d-16)] |
| Codes | WELCOME10, SAVE20, EXPIRED2025, INVALIDCODE | — | SMART15 must not be used [TTD] |
| Address | TTD delivery address (Alex Morgan, Sofia) | — | Checkout up to review only [DEC [D-25](#d-25)] |

---

## 6. Traceability

### 6.1 Acceptance criteria

| Criterion | Conditions | Status |
|---|---|---|
| US-07 AC1 | [C-01](#c-01), [C-02](#c-02) | Covered |
| US-07 AC2 | [C-03](#c-03), [C-04](#c-04) | Covered |
| US-07 AC3 | [C-05](#c-05), [C-06](#c-06) | Covered; data depends on [B-06](#b-06) |
| US-07 AC4 | [C-12](#c-12) | Partly covered: session end is open ([B-07](#b-07)) |
| US-07 AC5 | [C-13](#c-13) | Covered |
| US-07 AC6 | [C-11](#c-11) | Covered |
| US-08 AC1 | [C-25](#c-25), [C-26](#c-26) | Covered |
| US-08 AC2 | [C-17](#c-17), [C-18](#c-18), [C-19](#c-19) | Covered |
| US-08 AC3 | [C-20](#c-20), [C-21](#c-21), [C-22](#c-22) | Partly covered. "No eligible products" deferred: Blocked [DEC [D-15](#d-15)] |
| US-08 AC4 | [C-24](#c-24) | Covered |
| US-08 AC5 | [C-35](#c-35) | Deferred to review: not reachable with seeded codes [DEC [D-18](#d-18)] |
| US-01 AC4 | [C-09](#c-09) | Covered |
| US-03 AC3 | [C-10](#c-10) | Covered; data depends on [B-06](#b-06) |
| US-03 AC4 | [C-09](#c-09) | Covered |
| US-09 AC5 | [C-36](#c-36) to [C-41](#c-41) | Covered up to the review step; payment method display open ([B-03](#b-03)) |
| US-15 AC1–AC2 | — | Deferred: admin only when assigned [DEC [D-16](#d-16)]; category eligibility Blocked [DEC [D-15](#d-15)] |

### 6.2 Decisions

| Decision | Conditions | Status |
|---|---|---|
| [D-01](#d-01) | [C-19](#c-19), [C-20](#c-20), [C-29](#c-29), [C-40](#c-40) | Covered |
| [D-02](#d-02) | [C-17](#c-17), [C-18](#c-18), [C-31](#c-31) | Partly: "repeat use" open ([B-04](#b-04)) |
| [D-03](#d-03) | [C-31](#c-31), [C-32](#c-32), [C-33](#c-33), [C-34](#c-34) | Covered |
| [D-04](#d-04) | [C-11](#c-11), [C-35](#c-35), [C-36](#c-36) | Covered; floor by review only |
| [D-05](#d-05) | [C-36](#c-36) to [C-40](#c-40) | Covered |
| [D-06](#d-06) | [C-37](#c-37), [C-38](#c-38), [C-39](#c-39) | Covered |
| [D-07](#d-07) | [C-35](#c-35) | Review only [DEC [D-18](#d-18)] |
| [D-08](#d-08) | [C-25](#c-25) | Covered |
| [D-09](#d-09) | [C-25](#c-25), [C-26](#c-26), [C-27](#c-27) | Covered |
| [D-10](#d-10) | [C-29](#c-29), [C-30](#c-30), [C-31](#c-31) | Covered; empty cart open ([B-05](#b-05)) |
| [D-11](#d-11) | [C-23](#c-23) | Covered; inner spaces open ([B-10](#b-10)) |
| [D-12](#d-12) | [C-05](#c-05), [C-06](#c-06), [C-07](#c-07) | Covered |
| [D-13](#d-13) | [C-02](#c-02) | Covered |
| [D-14](#d-14) | [C-14](#c-14) | Covered |
| [D-15](#d-15) | — | Blocked |
| [D-16](#d-16) | All | Environment for every condition |
| [D-17](#d-17) | [C-19](#c-19), [C-20](#c-20), [C-38](#c-38), [C-39](#c-39) | Covered (data choice) |
| [D-18](#d-18) | [C-35](#c-35) | Review only |
| [D-19](#d-19) | [C-39](#c-39) | Partly: not distinguishable with seeded codes ([B-08](#b-08)) |
| [D-20](#d-20) | [C-36](#c-36) to [C-40](#c-40) | Covered |
| [D-21](#d-21) | [C-08](#c-08) | Covered |
| [D-22](#d-22) | [C-14](#c-14), [C-15](#c-15), [C-16](#c-16) | Covered; re-check timing open ([B-12](#b-12)) |
| [D-23](#d-23) | [C-20](#c-20), [C-21](#c-21), [C-22](#c-22), [C-27](#c-27), [C-29](#c-29) | Covered |
| [D-24](#d-24) | [C-28](#c-28) | Covered |
| [D-25](#d-25) | [C-36](#c-36) to [C-41](#c-41) | Covered; step order open ([B-03](#b-03)) |
| [D-26](#d-26) | [C-11](#c-11) | Covered |
| [D-27](#d-27) | [C-33](#c-33), [C-34](#c-34) | Covered |

---

## 7. Coverage check

Checked on 2026-12-13 against sections 3, 4 and 6 of this document.

### 7.1 Check results

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Every acceptance criterion maps to a condition or is deferred with a reason | **Pass** | 17 of 17 criteria: 11 covered, 3 partly covered, 3 deferred with a reason (section 6.1) |
| 2 | Every decision maps to a condition or has a recorded reason | **Pass** | 25 of 27 map to conditions; [D-15](#d-15) is Blocked; [D-16](#d-16) is the environment for all conditions (section 6.2) |
| 3 | Every condition traces to a requirement or decision | **Pass** | 41 of 41 cite PRD or DEC |
| 4 | Every condition appears in the traceability tables | **Pass** | 41 of 41 |
| 5 | Every condition has data and an observable expected result | **Pass** | 41 of 41 have data and an expected result |
| 6 | Every product risk in the master test plan has conditions | **Pass** | R1–R9 covered (section 7.2). R10 is an environment risk; it is handled through data notes ([B-06](#b-06)) and the entry criteria [MTP §7.1] |
| 7 | Every open finding is either linked to a condition or listed as a gap | **Pass, 2 gaps** | [B-04](#b-04) and [B-05](#b-05) have no condition (section 7.3) |
| 8 | No test steps or code | **Pass** | Conditions state what to test, not how |

### 7.2 Risk coverage

| Risk [MTP §4] | Conditions | Count |
|---|---|---:|
| R1 Discount amount or rounding | [C-17](#c-17), [C-18](#c-18), [C-31](#c-31), [C-32](#c-32), [C-33](#c-33), [C-34](#c-34), [C-35](#c-35) | 7 |
| R2 Code not re-checked after cart changes | [C-29](#c-29), [C-30](#c-30), [C-31](#c-31) | 3 |
| R3 SAVE20 minimum base or comparison | [C-19](#c-19), [C-20](#c-20), [C-25](#c-25) | 3 |
| R4 Codes stacked or valid code lost | [C-25](#c-25), [C-26](#c-26), [C-27](#c-27), [C-28](#c-28) | 4 |
| R5 Quantity and stock | [C-05](#c-05), [C-06](#c-06), [C-07](#c-07), [C-08](#c-08), [C-09](#c-09), [C-10](#c-10) | 6 |
| R6 Cart persistence and sign-in | [C-12](#c-12), [C-13](#c-13), [C-14](#c-14), [C-15](#c-15), [C-16](#c-16) | 5 |
| R7 Code input and refusal reasons | [C-21](#c-21), [C-22](#c-22), [C-23](#c-23) | 3 |
| R8 Cart figures | [C-01](#c-01), [C-02](#c-02), [C-03](#c-03), [C-04](#c-04), [C-11](#c-11), [C-24](#c-24) | 6 |
| R9 Checkout shipping and tax | [C-36](#c-36), [C-37](#c-37), [C-38](#c-38), [C-39](#c-39), [C-40](#c-40), [C-41](#c-41) | 6 |
| R10 Shared test environment | — | Environment risk, no product condition |

Priority split: 23 High, 17 Medium, 1 Low.

### 7.3 Gaps and residual risk

| Gap | Reason | Linked to |
|---|---|---|
| Reuse of a code ("repeat use") | Meaning not defined; reuse across orders needs payment, which is not assigned | [B-04](#b-04); DEC [D-02](#d-02), [D-25](#d-25) |
| Code behaviour when the cart is emptied | Expected result not defined | [B-05](#b-05); DEC [D-10](#d-10) |
| Exact €200.00 and €75.00 subtotals | Not reachable with baseline prices; nearest values used | DEC [D-17](#d-17); MTP §4.1 |
| Free-shipping threshold before vs after discount | Not distinguishable with seeded codes | [B-08](#b-08); DEC [D-19](#d-19) |
| €0 floor and discount cap | Not reachable with seeded codes; review only | [B-14](#b-14); DEC [D-18](#d-18) |
| "No eligible products" and category codes | Deferred by the Product Owner | [B-15](#b-15); DEC [D-15](#d-15) |
| Admin promotion management | Admin only when assigned | DEC [D-16](#d-16) |

### 7.4 Dependency on unconfirmed decisions

20 of 41 conditions cite [D-17](#d-17) to [D-26](#d-26), which wait for Product Owner confirmation ([B-01](#b-01)): [C-08](#c-08), [C-11](#c-11), [C-14](#c-14), [C-15](#c-15), [C-16](#c-16), [C-19](#c-19), [C-20](#c-20), [C-21](#c-21), [C-22](#c-22), [C-27](#c-27), [C-28](#c-28), [C-29](#c-29), [C-34](#c-34), [C-35](#c-35), [C-36](#c-36), [C-37](#c-37), [C-38](#c-38), [C-39](#c-39), [C-40](#c-40), [C-41](#c-41). If a decision changes, review these conditions first.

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

D-27 was added on 2026-12-13. It answers open question [B-02](#b-02) of `artifacts/refined/test-analysis.md`.

D-28 was added on 2026-12-13 to record the account chosen for this work.
