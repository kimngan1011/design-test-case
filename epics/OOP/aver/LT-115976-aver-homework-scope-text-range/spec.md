---
ticket_id: LT-115976
ticket_url: https://manabie.atlassian.net/browse/LT-115976
title: "[Aver][BO] Fix Homework Scope saved as \"0 - 0\" when Homework range contains text"
module: Lesson Report (Aver OOP) — Homework editor
status: In Review
internal_uat_date: 2026-11-17
production_release_date: null
last_updated: 2026-11-17
---

# LT-115976: Aver Homework Scope with text Homework range

## Summary

In the Aver lesson report homework editor (BO → Lesson detail → 指導簿 tab → Edit → homework **Edit** / **Add Homework** modal), the **Scope** field (Summary panel) is auto-calculated from the **Homework range** rows. Text ranges (`過去問`, `復習`, `p304-306`…) were parsed as `0`, so Scope became `0 - 0` / `0 - N` on ~41% of Aver reports (incident MANACS-2766). This fix recalculates Scope from the numeric parts of all rows and leaves it blank when no number is found. Fix ships straight to prod after QA verification, together with a backfill of existing records.

Sources: **PRD** [SF - BO - Mobile] A.ver Lesson Report (Confluence PRDM 1196556289, v23, owner Tuyen Hua; root epic LT-64217), bug **LT-76755** (2025-04, same Scope rule), incident **MANACS-2766** (client expectation + prod metrics), Jira LT-115976 (description + dev evidence comment 222944), epic LT-116077, Slack thread https://manabiebiz.slack.com/archives/G0BNWGYJNA0/p1794803633371929, QA exploratory run on aver-uat 2026-11-17.

---

## Original rules (PRD + history)

From PRD "[SF - BO - Mobile] A.ver Lesson Report" → table *Lesson report fields & validation rules* → New Homework Dialog:

| Field | PRD text (verbatim) |
|---|---|
| Summary → **Scope** | (v1, later made editable) Component "Text - Read Only", "**Not editable**". "Consolidate homework range from 1st date until previous date of next training schedule — **Don't count next training schedule even having data**". Example: 1-12. |
| Homework Range → Date | "Date list defined from the day after current lesson date until next training schedule — Next training date has no homework data" |
| Homework range | "Last date in date list (next lesson date): Is always blank in the automation logic, user can manually input" |
| Start Page / Interval | "Number input — **Only accept number**" |
| User Story — Add/edit homework (LT-74820) | "When we input any text like \*%^^%JDB → Clear homework range settings but still allow to save the homework" |

History:
- **LT-76755** (2025-04-10, reported + verified on preprod by Linh, fixed by Bao, Closed): "Scope Value Incorrect When Homework Range Contains Text or Manually Edited Max Value Is Ignored". Expected then: "Any row containing non-numeric values should be skipped… should not result in a null/'--' Scope"; "Scope = Minimum numeric value – Maximum numeric value, using all valid numeric values, including those manually entered". → Same rule as LT-115976.
- **MANACS-2766** (2026-11-16): "The issue has occurred since **2025-04**" — the month LT-76755 shipped. ~525k rows `0 - 0` all time, ~792k rows starting `0 - `. Client expectation: "If no numeric range can be derived … the summary range stays blank" and "**A range the teacher typed by hand is never overwritten by automatic calculation.**" — "range typed by hand" = the **daily Homework range rows** (confirmed by Linh 2026-11-17).

---

## Acceptance Criteria

(From Jira "Expected behavior (agreed with Maria Nawatani)" + "Acceptance criteria")

### US 01 — Scope ignores text in Homework range
- AC 01.1: Text-only Homework ranges no longer produce `0 - 0` or `0 - N`.
- AC 01.2: Mixed rows extract numeric parts correctly (row split by `-`, only numeric parts kept: `p304-306` → `306`).
- AC 01.3: Scope is blank when no numbers are found (displayed as `--` in the report view).
- AC 01.4: Existing numeric-only behavior unchanged.

### Rules stated in the description
- R1: Scope is calculated from **all** Homework range rows; the next-lesson-date row is still excluded (PRD: "Don't count next training schedule even having data"; re-confirmed by Bao, Slack 2026-11-17 15:09).
- R2: Scope = smallest – largest number across all kept numbers (page order, not date order).
- R3: Text input in Homework range is still allowed.

### Backfill (Slack, not on the ticket)
- AC 02.1: Existing records with a wrong Scope are backfilled; dev shares before/after statistics before running it (Bao, Slack 2026-11-17 15:42).

---

## Business Rules (Extracted)

| # | AC | Business Rule | Field | Field Behavior | Platform |
|---|----|----|---|---|---|
| 1 | R1 | Every Homework range row except the next-lesson-date row is an input to Scope | Homework range (per date row) | editable free text | [BO][Experience Site] |
| 2 | AC 01.2 | Each row is split by `-`; a part counts only if it is entirely digits | Homework range | parse | [BO] |
| 3 | R2 | Scope = `min - max` of kept numbers; a single number `n` → `n - n` | Scope | auto-calc, editable | [BO] |
| 4 | AC 01.3 | No kept number → Scope blank; report view shows `--` | Scope / `Aver_Homework__c.Range__c` | auto-calc | [BO] |
| 5 | AC 01.1 | `0 - 0` / `0 - N` must not be produced from text | Scope | auto-calc | [BO] |
| 6 | R3 | Text input in Homework range is still allowed | Homework range | editable | [BO] |
| 7 | AC 02.1 | Existing wrong Scope values are backfilled | `Aver_Homework__c.Range__c` | data fix | [SF] |
| 8 | MANACS-2766 | Daily Homework range rows typed by hand are never changed by automatic calculation (save, reopen, edit another row, backfill) | Homework range (`Daily_Info__c`) | editable, never auto-overwritten | [BO][SF] |

---

## QA Exploratory Run (aver-uat, 2026-11-17)

Run on dev's report "LONG-R-Oct" (lesson `a16fc000002huPFAAY`), homework 01, inside the Edit Homework modal. Scope recalculates **live** when a range cell is committed. Every case was **cancelled — nothing saved**. Scripts + raw JSON: scratchpad `lt115976/` (r3.json).

| ID | Homework range rows | Scope (actual) | vs rule |
|---|---|---|---|
| A1 | `26-12` | `12 - 26` | ✅ min–max |
| C1 | `12 - 26` (spaces) | `12 - 26` | ✅ |
| C2 / C3 | `12-` / `-26` | `12 - 12` / `26 - 26` | ✅ |
| C4 | `␣␣12␣␣` | `12 - 12` | ✅ |
| D1 | `1-2-3` | `1 - 3` | ✅ (consistent) |
| E7 | `p304-306` | `306 - 306` | ✅ confirmed (Bao, Slack 2026-11-17 15:09: "cái nào có số thì vẫn tính") |
| F3 | `007` | `7 - 7` | ✅ |
| F4 | `0` | `0 - 0` | ⚠️ literal page 0 still gives `0 - 0` (Q5) |
| F7 | `１２` | `12 - 12` | ✅ cell converts full-width to `12` on input — confirmed correct by Linh 2026-11-17, add to test |
| F9 | `99999999999999999999` | `100000000000000000000 - 100000000000000000000` | ℹ️ JS number precision; not realistic |
| M1 | `復習` / `10-12` / – / `過去問` / `20` | `10 - 20` | ✅ |
| M2 | only next-lesson row = `50` | (blank) | ✅ row excluded |
| M3 | `5-10` … next-lesson row `99` | `5 - 10` | ✅ |
| M4 | `100-120` / `1-5` | `1 - 120` | ✅ min in a later row |
| L1 | `1-2 / 3-4 / 5-6 / 7-8 / 1-8 / 1-8`, next-lesson row `p304-306` | `1 - 8` | ✅ last row excluded (Linh's case to Bao, Slack 2026-11-17 15:01; Bao: "skip dòng cuối là đúng theo spec") |
| L4 | same, next-lesson row `500` | `1 - 8` | ✅ pure number in last row also excluded |
| L3 | row 6 changed to `1-20`, next-lesson row `p304-306` | `1 - 20` | ✅ editing rows 1–6 recalculates |
| B1–B6 | `12〜26`, `12~26`, `12－26`, `12ー26`, `12–26`, `12―26` | (blank) | ❓ Q1 — QA assumption (nobody raised it); check prod data first |
| E1–E6 | `p.12`, `P12`, `第3章`, `12頁`, `12p`, `p12-p20` | (blank) | ❓ Q4 — prefixed/suffixed pages dropped |
| F1 / F2 / F8 | `1.5`, `12,13`, `12/26` | (blank) | ✅ per rule (no pure-number part) |
| F10 | spaces only | (blank) | ✅ |
| G1 | Start Page **blank**, Interval 10, Forward 4 / Back 2 | rows `0-9`, `10-19`… → `0 - 39` | ❌/❓ Q2 — generator still starts at page 0 |
| G3 | Start blank, Interval 10, Forward only | `0-9`…`50-59` → `0 - 59` | ❌/❓ Q2 |
| G5 | Start `abc`, Interval 10, Forward only | Error "Only accept number" under Start Page (matches PRD); preview still fills `0-9`…`50-59` → `0 - 59`; modal **Save blocked** | ✅ validation works (re-run 2026-11-17; earlier note "no validation" was wrong — only the live preview was read) |
| G6 | Start **blank**, Interval 10, Forward only → Save modal | No error; Save allowed; homework tab Scope `0 - 59` (report then Cancelled — nothing persisted) | ❌/❓ Q2 |
| G2 | Start 1, Interval 10, F4B2 | `1-10`…`31-40`, `1-40`, `1-40` → `1 - 40` | ✅ regression |
| P1 | Scope typed `手動入力`, no range edit | `手動入力` kept | ✅ |
| P2 | Scope typed `手動入力`, then row 1 = `5-10` | `5 - 10` (manual value overwritten) | ❓ Q3 |
| P3 | Scope typed `手動入力`, then row 1 = `過去問` | (blank) — manual value wiped | ❓ Q3 |

Not yet verified: saved value in `Aver_Homework__c.Range__c` (CM user `linhcmaver` has no read access to the object; admin alias token expired), PDF for Teacher/Student, backfill.

---

## Conflict & Gap Analysis

### Conflicts with Existing System

| # | Tag | Source | AC | Description |
|---|---|---|----|----|
| 1 | [REPLACED] | Slack reply 18 (Bao, 2026-11-16 15:08) → Slack 2026-11-17 15:09 | AC 01.2 | Plan said `p304-306` row is skipped; final implementation keeps any numeric part → `306 - 306`. Confirmed expected (Bao + Linh, 2026-11-17). Next-lesson-date row skip also confirmed "đúng theo spec". |

### Missing in Requirements

| # | Tag | Source | Description |
|---|---|---|---|
| 1 | [MISSING BEHAVIOR] | Jira "Current behavior" bullet 5 + QA G1/G3/G5 | "If Start is blank, page numbering starts from 0" is listed as current behavior but has no expected behavior; still generates `0-9…` → Scope `0 - N` — the `0 - N` symptom named in the incident. |
| 2 | [MISSING BEHAVIOR] | QA B1–B6 | Separators other than ASCII `-` (`〜`, `~`, `－`, `ー`, `–`) are not defined → Scope blank. |
| 3 | [MISSING BEHAVIOR] | QA P2/P3; Scope input is editable in the modal | No rule for a manually typed Scope: any range edit recalculates and overwrites/wipes it. |
| 4 | [EXTENDED] | Jira comment 222944 case 09 + QA F7 | Full-width digits are converted (`１２` → `12`); confirmed correct (Linh 2026-11-17) — covered by test. |
| 5 | [MISSING BEHAVIOR] | Slack reply 32–33 | Backfill scope (which records, Published reports / already-sent PDFs, manual Scope values) is not on the ticket. |
| 6 | [MISSING BEHAVIOR] | QA F4 | Literal `0` still gives `0 - 0`; AC says "never 0 - 0" only for no-number case. |

### Lesson-Learned Risks

| # | Incident | Date | AC | Risk | Guardrail |
|---|---|---|---|---|---|
| 0 | LT-76755 — same Scope rule fixed + verified 2025-04, wrong values since 2025-04 | 2025-04-10 | AC 01.1–01.2 | Regression of a rule that was already "verified": earlier test data likely only text **mixed with** numbers (`--`, `abc`), not all-text or blank Start | Cover all-text, blank Start, text in first/last row; keep regression cases in Qase |
| 1 | Aver — Homework Scope `0 - 0` (this incident) | 2026-11-16 | AC 01.1 | Recurrence via generator with blank Start Page | Verify G1/G3 outcome after Q2 answer |
| 2 | Aver — PDF homework weeks wrong order | 2025-09-22 | AC 01.3 | Scope display in Teacher/Student PDF not covered by dev evidence | Export both PDFs for blank and numeric Scope |

### E2E Scenario Impact

| Scenario | Title | Impact | Action |
|---|---|---|---|
| — | No Aver lesson report E2E scenario exists | — | none |

### Assumptions Made

- "Next lesson date row" = last row of the homework table (the next training date, e.g. 11/25 for a 11/18 lesson).
- Scope recalculation happens client-side in the modal on cell commit, and the saved `Range__c` equals the value shown (per dev evidence).

---

## Clarification Questions

1. **[MISSING BEHAVIOR] Separators other than `-`** — Screen: BO → Lesson detail → 指導簿 → Edit → homework Edit modal → Homework range cell. Ticket: "Each row is split by `-`". On aver-uat, `12〜26`, `12~26`, `12－26` (full-width hyphen), `12ー26`, `12–26` all give a **blank** Scope, while `12-26` gives `12 - 26`. **Prod data (last 30 days, 26,250 Aver homework records): 396 records (1.5%) use another separator between numbers** — `~` 172, `－` 128, `～` 67, `‐` 14, `–` 16, `ー` 13, `〜` 5 (e.g. `151－180`, `22~26`, `1‐100`, `164ー166`). In **193** of them no row uses a normal `-` range, so after the fix their Scope becomes **blank** instead of `0 - N`. Should these separators be treated like `-`?
   _Evidence: QA run B1–B6, 2026-11-17; prod export 2026-11-17 (§Prod data check)._
2. **[MISSING BEHAVIOR] Blank Start Page still generates page 0** — Same modal → Settings: Start Page blank, Interval 10, "Go forward 4 days and go back 2 days". Ticket "Current behavior": "If Start is blank, page numbering starts from 0" — no expected behavior given. On aver-uat the generator still fills `0-9`, `10-19`, `20-29`, `30-39`, `0-39`, `0-39` → Scope `0 - 39`; Start Page `abc` behaves the same. (`abc` is correctly blocked with "Only accept number"; only blank passes.) MANACS-2766 lists "Start is blank" as a cause of `0 - N`. Should blank/non-numeric Start Page start from 1, block generation, or stay 0?
   _Evidence: QA run G1, G3, G5._
3. **[MISSING BEHAVIOR] Manually typed Scope is recalculated** — Same modal → Summary → Scope (editable input — made editable by a later improvement; the PRD's "Not editable" is the original v1 rule). Type `手動入力` in Scope, then edit any range row: `5-10` → Scope becomes `5 - 10`; `過去問` → Scope becomes **blank**. MANACS-2766 "never overwritten" refers to the **daily Homework range rows** (confirmed by Linh 2026-11-17), not Scope — so this is not a MANACS violation. Is recalculating over a manually typed Scope the intended behavior?
   _Evidence: QA run P1–P3._

4. **[MISSING BEHAVIOR] Literal `0`** — A row `0` still gives Scope `0 - 0`. OK as a real page 0, or should 0 be ignored?
   _Evidence: QA F4._
5. **[MISSING BEHAVIOR] Backfill** — Which records are recalculated (all Aver homework, or only `0 - 0` / `0 - N`)? Does it include Published reports whose PDF was already sent, and records where the user typed Scope manually? Please share the before/after statistics and a sample list before running on prod.
   _Evidence: Slack replies 32–33 (Tuyen/Bao, 2026-11-17)._

6. **[REGRESSION RISK] Existing Qase cases disagree** — PX-5741 "skips Start Page/Interval fields and selects Go forward → Homework range is blank" vs actual (Start blank + Interval 10 → `0-9…`, Scope `0 - N`); PX-5743 (Interval 0 → range blank) vs PX-5598 (Interval 0 → range generated). Which is current behavior? Also with settings present (PX-5704 "other dates still continue the next page"): if the teacher typed a row by hand and then edits another row, may the typed row be recalculated (MANACS-2766: typed ranges never overwritten)?
   _Evidence: Qase PX-5741, 5743, 5598, 5704; QA run G1/G3/G6._

### Answers from Linh (2026-11-17)
- Q2 (blank Start Page): follow what the incident thread / MANACS-2766 asks. Prod data: **0** records in the last 30 days have Start Page blank with Interval set — all 4,233 `0 - …` records have no generator settings (rows typed by hand). Blank Start is not the prod cause; keep Q2 for the PO, low priority.
- Q3 (manually typed Scope recalculated): follow the current improvement — Scope is recalculated when a range row changes.
- Q4 (literal `0` → `0 - 0`): OK, real page 0.
- Q5 (backfill): dev scope, out of QA scope.
- Q6: add PX-5741, PX-5743, PX-5598 to the run and check current behavior; some cases are out of date. A row the teacher typed by hand is **not** overwritten. If every row is text, Scope is blank and the report view shows `--` (AC 01.3).

> Not yet posted to Jira.

---

## Prod data check (Q1 separators)

`Daily_Info__c` (Long Text Area, holds the Homework range rows) cannot be used in WHERE at all (not even `!= null` — "field 'Daily_Info__c' can not be filtered in a query call") → export without filtering it, then search locally.

```sql
SELECT Id, Name, Lesson_Report__c, Text_Book__c, Range__c, Daily_Info__c, LastModifiedDate
FROM Aver_Homework__c
WHERE CreatedDate = LAST_N_DAYS:30   -- ~83k rows (MANACS-2766); use LAST_N_DAYS:7 (~35k) if the export is too heavy
```

Run (read-only, prod alias): `sf data export bulk -o <aver-prod-alias> --query "<above>" --output-file aver_homework.csv --result-format csv --wait 10`, then `python3 -I scan_separators.py aver_homework.csv` (counts rows containing `〜 ~ － ー – ― ～` between digits, full-width digits, and `0 - 0` / `0 - N` Scope).

**Result (prod export `export20261117103554257.csv`, 2026-10-18 → 2026-11-17):** 26,250 records, 188,471 rows (98,983 non-empty). Scope now: `0 - 0` 3,046 · `0 - N` 1,217 · blank 6,498 · other 15,489. Other separators between numbers: 396 records / 1,305 rows (`~` 172/554, `－` 128/430, `～` 67/172, `–` 16/79, `‐` 14/39, `ー` 13/21, `〜` 5/10). Full-width digits: 0. Records with Start Page blank + Interval set: 0.

## Related Specs

- `epics/OOP/aver/LT-105354-aver-lesson-report-improvements/spec.md` — same Aver homework editor (copy-forward Remarks US 04, previous-week read-only US 06, date range format US 08); no Scope rule.

## Related Test Cases

- `epics/OOP/aver/LT-105354-aver-lesson-report-improvements/test-cases/aver-lesson-report-improvements.md` — homework add/copy cases; none assert Scope.
- Qase PX-29646 (Incident Prevention 2183) — Aver PDF homework date order; same PDF tables.

## QASE Coverage Gaps

- AC 01.1–01.4 — no existing case asserts the Scope value.
- Generator (Start Page / Interval / modes) — no case for blank Start Page.
- AC 02.1 — backfill verification.
