# Handover: NexaCart cart and promotion code testing (session closed 2026-12-13)

## Start here (new session)
1. Read `CLAUDE.md` (rules, pipeline, CI), then this file, then `automation/AUTOMATION-BACKLOG.md`.
2. Run `git status` and `git pull` on `main`. The workspace is the repository root: `Course-december-day2/`.
3. Check that the five role agent types are available: `test-analyst`, `ui-explorer`, `automation-engineer`, `execution-agent`, `reporter`. They load from `.claude/agents/` at session start.
4. Answer the open questions below. Then continue with the next step.

## Goal and status
Risk-based testing of the NexaCart cart and promotion codes (course day 2).
- **Documents:** master test plan, test analysis and test design (15 scenarios) are finished, as .md and .html.
- **Automation:** a multi-agent pipeline (Orchestrator + 5 roles) has automated 3 scenarios with Playwright.
  - S-01 and S-04 pass.
  - S-10 fails on product defect **DEF-001**.
- **CI:** GitHub Actions runs the safe suite on every pull request and push to `main`. It is red because of DEF-001, which is expected and decided by the user.
- **Session state:** the pipeline was stopped by the user after S-10. Nothing is running.

## Repository
| Item | Value |
|---|---|
| Remote | https://github.com/vvladov1/nexa-automation.git (private) |
| `main` | Up to date at session close. It contains PR #1 (CI workflow) and PR #2 (DEF-001 CI reproduction), both merged by the user |
| Session-close branch | `docs/session-close-2026-12-13`, with this handover and the CLAUDE.md CI section. It goes into a pull request that the user merges |
| CI runs | All red on S-10 only: https://github.com/vvladov1/nexa-automation/actions |
| Sign-in | Saved in Git Credential Manager; the GitHub CLI is not installed (see CLAUDE.md section 8) |

## Documents (paths from this folder)
| Path | Holds |
|---|---|
| `CLAUDE.md` | Orchestrator rules: sources, pipeline, constraints, statuses, run command, code layout, browser conventions, repository and CI |
| `.claude/agents/*.md` | The five role definitions |
| `automation/AUTOMATION-BACKLOG.md` | Status of all 19 items; the only place statuses live |
| `automation/AUTOMATION-RUN-LOG.md` | Chronological log, one entry per role; add entries only at the end |
| `automation/handoffs/S-01`, `S-04`, `S-10` | Handoff files 01–05. Screenshots and run evidence are local only (git-ignored) |
| `automation/defects/DEF-001.md` | Defect draft; reproduced 4 of 4 times, including CI; not sent to anyone |
| `automation/tests/`, `pages/`, `data/`, `playwright.config.ts` | 3 specs; page objects for header, catalogue, product page and cart |
| `.github/workflows/playwright.yml` | CI: the allowlisted safe suite (S-01, S-04, S-10) |
| `requirements/DECISIONS.md` | Product Owner decisions D-01 to D-28; authoritative |
| `artifacts/refined/` | Master test plan, test analysis, test design (.md + .html) |
| `../ai-powered-testing-course-main/docs/requirements/` | PRD, Training Execution Contract, Training Test Data (outside the repository) |

## Automation results
| Scenario | Last result | Note |
|---|---|---|
| S-01 Cart count and subtotal | Passed (local 12:35 UTC; CI) | — |
| S-04 Guest applies and removes WELCOME10 | Passed (local 12:50 UTC; CI) | Discount shown as "-€4.50" |
| S-10 WELCOME10 half-cent rounding | **Failed**, 4 of 4 times (local 13:00 and 13:01; CI 13:45 UTC) | Total €202.46, expected €202.45. DEF-001; stays red |

Backlog: Automated 3, Ready 3 (S-13 → S-14 → S-03), Needs browser discovery 5 (S-02, S-06–S-09), Deferred 6, Blocked 1, Instructor approval 1.

## Decisions
- **Product Owner decisions:** all in `requirements/DECISIONS.md` (D-01 to D-28). None were added in this session.
- **User decisions in this session** (also in `CLAUDE.md` and the run log):
  1. Playwright, TypeScript and Chromium installed in `automation/`.
  2. The run command does not pass `--reporter`.
  3. Run evidence is copied to `handoffs/S-xx/evidence/run/`.
  4. Observations stay in `05-report.md` only.
  5. The optional S-01 step-1 subtotal check was not added.
  6. The repository is private, the author uses the no-reply email, and the safe CI suite is an allowlist.
  7. **Q3:** S-10 stays red until DEF-001 is fixed.
- **Orchestrator choices still to confirm:**
  1. Ambiguity rule: D-17 to D-26 are used as written despite B-01 (`CLAUDE.md` 3.5).
  2. The password comes from the environment variable `NEXACART_TRAINEE_PASSWORD`. It is not needed by any current spec or by CI.

## Open questions, Blocked items, known problems
- **Waiting for the user:**
  - **Q1 DEF-001:** a) the user reviews and sends it (proposed); b) keep it as a draft until S-13; c) keep it in the workspace only.
  - **Q2 Stock changed:** since about 12:56 UTC every in-stock product shows TTD stock + 100 (Orbit 105, Luma 112). a) Ask the instructor before S-02 (proposed); b) accept the shown stock; c) hold S-02. This also affects C-10 and S-11's Deferred reason.
  - **Backlog detail:** should the S-10 "Last run" cell show the CI run (13:45 UTC) instead of the local run (13:01 UTC)? Not changed yet.
- **Still open from earlier:** B-01 (Product Owner has not confirmed D-17 to D-26) and B-03 to B-12, in `artifacts/refined/test-analysis.md` section 3.
- **Blocked:** category codes and "no eligible products" (D-15).
- **Known problems:**
  - GitHub warns that `actions/checkout@v4`, `setup-node@v4` and `upload-artifact@v4` target the deprecated Node.js 20. They still work; update them when convenient.
  - `automation/playwright-report/` is a local leftover from the first S-01 run (git-ignored).
  - Role agents can't read the clock, so some run-log times are `--:--`.
  - Local screenshots and traces in `handoffs/*/evidence/` are not in the repository. CI artifacts expire after 14 days.

## Next step
1. Answer Q1 and Q2.
2. Start the pipeline on **S-13**: checkout review totals; guest; stop at the Review step (D-25); no payment.
3. When a new spec is Automated and is guest and stateless, add it to the CI allowlist on a feature branch and open a pull request.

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
10. Automation: browser UI only; no APIs, databases, route mocking, hidden routes, real data, fixed waits, or administrator access without instructor approval. One scenario at a time through the five roles.
11. Git and CI: never commit secrets, `.env`, `node_modules`, reports, test results, screenshots, traces or browser state. No deployments. Never merge a pull request. Don't ask the user to run terminal commands.
