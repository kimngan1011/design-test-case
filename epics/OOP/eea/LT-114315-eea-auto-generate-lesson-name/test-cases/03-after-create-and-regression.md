# Test Cases: LT-114315 — [EEA] Auto-generate Lesson Name

## Suite: [EEA] Auto-generate Lesson Name – After Creation, Other Entry Points and Regression

### [EEA] Lesson Detail – Auto-generated name – Staff edits the name – New name saved

**Description:** PBT-4208 In Scope — CRUD — Lesson Name remains editable after creation.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Lesson L-EEA-01 on 2026-12-07 was created with auto-generated Lesson Name Mathematics 1.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens L-EEA-01, clicks Edit, changes Lesson Name to Mathematics 1 - Extra and saves. | The lesson is saved. |  |
| 2 | HQ or CM Staff reopens L-EEA-01. | Lesson Name = Mathematics 1 - Extra. |  |

**Severity:** minor
**Priority:** medium

---

### [EEA] Lesson Detail – Lesson created with hyphen – Student added later – Lesson Name changes to the student's Course Master name

**Description:** PM decision 2026-11-23 (Slack C0BNUQF28TT/p1795425410997139, closes LT-116376): an Individual lesson named - gets the added student's Course Master name; overrides PBT-4208 Out of Scope 'keeps - until edited manually'.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Individual lesson L-EEA-02 on 2026-12-12 was created with no student and Lesson Name -.
- Student EEA-S03 has a Lesson Allocation on LC-ENG-SHIBUYA (Course Master English Conversation).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens L-EEA-02 and adds student EEA-S03. | EEA-S03 is assigned. |  |
| 2 | HQ or CM Staff reopens L-EEA-02. | Lesson Name = English Conversation (Course Master of EEA-S03). |  |

**Severity:** minor
**Priority:** medium

---

### [EEA] Lesson Calendar – Move an existing lesson by drag and drop – Lesson Name not regenerated

**Description:** PBT-4208 Out of Scope — Regression — Moving a lesson is an update; the name does not change.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Group lesson L-EEA-03 on 2026-12-08 10:00 has Location Course LC-MATH-SHIBUYA and Lesson Name Winter Seminar A (typed manually).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff drags L-EEA-03 on the Lesson Calendar to 2026-12-09 14:00 and confirms. | The lesson moves to 2026-12-09 14:00. |  |
| 2 | HQ or CM Staff opens L-EEA-03. | Lesson Name = Winter Seminar A. |  |

**Severity:** major
**Priority:** high

---

### [EEA] Lesson Detail – Edit lesson – Location Course locked – Lesson Name not regenerated

**Description:** PBT-4208 Out of Scope — Regression — Any update keeps the existing name. Location Course cannot be edited after the lesson is created, so the name is checked after an edit of another field.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Group lesson L-EEA-04 on 2026-12-08 17:00–18:00 has Location Course LC-MATH-SHIBUYA and auto-generated Lesson Name Mathematics 1.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens Edit on L-EEA-04. | The Location Course field shows LC-MATH-SHIBUYA and is disabled. Staff cannot change it. |  |
| 2 | HQ or CM Staff changes End Time to 18:30 and saves. | The lesson is saved. |  |
| 3 | HQ or CM Staff reopens L-EEA-04. | Lesson Name = Mathematics 1. Location Course = LC-MATH-SHIBUYA. End Time = 18:30. |  |

**Severity:** minor
**Priority:** medium

---

### [EEA] Lesson Schedule – Add Lesson and Extend Recurrence – Pre-filled name – Name kept on the new lessons

**Description:** PBT-4208 Naming Rule (manual name kept) — Decision Table — Entry points not listed in PRD (spec Q4). The pre-filled schedule name is not blank, so it must be kept.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Recurring Group Lesson Schedule LS-EEA-01 (Location Course LC-MATH-SHIBUYA) has Lesson Name Winter Seminar A and ends 2026-12-21.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens LS-EEA-01, clicks Add Lesson, keeps the pre-filled Lesson Name and saves a lesson on 2026-12-23. | The lesson is created with Lesson Name Winter Seminar A. | pre-filled name = Winter Seminar A |
| 2 | HQ or CM Staff clicks Extend Recurrence on LS-EEA-01 and extends the end date to 2027-01-04. | New lessons on 2026-12-28 and 2027-01-04 have Lesson Name Winter Seminar A. |  |

**Severity:** major
**Priority:** high

---

### [EEA] Lesson Detail – Duplicate a lesson – Source name copied and kept

**Description:** PBT-4208 Naming Rule (manual name kept) — Regression — Duplicate pre-fills the source name; it must not be replaced (spec Q4).

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Group lesson L-EEA-05 on 2026-12-08 has Location Course LC-MATH-SHIBUYA and Lesson Name Winter Seminar A.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff duplicates L-EEA-05 to 2026-12-15 keeping the pre-filled Lesson Name. | The duplicate is created. |  |
| 2 | HQ or CM Staff opens the duplicate. | Lesson Name = Winter Seminar A. |  |

**Severity:** minor
**Priority:** medium

---

### [EEA] Lesson Form – Toggle OFF – Lesson Name blank – Save blocked by the required Lesson Name

**Description:** PBT-4208 Out of Scope (non-EEA behavior) — Conditional — With the toggle OFF the old rule applies (core regression, PX-22725 reworded).

**Preconditions:**
- HQ or CM Staff is logged in to a Salesforce org where Auto Generate Lesson Name is OFF.
- Location Course LC-MATH-SHIBUYA belongs to Course Master Mathematics 1.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff creates a one-time Group lesson on 2026-12-07 10:00–11:00 with Location Course LC-MATH-SHIBUYA and Lesson Name blank, then clicks Save. | Save is blocked and Lesson Name shows the required-field error. | toggle = OFF |
| 2 | HQ or CM Staff types Lesson Name Core Lesson A and saves. | The lesson is created with Lesson Name Core Lesson A. |  |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Form – Toggle ON – Lesson created – Riso name rule unchanged after the EEA release

**Description:** PBT-4208 Out of Scope (non-EEA clients) — Regression — Riso shares the toggle; Riso suite PX-22707..22734 must still pass.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org (riso-extuat).
- Auto Generate Lesson Name is ON.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff runs the Riso auto-generate suite PX-22707..PX-22720, PX-22723..PX-22726, PX-22730..PX-22734. | Every case passes with the Riso rule (Subject + Course, always generated) — no case shows the EEA Course Master rule. | regression set from impact-existing-tc.md §2.4 |

**Severity:** major
**Priority:** high

---

### [EEA] Lesson Detail – Individual – Auto-generated name – Remove the only student and add another student – Lesson Name kept

**Description:** PBT-4208 Out of Scope — State Transition — Any lesson update keeps the existing name; removing or adding students after the first save does not regenerate it.

**Preconditions:**
- HQ or CM Staff is logged in to the EEA Salesforce org.
- Auto Generate Lesson Name is ON.
- Individual lesson L-EEA-06 has one student EEA-S04 (Lesson Allocation on LC-SCI-SHIBUYA, Course Master Science Basic) and auto-generated Lesson Name Science Basic.
- Student EEA-S05 has a Lesson Allocation on LC-ENG-SHIBUYA (Course Master English Conversation).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens L-EEA-06, ticks EEA-S04 in Student Sessions and clicks Remove Students. | EEA-S04 is removed; the lesson has no student. |  |
| 2 | HQ or CM Staff reopens L-EEA-06. | Lesson Name = Science Basic. |  |
| 3 | HQ or CM Staff clicks Add Students, selects EEA-S05 (LC-ENG-SHIBUYA) and saves. | EEA-S05 is assigned. |  |
| 4 | HQ or CM Staff reopens L-EEA-06. | Lesson Name = Science Basic (not English Conversation). |  |

**Severity:** major
**Priority:** medium

---
