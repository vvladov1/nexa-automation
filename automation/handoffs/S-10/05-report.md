# S-10 Report handoff

| | |
|---|---|
| Role | Reporter (step 5 of 5) |
| Scenario | S-10 WELCOME10 discount with half a cent is rounded up [TD S-10; TA C-32] |
| Inputs | `automation/handoffs/S-10/01-analysis.md`, `02-discovery.md`, `03-implementation.md`, `04-execution.md` (all Result: GO); `automation/AUTOMATION-BACKLOG.md`; `automation/AUTOMATION-RUN-LOG.md`; DEC D-02, D-03, D-04, D-27; TD S-10 |
| Date | 2026-12-13 |

## 1. Outcome

S-10 failed in both runs (2026-12-13 13:00 and 13:01 UTC, Chromium), classified as a **product defect**: the cart total is "€202.46" instead of **€202.45** [DEC D-03, D-04, D-27]. **New backlog status: Automated** (was Ready), with defect [DEF-001](../../defects/DEF-001.md).

Basis for Automated [reporter check 1; CLAUDE.md section 5]:
- 04-execution section 2 gives a classified result: **Failed as product defect**, consistent in run 1 and run 2 (same assertion, same value "€202.46"), and the same as UI discovery at 12:56 UTC (O-S10-2). This is not a test defect and not flaky: the locator resolved to `cart-total` 14 times with a stable value, and subtotal and discount on the same page matched [04-execution section 3].
- The test code exists: `automation/tests/s-10-welcome10-half-cent.spec.ts` (checked with Glob on 2026-12-13).
- The evidence exists (checked with Glob): `automation/handoffs/S-10/evidence/run/` and `automation/handoffs/S-10/evidence/run-2/` (each with `trace.zip`, `error-context.md`, `results.json`, `test-failed-1.png`). The two `error-context.md` files both show `Expected: "€202.45"` / `Received: "€202.46"`.
- The handoffs do not contradict each other. All four end with `Result: GO`. The 4 assertions in 01-analysis section 2 match the 4 mapped in 03-implementation section 2 and the 4 reported in 04-execution section 2 (Pre, subtotal, discount passed; total failed). 02-discovery saw the same €202.46 and asked for the expected value to stay €202.45, and 03-implementation kept it. **No expected result was changed** [CLAUDE.md 4.1, 4.5; DEC footer].
- S-10 uses D-02, D-03, D-04, D-27 only. It does not use D-17 to D-26, so B-01 does not apply.

The test will stay red until the product is fixed. This is intended: it reports DEF-001 on every run.

## 2. Pipeline steps reached

| # | Role | Result | File |
|---|---|---|---|
| 1 | Test Analyst | GO: 4 assertions; money recalculated in cents and matches TD (22495 = €224.95; 2249.5 → 2250 = €22.50, not €22.49; 20245 = €202.45); 17 controls seen, 2 not seen | `automation/handoffs/S-10/01-analysis.md` |
| 2 | UI Explorer | GO: both not-seen items confirmed (Quantity `fill('5')`, one Add to cart gives 5 units); total seen "€202.46" (O-S10-2, not judged); stock TTD + 100 (O-S10-1); guest cart left empty | `automation/handoffs/S-10/02-discovery.md` |
| 3 | Automation Engineer | GO: S-10 spec; CartPage and ProductPage extended additively; 4 of 4 assertions, expected total kept at €202.45; tsc and `--list` pass | `automation/handoffs/S-10/03-implementation.md` |
| 4 | Execution Agent | GO: **Failed, product defect**, consistent in 2 runs (total "€202.46"; Pre, subtotal and discount passed); cleanup completed | `automation/handoffs/S-10/04-execution.md` |
| 5 | Reporter | GO: status set to Automated; DEF-001 drafted | `automation/handoffs/S-10/05-report.md` |

## 3. Defects and observations

### 3.1 Product defects

| ID | Summary | Step | Expected (source) | Actual | Severity |
|---|---|---|---|---|---|
| [DEF-001](../../defects/DEF-001.md) | Cart "Total before shipping" is €202.46 instead of €202.45 after WELCOME10 with a half-cent discount | TD S-10 step 2 | **€202.45** = 22495 − 2250 cents [DEC D-03, D-04, D-27; TD S-10; TA C-32; PRD US-08 AC2] | "€202.46" (subtotal "€224.95" and discount "-€22.50" correct) | Major (proposed) |

Possible cause (**not verified**): the total is computed from the unrounded discount, 22495 − 2249.5 = 20245.5 → 20246. Derived note: S-04 (4499 − 449.9 = 4049.1 → €40.49) gives the same total either way, so S-04 could not show this. That fits the hypothesis. Details, reproduction steps and evidence paths are in DEF-001.

### 3.2 Observations (not defects)

From the UI Explorer [02-discovery section 4]. None changes an expected result. As the user decided (run log, 2026-12-13, Orchestrator entry for S-04), observations stay in this report only and are not sent to the Product Owner. O-S10-2 is not listed here because it became DEF-001.

| ID | Observation | Relevant source | Evidence |
|---|---|---|---|
| O-S10-1 | **Stock differs from the TTD baseline.** Every in-stock product shows TTD stock + 100 (EchoWave 108, Halo 124, KeyPro 118, Luma 112, Orbit 105). Vector is still "Out of stock". S-01 and S-04 discovery the same day (about 12:28 and 12:44 UTC) saw the TTD values (e.g. Luma 12), so the environment changed between those sessions and 12:56 UTC. Cause unknown from the UI (an instructor-side change is an assumption). Not restored. Does not affect S-10 amounts. **Environment note for the Orchestrator**, see section 3.3 | TTD "Catalogue baseline after reset"; TA B-06; MTP R10 | `automation/handoffs/S-10/evidence/02-catalogue-stock-differs.png`, `03-product-luma-qty5-before-add.png` |
| O-S10-3 | The product page Quantity spinbutton's min/max/step attributes are not visible in the accessibility snapshot, and reading them would need page scripting, which is forbidden. The value 5 was accepted without a message | 01-analysis section 7 | `automation/handoffs/S-10/evidence/03-product-luma-qty5-before-add.png` |
| O-S10-4 | The add-to-cart status text does not mention the quantity ("Luma Smart Bulb Starter Kit was added to your cart." for 5 units, the same as for 1). The header "Cart (5)" is used as the quantity-aware wait signal. Not asserted | 01-analysis control 6 | `automation/handoffs/S-10/evidence/04-product-luma-after-add-cart5.png` |

### 3.3 Environment note for the Orchestrator (O-S10-1)

The shown stock no longer matches TTD's "Catalogue baseline after reset". This matters for scenarios that depend on stock numbers:
- **S-02** (Needs browser discovery): its precondition already says to read the shown stock N on the Orbit product page (TTD baseline 5) [TD S-02 preconditions; B-06]. It now shows 105, so the "N + 1" boundary means entering 106. The UI Explorer for S-02 should record the current N and check it is stable during the session.
- **AB-03 / C-10** (Deferred, not designed): the product page quantity range 1 to stock depends on the same numbers.
- Also related (information only): the S-11 deferral reason is that all 12 Luma units are needed and shared stock may be lower (B-06). With Luma currently at 112 that reason may be out of date. Whether S-11 should change status is for a later Reporter pass with evidence, not this one.

As instructed, no other backlog rows were changed. See Q2.

## 4. Open questions for the user

**Q1. What happens to DEF-001?** It is a draft in `automation/defects/`; no role sends it anywhere.
- a) The Orchestrator gives it to you for review, and you forward it to the Product Owner or developers yourself. **Proposed.**
- b) Keep it as a draft until S-13 (checkout review with a code) shows whether the €0.01 difference also appears at the Review step, then add that and send it.
- c) Keep it only in the workspace as a course record; do not send it.

**Q2. Stock no longer matches the TTD baseline (O-S10-1).** Every in-stock product shows TTD + 100.
- a) Ask the instructor whether the change is intended and whether a reset to the TTD baseline is planned, before S-02 goes to discovery. Meanwhile, cart-only and checkout Ready items (S-13, S-14, S-03) continue. **Proposed.**
- b) Accept the current stock. S-02 and later C-10 use the shown value N as TD S-02 already says. Nothing else changes.
- c) Put S-02 on hold (the Orchestrator records the reason) until the instructor confirms the stock baseline.

**Q3. Keeping S-10 red in the suite.** Until DEF-001 is fixed, every full run will report 1 failure.
- a) Leave the test as it is. It fails on the total and points to DEF-001 through the backlog. **Proposed.**
- b) The Automation Engineer adds only a test annotation linking DEF-001 (e.g. `test.info().annotations`), so the failure shows the defect ID. The expected value and the failing assertion stay unchanged.
- c) Mark it as expected to fail (`test.fail()`). Not proposed: the run would turn green, and a later regression in the subtotal or discount would also count as an "expected failure" and be hidden.

## 5. Next Ready candidate

**S-13** Checkout review totals with a code, Standard and Express delivery (High) [backlog section 2; pipeline order High first, then ID]. The remaining Ready order is S-13 → S-14 → S-03.

Note for the S-13 Test Analyst (proposed): S-13 stops at the Review step [DEC D-25] and uses D-19, D-20 (B-01: used as written). If its cart has a subtotal whose 10% ends in exactly half a cent, DEF-001 may show up in its totals as well. The expected values stay as sourced from DEC.

Result: GO
