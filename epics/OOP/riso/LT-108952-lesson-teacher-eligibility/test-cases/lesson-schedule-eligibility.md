# Test Cases: LT-108952 — Riso Lesson Teacher Eligibility

## Suite: [Riso] Lesson Schedule Detail – Teacher Eligibility

### [Riso] Lesson Schedule Detail – Add Teacher – Available and workable teacher – Assignment saved

**Description:** AC-01 — Equivalence Partitioning — An eligible selected teacher can be assigned from Lesson Schedule Detail.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A recurring Lesson Schedule named LT108952-Schedule exists.
- The selected occurrence has no teacher assigned.
- Teacher A has Working Status = Available.
- Teacher A has Workable Flag = TRUE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Schedule Detail and opens the teacher assignment flow for the selected occurrence. | The teacher assignment flow opens. | Schedule = LT108952-Schedule |
| 2 | HQ or CM Staff selects Teacher A, chooses the available assignment scope, and saves. | Teacher A appears once on the selected lesson occurrence. | Teacher A = Available; Workable Flag = TRUE |

**Severity:** major
**Priority:** medium

---

### [Riso] Lesson Schedule Detail – Add Teacher – Working Status failure in English and Japanese – Localized error shown

**Description:** AC-02 — Component / Negative — Lesson Schedule Detail blocks a selected teacher whose Working Status is not Available.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A recurring Lesson Schedule named LT108952-Schedule exists.
- Teacher Status has Working Status = On Leave.
- Teacher Status has Workable Flag = TRUE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff sets the Salesforce UI language to English and opens teacher assignment on the selected occurrence. | The teacher assignment flow is ready in English. | Language = EN |
| 2 | HQ or CM Staff selects Teacher Status and saves the assignment. | The assignment is blocked, no teacher is added, and the error reads "The selected teacher's working status is not Available. Please select another teacher.". | Teacher Status = On Leave |
| 3 | HQ or CM Staff sets the Salesforce UI language to Japanese and repeats the assignment. | The assignment is blocked, no teacher is added, and the error reads "選択された講師は在職していません。他の講師を選択してください。". | Language = JP |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Schedule Detail – Add Teacher – Workable Flag failure in English and Japanese – Localized error shown

**Description:** AC-03 — Component / Negative — Lesson Schedule Detail blocks a selected teacher whose Workable Flag is not TRUE.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A recurring Lesson Schedule named LT108952-Schedule exists.
- Teacher Flag has Working Status = Available.
- Teacher Flag has Workable Flag = FALSE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff sets the Salesforce UI language to English and opens teacher assignment on the selected occurrence. | The teacher assignment flow is ready in English. | Language = EN |
| 2 | HQ or CM Staff selects Teacher Flag and saves the assignment. | The assignment is blocked, no teacher is added, and the error reads "The selected teacher is not allowed to be assigned. Please select another teacher.". | Teacher Flag = FALSE |
| 3 | HQ or CM Staff sets the Salesforce UI language to Japanese and repeats the assignment. | The assignment is blocked, no teacher is added, and the error reads "選択された講師はまだ授業を持つことはできません。他の講師を選択してください。". | Language = JP |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Schedule Detail – Edit Teacher – Replacement teacher not Available – Existing assignment retained

**Description:** AC-04 — Negative — An edit from Lesson Schedule Detail cannot replace an eligible teacher with a non-Available teacher.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A recurring Lesson Schedule named LT108952-Schedule has Teacher A assigned to the selected occurrence.
- Teacher A is Available and has Workable Flag = TRUE.
- Teacher Status has Working Status = Resigned.
- Teacher Status has Workable Flag = TRUE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the teacher edit flow for Teacher A on the selected occurrence. | The edit flow shows Teacher A as the current assignment. | Current = Teacher A |
| 2 | HQ or CM Staff selects Teacher Status and saves the replacement. | The update is blocked, Teacher A remains assigned, and Teacher Status is not assigned. | Replacement status = Resigned |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Schedule Detail – Edit Teacher – Replacement teacher not workable – Existing assignment retained

**Description:** AC-04 — Negative — An edit from Lesson Schedule Detail cannot replace an eligible teacher with a non-workable teacher.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A recurring Lesson Schedule named LT108952-Schedule has Teacher A assigned to the selected occurrence.
- Teacher A is Available and has Workable Flag = TRUE.
- Teacher Flag has Working Status = Available.
- Teacher Flag has Workable Flag = FALSE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the teacher edit flow for Teacher A on the selected occurrence. | The edit flow shows Teacher A as the current assignment. | Current = Teacher A |
| 2 | HQ or CM Staff selects Teacher Flag and saves the replacement. | The update is blocked, Teacher A remains assigned, and Teacher Flag is not assigned. | Replacement Workable Flag = FALSE |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Schedule Detail – Add Teachers – Mixed eligibility selection – Assignment fully blocked

**Description:** AC-01 / AC-03 — Decision Table / Data Integrity — A selected teacher with Workable Flag not TRUE blocks the complete multi-teacher assignment without partial assignment.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A recurring Lesson Schedule named LT108952-Schedule exists.
- The selected occurrence has no teacher assigned.
- Teacher Eligible has Working Status = Available.
- Teacher Eligible has Workable Flag = TRUE.
- Teacher Candidate Flag has Working Status = Available.
- Teacher Candidate Flag has Workable Flag = FALSE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens teacher assignment on the selected occurrence. | The candidate list opens. | Schedule = LT108952-Schedule |
| 2 | HQ or CM Staff selects Teacher Eligible and Teacher Candidate Flag. | Teacher Eligible and Teacher Candidate Flag are selected. | Selected = Teacher Eligible, Teacher Candidate Flag |
| 3 | HQ or CM Staff saves the assignment. | The assignment is blocked; neither selected teacher appears in the Lesson Teacher list for the selected occurrence. | Teacher Candidate Flag Workable Flag = FALSE; Expected assignment = none |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Schedule Detail – Remove Teacher – Assigned teacher becomes ineligible – Removal saved

**Description:** AC-05 — CRUD / Regression — Lesson Schedule Detail unassign does not evaluate the removed teacher's eligibility.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- A recurring Lesson Schedule named LT108952-Schedule has Teacher Remove assigned to the selected occurrence.
- Teacher Remove has Working Status = On Leave.
- Teacher Remove has Workable Flag = FALSE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the teacher list for the selected occurrence. | Teacher Remove appears in the teacher list. | Teacher Remove = On Leave; Workable Flag = FALSE |
| 2 | HQ or CM Staff removes Teacher Remove and confirms the removal. | Teacher Remove is removed from the selected occurrence and no eligibility error is shown. | Action = Unassign |

**Severity:** minor
**Priority:** medium

---

