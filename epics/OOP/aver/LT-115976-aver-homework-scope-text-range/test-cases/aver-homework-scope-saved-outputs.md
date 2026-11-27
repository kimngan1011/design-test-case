# Test Cases: LT-115976 — [Aver] Homework Scope with text Homework range

## Suite: [Aver] Homework Scope – Saved value, outputs and backfill

### [Aver] Lesson Report – Homework Scope – Saved homework edited from text to numbers and back – Scope recalculated and saved

**Description:** TC-13 — R3 / CRUD – Update path of a saved homework.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC13 Edit saved; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1 as 過去問. | Scope is empty. | row1 = 過去問 |
| 4 | HQ or CM Staff clicks Save in the dialog, then clicks Save on the report. | The dialog closes and the report returns to View mode. |  |
| 5 | HQ or CM Staff reloads the page and opens the homework tab TC13 Edit saved. | Scope shows --; row 11/19 shows 過去問. |  |
| 6 | HQ or CM Staff clicks Edit on the report, opens homework TC13 Edit saved with Edit, changes row 1 to 30-45, saves the dialog and the report, then reloads. | Scope shows 30 - 45. | row1 = 30-45 |
| 7 | HQ or CM Staff edits the homework again, changes row 1 to 復習, saves the dialog and the report, then reloads. | Scope shows --. | row1 = 復習 |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Homework Scope – Report view after save and reload – Same Scope as the dialog

**Description:** TC-14 — Cross-system – Regression – Saved value equals the value shown in the dialog.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC14 Saved; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–3 as 復習, 10-12, 20. | Scope shows 10 - 20. | row1 = 復習; row2 = 10-12; row3 = 20 |
| 4 | HQ or CM Staff clicks Save in the dialog, then clicks Save on the report. | The dialog closes and the report returns to View mode. |  |
| 5 | HQ or CM Staff reloads the page and opens the homework tab TC14 Saved. | Scope shows 10 - 20. |  |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Homework Scope – Homework range typed by hand with Start Page blank – Every row saved exactly as typed

**Description:** TC-25 — MANACS-2766 – CRUD + Regression – Ranges typed by hand are never changed by automatic calculation (extends PX-5596 to text ranges).

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC25 Typed rows; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–6 as 過去問, p304-306, 適宜, 10-12, 復習, (blank). | Each row shows the value exactly as typed. | row1 = 過去問; row2 = p304-306; row3 = 適宜; row4 = 10-12; row5 = 復習; row6 = blank |
| 4 | HQ or CM Staff clicks Save in the dialog, then clicks Save on the report. | The dialog closes and the report returns to View mode. |  |
| 5 | HQ or CM Staff reloads the page and opens the homework tab TC25 Typed rows. | Rows show 過去問, p304-306, 適宜, 10-12, 復習 and an empty row 6; none shows 0 or a generated range. |  |
| 6 | HQ or CM Staff clicks Edit on the report and opens homework TC25 Typed rows with Edit. | The dialog shows the same 6 rows as typed; Start Page and Interval are still blank. |  |

**Severity:** critical
**Priority:** high

---

### [Aver] Lesson Report – Homework Scope – One typed row edited – Other typed rows unchanged

**Description:** TC-26 — MANACS-2766 – CRUD – Editing one row must not rewrite the other rows typed by hand.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.
- TC-25 has been saved on LSN-115976-A.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens homework TC25 Typed rows with Edit. | Rows show 過去問, p304-306, 適宜, 10-12, 復習. |  |
| 2 | HQ or CM Staff changes row 4 to 13-15, saves the dialog and the report, then reloads. | Row 4 shows 13-15; rows 1, 2, 3 and 5 still show 過去問, p304-306, 適宜, 復習. | row4 = 13-15 |

**Severity:** critical
**Priority:** high

---

### [Aver] Lesson Report – Homework Scope – PDF for Teacher – Numeric and blank Scope shown as on the report

**Description:** TC-15 — Cross-system – Regression – Existing PDF cases (PX-5769, PX-19336) do not assert the Scope value.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.
- TC-14 and TC-03 have been saved on LSN-115976-A.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the 指導簿 tab of LSN-115976-A. | Homework TC14 Saved shows Scope 10 - 20; homework TC03 Empty shows Scope --. |  |
| 2 | HQ or CM Staff clicks Export PDF for Teacher and opens the file. | The PDF shows 10 - 20 for TC14 Saved and an empty value or -- for TC03 Empty. No homework shows 0 - 0. |  |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Homework Scope – PDF for Student – Numeric and blank Scope shown as on the report

**Description:** TC-16 — Cross-system – Regression – Existing PDF cases (PX-5770, PX-5771) do not assert the Scope value.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.
- TC-14 and TC-03 have been saved on LSN-115976-A.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the 指導簿 tab of LSN-115976-A. | Homework TC14 Saved shows Scope 10 - 20; homework TC03 Empty shows Scope --. |  |
| 2 | HQ or CM Staff clicks Export PDF for Student and opens the file. | The PDF shows 10 - 20 for TC14 Saved and an empty value or -- for TC03 Empty. No homework shows 0 - 0. |  |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Homework Scope – Next lesson report – Previous Week's Homework shows the same Scope

**Description:** TC-17 — Cross-system – Regression – Next Week Homework of this report becomes Previous Week's Homework of the next lesson report.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.
- TC-14 and TC-03 have been saved on LSN-115976-A.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the next lesson (2026-11-25) of LS-115976, goes to the 指導簿 tab and adds the report if none exists. | The Previous Week's Homework section lists TC14 Saved and TC03 Empty. | next lesson = 2026-11-25 |
| 2 | HQ or CM Staff opens each homework tab in Previous Week's Homework. | TC14 Saved shows Scope 10 - 20; TC03 Empty shows Scope --. |  |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Homework Scope – Homework History dialog – Saved Scope shown, no 0 - 0

**Description:** TC-28 — Cross-system – Regression – Homework History summary lists Scope per homework (PX-5707, PX-6011).

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.
- TC-14 and TC-01 have been saved on LSN-115976-A.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens homework TC14 Saved on LSN-115976-A and clicks Homework History with Duration = All. | The summary table lists the homework with Scope 10 - 20. | textbook = TC14 Saved (manual input) |
| 2 | HQ or CM Staff opens Homework History for homework TC01 Text only. | The Scope column for this homework is empty or --, not 0 - 0. |  |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Homework Scope – Learner App report – Scope shown as in the Back Office

**Description:** TC-29 — Cross-system – Regression – Learner App shows Homework Information with Scope (PX-19321).

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.
- TC-14 and TC-01 have been saved on LSN-115976-A.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff publishes the lesson report of LSN-115976-A. | The report status is Published. |  |
| 2 | Student A logs in to the Learner App and opens the report of LSN-115976-A. | Homework TC14 Saved shows Scope 10 - 20; TC01 Text only shows no Scope value or --; no homework shows 0 - 0. |  |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Homework Scope – Backfill – Records saved as 0 - 0 or 0 - N from text rows are corrected

**Description:** TC-18 — AC 02.1 – Decision Table – Before/after backfill per partition (data prepared before the fix).

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Homeworks BF-1, BF-2 and BF-3 were saved before the fix was deployed, with the rows listed in step 1.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff notes the Scope of homeworks BF-1, BF-2 and BF-3 before the backfill. | BF-1 shows 0 - 0; BF-2 shows 0 - 306; BF-3 shows 0 - 20. | BF-1 rows = 過去問 / 適宜; BF-2 rows = p304-306 / 復習; BF-3 rows = 復習 / 10-12 / 20 |
| 2 | The developer runs the Scope backfill on the org. | The backfill finishes with a count of updated records. |  |
| 3 | HQ or CM Staff reloads each report. | BF-1 shows --; BF-2 shows 306 - 306; BF-3 shows 10 - 20. |  |

**Severity:** critical
**Priority:** high

---

### [Aver] Lesson Report – Homework Scope – Backfill – Correct numeric Scope left unchanged

**Description:** TC-19 — AC 02.1 – Regression – Records that were already right must not change.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Homework BF-4 was saved before the fix was deployed with Start Page 1, Interval 3, Go forward 4 days and go back 2 days.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff notes the Scope and last modified date of homework BF-4 before the backfill. | BF-4 shows 1 - 12. | BF-4 rows = 1-3 / 4-6 / 7-9 / 10-12 / 1-12 / 1-12 |
| 2 | The developer runs the Scope backfill on the org. | The backfill finishes. |  |
| 3 | HQ or CM Staff reloads the report of BF-4. | BF-4 still shows 1 - 12 and was not modified by the backfill. |  |

**Severity:** critical
**Priority:** high

---

### [Aver] Lesson Report – Homework Scope – Backfill – Homework range rows typed by hand left unchanged

**Description:** TC-27 — MANACS-2766 / AC 02.1 – Regression – The backfill may change only Scope, never the daily rows.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Homeworks BF-1, BF-2 and BF-3 from TC-18 exist.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff notes every Homework range row of BF-1, BF-2 and BF-3 before the backfill. | Rows are as listed in TC-18 step 1. |  |
| 2 | The developer runs the Scope backfill on the org. | The backfill finishes. |  |
| 3 | HQ or CM Staff reloads each report and opens each homework. | Every Homework range row is identical to the value noted in step 1. |  |

**Severity:** critical
**Priority:** high

---
