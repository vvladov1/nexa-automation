# NexaCart automation backlog: cart and promotion codes

| | |
|---|---|
| Created | 2026-12-13 by the Orchestrator (initial classification; no browser opened, no code written) |
| Basis | `artifacts/refined/test-design-cart.md` (TD) S-01 to S-15; `artifacts/refined/test-analysis.md` (TA); `requirements/DECISIONS.md` (DEC); TEC; TTD |
| Rules | Statuses and constraints in `CLAUDE.md` sections 3 and 5. From now on only the Reporter changes a status |
| Next Ready candidate | **S-13** (set by the Reporter on 2026-12-13 after S-10) |

## 1. Summary

| Status | Count | Items |
|---|---:|---|
| Ready | 3 | S-03, S-13, S-14 |
| Needs browser discovery | 5 | S-02, S-06, S-07, S-08, S-09 |
| Blocked | 1 | AB-01 |
| Instructor approval | 1 | AB-02 |
| Deferred | 6 | S-05, S-11, S-12, S-15, AB-03, AB-04 |
| Automated | 3 | S-01, S-04, S-10 (S-10 fails on product defect DEF-001) |
| **Total** | **19** | 15 scenarios + 4 other items |

Pipeline order for Ready items (High first, then ID): S-13 → S-14 → S-03.

Open defects: [DEF-001](defects/DEF-001.md) (S-10, cart total €202.46 instead of €202.45; draft).

All scenarios except S-01, S-03, S-05 and S-10 use decisions D-17 to D-26. The Product Owner has not yet confirmed those decisions (open question B-01 in TA). They are used as written [TD section 2]; if one changes, the Reporter re-checks the affected rows.

## 2. Scenarios

| ID | Title | Priority | Status | Reason / note | Source | Handoffs | Last run |
|---|---|---|---|---|---|---|---|
| S-01 | Cart item count and subtotal follow adds, quantity changes and removals | High | **Automated** | Passed on the first run (9 of 9 assertions). Spec `automation/tests/s-01-cart-count-subtotal.spec.ts`; trace copied to `automation/handoffs/S-01/evidence/run/trace.zip` (from `automation/playwright-report/data/`; the original in `results/test-output/` was cleared by the next run). Observations O-S01-1 to O-S01-4 for the PO (05-report section 3.2). Open point: the run command's `--reporter` overrode the config, so the HTML report is in `automation/playwright-report/` and `results/results.json` is stale (05-report Q1) | TD S-01; PRD US-07 AC1–AC2; DEC D-13 | [01](handoffs/S-01/01-analysis.md), [02](handoffs/S-01/02-discovery.md), [03](handoffs/S-01/03-implementation.md), [04](handoffs/S-01/04-execution.md), [05](handoffs/S-01/05-report.md) | 2026-12-13 12:35 UTC, Passed |
| S-02 | Cart quantity is limited to 1 up to available stock | High | **Needs browser discovery** | The refusal message for quantity has not been seen, and it is not known whether the number field accepts −1, 1.5 and "abc" at all. Message content is not asserted (B-09). Stock is shared, so use the shown N (B-06) | TD S-02, section 3; TA B-06, B-09; DEC D-12, D-21 | — | — |
| S-03 | Out-of-stock product cannot be added to the cart | Medium | **Ready** | Guest, read-only; disabled field and "Unavailable" button are in TD section 3 | TD S-03; PRD US-01 AC4, US-03 AC4 | — | — |
| S-04 | Guest applies and removes WELCOME10 | High | **Automated** | Passed on the first run (12 of 12 assertions). Spec `automation/tests/s-04-guest-welcome10.spec.ts`; HTML report `automation/results/html-report/index.html`, `results/results.json`, trace and results.json copied to `automation/handoffs/S-04/evidence/run/` (05-report Q1 closed: evidence is copied after each run). Discount shown as "-€4.50", matched as presentation only (O-S04-1). Step 2 uses D-26 as written (B-01). Observations O-S04-1 to O-S04-5 in 05-report section 3.2 (report only). `--reporter` issue from S-01 Q1 closed | TD S-04; DEC D-02, D-03, D-04, D-26 | [01](handoffs/S-04/01-analysis.md), [02](handoffs/S-04/02-discovery.md), [03](handoffs/S-04/03-implementation.md), [04](handoffs/S-04/04-execution.md), [05](handoffs/S-04/05-report.md) | 2026-12-13 12:50 UTC, Passed |
| S-05 | Signed-in customer applies WELCOME10 and the discount follows the quantity | High | **Deferred** | Stateful: writes to the persistent cart of the shared `trainee03` account [DEC D-28], so it can't run in the default parallel suite. Proposed: run later as a deliberate serial run, after the user agrees | TD S-05; CLAUDE.md 3.5; TEC "Automation consequence" | — | — |
| S-06 | SAVE20 below and above the €200 minimum, typed in lower case with spaces | High | **Needs browser discovery** | The refusal message (where it appears, its text) is not in TD section 3; step 1 asserts that it states the €200 minimum [DEC D-23] | TD S-06, section 3; DEC D-01, D-11, D-23 | — | — |
| S-07 | A new valid code replaces the current one; the same code again changes nothing | High | **Needs browser discovery** | Step 4 asserts "no error message", but where messages appear has not been seen | TD S-07, section 3; DEC D-09, D-24 | — | — |
| S-08 | Refused codes give their reason and keep the current code | High | **Needs browser discovery** | Refusal messages for invalid, expired and minimum not met have not been seen | TD S-08, section 3; DEC D-09, D-23 | — | — |
| S-09 | SAVE20 is re-checked when the cart changes | High | **Needs browser discovery** | The "no longer valid" removal message and its location have not been seen | TD S-09, section 3; DEC D-10, D-23 | — | — |
| S-10 | WELCOME10 discount with half a cent is rounded up | High | **Automated** | Failed as **product defect** [DEF-001](defects/DEF-001.md) in 2 of 2 runs (consistent, also seen in discovery). Subtotal €224.95 and discount "-€22.50" passed; total expected **€202.45** [DEC D-03, D-04, D-27; TD S-10; TA C-32; PRD US-08 AC2], shown "€202.46". Expected result unchanged; the test stays red until the product is fixed. Spec `automation/tests/s-10-welcome10-half-cent.spec.ts`; evidence [run](handoffs/S-10/evidence/run/), [run-2](handoffs/S-10/evidence/run-2/) (trace.zip, error-context.md, results.json), discovery screenshot `handoffs/S-10/evidence/06-cart-after-apply-welcome10-total-202.46.png`. Guest, stateless; needs 5 Luma (B-06 precondition; stock shown 112, O-S10-1). Observations O-S10-1 to O-S10-4 in 05-report section 3.2 (report only). Reproduced a 4th time in GitHub Actions CI (run [49117224459](https://github.com/vvladov1/nexa-automation/actions/runs/49117224459), 13:45 UTC, ubuntu-latest: same "€202.46"; 4 of 4, Windows and Linux; added to DEF-001). Open question Q3 (05-report) decided by the user on 2026-12-13: option a, S-10 stays red in CI (it is in the CI allowlist in `.github/workflows/playwright.yml`) until DEF-001 is fixed; status stays Automated | TD S-10; DEC D-02, D-03, D-04, D-27 | [01](handoffs/S-10/01-analysis.md), [02](handoffs/S-10/02-discovery.md), [03](handoffs/S-10/03-implementation.md), [04](handoffs/S-10/04-execution.md), [05](handoffs/S-10/05-report.md) | 2026-12-13 13:01 UTC, Failed: product defect (DEF-001) |
| S-11 | WELCOME10 rounding on carts with several units | High | **Deferred** | Step 2 needs all 12 Luma Smart Bulb Starter Kit units. Stock is shared and may be lower (open question B-06), so the result depends on other learners. Proposed: split off step 1 (6 Luma, €269.94) as its own Ready item once the user agrees | TD S-11; TA B-06; MTP §8 A1 | — | — |
| S-12 | Cart and code at sign-in and sign-out | Medium | **Deferred** | Stateful and paired: needs an account cart set up in an earlier session for the shared `trainee03` account, plus sign-in and sign-out | TD S-12; DEC D-14, D-22, D-28; CLAUDE.md 3.5 | — | — |
| S-13 | Checkout review totals with a code, Standard and Express delivery | High | **Ready** | Guest; stops at the Review step [DEC D-25]; all checkout controls are in TD section 3. Payment method display is not asserted (B-03, O-02). Run after the cart-only Ready items | TD S-13, section 3; DEC D-04–D-06, D-19, D-20, D-25 | — | — |
| S-14 | Checkout Standard delivery below and above the €75 free-delivery threshold | High | **Ready** | Guest; stops at the Review step. Before/after-discount basis is not asserted (B-08); exact €75.00 not reachable (O-01, D-17) | TD S-14; DEC D-05, D-06, D-17, D-19, D-20 | — | — |
| S-15 | Exploratory: cart summary stays consistent through many changes | Medium | **Deferred** | Exploratory, charter-based session; it is run manually, not automated | TD S-15 | — | — |

## 3. Other items

| ID | Item | Status | Reason | Source |
|---|---|---|---|---|
| AB-01 | Category-eligible codes, "no eligible products" refusal; SMART15 | **Blocked** | Deferred by the Product Owner; SMART15 is a future enhancement and must not be used | DEC D-15; TTD "Promotion codes"; TA B-15 |
| AB-02 | Admin promotion management (create, edit, activate, deactivate) | **Instructor approval** | Admin access only when the instructor assigns it | PRD US-15 AC1–AC2; TEC rule 3; DEC D-16 |
| AB-03 | C-10 Product page quantity range 1 to stock | **Deferred** | No scenario designed yet (limit of 15) | TD section 6.2; TA C-10 |
| AB-04 | C-35 Discount cap and €0 total floor | **Deferred** | Verified by review only; not reachable with seeded codes | DEC D-18; TA B-14, C-35 |

## 4. Change history

| Date | Change | By |
|---|---|---|
| 2026-12-13 | Backlog created; initial statuses set from TD, TA, DEC and the constraints in CLAUDE.md | Orchestrator |
| 2026-12-13 | S-01 Ready → Automated (passed on first run 12:35 UTC; handoffs 01–05 linked). Summary: Ready 6 → 5, Automated 0 → 1. Next Ready candidate S-01 → S-04 | Reporter |
| 2026-12-13 | S-04 Ready → Automated (passed on first run 12:50 UTC; handoffs 01–05 linked). Summary: Ready 5 → 4, Automated 1 → 2. Next Ready candidate S-04 → S-10 | Reporter |
| 2026-12-13 | S-10 Ready → Automated (classified result: Failed as product defect, consistent in 2 runs 13:00/13:01 UTC; total "€202.46", expected €202.45 [DEC D-03, D-04, D-27]). Defect draft DEF-001 linked; handoffs 01–05 and evidence run/, run-2/ linked. Summary: Ready 4 → 3, Automated 2 → 3. Next Ready candidate S-10 → S-13. Environment note O-S10-1 (stock TTD + 100) raised to the Orchestrator; other rows unchanged | Reporter |
| 2026-12-13 | S-10 note only (status stays Automated): GitHub Actions CI run 49117224459 (13:45 UTC, ubuntu-latest) reproduced DEF-001 (total "€202.46", expected €202.45), now 4 of 4; DEF-001 updated with the CI reproduction. S-10 05-report Q3 decided by the user: option a, S-10 stays red in CI until DEF-001 is fixed. Summary counts unchanged; other rows unchanged | Reporter |
