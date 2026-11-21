# Test Cases: LT-108952 — Riso Lesson Teacher Eligibility

## Suite: [Riso] Lesson Import – Eligibility Validation Exclusion

### [Riso] Lesson Import – Teacher Username – Eligible teacher – Assignment created without eligibility validation

**Description:** Out-of-scope regression — A resolved teacher continues to be assigned by Lesson Import without this feature's eligibility validation.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- Teacher Import A has username riso.import.a.
- Teacher Import A has Working Status = Available.
- Teacher Import A has Workable Flag = TRUE.
- A valid Lesson Import CSV row references username riso.import.a.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff uploads the valid Lesson Import CSV and starts the import. | The import accepts the CSV file. | CSV row = riso.import.a |
| 2 | HQ or CM Staff opens the imported lesson after the import completes. | The lesson exists and its Lesson Teacher list contains Teacher Import A once. | Teacher Import A = Available; Workable Flag = TRUE |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Import – Teacher Username – Teacher not Available – Assignment created

**Description:** Out-of-scope regression — Lesson Import does not block a resolved teacher because Working Status is not Available.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- Teacher Import Status has username riso.import.status.
- Teacher Import Status has Working Status = On Leave.
- Teacher Import Status has Workable Flag = TRUE.
- A valid Lesson Import CSV row references username riso.import.status.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff uploads the Lesson Import CSV and starts the import. | The import processes the row normally without a Working Status eligibility error. | CSV row = riso.import.status; Working Status = On Leave |
| 2 | HQ or CM Staff opens the imported lesson after the import completes. | The lesson exists and its Lesson Teacher list contains Teacher Import Status once. | Expected assignment = Teacher Import Status |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Import – Teacher Username – Teacher not workable – Assignment created

**Description:** Out-of-scope regression — Lesson Import does not block a resolved teacher because Workable Flag is not TRUE.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- Teacher Import Flag has username riso.import.flag.
- Teacher Import Flag has Working Status = Available.
- Teacher Import Flag has Workable Flag = FALSE.
- A valid Lesson Import CSV row references username riso.import.flag.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff uploads the Lesson Import CSV and starts the import. | The import processes the row normally without a Workable Flag eligibility error. | CSV row = riso.import.flag; Workable Flag = FALSE |
| 2 | HQ or CM Staff opens the imported lesson after the import completes. | The lesson exists and its Lesson Teacher list contains Teacher Import Flag once. | Expected assignment = Teacher Import Flag |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Import – Mixed eligibility rows – All resolved teacher assignments created

**Description:** Out-of-scope regression — Working Status and Workable Flag do not change the existing import result for resolved teachers.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- Teacher Import A has username riso.import.a, Working Status = Available, and Workable Flag = TRUE.
- Teacher Import Status has username riso.import.status, Working Status = Resigned, and Workable Flag = TRUE.
- Teacher Import Flag has username riso.import.flag, Working Status = Available, and Workable Flag = FALSE.
- The Lesson Import CSV contains one valid row for each username.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff uploads the three-row Lesson Import CSV and starts the import. | The import processes all three rows. | Rows = riso.import.a; riso.import.status; riso.import.flag |
| 2 | HQ or CM Staff reviews the import result. | All three rows are successful; no row fails because of Working Status or Workable Flag. | Rows = riso.import.a, riso.import.status, riso.import.flag |
| 3 | HQ or CM Staff opens the data created by the import. | Each imported lesson contains its resolved teacher once. | Expected Lesson Teachers = Teacher Import A, Teacher Import Status, Teacher Import Flag |

**Severity:** major
**Priority:** high

---

### [Riso] Lesson Import – Teacher eligibility changes before processing – Assignment created

**Description:** Out-of-scope regression — A change to eligibility before processing does not block an otherwise valid teacher import.

**Preconditions:**
- HQ or CM Staff is logged in to the Riso Salesforce org.
- Teacher Import Stale has username riso.import.stale.
- Teacher Import Stale initially has Working Status = Available.
- Teacher Import Stale initially has Workable Flag = TRUE.
- A valid Lesson Import CSV row references username riso.import.stale.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ Staff changes Teacher Import Stale Workable Flag to FALSE after the CSV is prepared and before the import starts. | Teacher Import Stale remains a valid resolved import teacher because eligibility validation is out of scope. | Updated Workable Flag = FALSE |
| 2 | HQ or CM Staff uploads the prepared CSV and starts the import. | The import processes the row normally without a Workable Flag eligibility error. | CSV row = riso.import.stale |
| 3 | HQ or CM Staff opens the imported lesson after the import completes. | The lesson exists and its Lesson Teacher list contains Teacher Import Stale once. | Expected assignment = Teacher Import Stale |

**Severity:** major
**Priority:** high

---

