# Test Cases: LT-111812 — Submit Attendance Date Filter

## Suite: Submit Attendance – Date Filter Selection Refresh

### Submit Attendance – Date Filter – Selected Lessons – End Date 2026-09-28 – Refreshes To Four Filtered Lessons

**Description:** LT-111812 — State Transition — Applying an end-date filter replaces the previously selected lessons with the lessons that match the filtered result.

**Preconditions:**

- HQ or CM Staff is logged in to Back Office.
- The Submit Attendance screen has 16 lessons selected before filtering.
- Exactly four eligible lessons have a lesson date on or before 2026-09-28.
- The other 12 selected lessons have a lesson date after 2026-09-28.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Submit Attendance screen. | The screen shows 16 selected lessons before the date filter is changed. | initial_selected_lessons = 16; business_timezone = Asia/Tokyo (UTC+9) |
| 2 | HQ or CM Staff sets the End Date filter to `2026-09-28`. | The lesson list refreshes to the four lessons dated on or before `2026-09-28`. | end_date = 2026-09-28; matching_lessons = 4; non_matching_lessons = 12 |
| 3 | HQ or CM Staff clicks Next. | The selected-lesson summary shows exactly four lessons and does not retain any of the 12 lessons excluded by the filter. | expected_selected_lessons = 4 |

**Severity:** major
**Priority:** high

---

### Submit Attendance – Date Filter – Selected Lessons – JST Date Boundary – Retains Only Lessons On The Selected Local Date

**Description:** LT-111812 — Boundary Value Analysis — A lesson at the JST start-of-day boundary is included for its JST lesson date even though its UTC date is the previous day.

**Preconditions:**

- HQ or CM Staff is logged in to Back Office.
- The Submit Attendance screen has two eligible lessons selected before filtering.
- Lesson A has lesson date and time `2026-09-28 00:30 JST`.
- Lesson B has lesson date and time `2026-09-29 00:00 JST`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Submit Attendance screen. | The screen shows the two selected lessons before the date filter is changed. | business_timezone = Asia/Tokyo (UTC+9); Lesson A = 2026-09-28 00:30 JST (= 2026-09-27 15:30 UTC); Lesson B = 2026-09-29 00:00 JST (= 2026-09-28 15:00 UTC) |
| 2 | HQ or CM Staff sets the End Date filter to `2026-09-28`. | The lesson list refreshes to include Lesson A and exclude Lesson B according to their JST lesson dates. | end_date = 2026-09-28; expected_matching_lesson = Lesson A |
| 3 | HQ or CM Staff clicks Next. | The selected-lesson summary contains Lesson A only. | expected_selected_lessons = 1; Lesson A = included; Lesson B = excluded |

**Severity:** major
**Priority:** high

---

### Submit Attendance – Date Filter – Selected Lessons – No Matching Lessons – Clears Previous Selection

**Description:** LT-111812 — Negative Testing — When the date filter returns no eligible lessons, the selection is cleared rather than retaining a prior result.

**Preconditions:**

- HQ or CM Staff is logged in to Back Office.
- The Submit Attendance screen has four lessons selected before filtering.
- All four selected lessons have a lesson date on or after 2026-09-28.
- No eligible lesson has a lesson date on or before 2026-09-27.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Submit Attendance screen. | The screen shows four selected lessons before the date filter is changed. | initial_selected_lessons = 4; business_timezone = Asia/Tokyo (UTC+9) |
| 2 | HQ or CM Staff sets the End Date filter to `2026-09-27`. | The lesson list shows no eligible lessons for the selected end date. | end_date = 2026-09-27; matching_lessons = 0 |
| 3 | HQ or CM Staff clicks Next. | The selected-lesson summary shows zero lessons and does not retain any of the four previously selected lessons. | expected_selected_lessons = 0 |

**Severity:** major
**Priority:** high
