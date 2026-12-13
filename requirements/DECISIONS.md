# Product Owner decisions

Product Owner: Slav Astinov. Authoritative for cart and promotion testing.

| ID | Topic | Decision |
|---|---|---|
| D-01 | SAVE20 | €20 off, item subtotal €200 or more |
| D-02 | Who and what codes apply to | WELCOME10 (10%, no minimum) and SAVE20: every product, guests and customers, repeat use |
| D-03 | Rounding | Half up to the cent |
| D-04 | Cart total | Subtotal minus discount, never below €0; shipping and tax at checkout |
| D-05 | Tax | Prices exclude tax; 20% on subtotal minus discount plus shipping |
| D-06 | Shipping | Standard free from €75 subtotal, else €6.99; Express €14.99 |
| D-07 | Discount reach | Products only, capped at subtotal |
| D-08 | Minimum compared with | Item subtotal before discount |
| D-09 | Second code | New valid code replaces; refused code keeps the current one |
| D-10 | Cart changes | Re-check the code; remove it with a message if no longer valid |
| D-11 | Code input | Ignore case and surrounding spaces |
| D-12 | Invalid quantity | 0 or above stock is refused with a message; quantity unchanged |
| D-13 | Item count | Number of units |
| D-14 | Guest cart at sign-in | Saved account cart is shown; no merge |
| D-15 | Category codes, "no eligible products" | Deferred; mark as Blocked |
| D-16 | Environment | https://nexacart.automationaid.eu/, Chromium, own trainee account; admin and checkout only when assigned |
| D-17 | Exact €200 and €75 boundaries | Test nearest cart totals just below and just above each; exact boundary is accepted residual risk |
| D-18 | €0 floor (D-04) and cap (D-07) | Verified by review only; accepted residual risk |
| D-19 | Free-shipping threshold basis | €75 compared with item subtotal before discount |
| D-20 | Tax rounding | Round discount to the cent first; then 20% on subtotal minus discount plus shipping, rounded once half up |
| D-21 | Other invalid quantity | Negative, decimal or non-numeric is refused with a message; quantity unchanged |
| D-22 | Sign-in and sign-out cart | At sign-in the guest cart and its code are discarded; account cart keeps its own code, re-checked per D-10; after sign-out the guest cart is empty |
| D-23 | Refusal and removal messages | Message states the reason: invalid, expired, minimum €200 not met, or no longer valid; exact wording not asserted |
| D-24 | Same code entered again | No change: applied once, no doubled discount, no error |
| D-25 | Checkout assignment | Checkout assigned up to the review step, without payment |
| D-26 | Cart lines | Cart shows only subtotal, discount and total; a shipping or tax line in the cart is a defect |
| D-27 | Percentage discount rounding level | WELCOME10 10% is calculated once on the whole item subtotal with exact values (no rounding per line or per unit); only the result is rounded half up to the cent |
| D-28 | Trainee account | `trainee03@nexacart.test` (Learner 03) is the own trainee account of D-16 for every signed-in test; password in TRAINING-TEST-DATA.md "Accounts" |

If the application behaves differently from a decision, keep the expected result and report it.

D-17 to D-26 were added on 2026-12-13. They resolve open questions Q1–Q10 of `artifacts/refined/master-test-plan.md`, using the recommended options.

D-27 was added on 2026-12-13. It answers open question B-02 of `artifacts/refined/test-analysis.md`.

D-28 was added on 2026-12-13 to record the account chosen for this work.
