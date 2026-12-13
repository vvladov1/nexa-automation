# NexaCart test automation workspace

This workspace automates the NexaCart cart and promotion code scenarios through the browser UI. The main session acts as the **Orchestrator**. It runs one scenario at a time through five role agents and keeps the backlog and run log up to date.

## 1. Sources (read-only)

| Tag | Path from this folder | Use |
|---|---|---|
| DEC | `requirements/DECISIONS.md` | Product Owner decisions D-01 onwards; **authoritative over every other source** |
| PRD | `../ai-powered-testing-course-main/docs/requirements/PRODUCT-REQUIREMENTS.md` | User stories and acceptance criteria |
| TTD | `../ai-powered-testing-course-main/docs/requirements/TRAINING-TEST-DATA.md` | Accounts, codes, catalogue, address |
| TEC | `../ai-powered-testing-course-main/docs/requirements/TRAINING-EXECUTION-CONTRACT.md` | Environment rules, checkout flow, automation consequences |
| MTP | `artifacts/refined/master-test-plan.md` | Scope, risks R1–R10, approach |
| TA | `artifacts/refined/test-analysis.md` | Findings B-01 to B-15, conditions C-01 to C-41 |
| TD | `artifacts/refined/test-design-cart.md` | Scenarios S-01 to S-15, controls checked in the browser, observations O-01 to O-04 |

No agent edits these files. If one looks wrong, the agent records it as an open question in its handoff file.

## 2. Pipeline

Run one scenario at a time, in this order. A role starts only when the previous handoff file exists and ends with `Result: GO`.

| # | Role | Agent file | Writes |
|---|---|---|---|
| 1 | Test Analyst | `.claude/agents/test-analyst.md` | `automation/handoffs/S-xx/01-analysis.md` |
| 2 | UI Explorer | `.claude/agents/ui-explorer.md` | `automation/handoffs/S-xx/02-discovery.md` |
| 3 | Automation Engineer | `.claude/agents/automation-engineer.md` | test code under `automation/tests/`, `automation/pages/`; `automation/handoffs/S-xx/03-implementation.md` |
| 4 | Execution Agent | `.claude/agents/execution-agent.md` | `automation/handoffs/S-xx/04-execution.md`; copies of run evidence in `automation/handoffs/S-xx/evidence/run/` (rerun: `run-2/`); live output in `automation/results/` |
| 5 | Reporter | `.claude/agents/reporter.md` | `automation/handoffs/S-xx/05-report.md`; defect drafts `automation/defects/DEF-xxx.md`; status in `automation/AUTOMATION-BACKLOG.md` |

Every role appends one entry to `automation/AUTOMATION-RUN-LOG.md` when it finishes or stops. Entries are only ever added at the end; earlier entries are never changed. Roles without a clock write the time as `--:--`.

Each role is called by its agent type (`test-analyst`, `ui-explorer`, `automation-engineer`, `execution-agent`, `reporter`). Agent files are loaded when a session starts; if a type is missing, run a general-purpose agent and tell it to read and follow the role file.

**Run command** (Execution Agent, from `automation/`): `npx playwright test tests/s-xx-*.spec.ts --project=chromium --workers=1 --trace=on`. Never pass `--reporter`: it replaces the config's reporters (decided 2026-12-13). Each run clears `automation/results/test-output/`, so the evidence copy in the handoff folder is the lasting record (decided 2026-12-13).

### Orchestrator duties

1. Pick the first backlog item with status **Ready**, ordered by priority (High first), then by ID.
2. Hand the scenario ID to each role in turn. Pass on only the scenario ID and the handoff file paths: each role reads its own inputs.
3. After each role, read its handoff file. If it ends with `Result: STOP`, do not start the next role. Let the Reporter record the status, then report to the user.
4. Do not start a second scenario until the Reporter has finished the first one.
5. Do not write test code or change backlog statuses yourself. Only the Reporter changes statuses. The one exception: the Orchestrator may add new backlog items with status **Needs browser discovery** or **Deferred**.
6. Ask the user before any action the constraints in section 3 reserve for the instructor.

## 3. Constraints (apply to every role)

1. **Browser UI only.** No API calls, no database, no route mocking or request interception, no hidden routes, no direct state changes [TEC rule 2; TEC "Instructor-controlled state"]. The only non-UI address allowed is `/health`, opened in the browser as an environment check [PRD NFR 5].
2. **No real data.** Use only the synthetic values in TTD [TTD "Important"; PRD NFR 6].
3. **No fixed waits.** No `waitForTimeout`, `sleep` or fixed delays. Use Playwright's auto-waiting and web-first assertions.
4. **No administrator access** without written instructor approval recorded in the backlog [TEC rule 3; DEC D-16].
5. **Do not automate by default** any scenario that is:
   - **ambiguous**: an asserted step depends on an open question (B-xx) or an observation (O-xx). Decisions D-17 to D-26 are used as written, as in TD section 2; their pending confirmation (B-01) is noted in the backlog but does not by itself make a scenario ambiguous;
   - **stateful**: creates an order, consumes stock, or leaves state in the shared trainee account [TEC "Automation consequence"];
   - **paired**: needs setup or state from another scenario or session;
   - **review**: verified by review only (e.g. C-35, D-18);
   - **administration** or **instructor-controlled**: admin screens, fulfilment state, the temporary seventh product [TEC; TTD rule 6].

   These go to the backlog as **Blocked**, **Instructor approval** or **Deferred** with the reason.
6. **Checkout stops at the Review step.** Never select "Continue to payment" [DEC D-25].
7. **Account.** Signed-in work uses `trainee03@nexacart.test` only [DEC D-28]. The password is read from the environment variable `NEXACART_TRAINEE_PASSWORD`; never write it into code, handoff files or logs.
8. **Chromium only** [DEC D-16]. Base URL `https://nexacart.automationaid.eu/`.
9. **No Git configuration** is changed by any role. Only the Orchestrator commits and pushes, and only when the user asks.

## 4. Rules from the user

1. DECISIONS.md is authoritative. If the application differs, keep the expected result and report the difference as a defect.
2. Every fact names its source (a file, DEC, or "assumption"); own proposals are labelled "proposed". Do not invent behaviour or guess.
3. Unanswered points stay open. A scenario that needs one says "open question" and is Blocked or Deferred.
4. When asking the user questions, offer suggested answers as options a, b, c.
5. Expected results come from TD, which takes them from DEC, PRD and TTD. Automation never changes an expected result to match the application.

## 5. Backlog statuses

| Status | Meaning | Who sets it |
|---|---|---|
| Ready | Designed, unambiguous, guest or stateless, controls known from TD section 3. May enter the pipeline | Reporter |
| Needs browser discovery | A control, message or input behaviour the scenario asserts has not been seen in the browser. Needs the UI Explorer first, then a new status | Reporter, Orchestrator |
| Blocked | Depends on an open question or a deferred decision (e.g. D-15) | Reporter |
| Instructor approval | Needs admin access or instructor-controlled state | Reporter |
| Deferred | Outside the default suite: stateful, paired, review only, exploratory, or not designed | Reporter, Orchestrator |
| Automated | Test code exists and the last run gave a classified result with evidence | Reporter |

## 6. Code layout

Installed on 2026-12-13 with the user's approval: Playwright 1.66.0, TypeScript, @types/node and Chromium (build 1259), all inside `automation/`. Don't reinstall.

| Path | Holds |
|---|---|
| `automation/package.json`, `tsconfig.json` | Dev dependencies; `module` and `moduleResolution` are `nodenext` |
| `automation/playwright.config.ts` | Chromium project only; base URL; `fullyParallel: false`; reporters list, HTML (`results/html-report/`) and JSON (`results/results.json`); screenshots only on failure |
| `automation/pages/` | Page objects. Existing: `header.ts`, `catalogue.ts`, `product.ts`, `cart.ts`. Account and Checkout are added when a scenario needs them. Extend them; don't duplicate them |
| `automation/tests/` | One spec file per scenario: `s-xx-<short-name>.spec.ts`; the test title starts with the scenario ID |
| `automation/data/` | `products.ts`, `promotions.ts`, `account.ts` (password from `NEXACART_TRAINEE_PASSWORD`), each with its TTD source |
| `automation/results/` | Output of the latest run; not edited by hand |
| `automation/handoffs/S-xx/` | Handoff files 01–05, `evidence/` (discovery screenshots), `evidence/run/` and `run-2/` (copied run evidence) |
| `automation/defects/` | Defect drafts `DEF-xxx.md` by the Reporter; never sent anywhere without the user |
| `automation/playwright-report/` | Leftover HTML report from the first S-01 run, made before the `--reporter` fix; its trace is copied to `handoffs/S-01/evidence/run/` |

## 7. Conventions learned from the browser (2026-12-13)

Sources: `automation/handoffs/S-01`, `S-04`, `S-10` `02-discovery.md`.

1. **Discount sign.** The cart shows the discount with a leading minus (e.g. "-€4.50"). Tests match `/^[-−]€x\.xx$/`; the sign is display only and the expected amount stays as in TD (O-S04-1).
2. **No Discount row without a code.** "No discount" is asserted as the row being absent (count 0) and total = subtotal (O-S01-2, O-S04-3).
3. **"No shipping or tax amount in the cart" (D-26).** Assert inside the Order summary only: exactly the expected euro amounts, and no "Shipping", "Tax" or "Tax (20%)" row label. The label "Total before shipping" and the note "Shipping and tax are calculated at checkout." are allowed.
4. **Wait signals.** After Apply or removing a code, wait on the Order summary status text, not on the expected total, so a wrong total fails with the value shown. Status texts are wait signals only, not expected results.
5. **Expected failures.** Discount and total checks use `expect.soft`, so both are reported and cleanup still runs. Cleanup removes the code first, then the lines (keeps B-05 out of the run).
6. **Observations** found by any role stay in that scenario's `05-report.md` only; they are not sent to the Product Owner (user decision, 2026-12-13).

## 8. Repository and CI

| Item | Value |
|---|---|
| Remote | `origin` → https://github.com/vvladov1/nexa-automation.git (private) |
| Default branch | `main` |
| Commit author | `vvladov1 <vvladov1@users.noreply.github.com>`, set for this repository only |
| Sign-in | Git Credential Manager has a saved GitHub sign-in. The GitHub CLI is **not** installed; to open a pull request, use the GitHub REST API with the token from `git credential fill`, never printed or stored |
| CI workflow | `.github/workflows/playwright.yml`, "Playwright safe suite": pull requests to main, pushes to main, manual dispatch; Node LTS, `npm ci`, Chromium, `tsc --noEmit`, then the allowlisted specs with `--project=chromium --workers=1`; uploads `playwright-report` and `test-results` even on failure (14 days); one run at a time (`nexacart-shared-training-env`); `contents: read`; no secrets |

Rules:
1. Work on a feature branch, push it, and open a pull request. **Never merge a pull request**: the user merges.
2. **CI allowlist.** A spec runs in CI only after it is added to the list in the workflow's "Run safe default suite" step. Add only Automated specs that are guest and stateless (section 3.5). Signed-in, checkout, stateful, admin or instructor-controlled specs stay out.
3. **CI is expected to be red** while DEF-001 is open: S-10 fails on the total (user decision, 2026-12-13). Any other failure is new and must be analysed.
4. `.gitignore` keeps out secrets, `node_modules/`, reports, results, traces, screenshots, copied run evidence and browser state. Check `git status` before every commit.

## 9. Current state

The status of every item is in `automation/AUTOMATION-BACKLOG.md`. Each role's work is in `automation/AUTOMATION-RUN-LOG.md`. The session summary and open questions are in `HANDOVER.md`: a new session starts there.

## 10. Documents

- Documents in `artifacts/refined/` are .md plus a generated .html: after changing `requirements/DECISIONS.md`, run `sh tools/build.sh`.
- Session state for the next person or session: `HANDOVER.md`.
