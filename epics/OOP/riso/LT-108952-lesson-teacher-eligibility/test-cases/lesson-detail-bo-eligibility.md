# Test Cases: LT-108952 — Riso Lesson Teacher Eligibility

## Suite: [Riso] Lesson Detail BO – Teacher Eligibility

### [Riso] Lesson Detail BO – Add Teacher – Available and workable teacher – Assignment saved

**Description:** AC-01 — Equivalence Partitioning — An eligible selected teacher can be assigned from Back Office Lesson Detail.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Back Office.
- A Draft lesson named LT108952-BO exists and has no teacher assigned.
- Teacher A exists with Working Status = Available.
- Teacher A has Workable Flag = TRUE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Back Office Lesson Detail for LT108952-BO. | The Lesson Detail opens with no teacher assigned. | Lesson = LT108952-BO |
| 2 | HQ or CM Staff selects Teacher A and saves the assignment. | Teacher A appears once in the Lesson Teacher list. | Teacher A = Available; Workable Flag = TRUE |

**Severity:** major
**Priority:** medium

---

### [Riso] Lesson Detail BO – Add Teacher – Working Status failure in English and Japanese – Localized error shown

**Description:** AC-02 — Component / Negative — Back Office blocks a selected teacher whose Working Status is not Available.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Back Office.
- A Draft lesson named LT108952-BO exists and has no teacher assigned.
- Teacher Status exists with Working Status = On Leave.
- Teacher Status has Workable Flag = TRUE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff sets the Back Office UI language to English and opens the teacher assignment flow. | The teacher assignment flow is ready in English. | Language = EN |
| 2 | HQ or CM Staff selects Teacher Status and saves the assignment. | The assignment is blocked, no teacher is added, and the error reads "The selected teacher's working status is not Available. Please select another teacher.". | Teacher Status = On Leave |
| 3 | HQ or CM Staff sets the Back Office UI language to Japanese and repeats the assignment. | The assignment is blocked, no teacher is added, and the error reads "選択された講師は在職していません。他の講師を選択してください。". | Language = JP |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Detail BO – Add Teacher – Workable Flag failure in English and Japanese – Localized error shown

**Description:** AC-03 — Component / Negative — Back Office blocks a selected teacher whose Workable Flag is not TRUE.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Back Office.
- A Draft lesson named LT108952-BO exists and has no teacher assigned.
- Teacher Flag exists with Working Status = Available.
- Teacher Flag has Workable Flag = FALSE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff sets the Back Office UI language to English and opens the teacher assignment flow. | The teacher assignment flow is ready in English. | Language = EN |
| 2 | HQ or CM Staff selects Teacher Flag and saves the assignment. | The assignment is blocked, no teacher is added, and the error reads "The selected teacher is not allowed to be assigned. Please select another teacher.". | Teacher Flag = FALSE |
| 3 | HQ or CM Staff sets the Back Office UI language to Japanese and repeats the assignment. | The assignment is blocked, no teacher is added, and the error reads "選択された講師はまだ授業を持つことはできません。他の講師を選択してください。". | Language = JP |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Detail BO – Edit Teacher – Replacement teacher not Available – Existing assignment retained

**Description:** AC-04 — Negative — Back Office keeps the current assignment when the selected replacement is not Available.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Back Office.
- A Draft lesson named LT108952-BO has Teacher A assigned.
- Teacher A has Working Status = Available.
- Teacher A has Workable Flag = TRUE.
- Teacher Status has Working Status = Resigned.
- Teacher Status has Workable Flag = TRUE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Lesson Teacher edit flow for Teacher A. | The edit flow shows Teacher A as the current assignment. | Current = Teacher A |
| 2 | HQ or CM Staff selects Teacher Status and saves the replacement. | The update is blocked, Teacher A remains assigned, and Teacher Status is not assigned. | Replacement status = Resigned |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Detail BO – Edit Teacher – Replacement teacher not workable – Existing assignment retained

**Description:** AC-04 — Negative — Back Office keeps the current assignment when the replacement Workable Flag is not TRUE.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Back Office.
- A Draft lesson named LT108952-BO has Teacher A assigned.
- Teacher A has Working Status = Available.
- Teacher A has Workable Flag = TRUE.
- Teacher Flag has Working Status = Available.
- Teacher Flag has Workable Flag = FALSE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Lesson Teacher edit flow for Teacher A. | The edit flow shows Teacher A as the current assignment. | Current = Teacher A |
| 2 | HQ or CM Staff selects Teacher Flag and saves the replacement. | The update is blocked, Teacher A remains assigned, and Teacher Flag is not assigned. | Replacement Workable Flag = FALSE |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Detail BO – Add Teachers – Eligible selection with unselected ineligible teacher – Selected teachers assigned

**Description:** AC-05 — Decision Table — Back Office ignores an ineligible teacher that is not selected by the assignment action.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Back Office.
- A Draft lesson named LT108952-BO exists and has no teacher assigned.
- Teacher A and Teacher B are Available and have Workable Flag = TRUE.
- Teacher C has Working Status = On Leave.
- Teacher C is not selected.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the teacher assignment flow. | The candidate list opens. | Lesson = LT108952-BO |
| 2 | HQ or CM Staff selects Teacher A and Teacher B without selecting Teacher C. | Teacher A and Teacher B are selected. | Selected = Teacher A, Teacher B; Unselected = Teacher C |
| 3 | HQ or CM Staff saves the assignment. | Teacher A and Teacher B are assigned, and Teacher C is not assigned. | Teacher C status = On Leave |

**Severity:** major
**Priority:** medium

---

### [Riso] Lesson Detail BO – Remove Teacher – Assigned teacher becomes ineligible – Removal saved

**Description:** AC-05 — CRUD / Regression — Back Office unassign remains available for an ineligible assigned teacher.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Back Office.
- A Draft lesson named LT108952-BO has Teacher Remove assigned.
- Teacher Remove has Working Status = On Leave.
- Teacher Remove has Workable Flag = FALSE.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Lesson Teacher section for LT108952-BO. | Teacher Remove appears in the Lesson Teacher list. | Teacher Remove = On Leave; Workable Flag = FALSE |
| 2 | HQ or CM Staff removes Teacher Remove and confirms the removal. | Teacher Remove is removed from the Lesson Teacher list and no eligibility error is shown. | Action = Unassign |

**Severity:** minor
**Priority:** medium

---

