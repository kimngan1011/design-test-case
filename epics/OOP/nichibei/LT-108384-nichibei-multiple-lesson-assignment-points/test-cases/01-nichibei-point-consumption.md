# Test Cases: LT-108384 — [Nichibei] Multiple Lesson Assignment with Point Consumption

## Suite: [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Point Consumption

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – One student, two one-time lessons, enough points – Assigned to both and points taken per lesson

**Qase:** PX-32662 (suite 3937)

**Description:** Ac 01.3 / 01.4 / BR-06, BR-12, BR-26 — Equivalence Partitioning — Happy path: each lesson consumes its own Course Category cost.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S01 has one General Lesson Allocation LA-G1 (2026-11-01 to 2027-03-31, Purchased 10, Remaining 10).
- One-time lessons L1 (NB-ENG, 2026-12-02 10:00) and L2 (NB-MATH, 2026-12-03 10:00) at the student's location.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L1 then L2, selects student NB-S01 and clicks Assign. | The toast Assign student to lesson successfully! is shown. | today = 2026-11-16 |
| 2 | HQ or CM Staff opens L1 and L2. | NB-S01 is assigned to both lessons. |  |
| 3 | HQ or CM Staff opens LA-G1. | Consumed Points = 5 and Remaining Points = 5; the student's Total Remaining Points = 5. | cost L1 = 2 (Regular) + L2 = 3 (Advanced) = 5 |

**Severity:** critical
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Recurring lesson with This and the following lessons – All remaining lessons assigned and charged

**Qase:** PX-32663 (suite 3937)

**Description:** Ac 01.3 / BR-08 — State Transition — Target lessons = all remaining lessons of the chain from the selected one.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S02 has General LA-G2 (2026-11-01 to 2027-03-31, Remaining 20).
- Weekly recurring NB-ENG lesson chain on 2026-12-01, 12-08, 12-15, 12-22, 12-29 (10:00).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects the 2026-12-08 lesson, selects NB-S02, clicks Assign and chooses This and the following lessons. | The success toast is shown. | selected = 12/08 |
| 2 | HQ or CM Staff opens the 5 lessons. | NB-S02 is assigned to 12/08, 12/15, 12/22 and 12/29 only (not 12/01). | 4 lessons |
| 3 | HQ or CM Staff opens LA-G2. | Remaining Points = 12. | 20 − 4 × 2 = 12 |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Apply to Next X Lessons with fewer remaining lessons than X – Only remaining lessons assigned, no extra message

**Qase:** PX-32664 (suite 3937)

**Description:** Ac 01.3 / BR-09, BR-10 — BVA — remaining < X assigns only remaining lessons and shows no extra message.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Enable Assigning Students To Next Lesson is ON.
- Student NB-S03 has General LA-G3 (Remaining 20).
- Weekly recurring NB-ENG chain on 2026-12-01, 12-08, 12-15 (10:00).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects the 12/08 lesson, selects NB-S03, clicks Assign, chooses Apply to Next X Lessons with X = 3. | Only the success toast is shown (no message about fewer lessons). | X = 3; remaining from 12/08 = 2 |
| 2 | HQ or CM Staff opens the chain lessons. | NB-S03 is assigned to 12/08 and 12/15. |  |
| 3 | HQ or CM Staff opens LA-G3. | Remaining Points = 16. | 20 − 2 × 2 |

**Severity:** minor
**Priority:** medium

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Not enough points for the second selected lesson – Lesson skipped and the next selected lesson still assigned

**Qase:** PX-32665 (suite 3937)

**Description:** Ac 01.6 / BR-04, BR-17, BR-18 — Decision Table — Skip and continue between selected lessons, in selection order.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S04 has General LA-G4 (Remaining 4).
- One-time lessons L3 (NB-ENG, 2026-12-10), L4 (NB-MATH, 2026-12-04), L5 (NB-ENG, 2026-12-11).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L3, then L4, then L5, selects NB-S04 and clicks Assign. | The success toast is shown. | selection order L3 → L4 → L5 (not date order) |
| 2 | HQ or CM Staff opens L3, L4 and L5. | NB-S04 is assigned to L3 and L5; NB-S04 is not in L4. | L3: 4−2=2; L4 needs 3 > 2 → skip; L5: 2−2=0 |
| 3 | HQ or CM Staff opens LA-G4. | Remaining Points = 0; no points were taken for L4. |  |

**Severity:** critical
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Points run out inside a recurring chain and a later allocation starts – Gap lesson skipped, later lesson assigned

**Qase:** PX-32666 (suite 3937)

**Description:** Ac 01.6 / BR-13, BR-19 — State Transition — Inside a chain the walk continues after a skip; eligibility is checked per lesson date.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S05 has General LA-A (2026-11-01 to 2026-12-07, Remaining 2) and General LA-B (2026-12-14 to 2027-03-31, Remaining 2).
- Weekly NB-ENG chain on 2026-12-01, 12-08, 12-15 (10:00).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects the 12/01 lesson, selects NB-S05, clicks Assign and chooses This and the following lessons. | The success toast is shown. |  |
| 2 | HQ or CM Staff opens the 3 lessons. | NB-S05 is assigned to 12/01 and 12/15, not to 12/08. | 12/08: no active LA with points → skip |
| 3 | HQ or CM Staff opens LA-A and LA-B. | LA-A Remaining = 0 and LA-B Remaining = 0. |  |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – One lesson costs more than the top-priority allocation holds – Funded by two allocations and refunded to each on removal

**Qase:** PX-32667 (suite 3937)

**Description:** Ac 01.5 / 01.11 / BR-16, BR-28 — CRUD — Multi-LA funding and exact refund per source LA.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S06 has Priority & General LA-P (Remaining 2) and Special LA-S on course NB-MATH (Remaining 5).
- One-time lesson L6 (NB-MATH, cost 3) on 2026-12-05 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L6, selects NB-S06 and clicks Assign. | The success toast is shown. |  |
| 2 | HQ or CM Staff opens LA-P and LA-S. | LA-P Remaining = 0 and LA-S Remaining = 4. | 2 from LA-P (priority) + 1 from LA-S |
| 3 | HQ or CM Staff removes NB-S06 from L6. | NB-S06 is removed from L6. |  |
| 4 | HQ or CM Staff opens LA-P and LA-S. | LA-P Remaining = 2 and LA-S Remaining = 5. | refund 2 → LA-P, 1 → LA-S |

**Severity:** critical
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Total eligible points lower than the lesson cost – Lesson not partly funded and error shown

**Qase:** PX-32283 (suite 3937, run 3941)

**Description:** Ac 01.5 / 03.1 / BR-17, BR-34 — Negative — Nothing is taken when the combined total cannot cover the cost.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S07 has General LA-G7a (Remaining 1) and General LA-G7b (Remaining 1).
- One-time lesson L7 (NB-MATH, cost 3) on 2026-12-05 13:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L7, selects NB-S07 and clicks Assign. | The error There is no available course/points to be assigned for selected students is shown. | total 2 < cost 3 |
| 2 | HQ or CM Staff opens L7, LA-G7a and LA-G7b. | NB-S07 is not in L7; both LAs still have Remaining 1. |  |

**Severity:** critical
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Several eligible allocations of different point types – Points taken in priority order

**Qase:** PX-32668 (suite 3937)

**Description:** Ac 01.5 / BR-14 — Decision Table — Special&Priority → Priority&General → Special (course match) → General.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S08 has LA-SP Special & Priority on NB-ENG (Remaining 2), LA-PG Priority & General (Remaining 2), LA-SC Special on NB-ENG (Remaining 2), LA-GN General (Remaining 2).
- One-time NB-ENG lessons L8a (2026-12-02 10:00), L8b (12-03 10:00), L8c (12-04 10:00), L8d (12-05 10:00).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L8a, L8b, L8c, L8d in that order, selects NB-S08 and clicks Assign. | The success toast is shown. | cost 2 each |
| 2 | HQ or CM Staff opens the consume records of each lesson. | L8a uses LA-SP, L8b uses LA-PG, L8c uses LA-SC, L8d uses LA-GN. |  |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Two General allocations with different start dates – Allocation with the earlier start date used first

**Qase:** PX-32669 (suite 3937)

**Description:** Ac 01.5 / BR-15 — Decision Table — Tie-break start_date → end_date → fewer remaining → created. Note: preprod code has no start_date step (spec notes).

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S09 has General LA-E1 (2026-11-01 to 2027-03-31, Remaining 4, created first) and General LA-E2 (2026-10-01 to 2027-03-31, Remaining 6, created second).
- One-time NB-ENG lesson L9 on 2026-12-02 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L9, selects NB-S09 and clicks Assign. | The success toast is shown. |  |
| 2 | HQ or CM Staff opens LA-E1 and LA-E2. | LA-E2 Remaining = 4; LA-E1 Remaining = 4 (unchanged). | same end date; LA-E2 start 10/01 < LA-E1 start 11/01 |

**Severity:** minor
**Priority:** medium

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Two students, one without points – Student with points assigned and the other skipped

**Qase:** PX-32284 (suite 3937, run 3941)

**Description:** Ac 01.7 / BR-20, BR-33 — Decision Table — Students are independent; partial success shows the success toast.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S10 has General LA (Remaining 10); Student NB-S11 has General LA (Remaining 0).
- One-time NB-ENG lessons L10 (2026-12-02) and L11 (2026-12-03).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L10 and L11, selects NB-S10 and NB-S11 and clicks Assign. | The success toast is shown. |  |
| 2 | HQ or CM Staff opens L10 and L11. | NB-S10 is assigned to both; NB-S11 is assigned to neither. |  |
| 3 | HQ or CM Staff opens the LAs. | NB-S10 Remaining = 6; NB-S11 Remaining = 0. |  |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Japanese language – No student can be assigned – Japanese error message shown

**Qase:** PX-32285 (suite 3937, run 3941)

**Description:** Ac 03.1 / BR-34 — Equivalence Partitioning — JP error text.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and has language Japanese and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S11 has General LA (Remaining 0).
- One-time NB-ENG lesson L12 on 2026-12-02.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L12, selects NB-S11 and clicks Assign. | The error 選択された生徒には授業登録に必要なポイントまたはコースがありません。 is shown. | language = ja |

**Severity:** minor
**Priority:** medium

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Lesson with one seat left and two students – Earlier-selected student takes the seat, the other is not charged

**Qase:** PX-32670 (suite 3937)

**Description:** Ac 01.1 / BR-02, BR-03 — Scenario — Students processed in selection order against capacity.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- One-time NB-ENG lesson L13 on 2026-12-06 with capacity 1 and no student.
- Students NB-S12 and NB-S13 each have General LA (Remaining 10).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L13, selects NB-S13 first then NB-S12 and clicks Assign. | The success toast is shown. | selection order S13 → S12 |
| 2 | HQ or CM Staff opens L13 and both LAs. | Only NB-S13 is in L13; NB-S13 Remaining = 8; NB-S12 Remaining = 10. |  |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Overlapping selection of the same recurring chain – Student assigned and charged once per lesson

**Qase:** PX-32671 (suite 3937)

**Description:** Ac 01.8 / BR-21, BR-22 — Negative — No double assignment or double charge on overlapping ranges.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S14 has General LA (Remaining 20).
- Weekly NB-ENG chain on 2026-12-01, 12-08, 12-15.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects the 12/01 and the 12/08 lesson of the same chain, selects NB-S14, clicks Assign and chooses This and the following lessons. | The success toast is shown. | ranges 12/01–12/15 and 12/08–12/15 overlap |
| 2 | HQ or CM Staff opens the 3 lessons. | NB-S14 appears once in each lesson. |  |
| 3 | HQ or CM Staff opens the LA. | Remaining Points = 14. | 3 lessons × 2 = 6 |

**Severity:** critical
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Student already in one of the selected lessons – No second session and no second charge

**Qase:** PX-32672 (suite 3937)

**Description:** Ac 01.8 / BR-21, BR-22 — Negative — Already-assigned lesson is skipped without charge.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S15 is already assigned to one-time NB-ENG lesson L14 (2026-12-02); General LA Remaining 8.
- One-time NB-ENG lesson L15 on 2026-12-03.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L14 and L15, selects NB-S15 and clicks Assign. | The success toast is shown. |  |
| 2 | HQ or CM Staff opens L14, L15 and the LA. | NB-S15 appears once in L14 and once in L15; Remaining Points = 6. | only L15 charged |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Students and a teacher selected, all students without points – Teacher assigned without points

**Qase:** PX-32286 (suite 3937, run 3941)

**Description:** Ac 02.1 / BR-31, BR-32 — Decision Table — Teacher assignment does not depend on student results and consumes no points.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S16 has General LA (Remaining 0).
- Teacher NB-T01 is free on 2026-12-02 10:00.
- One-time NB-ENG lesson L16 on 2026-12-02 10:00 with no teacher.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L16, selects NB-S16 and teacher NB-T01 and clicks Assign. | The student error toast and the teacher success toast are shown (order per spec Q15). |  |
| 2 | HQ or CM Staff opens L16. | NB-T01 is assigned; NB-S16 is not. |  |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Course Category point changed after assignment – Removal refunds the original points

**Qase:** PX-32673 (suite 3937)

**Description:** Ac 01.11 / BR-29 — State Transition — Refund uses the value consumed at assignment time.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Student NB-S17 was assigned to NB-ENG lesson L17 (2026-12-02) when Regular cost 2; LA Remaining 8.
- HQ or CM Staff then changed Course Category Regular Point Consumption to 4.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff removes NB-S17 from L17. | NB-S17 is removed. |  |
| 2 | HQ or CM Staff opens the LA. | Remaining Points = 10. | refund 2 (original), not 4 |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Lesson course without Course Category – That lesson skipped and the other lesson assigned

**Qase:** PX-32674 (suite 3937)

**Description:** Ac 01.9 / BR-25 — Negative — Cost cannot be found → skip with no balance touched.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- Course Master NB-ENG belongs to Course Category Regular (Point Consumption = 2); Course Master NB-MATH belongs to Course Category Advanced (Point Consumption = 3).
- Course Master NB-NOCAT has no Course Category.
- Student NB-S18 has General LA (Remaining 10).
- One-time lessons L18 (NB-NOCAT, 2026-12-02) and L19 (NB-ENG, 2026-12-03).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects L18 and L19, selects NB-S18 and clicks Assign. | The success toast is shown. |  |
| 2 | HQ or CM Staff opens L18, L19 and the LA. | NB-S18 is in L19 only; Remaining Points = 8. |  |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Calendar – Assign to Multiple Lessons – Eleventh lesson selected – Selection blocked at 10 lessons

**Qase:** PX-32675 (suite 3937)

**Description:** Scope / BR-36 — BVA — Max 10 lessons per action.

**Preconditions:**
- HQ or CM Staff is logged in to the Nichibei Salesforce org (nichibei-preprod) and opens the Lesson Calendar in multiple-lesson select mode.
- Use Custom Assign Unassign Student is ON (Nichibei point consumption).
- At least 11 lessons exist in the visible week at the location.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff selects 10 lessons. | 10 lessons are selected and Assign is enabled. | count = 10 |
| 2 | HQ or CM Staff tries to select an 11th lesson. | The 11th lesson cannot be selected (or a limit message is shown). | count = 11 |

**Severity:** minor
**Priority:** medium

---
