# Test Cases: LT-113267 — Lesson Detail – Add Student popup – Student Course Status filter

> Source: `test-coverage.md` (CS-01..CS-14). Status rule follows current code (date only, logged-in user's timezone, today — not lesson date).

## Suite: Lesson Detail – Add Student Popup – Student Course Status Filter (LT-113267)

### TC-01 (PX-32681) Lesson Detail – Add Student Popup – Student Course Status Filter – First open – Active and Not Started pre-selected, Inactive not selected

**Description:** AC-01 – Component + Negative – The Add Student popup opens with Student Course Status = Active and Not Started; Inactive is not selected; the field is placed right after Type. (CS-01)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Lesson Detail page of lesson L1 | Lesson Detail page loads with the Student Sessions section | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026 |
| 2 | HQ or CM Staff clicks Add Students in the Student Sessions section | The Add Student popup opens and shows the student list |  |
| 3 | HQ or CM Staff clicks the filter (funnel) icon in the popup | The filter popover shows the field Student Course Status right after the Type field, with two chips in this order: Active × and Not Started × | default_statuses = [Active, Not Started] |
| 4 | HQ or CM Staff opens the Student Course Status option list | Options Active, Not Started, Inactive are listed; Active and Not Started are selected; Inactive is not selected | options = [Active, Not Started, Inactive] |
| 5 | HQ or CM Staff repeats steps 1–4 logged in with the other role (HQ ↔ CM) | Same result: Active and Not Started pre-selected, Inactive not selected | role_2 = CM Staff (or HQ Staff) |

**Severity:** major
**Priority:** high

---

### TC-02 (PX-32682) Lesson Detail – Add Student Popup – Default Filter – Active and Not Started LAs listed – Inactive LA hidden

**Description:** AC-02 – Equivalence Partitioning – Without opening the filter, the popup lists LAs in the Active and Not Started partitions and hides the Inactive partition. (CS-02)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student A has LA Math 2026-04-01 → 2027-03-31 (Require Allocation = true)
- At Location A: Student B has LA English 2026-12-01 → 2027-03-31 (Require Allocation = true)
- At Location A: Student C has LA Science 2026-04-01 → 2026-10-31 (Require Allocation = true)

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1 and clicks Add Students | The popup lists Student A and Student B | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026; A: start 2026-04-01 ≤ today ≤ end 2027-03-31 → Active; B: start 2026-12-01 > today → Not Started; C: end 2026-10-31 < today → Inactive |
| 2 | HQ or CM Staff looks for Student C in the list | Student C is not listed | C = Inactive → hidden by default |
| 3 | HQ or CM Staff types "Student C" in the student name search box | No row is shown — the search applies on top of the default status filter | keyword = Student C |
| 4 | HQ or CM Staff checks the Student Course Duration column of Student A and Student B | Student A shows 2026/04/01 - 2027/03/31; Student B shows 2026/12/01 - 2027/03/31 |  |

**Severity:** major
**Priority:** high

---

### TC-03 (PX-32683) Lesson Detail – Add Student Popup – Student Course Status Filter – LA Start Date today vs tomorrow – Active and Not Started split at today

**Description:** AC-02 – BVA – An LA starting today is Active and an LA starting tomorrow is Not Started; both are in the default list. (CS-03)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student D has LA Math 2026-11-26 → 2027-03-31
- At Location A: Student E has LA Math 2026-11-27 → 2027-03-31

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1 and clicks Add Students | Student D and Student E are both listed | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026; D.start = 2026-11-26; E.start = 2026-11-27 |
| 2 | HQ or CM Staff opens the filter, removes Not Started (only Active selected) and clicks Save | Only Student D is listed | D.start = today → Active; E.start = today+1 → not Active |
| 3 | HQ or CM Staff opens the filter, removes Active, selects Not Started only and clicks Save | Only Student E is listed | E.start > today → Not Started; D.start = today → not Not Started |

**Severity:** major
**Priority:** high

---

### TC-04 (PX-32684) Lesson Detail – Add Student Popup – Student Course Status Filter – LA End Date today vs yesterday – Today listed as Active, yesterday hidden as Inactive

**Description:** AC-02 – BVA + Negative – An LA ending today is still Active (listed); an LA that ended yesterday is Inactive (hidden by default). (CS-04)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student F has LA Math 2026-04-01 → 2026-11-26
- At Location A: Student G has LA Math 2026-04-01 → 2026-11-25

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1 and clicks Add Students | Student F is listed; Student G is not listed | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026; F.end = 2026-11-26 (= today → Active); G.end = 2026-11-25 (today−1 → Inactive) |
| 2 | HQ or CM Staff opens the filter, adds Inactive and clicks Save | Student F and Student G are both listed | statuses = [Active, Not Started, Inactive] |
| 3 | HQ or CM Staff opens the filter, keeps only Inactive and clicks Save | Only Student G is listed | G.end < today → Inactive; F.end = today → not Inactive |

**Severity:** major
**Priority:** high

---

### TC-05 (PX-32685) [Nichibei] Lesson Detail – Add Student Popup – Student with old Inactive LA and current Active LA – Only the Active LA row shown by default

**Description:** AC-02 – Scenario (incident MANACS-2611) – A student with an old ended enrollment-fee LA and a current LA appears only through the current LA, so staff cannot pick the old LA by mistake. (CS-05)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student H has LA #1 入学金 (enrollment fee) course 2026-04-01 → 2026-09-30, all sessions allocated
- At Location A: Student H has LA #2 regular course 2026-10-01 → 2027-03-31

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1 and clicks Add Students | Student H is listed with exactly one row: course of LA #2, duration 2026/10/01 - 2027/03/31 | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026; LA#1.end 2026-09-30 < today → Inactive (hidden); LA#2 → Active (shown) |
| 2 | HQ or CM Staff opens the filter, adds Inactive and clicks Save | Student H now has two rows: LA #1 (2026/04/01 - 2026/09/30) and LA #2 (2026/10/01 - 2027/03/31) | statuses = [Active, Not Started, Inactive] |

**Severity:** critical
**Priority:** high

---

### TC-06 (PX-32686) Lesson Detail – Add Student Popup – Student Course Status Filter – Selection changed – List matches every selected status

**Description:** AC-03 – Decision Table – Each selection of statuses lists only LAs of the selected statuses (OR). (CS-06)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student A has LA Math 2026-04-01 → 2027-03-31
- At Location A: Student B has LA English 2026-12-01 → 2027-03-31
- At Location A: Student C has LA Science 2026-04-01 → 2026-10-31

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1, clicks Add Students, opens the filter, selects only Active and clicks Save | Only Student A is listed | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026; A = Active; B = Not Started; C = Inactive |
| 2 | HQ or CM Staff selects only Not Started and clicks Save | Only Student B is listed | [Not Started] |
| 3 | HQ or CM Staff selects only Inactive and clicks Save | Only Student C is listed | [Inactive] |
| 4 | HQ or CM Staff selects Active and Inactive and clicks Save | Student A and Student C are listed; Student B is not | [Active, Inactive] |
| 5 | HQ or CM Staff selects Active, Not Started and Inactive and clicks Save | Student A, Student B and Student C are listed | [Active, Not Started, Inactive] |

**Severity:** major
**Priority:** high

---

### TC-07 (PX-32687) Lesson Detail – Add Student Popup – Student Course Status Filter – All statuses removed – LAs of every status listed

**Description:** AC-03 – Negative – The filter is not mandatory; with no status selected, no status condition is applied. (CS-07)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student A has LA Math 2026-04-01 → 2027-03-31
- At Location A: Student B has LA English 2026-12-01 → 2027-03-31
- At Location A: Student C has LA Science 2026-04-01 → 2026-10-31

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1, clicks Add Students and opens the filter | Student Course Status shows Active × and Not Started × | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026 |
| 2 | HQ or CM Staff removes both chips and clicks Save | No error is shown; Student A, Student B and Student C are listed | statuses = [] → no status condition |

**Severity:** minor
**Priority:** medium

---

### TC-08 (PX-32688) Lesson Detail – Add Student Popup – Student Course Status Filter – Combined with Course and name search – Only LAs matching all conditions listed

**Description:** AC-03 – Pairwise – Student Course Status is combined (AND) with the other filters and the student name search. (CS-08)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student A has LA Math 2026-04-01 → 2027-03-31
- At Location A: Student J has LA English 2026-04-01 → 2027-03-31
- At Location A: Student K has LA Math 2026-04-01 → 2026-10-31

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1, clicks Add Students, opens the filter, selects Course = Math and clicks Save | Only Student A is listed (Student K is Math but Inactive; Student J is not Math) | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026; Course = Math; statuses = [Active, Not Started] |
| 2 | HQ or CM Staff adds Inactive to Student Course Status and clicks Save | Student A and Student K are listed; Student J is not | Course = Math; statuses = [Active, Not Started, Inactive] |
| 3 | HQ or CM Staff types "Student K" in the name search box | Only Student K is listed | keyword = Student K |
| 4 | HQ or CM Staff removes Inactive and clicks Save | No row is shown | Student K = Inactive |

**Severity:** minor
**Priority:** medium

---

### TC-09 (PX-32689) Lesson Detail – Add Student Popup – Filter Reset – Student Course Status restored to Active and Not Started

**Description:** AC-01 (Slack confirmation: Reset restores every field to its default) – State – Reset puts Student Course Status back to Active + Not Started, not empty. (CS-09)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student A has LA Math 2026-04-01 → 2027-03-31
- At Location A: Student C has LA Science 2026-04-01 → 2026-10-31

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1, clicks Add Students, opens the filter, selects only Inactive and clicks Save | Only Student C is listed | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026 |
| 2 | HQ or CM Staff opens the filter and clicks Reset | Student Course Status shows Active × and Not Started ×; Academic Year shows AY 2026 | default after reset = [Active, Not Started] |
| 3 | HQ or CM Staff clicks Save (if the list is not already refreshed) | Student A is listed; Student C is not listed | C = Inactive |

**Severity:** minor
**Priority:** medium

---

### TC-10 (PX-32690) Lesson Detail – Add Student Popup – Popup closed and reopened – Student Course Status default re-applied

**Description:** AC-01 – State – A changed status selection is not kept after the popup is closed; reopening shows the default again. (CS-10)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student A has LA Math 2026-04-01 → 2027-03-31
- At Location A: Student C has LA Science 2026-04-01 → 2026-10-31

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1, clicks Add Students, adds Inactive to Student Course Status and clicks Save | Student A and Student C are listed | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026 |
| 2 | HQ or CM Staff closes the popup without adding a student and clicks Add Students again | The popup lists Student A only; the filter shows Active × and Not Started × | default re-applied |

**Severity:** trivial
**Priority:** low

---

### TC-11 (PX-32691) Lesson Detail – Add Student Popup – Past lesson – Student whose LA ended before today hidden by default and shown after Inactive is selected

**Description:** AC-02 / AC-03 – Scenario – Status is decided by today, not by the lesson date: for a past lesson the LA that covered the lesson date is Inactive. Expected result follows current code — PENDING PO answer Q1. (CS-11)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L2 exists at Location A on 2026-09-16 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student X has only one LA Math 2026-04-01 → 2026-09-30

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L2 and clicks Add Students | Student X is not listed | today = 2026-11-26 (JST); lesson L2 date = 2026-09-16; LA 2026-04-01 → 2026-09-30 covers the lesson date; LA.end < today → Inactive |
| 2 | HQ or CM Staff opens the filter, adds Inactive and clicks Save | Student X is listed with duration 2026/04/01 - 2026/09/30 | statuses = [Active, Not Started, Inactive] |
| 3 | HQ or CM Staff selects Student X and clicks Add | Student X is added to the Student Sessions of lesson L2 without error |  |

**Severity:** major
**Priority:** high

---

### TC-12 (PX-32692) Lesson Detail – Add Student Popup – Student added from Not Started and Inactive rows – Student Session linked to the selected LA

**Description:** AC-03 – Scenario – Adding a student from the filtered list creates the Student Session on exactly the selected LA; the allocation count of that LA increases by 1. (CS-12)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student B has LA English 2026-12-01 → 2027-03-31, Lesson Allocated = 0
- At Location A: Student H has LA #1 2026-04-01 → 2026-09-30 (Inactive) and LA #2 2026-10-01 → 2027-03-31 (Active), LA #2 Lesson Allocated = 2

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1 and clicks Add Students | Student B (LA English) and Student H (LA #2 only) are listed | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026 |
| 2 | HQ or CM Staff selects Student B and Student H and clicks Add | Student B and Student H appear in Student Sessions of lesson L1; no error toast |  |
| 3 | HQ or CM Staff opens the Student Session of Student H | The Lesson Allocation field shows LA #2 (not LA #1) | LA #1 is Inactive → not offered |
| 4 | HQ or CM Staff opens LA English of Student B and LA #2 of Student H | Lesson Allocated: Student B LA = 1; Student H LA #2 = 3 | B: 0 → 1; H LA#2: 2 → 3 |

**Severity:** critical
**Priority:** high

---

### TC-13 (PX-32693) Lesson Detail – Add Student Popup – Student Course Status Filter – Japanese language – Field and option labels in Japanese

**Description:** AC-01 – Component – With the Salesforce language set to Japanese, the new field and its options use the Japanese labels (same as Lesson Calendar). (CS-13)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- HQ or CM Staff's Salesforce Language = 日本語 (open a new browser session after switching language)

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1, clicks 生徒を追加 (Add Students) and opens the filter | The field label is 生徒コースのステータス with chips アクティブ × and 未来のコース × | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; lesson AY = AY 2026 |
| 2 | HQ or CM Staff opens the option list | Options アクティブ, 未来のコース, 過去のコース are shown; no English text is shown | Active = アクティブ; Not Started = 未来のコース; Inactive = 過去のコース |

**Severity:** minor
**Priority:** medium

---

### TC-14 (PX-32694) Lesson Detail – Add Student Popup – Student Course Status Filter – User timezone JST vs ICT – Status decided by the logged-in user's date

**Description:** AC-02 – BVA (timezone) – Today is taken in the logged-in user's timezone; between 00:00 and 02:00 JST, a JST user and an ICT user see a different status for an LA starting on the JST date. (CS-14)

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student M has LA Math with Start Date 2026-11-27 → 2027-03-31
- User 1 (HQ or CM Staff) Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- User 2 (HQ or CM Staff) Salesforce Time Zone = (GMT+07:00) Indochina Time
- Test is run at 2026-11-27 00:30 JST (= 2026-11-26 22:30 ICT)

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | User 1 opens Lesson Detail of lesson L1, clicks Add Students, keeps only Active and clicks Save | Student M is listed | today (JST) = 2026-11-27; M.start = 2026-11-27 = today → Active |
| 2 | User 2 opens Lesson Detail of lesson L1, clicks Add Students, keeps only Active and clicks Save | Student M is not listed | today (ICT) = 2026-11-26; M.start 2026-11-27 > today → Not Started |
| 3 | User 2 selects only Not Started and clicks Save | Student M is listed | Not Started for ICT user |

**Severity:** minor
**Priority:** medium

---
### TC-15 (PX-32695) [Nichibei] Lesson Detail – Add Student Popup – Old LA fully allocated but End Date not passed – Still listed as Active next to current LA (MANACS-2611)

**Description:** Incident MANACS-2611 – Scenario – The status filter uses dates only: an old 入学金 LA whose sessions are all used but whose End Date is not yet passed stays Active and is still offered next to the current LA. Expected result follows current code — PENDING PO answer Q2 (should a fully allocated LA be hidden?).

**Preconditions:**
- Academic Year AY 2026 = 2026-04-01 → 2027-03-31
- HQ or CM Staff is logged in to Salesforce and is affiliated with Location A
- HQ or CM Staff's Salesforce Time Zone = (GMT+09:00) Japan Standard Time
- Lesson L1 exists at Location A on 2026-12-03 10:00–11:00 (AY 2026), status Published, no student assigned
- At Location A: Student N has LA #1 入学金 (enrollment fee) course 2026-04-01 → 2027-03-31, Total Session Count = 2, Lesson Allocated = 2 (all sessions used)
- At Location A: Student N has LA #2 regular course 2026-08-01 → 2027-03-31, Total Session Count = 32, Lesson Allocated = 16

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Detail of lesson L1 and clicks Add Students | Student N is listed with two rows: LA #1 (入学金, 2026/04/01 - 2027/03/31, Allocation Count shows all 2 sessions allocated) and LA #2 (2026/08/01 - 2027/03/31) | today = 2026-11-26 (JST); lesson L1 date = 2026-12-03; LA#1 start ≤ today ≤ end → Active although fully allocated; LA#2 → Active |
| 2 | HQ or CM Staff opens the filter, keeps only Active and clicks Save | Both rows of Student N are still listed | status uses dates only, not remaining sessions |
| 3 | HQ or CM Staff selects the LA #2 row of Student N and clicks Add | Student N is added to lesson L1; the Student Session's Lesson Allocation = LA #2; LA #2 Lesson Allocated = 17 | 16 → 17 |

**Severity:** critical
**Priority:** high

---
