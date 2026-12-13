# NexaCart — Master Test Plan (risk-based)

| | |
|---|---|
| Document | Master Test Plan, refined |
| Focus | Cart and promotion codes |
| Date | 2026-12-13 |
| Status | Draft for review by the Product Owner; open questions resolved as [D-17](#d-17) to [D-26](#d-26) |
| Authority | Product Owner decisions [D-01](#d-01) to [D-26](#d-26) take precedence over every other source [DEC [header](#dec-header)] |

## Contents

- [1. Summary](#1-summary)
- [2. Purpose and test basis](#2-purpose-and-test-basis)
- [3. Scope and exclusions](#3-scope-and-exclusions)
  - [3.1 In scope (Proposed: focus follows the PO's authority area)](#31-in-scope-proposed-focus-follows-the-pos-authority-area-dec-header)
  - [3.2 Conditional scope: only when the instructor assigns it](#32-conditional-scope-only-when-the-instructor-assigns-it-dec-d-16-tec-rule-3)
  - [3.3 Blocked](#33-blocked)
  - [3.4 Out of scope (Proposed)](#34-out-of-scope-proposed)
- [4. Highest risks](#4-highest-risks)
  - [4.1 Risk notes that affect coverage](#41-risk-notes-that-affect-coverage)
- [5. Test approach (Proposed unless sourced)](#5-test-approach-proposed-unless-sourced)
- [6. Environment and data](#6-environment-and-data)
- [7. Entry and exit criteria (Proposed)](#7-entry-and-exit-criteria-proposed)
  - [7.1 Entry criteria](#71-entry-criteria)
  - [7.2 Exit criteria](#72-exit-criteria)
  - [7.3 Suspension and resumption](#73-suspension-and-resumption)
- [8. Assumptions](#8-assumptions)
- [9. Open questions](#9-open-questions)
- [10. Appendix: Product Owner decisions](#10-appendix-product-owner-decisions)

## 1. Summary

- **What:** a risk-based master test plan for the NexaCart cart and promotion codes. The Product Owner has the final say for this area [DEC [header](#dec-header)].
- **Basis:** Product Owner decisions [D-01](#d-01) to [D-26](#d-26), then the PRD, the training execution contract and the training test data [DEC [header](#dec-header)].
- **Scope:** cart maintenance and persistence, plus applying, refusing, replacing and re-checking WELCOME10, SAVE20, EXPIRED2025 and INVALIDCODE [PRD US-07, US-08; TTD "Promotion codes"; DEC [D-01](#d-01)–[D-14](#d-14)]. Checkout, shipping and tax are covered up to the review step, without payment [DEC [D-25](#d-25)]. Admin is included only when the instructor assigns it [DEC [D-16](#d-16)]. Category codes are Blocked [DEC [D-15](#d-15)].
- **Top risks:** wrong discount amount or rounding (R1), a code not re-checked after cart changes (R2), the SAVE20 minimum compared with the wrong amount (R3), codes stacking (R4), and quantity above stock accepted (R5) [Proposed ranking; sources in section 4].
- **Approach:** effort follows the risk ranking, tests run in the browser UI on Chromium only, and stateful payment runs are kept out of the parallel suite [Proposed; DEC [D-16](#d-16); TEC rule 2, "Automation consequence"].
- **Coverage limits:** exact €200.00 and €75.00 carts can't be built from baseline prices, and the €0 floor and subtotal cap can't be triggered with the seeded codes [Derived from TTD catalogue; DEC [D-01](#d-01), [D-04](#d-04), [D-06](#d-06), [D-07](#d-07)]. These are accepted residual risks; boundaries are tested with the nearest totals [DEC [D-17](#d-17), [D-18](#d-18)]. See section 4.1.
- **Open questions:** all 10 are resolved as decisions [D-17](#d-17) to [D-26](#d-26) (section 9) [DEC].
- **Next step:** test analysis and design for R1–R9 [Proposed].

---

## 2. Purpose and test basis

- NexaCart is a training online retailer of consumer electronics with simulated payments and fictional data [PRD §1].
- The Product Owner, Slav Astinov, is authoritative for cart and promotion testing [DEC [header](#dec-header)].
- If the application behaves differently from a decision, the expected result stays as decided and the difference is reported as a defect [DEC [footer](#dec-footer)].
- This plan sets the test strategy at master level. It contains no test conditions or test cases. Those follow in analysis and design [Proposed].

## 3. Scope and exclusions

### 3.1 In scope (Proposed: focus follows the PO's authority area [DEC header])

| Area | Basis |
|---|---|
| Cart maintenance: add, change quantity, remove, item count, subtotal; cart shows only subtotal, discount and total | PRD US-07 AC1–AC3, AC6; DEC [D-12](#d-12), [D-13](#d-13), [D-21](#d-21), [D-26](#d-26) |
| Cart persistence: guest session cart; signed-in cart after sign-out and sign-in; guest cart at sign-in | PRD US-07 AC4–AC5; DEC [D-14](#d-14), [D-22](#d-22) |
| Promotion codes WELCOME10, SAVE20, EXPIRED2025, INVALIDCODE: apply, refuse with reason, remove, replace, re-enter | PRD US-08 AC1–AC4; TTD "Promotion codes"; DEC [D-01](#d-01), [D-02](#d-02), [D-09](#d-09), [D-11](#d-11), [D-23](#d-23), [D-24](#d-24) |
| Discount amount, rounding, cap, cart total floor | PRD US-08 AC2, AC5; DEC [D-03](#d-03), [D-04](#d-04), [D-07](#d-07) |
| Code re-validation after cart changes | DEC [D-08](#d-08), [D-10](#d-10) |
| Cart entry points needed to build carts: Add to Cart on catalogue and product page, out-of-stock not addable, quantity selection | PRD US-01 AC4, US-03 AC3–AC4 |
| Sign-in and sign-out only as needed for cart persistence | PRD US-04 AC4, US-07 AC5 |
| Checkout up to the review step, without payment: subtotal, discount, shipping, tax and final total | PRD US-09 AC5; DEC [D-04](#d-04), [D-25](#d-25) |
| Shipping rules: Standard free from €75 item subtotal before discount, else €6.99; Express €14.99 | DEC [D-06](#d-06), [D-19](#d-19) |
| Tax: prices exclude tax; 20% on (subtotal − discount + shipping), rounded once half up | DEC [D-05](#d-05), [D-20](#d-20) |

### 3.2 Conditional scope: only when the instructor assigns it [DEC D-16; TEC rule 3]

| Area | Basis |
|---|---|
| Admin promotion management (create, edit, activate, deactivate) | PRD US-15 AC1–AC2; TEC rule 3 |

### 3.3 Blocked

| Item | Basis |
|---|---|
| Category-eligible codes and the "no eligible products" refusal reason | DEC [D-15](#d-15) (deferred, mark Blocked); PRD US-08 AC3, US-15 AC2 |
| SMART15 as a working code | TTD "Promotion codes" (future enhancement) |

### 3.4 Out of scope (Proposed)

| Item | Reason |
|---|---|
| Search, filters, pagination, gallery | Outside cart and promotion focus [Proposed]; pagination depends on instructor-controlled state [TEC "Catalogue pagination"] |
| Registration rules, profile, addresses, wishlist (except as a cart entry point if time allows) | Outside focus [Proposed] |
| Payment step and successful payment runs (stateful: create an order, consume stock) | Checkout assigned only up to the review step [DEC [D-25](#d-25)]; TEC "Automation consequence" |
| Payment simulation outcomes, order history, cancellation, reviews, support | Outside focus [Proposed]; reviews need admin-driven Delivered state [TEC "Review eligibility flow"] |
| Browsers other than Chromium | DEC [D-16](#d-16) |
| Performance, load, security, accessibility audits, mobile layouts | Not requested for this cycle [Proposed]; NFR 2 and 3 exist in PRD §9 but are not prioritised here |
| Direct database, API or hidden-route testing | Not permitted [TEC rule 2; TEC "Instructor-controlled state"] |

---

## 4. Highest risks

Rating is Likelihood × Impact on a High/Medium/Low scale. The ratings and ranking are **Proposed**; the reasons cite sources.

| # | Risk | L | I | Reason | Source |
|---|---|---|---|---|---|
| R1 | **Wrong discount amount or rounding.** A 10% discount on prices ending in .99 produces fractions of a cent that must be rounded half up. | H | H | Every discounted cart shows money; a cent error repeats on every order. Sub-cent results are guaranteed by the catalogue prices (e.g. 10% of €44.99 = €4.499) [Derived from TTD catalogue]. | DEC [D-02](#d-02), [D-03](#d-03); TTD catalogue |
| R2 | **Code not re-checked after cart changes.** SAVE20 stays applied after the subtotal falls below €200, or the code is removed without a message. | H | H | Gives an unearned €20 discount; state-dependent logic is a common defect source. | DEC [D-01](#d-01), [D-08](#d-08), [D-10](#d-10) |
| R3 | **SAVE20 minimum applied to the wrong base or wrong comparison.** Compared with the discounted amount instead of the item subtotal before discount, or "more than" instead of "€200 or more". | M | H | Off-by-one at the threshold decides whether €20 is granted. | DEC [D-01](#d-01), [D-08](#d-08) |
| R4 | **Two codes stacked, or a refused code removes the valid one.** | M | H | PRD allows one code; PO decided replace-on-valid, keep-on-refused. Wrong behaviour double-discounts or silently loses a discount. | PRD US-08 AC1; DEC [D-09](#d-09) |
| R5 | **Quantity above stock or 0 accepted, or quantity changed on refusal.** | M | H | Leads to overselling and broken totals. Stock is limited (e.g. Orbit 5G: 5; Vector Wireless Controller: 0). | PRD US-07 AC3, US-01 AC4, US-03 AC3; DEC [D-12](#d-12), [D-21](#d-21); TTD catalogue |
| R6 | **Cart lost, or guest cart merged, at sign-in or sign-out.** | M | M | PRD requires persistence; PO decided no merge, guest cart and code discarded at sign-in, empty guest cart after sign-out. Several rules interact. | PRD US-07 AC4–AC5; DEC [D-14](#d-14), [D-22](#d-22) |
| R7 | **Valid code refused because of case or spaces, or a wrong refusal reason shown.** | M | M | Customers type codes; the PRD requires a stated reason (invalid, expired, minimum not met). | PRD US-08 AC3; DEC [D-11](#d-11), [D-23](#d-23); TTD EXPIRED2025, INVALIDCODE |
| R8 | **Cart figures inconsistent:** item count shows lines not units; subtotal includes discount, shipping or tax; total not restored on code removal. | M | M | Visible on every cart; misleads totals checked later at checkout. | PRD US-07 AC1, AC6, US-08 AC4; DEC [D-04](#d-04), [D-13](#d-13) |
| R9 | **Shipping threshold, tax base or tax rounding wrong at checkout.** | M | H | Wrong final amount charged. Testable at the review step; the payment step is not assigned. | DEC [D-04](#d-04), [D-05](#d-05), [D-06](#d-06), [D-19](#d-19), [D-20](#d-20), [D-25](#d-25) |
| R10 | **Unstable shared test environment.** Resets, other learners' orders reducing shared stock, stateful payment runs. | M | M | Causes false failures and blocked tests unrelated to the product. | TTD "Shared-environment rules"; TEC "Automation consequence"; that stock is shared across learners is an **Assumption** |

### 4.1 Risk notes that affect coverage

- **Exact thresholds cannot be built from the baseline catalogue.** All five purchasable baseline prices end in .99, so a cart of *n* units (n < 100) never totals a whole euro; €200.00 (SAVE20) and €75.00 (free Standard shipping) cannot be hit exactly [Derived from TTD catalogue; DEC [D-01](#d-01), [D-06](#d-06)]. The temporary €89.00 training product is instructor-controlled and must not be created by learners [TTD "Instructor-controlled catalogue extension"]. Decision: test the nearest totals just below and just above each threshold; the exact boundary is accepted residual risk [DEC [D-17](#d-17)].
- **The €0 floor and the subtotal cap cannot be triggered with seeded codes.** WELCOME10 is 10% and SAVE20 requires at least €200, so neither discount can exceed the subtotal [Derived from DEC [D-01](#d-01), [D-02](#d-02)]. Decision: [D-04](#d-04) and [D-07](#d-07) are verified by review only; accepted residual risk [DEC [D-18](#d-18)].

---

## 5. Test approach (Proposed unless sourced)

| Element | Approach |
|---|---|
| Prioritisation | Test effort follows the risk ranking in section 4: R1–R5 first and deepest, R6–R8 next, R9 at the checkout review step [Proposed; DEC [D-25](#d-25)]. |
| Oracle | Expected results come from DECISIONS.md first, then the PRD and test data [DEC [header](#dec-header)]. A deviation keeps the decided expected result and is reported [DEC [footer](#dec-footer)]. |
| Techniques | Equivalence partitioning and boundary value analysis for money thresholds and quantities; state-transition testing for code lifecycle and cart persistence; decision tables for code replacement and re-validation; time-boxed exploratory sessions on cart and code interactions [Proposed]. |
| Calculation checks | Expected amounts are calculated independently of the application, applying half-up rounding to the cent, discount first and tax once on the total [DEC [D-03](#d-03), [D-20](#d-20); Proposed]. |
| Levels | System testing through the browser UI only; the UI is the system of record [TEC rule 2]. |
| Automation | Playwright on Chromium for stable, non-stateful cart and code checks, run in parallel; stateful payment flows kept out of the default parallel suite and run with one worker [DEC [D-16](#d-16); TEC "Automation consequence"]. Tool choice is **Proposed**. |
| Regression | Re-run the automated cart and code set after every environment reset and every new build [Proposed; TTD "Shared-environment rules" item 5]. |
| Blocked items | Recorded as Blocked with reference to [D-15](#d-15), not as Failed or Passed [DEC [D-15](#d-15)]. |
| Defect reporting | Each defect cites the decision or PRD criterion it violates, with browser evidence (screenshot, cart state, dynamic references such as `NX-######`) [DEC [footer](#dec-footer); TEC rule 4; Proposed]. |

## 6. Environment and data

| Item | Value | Source |
|---|---|---|
| Application URL | https://nexacart.automationaid.eu/ | DEC [D-16](#d-16) |
| Browser | Chromium | DEC [D-16](#d-16) |
| Health check | `/health` endpoint | PRD NFR 5 |
| Account | Own assigned trainee account (`traineeNN@nexacart.test`); credentials kept in TTD, not repeated here | DEC [D-16](#d-16); TTD "Accounts" |
| Admin account | Only for instructor-assigned steps | DEC [D-16](#d-16); TEC rule 3; TTD "Shared-environment rules" item 3 |
| Promotion codes | WELCOME10, SAVE20, EXPIRED2025 seeded; INVALIDCODE for negative tests; SMART15 not usable | TTD "Promotion codes" |
| Catalogue baseline | 6 active products; prices €44.99–€499.99; Vector Wireless Controller stock 0 | TTD "Catalogue baseline after reset" |
| Delivery address | Synthetic address in TTD, used for checkout up to the review step | TTD "Delivery address"; DEC [D-25](#d-25) |
| Card values | Not used this cycle: payment is not assigned | TTD "Simulated card outcomes"; DEC [D-25](#d-25) |
| Data rules | Synthetic data only; no real personal or card data; no direct data changes | TTD "Important", "Shared-environment rules"; PRD NFR 6; TEC rule 2 |
| Reset | Reset removes carts, orders and learner changes; treat each reset as a new test cycle and re-check the baseline | TTD "Accounts", "Shared-environment rules" item 5; TEC rule 5 |

## 7. Entry and exit criteria (Proposed)

### 7.1 Entry criteria

1. `/health` responds and the URL loads in Chromium [PRD NFR 5; DEC [D-16](#d-16)].
2. The assigned trainee account signs in [DEC [D-16](#d-16)].
3. The catalogue matches the reset baseline (six products, prices and stock as in TTD) [TTD; TEC rule 5].
4. WELCOME10, SAVE20 and EXPIRED2025 are seeded [TTD "Promotion codes"].
5. DECISIONS.md [D-01](#d-01) to [D-26](#d-26) are the agreed baseline [DEC; Proposed].

### 7.2 Exit criteria

1. All planned tests for R1–R5 executed; R6–R8 executed or deferral agreed with the PO [Proposed].
2. No open defect of High severity against [D-01](#d-01) to [D-14](#d-14) or [D-19](#d-19) to [D-26](#d-26) [Proposed].
3. Every deviation from a decision is reported with evidence [DEC [footer](#dec-footer)].
4. [D-15](#d-15) items recorded as Blocked, not omitted [DEC [D-15](#d-15)].
5. Accepted residual risks (exact €200.00 and €75.00 boundaries, €0 floor and subtotal cap) stated in the test summary report [DEC [D-17](#d-17), [D-18](#d-18); Proposed].

### 7.3 Suspension and resumption

- Suspend when the environment fails the entry checks or the baseline is missing after a reset; report it as an environment-precondition failure, not a product defect [TEC "Catalogue pagination", automation consequence; Proposed].
- Resume after the baseline is re-checked [TEC rule 5].

---

## 8. Assumptions

| ID | Assumption |
|---|---|
| A1 | Stock levels are shared by all learners; another learner's successful order can lower the stock seen in my tests [Assumption]. |
| A2 | ~~"Subtotal" in [D-06](#d-06) means the item subtotal before discount.~~ Resolved: no longer an assumption [DEC [D-19](#d-19)]. |
| A3 | ~~Rounding ([D-03](#d-03)) applies to the discount and to tax as each is calculated.~~ Resolved: no longer an assumption [DEC [D-20](#d-20)]. |
| A4 | WELCOME10 "eligible orders" in TTD means every order, as [D-02](#d-02) states "every product, no minimum" [Assumption based on DEC [D-02](#d-02) and TTD]. |
| A5 | A code removed by [D-10](#d-10) re-validation can be re-applied once the cart qualifies again [Assumption]. |
| A6 | The environment will not be reset in the middle of a planned test session without notice [Assumption]. |

## 9. Open questions

All open questions are resolved. The answers are recorded as decisions [D-17](#d-17) to [D-26](#d-26) [DEC].

| ID | Question | Resolution |
|---|---|---|
| Q1 | Exact €200.00 and €75.00 carts cannot be built from baseline prices (section 4.1). How are these boundaries tested? | Nearest totals just below and just above; exact boundary accepted as residual risk [DEC [D-17](#d-17)] |
| Q2 | [D-04](#d-04) (€0 floor) and [D-07](#d-07) (cap at subtotal) cannot be triggered with current codes. How are they verified? | By review only; accepted residual risk [DEC [D-18](#d-18)] |
| Q3 | Is the €75 free-shipping threshold ([D-06](#d-06)) compared with the subtotal before or after discount? | Before discount [DEC [D-19](#d-19)] |
| Q4 | How is tax ([D-05](#d-05)) rounded? | Discount rounded first; tax calculated once on the total and rounded half up [DEC [D-20](#d-20)] |
| Q5 | What is expected for negative, decimal or non-numeric quantity input? | Refused with a message; quantity unchanged [DEC [D-21](#d-21)] |
| Q6 | What happens to the guest cart and codes at sign-in and sign-out? | Guest cart and its code discarded at sign-in; account cart keeps its own code, re-checked; guest cart empty after sign-out [DEC [D-22](#d-22)] |
| Q7 | What message is expected for each refusal and for [D-10](#d-10) removal? | Message states the reason; exact wording not asserted [DEC [D-23](#d-23)] |
| Q8 | What happens when the applied code is entered again? | No change, no doubled discount, no error [DEC [D-24](#d-24)] |
| Q9 | Will checkout (and thus R9) be assigned in this cycle? | Yes, up to the review step, without payment [DEC [D-25](#d-25)] |
| Q10 | May the cart show lines other than subtotal, discount and total? | No; a shipping or tax line in the cart is a defect [DEC [D-26](#d-26)] |

---

## 10. Appendix: Product Owner decisions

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

D-27 was added on 2026-12-13. It answers open question B-02 of `artifacts/refined/test-analysis.md`.

D-28 was added on 2026-12-13 to record the account chosen for this work.
