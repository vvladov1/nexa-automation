# Handover: NexaCart cart and promotion code testing (2026-12-13)

## Goal and status
Risk-based testing of the NexaCart cart and promotion codes (course day 2).
- **Done before this session:** master test plan, test analysis, test design (15 scenarios), as .md and .html.
- **Done in this session:** a multi-agent automation workflow (Orchestrator + 5 roles), and 3 scenarios automated with Playwright: S-01 and S-04 pass; S-10 fails on product defect DEF-001.
- **Pipeline stopped by the user** after S-10 (2026-12-13, about 13:05 UTC). Nothing is running.

## Documents (paths from this folder)
| Path | Holds |
|---|---|
| `CLAUDE.md` | Orchestrator rules: pipeline, constraints, statuses, run command, code layout, conventions learned in the browser |
| `.claude/agents/*.md` | The five roles: test-analyst, ui-explorer, automation-engineer, execution-agent, reporter |
| `automation/AUTOMATION-BACKLOG.md` | Status of all 19 items (15 scenarios + 4 others); the only place statuses live |
| `automation/AUTOMATION-RUN-LOG.md` | Chronological log, one entry per role; add entries only at the end |
| `automation/handoffs/S-01`, `S-04`, `S-10` | Handoffs 01–05 per scenario, discovery screenshots, copied run evidence (`evidence/run/`, `run-2/`) |
| `automation/defects/DEF-001.md` | Defect draft (not sent) |
| `automation/tests/`, `pages/`, `data/`, `playwright.config.ts` | Test code: 3 specs, 4 page objects |
| `requirements/DECISIONS.md` | Product Owner decisions D-01 to D-28; authoritative over every other source |
| `artifacts/refined/master-test-plan.md`, `test-analysis.md`, `test-design-cart.md` | Plan (R1–R10), analysis (B-01 to B-15, C-01 to C-41), design (S-01 to S-15, O-01 to O-04) |
| `../ai-powered-testing-course-main/docs/requirements/` | PRD, Training Execution Contract, Training Test Data |
| `tools/build.sh` | Rebuilds decision appendices, links and .html for `artifacts/refined/` |

## Automation results
| Scenario | Result (2026-12-13) | Note |
|---|---|---|
| S-01 Cart count and subtotal | Passed, 9/9 checks | — |
| S-04 Guest applies and removes WELCOME10 | Passed, 12/12 checks | Discount shown as "-€4.50" |
| S-10 WELCOME10 half-cent rounding | **Failed** in 2 of 2 runs: total €202.46, expected €202.45 | Product defect DEF-001; subtotal and discount correct |

Backlog: Automated 3, Ready 3 (S-13 → S-14 → S-03), Needs browser discovery 5, Deferred 6, Blocked 1, Instructor approval 1.

## Decisions
- Product Owner decisions: all in `requirements/DECISIONS.md` (D-01 to D-28). None were added in this session.
- **Workflow decisions by the user in this session** (recorded in `CLAUDE.md` and the run log):
  1. Playwright, TypeScript and Chromium installed in `automation/`.
  2. The run command does not pass `--reporter`.
  3. Run evidence is copied to `automation/handoffs/S-xx/evidence/run/` after every run.
  4. Observations stay in each `05-report.md` only; they are not sent to the Product Owner.
  5. The optional step-1 subtotal check in S-01 was not added.
- **Orchestrator choices to confirm:**
  1. Ambiguity rule: D-17 to D-26 are used as written despite open question B-01 (`CLAUDE.md` 3.5).
  2. The password comes from the environment variable `NEXACART_TRAINEE_PASSWORD`.

## Open questions, Blocked items, known problems
- **Waiting for the user** (from `automation/handoffs/S-10/05-report.md` section 4):
  - **Q1 DEF-001:** a) user reviews and sends it (proposed); b) keep as draft until S-13; c) keep in workspace only.
  - **Q2 Stock:** a) ask the instructor before S-02 (proposed); b) accept the shown stock; c) hold S-02.
- **Decided:** Q3, option a: S-10 stays red, in CI too, until DEF-001 is fixed. DEF-001 now records the CI run as its 4th reproduction (4 of 4, Windows and Linux).
- **CI:** `.github/workflows/playwright.yml` runs the allowlisted safe suite (S-01, S-04, S-10; guest, Chromium, 1 worker) on pull requests to main, pushes to main and manual dispatch. It is on branch `ci/playwright-safe-suite`, in pull request https://github.com/vvladov1/nexa-automation/pull/1, which is **not merged** (never merge it without the user). A new safe spec runs in CI only after it is added to the workflow's list.
- **Environment change:** since about 12:56 UTC every in-stock product shows TTD stock + 100 (e.g. Orbit 105, Luma 112). S-01 and S-04 saw the TTD values. This affects S-02, C-10, and S-11's Deferred reason.
- **Still open from earlier:** B-01 (Product Owner has not confirmed D-17 to D-26) and B-03 to B-12, in `artifacts/refined/test-analysis.md` section 3.
- **Blocked:** category codes and "no eligible products" (D-15).
- **Known problems:**
  - `automation/playwright-report/` is a leftover from the first S-01 run; it can be deleted once nobody needs it.
  - Role agents can't read the clock, so some run-log times are `--:--`.

## Next step
Answer Q1–Q3. Then start the pipeline on **S-13** (checkout review totals; guest; stop at the Review step, D-25).

## Rules from the user
1. DECISIONS.md is authoritative; if the application differs, keep the expected result and report it.
2. Every fact names its source (a file, DECISIONS.md, or "assumption"); own proposals are labelled "proposed". Do not invent behaviour or guess.
3. Unanswered points stay open; a scenario that needs one says "open question" and is Blocked.
4. When asking questions, offer suggested answers as options a, b, c.
5. Save documents in `artifacts/refined/` as .md plus an HTML version.
6. Document layout: Summary as section 1; numbering starts at 1; Contents in a sidebar on the left (HTML); no Legend; IDs such as D-xx, B-xx, C-xx, S-xx are clickable links.
7. Use `trainee03@nexacart.test` for signed-in work (D-28); checkout only up to the Review step (D-25).
8. Check the page in the browser before designing; use only controls that exist.
9. Test design: at most 15 scenarios; names in full; no Playwright code; no actual results. Test analysis: no test steps or code. Master plan: no test conditions or test cases.
10. Automation: browser UI only; no APIs, databases, route mocking, hidden routes, real data, fixed waits, or administrator access without instructor approval. No Git configuration. One scenario at a time through the five roles.
