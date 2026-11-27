# Test Cases: LT-114315 — [EEA] Auto-generate Lesson Name

## Suite: [EEA] Auto-generate Lesson Name – Individual Lesson

### [EEA] Lesson Calendar – Drag and drop one Lesson Allocation – Individual – Lesson Name set to the Course Master name of the student's allocation

**Description:** PBT-4208 Naming Rule (Individual) — Equivalence Partitioning — Individual name comes from the first student's Lesson Allocation > Location Course > Course Master.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Student EEA-S03 has a Lesson Allocation on Location Course LC-ENG-SHIBUYA (Course Master English Conversation).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff drags the Lesson Allocation of EEA-S03 onto the Lesson Calendar on 2026-12-10 10:00 at Shibuya. | The lesson dialog opens with EEA-S03. |  |
| 2 | HQ or CM Staff selects teaching method Individual, keeps Lesson Name blank and clicks Save. | The lesson is saved. | Lesson Name = blank |
| 3 | HQ or CM Staff opens the new lesson. | Lesson Name = English Conversation. |  |

**Severity:** critical
**Priority:** high

---

### [EEA] Lesson Form – Individual – Course field differs from the student's allocation – Name follows the student's allocation

**Description:** PBT-4208 Naming Rule (Individual) — Decision Table — For Individual the Course selected on the form is not the source; the first student's Lesson Allocation is.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Student EEA-S03 has a Lesson Allocation on LC-ENG-SHIBUYA (Course Master English Conversation).
- Location Course LC-MATH-SHIBUYA belongs to Course Master Mathematics 1.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff creates a one-time Individual lesson on 2026-12-10 13:00–14:00 at Shibuya, selects Course LC-MATH-SHIBUYA if the field is shown, adds student EEA-S03 and leaves Lesson Name blank. | The lesson is created. | form Course = LC-MATH-SHIBUYA; student LA course = LC-ENG-SHIBUYA |
| 2 | HQ or CM Staff opens the new lesson. | Lesson Name = English Conversation (not Mathematics 1). |  |

**Severity:** major
**Priority:** high

---

### [EEA] Lesson Calendar – Drag and drop several Lesson Allocations – Individual – Name taken from the first student in the Student Selected list of the lesson form

**Description:** PBT-4208 Rule for "First Student" (Individual) — Decision 2026-11-26 (LT-116534): at first save all Student Sessions are created together, so the first student = the first student shown in the Student Selected list of the lesson creation form. The selection order and the Lesson Allocation record Id are not used. The order of the Student Selected list is not defined, so the tester reads it on screen.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Student EEA-S04 has a Lesson Allocation on LC-SCI-SHIBUYA (Course Master Science Basic).
- Student EEA-S05 has a Lesson Allocation on LC-ENG-SHIBUYA (Course Master English Conversation).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects the Lesson Allocation of EEA-S04 first, then EEA-S05, and drops both on 2026-12-11 10:00. | The lesson dialog opens with EEA-S04 and EEA-S05 in Student Selected. The tester notes the student shown first in the Student Selected list. | selection order = S04, S05 |
| 2 | HQ or CM Staff selects Individual, keeps Lesson Name blank and clicks Save. | The lesson is saved. |  |
| 3 | HQ or CM Staff opens the new lesson. | Lesson Name = Course Master name of the student shown first in the Student Selected list in step 1. |  |
| 4 | HQ or CM Staff repeats steps 1–3 on 2026-12-11 13:00 selecting EEA-S05 first, then EEA-S04. | The Student Selected list shows the students in the same order as in step 1. Lesson Name = Course Master name of the student shown first in the Student Selected list (the selection order does not change the name). | selection order = S05, S04 |

**Severity:** major
**Priority:** high

---

### [EEA] Lesson Form – Individual – No student assigned – Lesson Name set to hyphen and lesson created without error

**Description:** PBT-4208 Fallback — Negative — No first student → "-" without blocking the save.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff creates a one-time Individual lesson on 2026-12-12 10:00–11:00 at Shibuya with no student and Lesson Name blank. | The lesson is created without error. | students = 0 |
| 2 | HQ or CM Staff opens the new lesson. | Lesson Name = -. |  |

**Severity:** major
**Priority:** high

---

### [EEA] Lesson Form – Individual – Recurring with one student – Every lesson named after the student's Course Master

**Description:** PBT-4208 Recurring Lessons — Recurrence — Individual rule applied to each generated lesson.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Student EEA-S03 has a Lesson Allocation on LC-ENG-SHIBUYA (Course Master English Conversation) with at least 3 remaining sessions.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff creates a weekly recurring Individual lesson from 2026-12-14 10:00–11:00 to 2026-12-28 at Shibuya with student EEA-S03 and Lesson Name blank. | 3 lessons are created (12/14, 12/21, 12/28). |  |
| 2 | HQ or CM Staff opens each lesson. | Each lesson has Lesson Name = English Conversation. |  |

**Severity:** major
**Priority:** high

---

### [EEA] Lesson Calendar – Drag and drop – Individual – Lesson Name entered manually – Manual name kept

**Description:** PBT-4208 Naming Rule — Decision Table — Manual name is never overwritten on the D&D entry point.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Student EEA-S03 has a Lesson Allocation on LC-ENG-SHIBUYA (Course Master English Conversation).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff drags the Lesson Allocation of EEA-S03 onto 2026-12-15 10:00, selects Individual, types Lesson Name Trial Speaking and clicks Save. | The lesson is saved. | Lesson Name = Trial Speaking |
| 2 | HQ or CM Staff opens the new lesson. | Lesson Name = Trial Speaking. |  |

**Severity:** critical
**Priority:** high

---

### [EEA] Lesson Calendar – Drag and drop three Lesson Allocations – Individual – Name taken from the first student in the Student Selected list of the lesson form

**Description:** PBT-4208 Rule for "First Student" (Individual) — Decision 2026-11-26 (LT-116534): the first student = the first student shown in the Student Selected list of the lesson creation form; the selection order and the smallest Lesson Allocation record Id are not used. With three students the first selected student, the smallest Lesson Allocation Id and the first student in the list can differ.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Student EEA-S04 has a Lesson Allocation on LC-SCI-SHIBUYA (Course Master Science Basic).
- Student EEA-S05 has a Lesson Allocation on LC-ENG-SHIBUYA (Course Master English Conversation).
- Student EEA-S06 has a Lesson Allocation on LC-MATH-SHIBUYA (Course Master Mathematics 1).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects the Lesson Allocations of EEA-S04, EEA-S05 and EEA-S06 in this order and drops them on the Lesson Calendar on 2026-12-16 11:00. | The lesson dialog opens with EEA-S04, EEA-S05 and EEA-S06 in Student Selected. The tester notes the student shown first in the Student Selected list. | selection order = S04, S05, S06 |
| 2 | HQ or CM Staff selects Individual, keeps Lesson Name blank and clicks Save. | The lesson is saved. |  |
| 3 | HQ or CM Staff opens the new lesson. | Lesson Name = Course Master name of the student shown first in the Student Selected list in step 1 (not taken from the first selected student or the smallest Lesson Allocation Id when they differ). |  |

**Severity:** major
**Priority:** high

---

### [EEA] Lesson Calendar – Drag and drop – Individual – First student in the Student Selected list has no Location Course – Lesson Name set to hyphen

**Description:** PBT-4208 Naming Rule — Fallback — Individual: "-" if the Lesson Allocation of the first student has no Location Course; the next student is not used. First student = the first student shown in the Student Selected list of the lesson creation form (decision 2026-11-26, LT-116534).

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Student EEA-S07 has a Lesson Allocation at Shibuya with no Location Course.
- Student EEA-S03 has a Lesson Allocation on LC-ENG-SHIBUYA (Course Master English Conversation).
- In the Student Selected list of the lesson form, EEA-S07 is shown above EEA-S03.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff searches EEA-S07 in the Lesson Allocation list of the Lesson Calendar for Shibuya. | The Lesson Allocation of EEA-S07 is listed and can be selected. |  |
| 2 | HQ or CM Staff selects the Lesson Allocation of EEA-S03 first, then EEA-S07, drops both on 2026-12-17 10:00, selects Individual, keeps Lesson Name blank and clicks Save. | EEA-S07 is shown first in the Student Selected list. The lesson is saved without error. | selection order = S03, S07 |
| 3 | HQ or CM Staff opens the new lesson. | Lesson Name = - (not English Conversation). |  |
| 4 | HQ or CM Staff repeats step 2 on 2026-12-17 13:00 selecting EEA-S07 first, then EEA-S03, and opens the new lesson. | EEA-S07 is still shown first in the Student Selected list. Lesson Name = - (the selection order does not change the name). | selection order = S07, S03 |

**Severity:** major
**Priority:** medium

---

### [EEA] Lesson Calendar – Drag and drop two Lesson Allocations – Individual recurring – Every lesson named after the first student in the Student Selected list

**Description:** PBT-4208 Recurring Lessons + Rule for "First Student" — The same first-student rule applies to each lesson of the recurring chain. First student = the first student shown in the Student Selected list of the lesson creation form (decision 2026-11-26, LT-116534).

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Student EEA-S04 has a Lesson Allocation on LC-SCI-SHIBUYA (Course Master Science Basic) with at least 3 remaining sessions.
- Student EEA-S05 has a Lesson Allocation on LC-ENG-SHIBUYA (Course Master English Conversation) with at least 3 remaining sessions.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects the Lesson Allocation of EEA-S04 first, then EEA-S05, and drops both on 2026-12-02 10:00. | The lesson dialog opens with EEA-S04 and EEA-S05 in Student Selected. The tester notes the student shown first in the Student Selected list. | selection order = S04, S05 |
| 2 | HQ or CM Staff selects Individual, turns on Recur This Lesson (Weekly, ends on 2026-12-16), keeps Lesson Name blank and clicks Save. | 3 lessons are created (12/02, 12/09, 12/16). |  |
| 3 | HQ or CM Staff opens each of the 3 lessons. | Each lesson has Lesson Name = Course Master name of the student shown first in the Student Selected list in step 1. |  |

**Severity:** major
**Priority:** high

---

### [EEA] Lesson Calendar – Drag and drop three Lesson Allocations – Individual – First student in the Student Selected list removed before save – Name taken from the new first student

**Description:** PBT-4208 Rule for "First Student" (Individual) — Decision 2026-11-26 (LT-116534): the first student = the first student shown in the Student Selected list of the lesson creation form at save. Only the students still in the list at first save count.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Student EEA-S04 has a Lesson Allocation on LC-SCI-SHIBUYA (Course Master Science Basic).
- Student EEA-S05 has a Lesson Allocation on LC-ENG-SHIBUYA (Course Master English Conversation).
- Student EEA-S06 has a Lesson Allocation on LC-MATH-SHIBUYA (Course Master Mathematics 1).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects the Lesson Allocations of EEA-S04, EEA-S05 and EEA-S06 in this order and drops them on 2026-12-16 13:00. | The lesson dialog opens with EEA-S04, EEA-S05 and EEA-S06 in Student Selected. | selection order = S04, S05, S06 |
| 2 | HQ or CM Staff removes the student shown first in the Student Selected list, selects Individual, keeps Lesson Name blank and clicks Save. | The removed student is no longer in the list. The lesson is saved with the 2 remaining students. |  |
| 3 | HQ or CM Staff opens the new lesson. | Lesson Name = Course Master name of the student now shown first in the Student Selected list (not the removed student's Course Master). |  |

**Severity:** major
**Priority:** high

---
