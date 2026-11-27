# Test Cases: LT-108384 — [Nichibei] Multiple Lesson Assignment with Point Consumption

## Suite: Lesson Calendar – Assign to Multiple Lessons – Core Session Count Regression (LT-90473)

### Lesson Calendar – Assign to Multiple Lessons – Non-point org – One student, three lessons – Three sessions created and allocation count increased by three

**Qase:** PX-32676 (suite 3937)

**Description:** LT-90473 regression / BR-37 — Regression — Core counting by Student Session is unchanged by the Nichibei change.

**Preconditions:**
- HQ or CM Staff is logged in to a non-point Salesforce org (Use Custom Assign Unassign Student OFF, e.g. dev-staging or Renseikai UAT) and opens the Lesson Calendar in multiple-lesson select mode.
- Student CORE-S01 has a Lesson Allocation with 10 sessions purchased and 2 assigned.
- One-time lessons C1 (2026-12-02), C2 (12-03), C3 (12-04) on the allocation's course.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects C1, C2 and C3, selects CORE-S01 and clicks Assign. | The success toast is shown. |  |
| 2 | HQ or CM Staff opens the Lesson Allocation. | Assigned sessions = 5 (2 + 3) and no points fields change. |  |

**Severity:** critical
**Priority:** high

---

### Lesson Calendar – Assign to Multiple Lessons – Non-point org – Recurring lesson with This and the following lessons – Sessions created for remaining lessons

**Qase:** PX-32677 (suite 3937)

**Description:** LT-90473 regression — Regression — Recurring option still works in core.

**Preconditions:**
- HQ or CM Staff is logged in to a non-point Salesforce org (Use Custom Assign Unassign Student OFF, e.g. dev-staging or Renseikai UAT) and opens the Lesson Calendar in multiple-lesson select mode.
- Student CORE-S02 has a Lesson Allocation with 10 sessions purchased and 0 assigned.
- Weekly chain on 2026-12-01, 12-08, 12-15, 12-22.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects the 12/08 lesson, selects CORE-S02, clicks Assign and chooses This and the following lessons. | The success toast is shown. |  |
| 2 | HQ or CM Staff opens the chain and the allocation. | CORE-S02 is in 12/08, 12/15, 12/22; Assigned sessions = 3. |  |

**Severity:** major
**Priority:** high

---

### Lesson Calendar – Assign to Multiple Lessons – Non-point org – Student already in a selected lesson – No duplicate session

**Qase:** PX-32678 (suite 3937)

**Description:** LT-90473 regression / LT-99228 — Negative — Unique key prevents duplicate sessions.

**Preconditions:**
- HQ or CM Staff is logged in to a non-point Salesforce org (Use Custom Assign Unassign Student OFF, e.g. dev-staging or Renseikai UAT) and opens the Lesson Calendar in multiple-lesson select mode.
- Student CORE-S03 is already assigned to C4 (2026-12-02).
- One-time lesson C5 on 2026-12-03.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects C4 and C5, selects CORE-S03 and clicks Assign. | The success toast is shown. |  |
| 2 | HQ or CM Staff opens C4 and the allocation. | CORE-S03 appears once in C4; Assigned sessions increased by 1. |  |

**Severity:** major
**Priority:** high

---

### Lesson Calendar – Assign to Multiple Lessons – Non-point org – Trial Lesson Allocation – Session created with Trial type

**Qase:** PX-32679 (suite 3937)

**Description:** LT-93550 regression — Regression — Trial LA still creates Trial sessions.

**Preconditions:**
- HQ or CM Staff is logged in to a non-point Salesforce org (Use Custom Assign Unassign Student OFF, e.g. dev-staging or Renseikai UAT) and opens the Lesson Calendar in multiple-lesson select mode.
- Student CORE-S04 has only a Trial Lesson Allocation.
- One-time lesson C6 on 2026-12-02.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects C6, selects CORE-S04 and clicks Assign. | The success toast is shown. |  |
| 2 | HQ or CM Staff opens the session of CORE-S04 in C6. | Session type = Trial. |  |

**Severity:** minor
**Priority:** medium

---

### Lesson Calendar – Assign to Multiple Lessons – Non-point org – Reallocated student – Cannot be selected in multiple-lesson mode

**Qase:** PX-32680 (suite 3937)

**Description:** Scope out / BR-38 — Negative — Reallocated students are excluded (LT-90473).

**Preconditions:**
- HQ or CM Staff is logged in to a non-point Salesforce org (Use Custom Assign Unassign Student OFF, e.g. dev-staging or Renseikai UAT) and opens the Lesson Calendar in multiple-lesson select mode.
- Student CORE-S05 has a pending reallocation for 2026-12-02.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects two lessons and searches for CORE-S05 in the student list. | CORE-S05 cannot be selected for multiple-lesson assignment. |  |

**Severity:** minor
**Priority:** medium

---
