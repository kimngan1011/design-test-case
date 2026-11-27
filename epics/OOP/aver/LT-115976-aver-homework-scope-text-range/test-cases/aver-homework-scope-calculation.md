# Test Cases: LT-115976 — [Aver] Homework Scope with text Homework range

## Suite: [Aver] Homework Scope – Calculation from Homework range

### [Aver] Lesson Report – Next Week Homework – Scope – All Homework range rows are text – Scope stays blank, never 0 - 0

**Description:** TC-01 — AC 01.1 / AC 01.3 – Equivalence Partitioning (text-only partition) – Rows typed as words, as in the incident, give an empty Scope.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC01 Text only; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–4 as 過去問, 適宜, 津田塾 総合政策, 復習 and leaves rows 5–7 blank. | Each row shows the value exactly as typed. | row1 = 過去問; row2 = 適宜; row3 = 津田塾 総合政策; row4 = 復習 |
| 4 | HQ or CM Staff looks at Scope in the Summary panel. | Scope is empty. It does not show 0 - 0. | expected Scope = (blank) |

**Severity:** critical
**Priority:** high

---

### [Aver] Lesson Report – Next Week Homework – Scope – Text rows mixed with number rows – Scope uses only the number rows

**Description:** TC-02 — AC 01.1 / AC 01.2 – Decision Table (row has number = yes/no) – Text rows are skipped and do not pull the start down to 0.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC02 Text and numbers; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–5 as 復習, 10-12, (blank), 過去問, 20. | Each row shows the value exactly as typed. | row1 = 復習; row2 = 10-12; row3 = blank; row4 = 過去問; row5 = 20 |
| 4 | HQ or CM Staff looks at Scope. | Scope shows 10 - 20 (not 0 - 20). | kept numbers = 10, 12, 20 → min 10, max 20 |

**Severity:** critical
**Priority:** high

---

### [Aver] Lesson Report – Next Week Homework – Scope – No Homework range entered – Scope blank and report shows --

**Description:** TC-03 — AC 01.3 – Component – An empty homework keeps an empty Scope, shown as -- in the report view.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC03 Empty; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff leaves all 7 rows blank and looks at Scope. | Scope is empty. |  |
| 4 | HQ or CM Staff clicks Save in the dialog and looks at the homework tab TC03 Empty. | Scope shows --. |  |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Next Week Homework – Scope – Row mixes page letter and numbers (p304-306) – Number part kept

**Description:** TC-04 — AC 01.2 – Equivalence Partitioning (mixed partition) – Only the numeric part of each piece split by - is kept (confirmed Bao 2026-11-17).

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC04 p304-306; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–2 as p304-306, 復習. | Each row shows the value exactly as typed. | row1 = p304-306; row2 = 復習 |
| 4 | HQ or CM Staff looks at Scope. | Scope shows 306 - 306. | p304 → no number kept; 306 → kept |
| 5 | HQ or CM Staff changes row 2 to 310-320 and looks at Scope. | Scope shows 306 - 320. | row2 = 310-320 |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Next Week Homework – Scope – Full-width digits in Homework range – Converted and counted as numbers

**Description:** TC-05 — AC 01.2 – Equivalence Partitioning (full-width partition) – Full-width digits are converted to normal digits (confirmed by Linh 2026-11-17).

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC05 Full-width; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–2 as １２-２６ and ２７-４１. | Rows show 12-26 and 27-41. | row1 = １２-２６; row2 = ２７-４１ |
| 4 | HQ or CM Staff looks at Scope. | Scope shows 12 - 41. |  |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Next Week Homework – Scope – Rows without a whole-number part – Rows skipped and Scope blank

**Description:** TC-06 — AC 01.2 – Equivalence Partitioning + Negative – Section names, decimals, commas and slashes have no piece that is a whole number.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC06 No number; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–5 as section1theme3-section2theme1, section2theme2, 1.5, 12,13, 12/26. | Each row shows the value exactly as typed. | row1 = section1theme3-section2theme1; row2 = section2theme2; row3 = 1.5; row4 = 12,13; row5 = 12/26 |
| 4 | HQ or CM Staff looks at Scope. | Scope is empty. |  |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Next Week Homework – Scope – Spaces and open-ended ranges – Numbers still read

**Description:** TC-07 — AC 01.2 – Equivalence Partitioning (format variants of the hyphen) – Spaces around - and a missing start or end still give numbers.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC07 Spaces; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–3 as '12 - 26', '-30', '5-'. | Each row shows the value exactly as typed. | row1 = 12 - 26; row2 = -30; row3 = 5- |
| 4 | HQ or CM Staff looks at Scope. | Scope shows 5 - 30. | kept numbers = 12, 26, 30, 5 → min 5, max 30 |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Next Week Homework – Scope – Largest page in a middle row – Scope uses it as the end

**Description:** TC-08 — R1 / R2 – Boundary Value Analysis (max position) – The old logic used only the first and last rows.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC08 Max in middle; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–5 as avc, ttt, 3333, 666, 333. | Each row shows the value exactly as typed. | row1 = avc; row2 = ttt; row3 = 3333; row4 = 666; row5 = 333 |
| 4 | HQ or CM Staff looks at Scope. | Scope shows 333 - 3333. | min 333 (row5), max 3333 (row3) |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Next Week Homework – Scope – Reversed range and smallest page in a later row – Scope runs from smallest to largest

**Description:** TC-09 — R2 – Boundary Value Analysis (min position, reversed pair) – Scope is page order, not row order.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC09 Reversed; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1 as 26-12. | Each row shows the value exactly as typed. | row1 = 26-12 |
| 4 | HQ or CM Staff looks at Scope. | Scope shows 12 - 26. |  |
| 5 | HQ or CM Staff changes row 1 to 100-120 and types 1-5 in row 2. | Scope shows 1 - 120. | row1 = 100-120; row2 = 1-5 |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Next Week Homework – Scope – Next lesson date row holds a number – Row ignored

**Description:** TC-10 — R1 – Decision Table (row = next lesson date) – PRD: "Don't count next training schedule even having data". Data from Linh's case to Bao (Slack 2026-11-17 15:01).

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC10 Last row; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–6 as 1-2, 3-4, 5-6, 7-8, 1-8, 1-8 and row 7 (11/25) as p304-306. | Each row shows the value exactly as typed. | row1..6 = 1-2 / 3-4 / 5-6 / 7-8 / 1-8 / 1-8; row7 (11/25) = p304-306 |
| 4 | HQ or CM Staff looks at Scope. | Scope shows 1 - 8 (not 1 - 306). |  |
| 5 | HQ or CM Staff changes row 7 to 500 and looks at Scope. | Scope still shows 1 - 8. | row7 = 500 |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Next Week Homework – Scope – Only number rows typed by hand (forward 4 / back 2 pattern) – Scope unchanged from before the fix

**Description:** TC-11 — AC 01.4 – Regression – Rows typed by hand with Start Page blank (not generated); this is the path changed by the fix. Generator path is covered by PX-5695..5698.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC11 Numbers only; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–6 as 1-3, 4-6, 7-9, 10-12, 1-12, 1-12. | Each row shows the value exactly as typed. | row1..6 = 1-3 / 4-6 / 7-9 / 10-12 / 1-12 / 1-12 |
| 4 | HQ or CM Staff looks at Scope. | Scope shows 1 - 12. | min 1, max 12 |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Next Week Homework – Scope – Edit rows 1–6 versus the next lesson date row – Only rows 1–6 change Scope

**Description:** TC-24 — R1 – Decision Table – Editing a counted row recalculates Scope; editing the next lesson date row does not.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC24 Edit rows; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–6 as 1-2, 3-4, 5-6, 7-8, 1-8, 1-8 and row 7 as p304-306. | Scope shows 1 - 8. | row1..6 = 1-2 / 3-4 / 5-6 / 7-8 / 1-8 / 1-8; row7 = p304-306 |
| 4 | HQ or CM Staff changes row 6 to 1-20. | Scope shows 1 - 20. | row6 = 1-20 |
| 5 | HQ or CM Staff changes row 7 to 900. | Scope still shows 1 - 20. | row7 = 900 |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Next Week Homework – Scope – Lesson starts just after midnight JST – Next lesson date row found in JST

**Description:** TC-23 — R1 – Boundary Value Analysis (JST/UTC date boundary) – The excluded row is the next lesson date in JST, even when the UTC date is the day before.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-B exists on 2026-11-19 00:30–01:30 (JST) in Lesson Schedule LS-115976-B with Student A assigned.
- The next lesson of LS-115976-B is on 2026-11-26 00:30–01:30 (JST).
- The lesson report of LSN-115976-B is Draft.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-B, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode. | today = 2026-11-17; lesson = 2026-11-19 00:30 JST (= 2026-11-18 15:30 UTC); next lesson = 2026-11-26 00:30 JST (= 2026-11-25 15:30 UTC) |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types textbook TC23 Midnight. | Date rows run from 11/20 (Fri) to 11/26 (Thu); the last row is 11/26. | first row = 2026-11-20 (lesson date JST + 1); last row = 2026-11-26 (next lesson JST) |
| 3 | HQ or CM Staff types 1-5 in row 11/20 and 500 in row 11/26. | Scope shows 1 - 5. | row 11/20 = 1-5; row 11/26 = 500 (excluded) |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Next Week Homework – Scope – Range typed with 〜, ~ or full-width hyphen – Treated like -

**Description:** TC-20 — Q1 (open) – Equivalence Partitioning (separator partition) – (Decision 2026-11-18: dev treats 〜 ~ － ー – ～ ‐ like -; PM accepted the rule results.)

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC20 Separators; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types the Homework range rows 1–5 as 12〜26, 12~26, 12－26, 12ー26, 12–26 (one row each). | Each row shows the value exactly as typed. | row1 = 12〜26; row2 = 12~26; row3 = 12－26; row4 = 12ー26; row5 = 12–26 |
| 4 | HQ or CM Staff looks at Scope. | Scope shows 12 - 26 (each separator is treated like -). |  |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Next Week Homework – Scope – Start Page blank with Interval set – Generated range and Scope

**Description:** TC-21 — Q2 (open) – Boundary Value Analysis (Start Page empty) – Root cause path of 0 - N named in MANACS-2766; Qase PX-5741 says skipping Start Page gives a blank range. Step 2 expected pending PM (actual on aver-uat 2026-11-18: rows 0-9 … 50-59, Scope 0 - 59).

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math, types textbook TC21 Start blank, leaves Start Page blank, types Interval = 10 and selects Go forward without back. |  | Start Page = blank; Interval = 10; mode = Go forward without back |
| 3 | HQ or CM Staff changes Start Page to abc. | Start Page shows the error Only accept number and the dialog Save button does not close the dialog. | Start Page = abc |

**Severity:** major
**Priority:** high

---

### [Aver] Lesson Report – Next Week Homework – Scope – Scope typed by hand then a range row edited – Scope result

**Description:** TC-22 — Q3 (answered: follow current improvement) – Decision Table (manual Scope × row edit) – Scope became editable in LT-77226 (PX-19298); behavior after a later row edit is not defined.

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC22 Manual scope; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types 手動入力 into Scope. | Scope shows 手動入力. | Scope = 手動入力 |
| 4 | HQ or CM Staff types 5-10 into row 1. | Scope changes to 5 - 10 (Scope is recalculated when a range row changes). | row1 = 5-10 |
| 5 | HQ or CM Staff types 手動入力 into Scope again and changes row 1 to 過去問. | Scope becomes empty. | row1 = 過去問 |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Next Week Homework – Scope – Range typed with ～ (full-width tilde) or ‐ (U+2010 hyphen) – Treated like -

**Description:** TC-30 — Q1 (open) – Equivalence Partitioning (separator partition) – Prod 2026-10-18..11-17: ～ in 67 records and ‐ in 14 records (not covered by TC-20). (Decision 2026-11-18: dev treats 〜 ~ － ー – ～ ‐ like -; PM accepted the rule results.)

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC30 Separators 2; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types 12～26 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope shows 12 - 26. | row1 = 12～26 |
| 4 | HQ or CM Staff replaces row 1 with 1‐100 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope shows 1 - 100. | row1 = 1‐100 |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Next Week Homework – Scope – Chapter-page ranges from prod (3-31~3-34, C4-1ー4-2, 7-17~21) – Scope result

**Description:** TC-31 — Q1 (open) – Equivalence Partitioning (chapter-page partition) – Shapes seen in prod Homework range rows: a - inside each part plus another separator between parts. (Decision 2026-11-18: dev treats 〜 ~ － ー – ～ ‐ like -; PM accepted the rule results.)

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC31 Chapter page; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types 3-31~3-34 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope shows 3 - 34. | row1 = 3-31~3-34 |
| 4 | HQ or CM Staff replaces row 1 with C4-1ー4-2 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope shows 1 - 4. | row1 = C4-1ー4-2 |
| 5 | HQ or CM Staff replaces row 1 with 7-17~21 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope shows 7 - 21. | row1 = 7-17~21 |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Next Week Homework – Scope – Text-prefixed ranges from prod (テーマ31–35, セクション6〜8) – Scope result

**Description:** TC-32 — Q1 (open) – Equivalence Partitioning (text + range partition) – Shapes seen in prod: a word stuck to the first number with a non - separator. (Decision 2026-11-18: dev treats 〜 ~ － ー – ～ ‐ like -; PM accepted the rule results.)

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC32 Text prefix; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types テーマ31–35 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope shows 35 - 35 (テーマ31 has no whole number; 35 is kept). | row1 = テーマ31–35 |
| 4 | HQ or CM Staff replaces row 1 with セクション6〜8 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope shows 8 - 8. | row1 = セクション6〜8 |
| 5 | HQ or CM Staff replaces row 1 with テーマ31–47 復習 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope is empty (テーマ31 and 47 復習 are not whole numbers). | row1 = テーマ31–47 復習 |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Next Week Homework – Scope – Decimal and time ranges from prod (7～9.5, 18:45～22:00) – Scope result

**Description:** TC-33 — Q1 (open) – Equivalence Partitioning (decimal / time partition) – Shapes seen in prod Homework range rows. (Decision 2026-11-18: dev treats 〜 ~ － ー – ～ ‐ like -; PM accepted the rule results.)

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math and types the textbook in Textbook (Manually Input), leaving Start Page and Interval blank. | The New Homework dialog shows 7 date rows from 11/19 (Thu) to 11/25 (Wed) and an empty Scope. | textbook = TC33 Decimal time; Start Page = blank; Interval = blank |
| 3 | HQ or CM Staff types 7～9.5 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope shows 7 - 7 (9.5 is not a whole number). | row1 = 7～9.5 |
| 4 | HQ or CM Staff replaces row 1 with 7-9.5 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope shows 7 - 7. | row1 = 7-9.5 |
| 5 | HQ or CM Staff replaces row 1 with 18:45～22:00 in Homework range row 1 (rows 2–7 blank) and looks at Scope. | Scope is empty (18:45 and 22:00 are not whole numbers). | row1 = 18:45～22:00 |

**Severity:** minor
**Priority:** medium

---

### [Aver] Lesson Report – Next Week Homework – Scope – Saved Scope 全範囲 typed by hand – Reopen and edit a range row

**Description:** TC-34 — Q3 (answered: follow current improvement, Scope recalculated on row edit) – State Transition (saved manual Scope) – Prod: 382 records have Scope 全範囲. Step 3: manual Scope kept until a range row changes (Linh 2026-11-18).

**Preconditions:**
- HQ or CM Staff is logged in to the Back Office for the Aver tenant.
- Lesson LSN-115976-A exists on 2026-11-18 12:10–13:10 (JST) in Lesson Schedule LS-115976 with Student A assigned.
- The next lesson of LS-115976 is on 2026-11-25 12:10–13:10 (JST).
- The lesson report (指導簿) of LSN-115976-A is Draft.
- Homework range date rows are 11/19 (Thu) to 11/25 (Wed); row 7 = 11/25 is the next lesson date.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson LSN-115976-A, goes to the 指導簿 tab and clicks Edit. | The report opens in Edit mode with the Next Week Homework section. | today = 2026-11-17; lesson = LSN-115976-A (2026-11-18); next lesson = 2026-11-25 |
| 2 | HQ or CM Staff clicks Add Homework, selects Subject = Math, types textbook TC34 Full range, types 1-10 in row 1 and 11-20 in row 2, types 全範囲 into Scope, clicks Save in the dialog, then saves the report. | The homework is listed with Scope 全範囲. | textbook = TC34 Full range; row1 = 1-10; row2 = 11-20; Scope = 全範囲 |
| 3 | HQ or CM Staff reopens the report in Edit mode and clicks Edit on homework TC34 Full range without changing anything. | Scope still shows 全範囲 (Scope is recalculated only when a Homework range row changes). | — |
| 4 | HQ or CM Staff changes row 2 to 21-30 and looks at Scope. | Scope changes to 1 - 30 (recalculated from the rows; 全範囲 is replaced). | row2 = 21-30 |

**Severity:** minor
**Priority:** medium

---
