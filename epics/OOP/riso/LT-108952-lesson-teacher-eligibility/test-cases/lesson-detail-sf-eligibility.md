# Test Cases: LT-108952 — Riso Lesson Teacher Eligibility

## Suite: [Riso] Lesson Detail SF – Teacher Eligibility

### [Riso] Lesson Detail SF – Add Teacher – Available and workable teacher – Assignment saved

**Description:** AC-01 — Equivalence Partitioning — An eligible selected teacher can be assigned from Salesforce Lesson Detail.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A Draft lesson named LT108952-SF exists and has no teacher assigned.
- Teacher A exists with Working Status = Available.
- Teacher A has Workable Flag = TRUE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Salesforce Lesson Detail for LT108952-SF. | The Lesson Detail opens with no teacher assigned. | Lesson = LT108952-SF |
| 2 | HQ or CM Staff selects Teacher A in Add Teacher and saves the assignment. | Teacher A appears once in the Lesson Teacher list. | Teacher A; Available; Workable Flag = TRUE |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Detail SF – Add Teachers – Eligible selection with unselected ineligible teacher – Selected teachers assigned

**Description:** AC-01 / AC-05 — Decision Table — Eligibility is evaluated only for the two teachers selected in the action.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A Draft lesson named LT108952-SF exists and has no teacher assigned.
- Teacher A and Teacher B each have Working Status = Available.
- Teacher A and Teacher B each have Workable Flag = TRUE.
- Teacher C exists with Working Status = On Leave.
- Teacher C is not selected for the assignment.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Add Teacher on LT108952-SF. | The candidate list opens. | Lesson = LT108952-SF |
| 2 | HQ or CM Staff selects Teacher A and Teacher B without selecting Teacher C. | Teacher A and Teacher B are selected. | Selected = Teacher A, Teacher B; Unselected = Teacher C |
| 3 | HQ or CM Staff saves the assignment. | Teacher A and Teacher B each appear once in the Lesson Teacher list, and Teacher C is not assigned. | A/B = Available + TRUE; C = On Leave |

**Severity:** major
**Priority:** medium

---

### [Riso] Lesson Detail SF – Add Teacher – Working Status failure in English and Japanese – Localized error shown

**Description:** AC-02 — Component / Negative — A selected teacher whose Working Status is not Available is blocked with the exact localized message.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A Draft lesson named LT108952-SF exists and has no teacher assigned.
- Teacher Status exists with Working Status = On Leave.
- Teacher Status has Workable Flag = TRUE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff sets the Salesforce UI language to English and opens Add Teacher on LT108952-SF. | The Add Teacher flow is ready in English. | Language = EN |
| 2 | HQ or CM Staff selects Teacher Status and saves the assignment. | The assignment is blocked, no teacher is added, and the error reads "The selected teacher's working status is not Available. Please select another teacher.". | Teacher Status = On Leave; Workable Flag = TRUE |
| 3 | HQ or CM Staff sets the Salesforce UI language to Japanese and repeats the assignment. | The assignment is blocked, no teacher is added, and the error reads "選択された講師は在職していません。他の講師を選択してください。". | Language = JP; Teacher Status = On Leave |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Detail SF – Add Teacher – Workable Flag failure in English and Japanese – Localized error shown

**Description:** AC-03 — Component / Negative — A selected teacher whose Workable Flag is not TRUE is blocked with the exact localized message.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A Draft lesson named LT108952-SF exists and has no teacher assigned.
- Teacher Flag exists with Working Status = Available.
- Teacher Flag has Workable Flag = FALSE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff sets the Salesforce UI language to English and opens Add Teacher on LT108952-SF. | The Add Teacher flow is ready in English. | Language = EN |
| 2 | HQ or CM Staff selects Teacher Flag and saves the assignment. | The assignment is blocked, no teacher is added, and the error reads "The selected teacher is not allowed to be assigned. Please select another teacher.". | Teacher Flag = FALSE; Working Status = Available |
| 3 | HQ or CM Staff sets the Salesforce UI language to Japanese and repeats the assignment. | The assignment is blocked, no teacher is added, and the error reads "選択された講師はまだ授業を持つことはできません。他の講師を選択してください。". | Language = JP; Teacher Flag = FALSE |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Detail SF – Edit Assigned Teacher – Only this and following scopes – Non-Available replacement blocked

**Description:** AC-04 — Decision Table / Negative — Editing the assigned teacher on a recurring lesson is blocked for both scope choices when the replacement is not Available.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A Draft weekly Lesson Schedule named LT108952-SF has three lesson occurrences.
- The second occurrence is selected for editing.
- Teacher Current is assigned to all three occurrences.
- Teacher Current has Working Status = Available.
- Teacher Current has Workable Flag = TRUE.
- Teacher Candidate Status has Working Status = Resigned.
- Teacher Candidate Status has Workable Flag = TRUE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Lesson Teacher edit flow for Teacher Current on the second occurrence. | The edit flow identifies Teacher Current as the assigned teacher and shows the choices **Only this lesson** and **This and following lessons**. | Current teacher = Teacher Current; Occurrence = 2 of 3 |
| 2 | HQ or CM Staff selects Teacher Candidate Status as the replacement, chooses **Only this lesson**, and saves. | The update is blocked; Teacher Current remains assigned to all three occurrences; Teacher Candidate Status is not assigned to any occurrence. | Replacement Working Status = Resigned; Scope = Only this lesson |
| 3 | HQ or CM Staff selects Teacher Candidate Status as the replacement, chooses **This and following lessons**, and saves. | The update is blocked; Teacher Current remains assigned to all three occurrences; Teacher Candidate Status is not assigned to any occurrence. | Replacement Working Status = Resigned; Scope = This and following lessons |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Detail SF – Edit Assigned Teacher – Only this and following scopes – Non-workable replacement blocked

**Description:** AC-04 — Decision Table / Negative — Editing the assigned teacher on a recurring lesson is blocked for both scope choices when the replacement is not workable.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A Draft weekly Lesson Schedule named LT108952-SF has three lesson occurrences.
- The second occurrence is selected for editing.
- Teacher Current is assigned to all three occurrences.
- Teacher Current has Working Status = Available.
- Teacher Current has Workable Flag = TRUE.
- Teacher Candidate Flag has Working Status = Available.
- Teacher Candidate Flag has Workable Flag = FALSE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Lesson Teacher edit flow for Teacher Current on the second occurrence. | The edit flow identifies Teacher Current as the assigned teacher and shows the choices **Only this lesson** and **This and following lessons**. | Current teacher = Teacher Current; Occurrence = 2 of 3 |
| 2 | HQ or CM Staff selects Teacher Candidate Flag as the replacement, chooses **Only this lesson**, and saves. | The update is blocked; Teacher Current remains assigned to all three occurrences; Teacher Candidate Flag is not assigned to any occurrence. | Replacement Workable Flag = FALSE; Scope = Only this lesson |
| 3 | HQ or CM Staff selects Teacher Candidate Flag as the replacement, chooses **This and following lessons**, and saves. | The update is blocked; Teacher Current remains assigned to all three occurrences; Teacher Candidate Flag is not assigned to any occurrence. | Replacement Workable Flag = FALSE; Scope = This and following lessons |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Detail SF – Remove Teacher – Assigned teacher becomes ineligible – Removal saved

**Description:** AC-05 — CRUD / Regression — Unassign does not run eligibility validation against the removed teacher.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A Draft lesson named LT108952-SF exists.
- Teacher Remove is assigned to the lesson.
- Teacher Remove has Working Status = On Leave.
- Teacher Remove has Workable Flag = FALSE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Lesson Teacher section for LT108952-SF. | Teacher Remove appears in the Lesson Teacher list. | Teacher Remove = On Leave; Workable Flag = FALSE |
| 2 | HQ or CM Staff removes Teacher Remove and confirms the removal. | Teacher Remove is removed from the Lesson Teacher list and no eligibility error is shown. | Action = Unassign |

**Severity:** minor
**Priority:** medium

---

### [Riso] Lesson Detail SF – Add Teacher – Eligibility changes before save – Assignment blocked

**Description:** AC-01–AC-03 — Stale-state Negative — The save re-evaluates eligibility after the teacher has been selected.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A Draft lesson named LT108952-SF exists and has no teacher assigned.
- Teacher Stale initially has Working Status = Available.
- Teacher Stale initially has Workable Flag = TRUE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Add Teacher and selects Teacher Stale without saving. | Teacher Stale is selected for assignment. | Initial status = Available; Workable Flag = TRUE |
| 2 | HQ Staff changes Teacher Stale Working Status to On Leave before the assignment is saved. | Teacher Stale is no longer eligible. | Updated status = On Leave |
| 3 | HQ or CM Staff saves the pending assignment. | The assignment is blocked and Teacher Stale is not added to the Lesson Teacher list. | Expected eligibility at save = not Available |

**Severity:** major
**Priority:** high

---

