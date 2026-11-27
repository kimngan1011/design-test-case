# Test Cases: LT-113874 / PBT-4165 - Monthly count per Lesson Schedule

## Suite: [Aver] Lesson Report Improvements - Student App PDF Monthly Count

### [Aver] Student App PDF - Lessons in several Lesson Schedules same month - Count only same schedule

**Description:** BR-01/BR-02 - Equivalence Partitioning - X counts only lessons of the same Lesson Schedule, not all lessons of the LA (Aver case 10/16).

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A has one LA with lessons in October 2026 in Lesson Schedule LS-JH (Japanese History) on 2026-10-02, 2026-10-09, 2026-10-16.
- Student A has lessons in Lesson Schedule LS-MATH on 2026-10-01, 2026-10-05, 2026-10-07, 2026-10-12, 2026-10-14, 2026-10-19 (so 2026-10-16 is the 7th lesson by LA).
- The 2026-10-16 LS-JH lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-16. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-16 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月3回目】`. | LS-JH Oct lessons = 10/02, 10/09, 10/16; old LA-based value = 10月7回目 (must not show) |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - First lesson of second Lesson Schedule in month - Count starts at 1

**Description:** BR-01 - Equivalence Partitioning - Lessons of other schedules earlier in the month do not increase X.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A has lessons in Lesson Schedule LS-MATH on 2026-10-01, 2026-10-05, 2026-10-07.
- Student A has the first October lesson in Lesson Schedule LS-ENG on 2026-10-08.
- The 2026-10-08 LS-ENG lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-08. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-08 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月1回目】`. | LS-ENG Oct lessons = 10/08; LS-MATH earlier lessons = 3 |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - First lesson of next month in same Lesson Schedule - Count resets to 1

**Description:** BR-04 - Boundary Value Analysis - X restarts at 1 on month change per Lesson Schedule.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A has lessons in Lesson Schedule LS-JH on 2026-10-16 and 2026-10-31.
- Student A has a lesson in Lesson Schedule LS-MATH on 2026-11-01 and in LS-JH on 2026-11-02.
- The 2026-11-02 LS-JH lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-11-02. | Published lesson report opens. | student = Student A; lesson_date = 2026-11-02 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・11月1回目】`. | LS-JH Nov lessons = 11/02; LS-MATH 11/01 not counted |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Lesson created later with earlier date - Ordered by lesson date

**Description:** BR-05 - Data ordering - X follows lesson date, not lesson creation order.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A has lessons in Lesson Schedule LS-JH on 2026-10-09 and 2026-10-16 (created first).
- A one-off lesson in LS-JH on 2026-10-02 is added to Student A afterwards.
- The 2026-10-09 LS-JH lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-09. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-09 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月2回目】`. | LS-JH Oct by date = 10/02 (created last), 10/09, 10/16 |

**Severity:** major
**Priority:** medium

---

### [Aver] Student App PDF - Earlier Draft lesson in same Lesson Schedule - Draft lesson counted

**Description:** BR-06 - Equivalence Partitioning - Lessons of all statuses are counted (dev note); Draft lesson is not visible on mobile but still counted.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A has lessons in Lesson Schedule LS-JH on 2026-10-02 (status Draft) and 2026-10-09 (status Published).
- The 2026-10-09 LS-JH lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-09. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-09 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月2回目】`. | 10/02 status = Draft; 10/09 status = Published |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Earlier Cancelled lesson in same Lesson Schedule - Cancelled lesson counted

**Description:** BR-06 - Equivalence Partitioning - Lessons of all statuses are counted (dev note); Cancelled lesson is still counted.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A has lessons in Lesson Schedule LS-JH on 2026-10-02 (status Cancelled) and 2026-10-09 (status Published).
- The 2026-10-09 LS-JH lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-09. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-09 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月2回目】`. | 10/02 status = Cancelled; 10/09 status = Published |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Earlier Completed lesson in same Lesson Schedule - Completed lesson counted

**Description:** BR-06 - Equivalence Partitioning - Lessons of all statuses are counted (dev note); Completed lesson is counted.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A has lessons in Lesson Schedule LS-JH on 2026-10-02 (status Completed) and 2026-10-09 (status Published).
- The 2026-10-09 LS-JH lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-09. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-09 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月2回目】`. | 10/02 status = Completed; 10/09 status = Published |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Student removed from earlier lesson in same Lesson Schedule - Removed lesson not counted

**Description:** BR-08 - Negative - Lessons the student was removed from are excluded from X.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A was assigned to LS-JH lessons on 2026-10-02, 2026-10-09, 2026-10-16.
- Student A is removed from the 2026-10-09 lesson.
- The 2026-10-16 LS-JH lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-16. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-16 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月2回目】`. | 10/09 = student removed; counted = 10/02, 10/16 |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Earlier lesson in same Lesson Schedule deleted - Deleted lesson not counted

**Description:** BR-09 - Negative - Deleted lessons are excluded from X.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A has LS-JH lessons on 2026-10-02, 2026-10-09, 2026-10-16.
- The 2026-10-02 lesson is deleted.
- The 2026-10-16 LS-JH lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-16. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-16 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月2回目】`. | 10/02 = deleted; counted = 10/09, 10/16 |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Export again after release - Title shows per-schedule count

**Description:** BR-10 - State check - PDF is regenerated on every Export PDF click, so a lesson exported before release shows the new per-schedule count when exported again.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Before release, Student A exported the 2026-10-16 LS-JH student PDF and it showed `指導簿 【生徒用・10月7回目】` (LA-based count).
- Student A has LS-JH lessons on 2026-10-02, 2026-10-09, 2026-10-16 and 9 other October lessons in other schedules.
- The PBT-4165 change is deployed.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-16. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-16 |
| 2 | Student A clicks Export PDF again. | A newly generated student PDF opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月3回目】`. | pre-release title = 10月7回目 (must not show) |

**Severity:** major
**Priority:** high

---
---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-16. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-16 |
| 2 | Student A opens the student PDF report generated before release. | Existing PDF opens; no new PDF is generated. | output = existing student_pdf |
| 3 | Student A checks the PDF title. | PDF title still displays `指導簿 【生徒用・10月7回目】`. | pre-release title = 10月7回目 |

**Severity:** major
**Priority:** medium

---

<!-- cross-LA cases (same suite 3442) -->

### [Aver] Student App PDF - Same Lesson Schedule under two LAs - Count continues across LAs

**Description:** BR-11 - Equivalence Partitioning - Count is not split by LA (Slack case).

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A has LA-A and LA-B, both with lessons in Lesson Schedule LS-JH.
- LS-JH lessons: 2026-10-01 (LA-A), 2026-10-08 (LA-A), 2026-10-15 (LA-B).
- The 2026-10-15 lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-15. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-15 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月3回目】`. | 10/01 LA-A, 10/08 LA-A, 10/15 LA-B; must not show 10月1回目 |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Two LAs with lessons in two Lesson Schedules - Count per schedule across LAs

**Description:** BR-01 + BR-11 - Pairwise - Grouping is by schedule only, regardless of LA.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- LA-A lessons: LS-JH 2026-10-01, LS-MATH 2026-10-03.
- LA-B lessons: LS-JH 2026-10-08, LS-MATH 2026-10-10, LS-JH 2026-10-15.
- The 2026-10-15 LS-JH lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-15. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-15 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月3回目】`. | LS-JH = 10/01 (A), 10/08 (B), 10/15 (B); LS-MATH not counted |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - LA changes at month boundary in same Lesson Schedule - Count resets to 1

**Description:** BR-04 + BR-11 - Boundary Value Analysis - New month resets X even though lessons continue from another LA.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- LS-JH lessons: 2026-09-24 (LA-A), 2026-09-30 (LA-A), 2026-10-01 (LA-B).
- The 2026-10-01 lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-01. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-01 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月1回目】`. | Sep lessons on LA-A not counted in Oct |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Cancelled and Draft lessons on other LA in same Lesson Schedule - Counted

**Description:** BR-06 + BR-11 - Pairwise - All statuses counted across LAs.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- LS-JH lessons: 2026-10-01 (LA-A, Cancelled), 2026-10-08 (LA-A, Draft), 2026-10-15 (LA-B, Published).
- The 2026-10-15 lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-15. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-15 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月3回目】`. | 10/01 Cancelled, 10/08 Draft, 10/15 Published |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Student removed from lesson on other LA in same Lesson Schedule - Not counted

**Description:** BR-08 + BR-11 - Negative - Removed lesson excluded even across LAs.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- LS-JH lessons: 2026-10-01 (LA-A), 2026-10-08 (LA-A), 2026-10-15 (LA-B).
- Student A is removed from the 2026-10-01 lesson.
- The 2026-10-15 lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-15. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-15 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月2回目】`. | counted = 10/08 (A), 10/15 (B) |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Other LA lesson dated earlier in same Lesson Schedule - Ordered by date across LAs

**Description:** BR-05 + BR-11 - Data ordering - Order uses lesson date across LAs, not LA creation order.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- LA-A (created first) LS-JH lessons: 2026-10-08, 2026-10-15.
- LA-B (created later) LS-JH lesson: 2026-10-01.
- The 2026-10-08 lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-08. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-08 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月2回目】`. | order = 10/01 (B), 10/08 (A), 10/15 (A) |

**Severity:** major
**Priority:** medium

---

### [Aver] Student App PDF - Other student in same Lesson Schedule with cross-LA lessons - Count per student

**Description:** BR-07 + BR-11 - Data integrity - Other students' lessons do not affect Student A.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Student A LS-JH lessons: 2026-10-01 (LA-A), 2026-10-08 (LA-A), 2026-10-15 (LA-B).
- Student B has LS-JH lessons on 2026-10-03 and 2026-10-10 (Student A not assigned).
- The 2026-10-15 lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-15. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-15 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月3回目】`. | Student B lessons 10/03, 10/10 not counted |

**Severity:** major
**Priority:** medium

---

<!-- LA soft delete cases (link LT-113705) -->

### [Aver] Student App PDF - Other LA archived mid-month in same Lesson Schedule - Archived LA lessons not counted

**Description:** BR-11 + LA soft delete (LT-113705) - Negative - Lessons whose Student Session is archived (LA Archived_At__c set) are excluded from X (LT-90306 AC-5). Expected to be confirmed by PM.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Lesson_Custom_Settings__c.Enable_Lesson_Allocation_Archive__c = TRUE (LA soft delete, ref LT-113705 / LT-90306).
- Student A LS-JH lessons: 2026-10-01 (LA-A), 2026-10-08 (LA-A), 2026-10-15 (LA-B).
- LA-A is archived on 2026-10-10 (its SPO removed), so its Student Sessions have Is_Archived__c = TRUE.
- The 2026-10-15 lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-15. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-15 |
| 2 | Student A opens the student PDF report. | Student PDF report opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月1回目】`. | 10/01, 10/08 = archived LA-A sessions; counted = 10/15 (LA-B) |

**Severity:** major
**Priority:** high

---

### [Aver] Student App PDF - Archived LA unarchived in same Lesson Schedule - Restored lessons counted again

**Description:** BR-11 + LA soft delete (LT-113705) - State transition - After the same LA is unarchived, its restored Student Sessions are counted again.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Lesson_Custom_Settings__c.Enable_Lesson_Allocation_Archive__c = TRUE (LA soft delete, ref LT-113705 / LT-90306).
- Student A LS-JH lessons: 2026-10-01 (LA-A), 2026-10-08 (LA-A), 2026-10-15 (LA-B).
- LA-A was archived, then a living SPO is re-added so the same LA-A is unarchived (Archived_At__c cleared).
- The 2026-10-15 lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-15. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-15 |
| 2 | Student A clicks Export PDF. | A newly generated student PDF opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月3回目】`. | counted = 10/01 (A), 10/08 (A), 10/15 (B) |

**Severity:** major
**Priority:** medium

---
### [Aver] Student App PDF - Archive toggle OFF and other LA removed - Legacy hard delete lessons not counted

**Description:** BR-12 + LA soft delete AC-7 (LT-113705) - Parity - With Enable_Lesson_Allocation_Archive__c = FALSE, LA-A is hard-deleted with its Student Sessions, so its lessons are not counted.

**Preconditions:**
- Student A can log in to Learner App for the Aver tenant.
- Lesson_Custom_Settings__c.Enable_Lesson_Allocation_Archive__c = FALSE (legacy hard delete, ref LT-113705 / LT-90306 AC-7).
- Student A LS-JH lessons: 2026-10-01 (LA-A), 2026-10-08 (LA-A), 2026-10-15 (LA-B).
- LA-A's SPO is removed, so LA-A and its Student Sessions are hard-deleted.
- The 2026-10-15 lesson report is published.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student A opens Learner App and opens the published lesson report for 2026-10-15. | Published lesson report opens. | student = Student A; lesson_date = 2026-10-15 |
| 2 | Student A clicks Export PDF. | A newly generated student PDF opens. | output = student_pdf |
| 3 | Student A checks the PDF title. | PDF title displays `指導簿 【生徒用・10月1回目】`. | LA-A sessions deleted; counted = 10/15 (LA-B) |

**Severity:** major
**Priority:** medium

---
