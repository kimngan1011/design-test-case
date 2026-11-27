# Lesson Learned — OOP / Partner-Specific Issues

---

## [2026-03-04] Nichibei — Student Sessions Missing LA → Points Not Deducted

**Slack thread:** https://manabie.slack.com/archives/C080P3YK2PJ/p1772620580604049

### Issue
Lessons were assigned to students without a linked LA ID → consumed points not deducted.

**Root cause:**
Nichibei's SPO sync flow was missing improvements that had already been applied to the Core SPO sync. This gap caused LAs to be incorrectly deleted on Slot Update / Duration Update actions, resulting in:
- Lessons with student sessions but **no linked LA** → points not consumed
- In some cases, **LA-assigned lesson itself deleted**

**Data:**
- **145 lessons, 27 students** affected
  - 5 students: points transferred successfully
  - 5 students: insufficient points
  - 16 students: LA deletion was correct (Cancel/Void/Change Course)
  - 1 student: undetermined cause

### Resolution
- Queried lessons with null LA via `Student_Course_Id` → manually restored consumed points
- Added cron job to detect deleted LAs and notify team proactively
- Created Nichibei-specific SPO sync flow to replace Core flow for Slot/Duration Update cases

**Remaining gap:** Cancel Full Order / Void Order / Change Course still have no dedicated handler — LA deletion in these cases is intended but can cause data errors if not handled.

### Lessons Learned / Design Notes
- OOP partners should have their **own sync flow** when business rules differ from Core — shared Core sync risks unintended LA deletion for OOP.
- Any future improvement to the **Core SPO sync must also be applied to the Nichibei sync flow** — treat them as coupled.
- Before deleting an LA via system logic, check if any lessons are still linked → cascade cleanup or block deletion.
- Add monitoring for any flow that deletes financial records (LA, SPO, points).
- Always confirm **full data scope before starting recovery** — mid-recovery findings increase pressure on PS and client.

---

## [2025-09-22] Aver — Lesson Report PDF Shows Homework Weeks in Wrong Order (Sep → Oct)

**Jira:** [LT-86378](https://manabie.atlassian.net/browse/LT-86378) (Closed)
**Slack thread:** https://manabie.slack.com/archives/C037409QQ4S/p1758525884519909

### Issue

In the exported Aver Lesson Report PDF (Report for Teacher / Report for Student), when the homework date range covered 2 consecutive weeks, the later week (e.g. 10/01–10/07) was displayed **before** the earlier week (e.g. 9/24–9/30). The date rows are in the 前回からの宿題 (Previous Week Homework) and 次回までの宿題 (Next Week Homework) tables, column 月日/曜日, one row per day from the day after the lesson to the next lesson date.

**Root cause:**
Not recorded on the ticket. *(Suspected, not confirmed by dev)* The date rows were ordered by their `M/DD` display text rather than by date: `"10/01"` sorts before `"9/24"` as text. This fits the ticket title ("Oct–Dec"): the bug only shows when a 1-digit month (Sep) and a 2-digit month (Oct–Dec) are in the same range. The verification PDFs attached to the ticket (lessons 2025-09-22, 2025-10-05) show the correct order.

### Resolution

- Fixed by dev (assignee: Pham Van Loi); ticket Closed.
- No Qase case covered it until 2026-10-09: the existing export cases (PX-2428/2429/2430, PX-5769/5770/5771) check layout, colors and ratios, but not date order.
- Added Qase **PX-29646** in suite Incident Prevention (2183), linked to LT-86378: Teacher + Student PDF, month boundary (9/30 → 10/01) in both homework tables, and year boundary (12/31 → 1/01).

### Lessons Learned / Design Notes

- **Any list of dates displayed in a report must be sorted by the date value, never by the formatted string.** Formats like `M/DD` (no leading zero, no year) break text sorting at month changes (Sep → Oct) and at the year change (12/31 → 1/01).
- **Test data for date-range features should cross a month boundary and a year boundary**, not stay inside one month. A range inside September (or inside Oct–Dec) does not reproduce this bug.
- Check the order across **page breaks** too — the date rows of one table can span several PDF pages.
- When a production bug is fixed, add a regression case to Qase at the same time; this one stayed uncovered for over a year.

---

## [2026-11-16] Aver — Homework Scope Auto-Calculated as "0 - 0" / "0 - N" When Homework Range Contains Text

**Incident:** [MANACS-2766](https://manabie.atlassian.net/browse/MANACS-2766) (proposed P2)
**Jira fix:** [LT-115976](https://manabie.atlassian.net/browse/LT-115976) — "[Aver][BO] Fix Homework Scope saved as "0 - 0" when Homework range contains text" (epic LT-116077)
**PRD:** [SF - BO - Mobile] A.ver Lesson Report (Confluence PRDM 1196556289) — Scope "Not editable", "Don't count next training schedule even having data"
**Previous bug, same rule:** [LT-76755](https://manabie.atlassian.net/browse/LT-76755) (2025-04, Closed)
**Slack thread:** https://manabiebiz.slack.com/archives/G0BNWGYJNA0/p1794803633371929 (incident alert: https://manabiebiz.slack.com/archives/C0BPM7GABDW/p1794803581533599)

### Issue

In the Aver lesson report homework editor (BO → Lesson detail → 指導簿 tab, homework modal), the **Scope** field is auto-calculated from the **Homework range** rows. When teachers typed text ranges (e.g. `過去問`, `復習`, `p304-306`, `section1-section2`), Scope was saved as `0 - 0` or `0 - N`, overwriting meaningful input. Reported by Aver; ~41% of lesson reports affected.

**Root cause:**
The Scope logic (built without covering text input in Homework range) only handled numeric ranges:
1. Scope used only the first and last non-empty Homework range rows; middle rows were ignored.
2. Rows were not checked for being numeric — any text was parsed as `0`.
3. Mixed rows dropped the text part (`p304-306` → `306`).
4. All-text rows produced `0 - 0`.
5. A blank **Start Page** made the range generator start from page `0`.

**Data:**

- Last 7 days: 34,895 Next-homework rows (~12% of 283,809) across 21,279 of 51,337 lesson reports (~41%); all time ~525k rows `0 - 0` (~792k starting `0 - `). Occurring since 2025-04, the month LT-76755 shipped (MANACS-2766).
- Backfill of existing records is included in the fix; dev will share before/after statistics before running it.

### Resolution

- Expected behaviour agreed with Maria Nawatani; fix in LT-115976 (2h estimate, pulled into Lesson Sprint 68 ahead of auto-scheduling work).
- New rule: Scope is computed from **all** Homework range rows (the next-lesson-date row is excluded); each row is split by `-` and only numeric parts are kept; Scope = min – max of the kept numbers; no numbers → Scope blank (shown as `--`), never `0 - 0`. Text input is still allowed.
- Deployed to aver-uat 2026-11-17; dev evidence on 12 cases (Jira comment 222944). Plan: release to prod right after QA verification, together with a data backfill.
- QA exploratory run on aver-uat (2026-11-17, Linh): the main rule works; open items — non-ASCII separators (`〜`, `~`, `－`, `ー`, `–`) give a blank Scope; a blank Start Page still generates page `0` ranges (`0-9` → Scope `0 - 39`); a manually typed Scope is wiped when any range row is edited. See `epics/OOP/aver/LT-115976-aver-homework-scope-text-range/`.

### Lessons Learned / Design Notes

- **Any auto-calculated field that reads free-text input must define what happens for non-numeric input** (skip, blank, or keep) in the PRD — "text is parsed as 0" is never a safe default.
- **Auto-calculation must not silently overwrite a value the user can also type manually.** If a field is both editable and auto-filled, decide which wins and when recalculation runs.
- Japanese users type ranges with `〜`, `~`, full-width `－` and `ー` as often as `-`; test data for range parsing must include these separators, full-width digits, and page prefixes (`p.12`, `P12`, `12頁`).
- A calculation over a list must use **every** row, not only the first and last — test with the min/max in a middle row.
- When a fix rewrites stored values (backfill), review the before/after statistics and sample records with the partner before running it on prod.
- Add a regression case to Qase (Incident Prevention suite) at the same time as the fix.
- The same rule ("skip non-numeric rows, Scope = min–max") was already fixed and verified in LT-76755 (2025-04) and the wrong values started that same month: a "verified" bug fix without saved regression cases can silently regress. Verification data must include all-text rows and a blank Start Page, not only text mixed with numbers.

---
