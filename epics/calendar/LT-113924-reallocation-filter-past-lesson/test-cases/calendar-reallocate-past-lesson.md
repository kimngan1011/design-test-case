# Test Cases: LT-113924 — Calendar reallocation to past lessons

## Suite: Calendar on SF > Lesson > Student/Teacher/Reallocation list > Reallocate Student > Reallocate Student (Qase suite 510)

Rule change (Tuyen Hua, LT-113924 comment 2026-11-03): reallocation into a past lesson is now allowed on the Calendar, consistent with the Lesson reallocation popup. Cancelled lessons and duplicate students stay blocked (PX-4718, PX-4719).
QA ticket: LT-114711.

---

### Reallocation Calendar – Assign to Lesson – Published lesson one week in the past – Student reallocated and request Approved

> Update of existing case PX-4717 (was: "Can not reallocate student to the new lesson in the past").

**Description:** LT-113924 — Rule change (past lesson allowed on Calendar) — HQ or CM Staff reallocates a student from the Reallocation list to a Published lesson that ended a week ago.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Student S1 is marked Reallocate on lesson L_ORIG on 2026-11-09, and the reallocation request is Open.
- Published lesson L_PAST exists on 2026-11-09, 16:00–17:00 at the same location as the Lesson Allocation of S1.
- Student S1 is not assigned to L_PAST.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar on the week of 2026-11-09 and opens the Reallocation list | The Reallocation list shows Student S1 with Request Status Open | today = 2026-11-16; now = 14:00 JST; lesson_date = 2026-11-09 |
| 2 | HQ or CM Staff selects Student S1 and lesson L_PAST, and clicks **Assign to lesson** | No error message is shown. Student S1 is added to L_PAST | lesson_date 2026-11-09 < today 2026-11-16 → allowed |
| 3 | HQ or CM Staff looks at the Reallocation list | The request of Student S1 shows New Lesson Name = L_PAST, New Lesson Date = 2026-11-09, Reallocate Counter = 1, Request Status = Approved | |
| 4 | HQ or CM Staff opens L_PAST on the Calendar | Student S1 is listed in the lesson with the Reallocated dot | |

**Severity:** major
**Priority:** high

---

### Reallocation Calendar – Assign to Lesson – Lesson started earlier today – Student reallocated and request Approved

**Description:** LT-113924 — Boundary value (start time already passed on the same day) — HQ or CM Staff reallocates a student to a lesson that started earlier today.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Student S1 is marked Reallocate on lesson L_ORIG on 2026-11-09, and the reallocation request is Open.
- Published lesson L_TODAY exists on 2026-11-16, 13:00–13:50 at the same location as the Lesson Allocation of S1.
- Student S1 is not assigned to L_TODAY.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar on 2026-11-16 and opens the Reallocation list | The Reallocation list shows Student S1 with Request Status Open | today = 2026-11-16; now = 14:00 JST; lesson_start = 13:00 |
| 2 | HQ or CM Staff selects Student S1 and lesson L_TODAY, and clicks **Assign to lesson** | No error message is shown. Student S1 is added to L_TODAY | lesson_start 13:00 < now 14:00 → allowed |
| 3 | HQ or CM Staff looks at the Reallocation list | The request of Student S1 shows New Lesson Name = L_TODAY, New Lesson Date = 2026-11-16, Reallocate Counter = 1, Request Status = Approved | |

**Severity:** major
**Priority:** high

---

### Reallocation Calendar – Assign to Lesson – Draft lesson yesterday – Student reallocated and request Approved

**Description:** LT-113924 — Boundary value (previous day) + lesson status Draft — HQ or CM Staff reallocates a student to a Draft lesson from yesterday.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Student S1 is marked Reallocate on lesson L_ORIG on 2026-11-09, and the reallocation request is Open.
- Draft lesson L_YESTERDAY exists on 2026-11-15, 10:00–11:00 at the same location as the Lesson Allocation of S1.
- Student S1 is not assigned to L_YESTERDAY.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar on 2026-11-15 and opens the Reallocation list | The Reallocation list shows Student S1 with Request Status Open | today = 2026-11-16; now = 14:00 JST; lesson_date = 2026-11-15; lesson_status = Draft |
| 2 | HQ or CM Staff selects Student S1 and lesson L_YESTERDAY, and clicks **Assign to lesson** | No error message is shown. Student S1 is added to L_YESTERDAY | lesson_date 2026-11-15 = today − 1 → allowed |
| 3 | HQ or CM Staff looks at the Reallocation list | The request of Student S1 shows New Lesson Name = L_YESTERDAY, New Lesson Date = 2026-11-15, Reallocate Counter = 1, Request Status = Approved | |

**Severity:** major
**Priority:** high

## Suite: Calendar on SF > Lesson > Change lesson (Qase suite 2271)

The Change Lesson popup (LT-90371, epic PBT-1990) reuses the Reallocation lesson list: the Capacity default is cleared (LT-113924). Past lessons stay out: Change Lesson keeps its future-only rule (lesson date/time ≥ now), confirmed by the PIC on 2026-11-10. There is no date pre-fill; Location is pre-selected and can be removed.

---

### Change Lesson Popup – Initial Filters – Capacity cleared – Full and Available Draft/Published lessons shown

> Update of existing case PX-16257 (was: "User views Change Lesson popup"). Rewritten 2026-11-10 to the Lesson Calendar flow of LT-90371.

**Description:** LT-113924 (Capacity default cleared) + LT-90371 (Change Lesson on Lesson Calendar) — HQ or CM Staff opens the Change Lesson popup from the lesson menu and sees the default filters and both Full and Available future lessons.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Student S1 has a Standard student session in Published lesson L_SRC on 2026-11-20, 10:00–11:00 at Location LOC_1.
- At LOC_1, Published lesson L_AVAIL on 2026-11-25 has remaining capacity, and Published lesson L_FULL on 2026-11-26 is at capacity.
- At LOC_1, a Cancelled lesson exists on 2026-11-27.
- Student S1 is not assigned to L_AVAIL or L_FULL.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens L_SRC on Lesson Calendar, clicks **⋯** next to the lesson name, clicks **Change Lesson**, selects Student S1, clicks **Next**, and opens **Filter** | Location = LOC_1 is selected and can be removed. Start Date and End Date are empty. No Capacity Status value is selected | today = 2026-11-16 |
| 2 | HQ or CM Staff closes the filter and looks at the lesson list without changing any filter | Only lessons from now onward are listed. L_AVAIL and L_FULL are both listed. The Cancelled lesson and L_SRC are not listed | search by lesson name if the list is long |
| 3 | HQ or CM Staff applies Capacity Status = Available, then Capacity Status = Full | Available shows L_AVAIL without L_FULL. Full shows L_FULL without L_AVAIL | |

**Severity:** major
**Priority:** high

---

### Change Lesson Popup – Date filter changed to past period – Past Draft/Published lessons not listed

**Description:** LT-113924 + LT-90371 — Negative (Change Lesson keeps the future-only rule) — HQ or CM Staff changes the date filter of the Change Lesson popup to a past period and sees no past lesson, while the Reallocation popup allows past lessons.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Student S1 has a Standard student session in Published lesson L_SRC on 2026-11-20, 10:00–11:00 at Location LOC_1.
- At LOC_1, Published lesson P_PUB and Draft lesson P_DRAFT exist on 2026-11-15 (yesterday).
- At LOC_1, Published lesson T_STARTED on 2026-11-16, 02:00–03:00 (already started) and Published lesson T_LATER on 2026-11-16, 20:00–21:00 (later today) exist.
- Published lesson L_AVAIL exists at LOC_1 on 2026-11-25.
- Student S1 is not assigned to any of these lessons.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens L_SRC on Lesson Calendar, clicks **⋯** next to the lesson name, clicks **Change Lesson**, selects Student S1, and clicks **Next** | The new lesson list opens | today = 2026-11-16; now = 14:00 JST |
| 2 | HQ or CM Staff opens **Filter**, sets Start Date and End Date to 2026-11-15, and clicks **Apply** | No error message is shown. P_PUB and P_DRAFT are not listed (no lesson is listed) | date_range = 2026-11-15 (past) |
| 3 | HQ or CM Staff sets Start Date and End Date to 2026-11-16 and clicks **Apply** | T_LATER is listed. T_STARTED is not listed | T_STARTED start 02:00 < now 14:00; T_LATER start 20:00 > now |
| 4 | HQ or CM Staff sets Start Date and End Date to 2026-11-25 and clicks **Apply** | L_AVAIL is listed | control: future date |

**Severity:** major
**Priority:** high
