# Run 3975 — LT-108384 Nichibei Multiple Lesson Assignment (Point Consumption) — nichibei-preprod

- Qase run: https://app.qase.io/run/PX/dashboard/3975 (plan 389, env nichibei-pre-prod) — PX-32662..32675 + plan case 13261
- Org: nichibei-preprod · login-as Kim Ngan HQ Staff (005H4000001YP3uIAG) · Lesson Calendar, location オンライン (001H400000AfP7JIAV)
- Config: Use_Custom_Assign_Unassign_Student ON · Enable_Enhance_Lesson_V2 ON · Enable_Assigning_Students_To_Next_Lesson ON
- OOP StudentSessionHandlerOutSide last modified 2026-11-20 (hotfix LT-115897)

## Test data created by Claude (admin, approved by Linh 2026-11-27) — CLEAN UP AFTER RUN

| LA | Id | Student | Course | Priority | Points | Validity (JST) |
|---|---|---|---|---|---|---|
| 2009 | a1iff000000qnsfAAA | A テスト生徒 2026100501 | 授業管理用 (Require_Allocation) | – | – | 2025-04-01~2300 |
| 2010 | a1iff000000qnsgAAA | A | ■通常ポイントコース (General) | N | 500 | 2025-04-01~2300 |
| 2011 | a1iff000000qnshAAA | B Khanh Tran Student 26092401 | 授業管理用 | – | – | |
| 2012 | a1iff000000qnsiAAA | B | General | N | 8 | 2025-04-01~2300 |
| 2013 | a1iff000000qnsjAAA | C Student 26082601 Khanh Tran | 授業管理用 | – | – | |
| 2014 | a1iff000000qnskAAA | C | General | N | 2 | 2025-04-01~2026-12-14 |
| 2015 | a1iff000000qnslAAA | C | General | N | 5 | 2026-12-21~2300 |
| 2016 | a1iff000000qnsmAAA | D Student 26060902 Khanh Tran | 授業管理用 | – | – | |
| 2017 | a1iff000000qnsnAAA | D | General | Y (Priority&General) | 3 | 2025-04-01~2300 |
| 2018 | a1iff000000qnsoAAA | D | General | N | 10 | 2025-04-01~2300 |
| 2019 | a1iff000000qnspAAA | E Diem Nguyen Student 0106 | 授業管理用 | – | – | |
| 2020 | a1iff000000qnsqAAA | E | プライベートレッスン (Special) | Y (Special&Priority) | 2 | 2025-04-01~2300 |
| 2021 | a1iff000000qnsrAAA | E | General | Y (Priority&General) | 2 | 2025-04-01~2300 |
| 2022 | a1iff000000qnssAAA | E | プライベートレッスン (Special) | N | 2 | 2025-04-01~2300 |
| 2023 | a1iff000000qnstAAA | E | General | N | 10 | 2025-04-01~2300 |
| 2024 | a1iff000000qnsuAAA | E | General | N | 5 | 2024-01-01~2300 |

(Test1 LAs 1991/1992 created then deleted — student not at オンライン.)

Student Sessions / Lesson_Consume_Point__c created by the run: listed per case below.

## Results

### Data-setup note
- Test point LAs need a Student Package Order: OOP `LessonAllocationOutsideHandler.beforeUpdate` recomputes Purchased_Slot_Number from SPOs (by Student_Course_ID) on every update → without SPO, Purchased became 0 after the first charge (LA 1994: 500 → 0, Remaining −8). Fixed by SPOs R3975-SPO-<LA name> (11 SPOs a3Jff0000002Z9l..Z9v) + LA Student_Product_ID = R3975-<LA name>. Test-data artifact, not a product bug.
- Duplicate LA set 2009–2024 (script ran twice) deleted; set used = 1993–2008 (same layout: A 1993 Req / 1994 G500; B 1995/1996 G8; C 1997/1998 G2→12-14 / 1999 G5 from 12-21; D 2000/2001 PG3/2002 G10; E 2003/2004 SP2/2005 PG2/2006 S2/2007 G10/2008 G5 start 2024-01-01).
- Calendar filter: Draft status must be ticked (most test lessons are Draft).

### PX-32662 — PASS (data) · toast not captured
- A (テスト生徒 2026100501), Only this lesson: CM General 12/01 10:01 (a1wff000000XxgIAAS, cost 1) + プライベートレッスン 12/04 17:30 (a1wIn000000FVKjIAO, cost 7).
- Sessions a3Mff000000452j / 452k on LA 1993; consume points 1 + 7 from LA 1994 (2 records). LA 1994 Consumed 8 → Remaining 492 (after SPO fix).

### PX-32663 — PASS
- A, chain a1uff00000113phAAA (custom new UI, No Teacher, until 12/31), selected 12/08 (code 45) → This and the following lessons.
- Toast: "You have assigned students to lesson successfully. Changes will be applied shortly".
- Assigned 11 lessons 12/08..12/31 (not 12/07), 1 point each; LA 1994 Consumed 8 → 19, Remaining 481.

### PX-32664 — data PASS · ❓ confirm popup (ask Linh before posting)
- A, chain a1uH4000000QwH9IAK (ngan cs syllabus, last lesson 2027-04-28), selected 2027-04-21 → Apply to Next 3.
- On Save a **Confirm** dialog appears: "There are fewer remaining lessons than the number you selected. Do you want to assign the student to all remaining lessons instead?" (Cancel / Confirm). Case + PRD Ac 01.3 / BR-10: "no message after assignment (static hint in the pop-up only)". Popup is BEFORE assignment → likely core Next-X behaviour (LT-92191), not a post-assignment message → needs Linh/PO call.
- After Confirm: success toast "You have assigned students to lesson successfully. Changes will be applied shortly"; assigned 04/21 + 04/28 only, 1 point each; LA 1994 Consumed 19 → 21, Remaining 479.

### PX-32665 — PASS
- B (Khanh Tran Student 26092401, LA 1996 General 8). Selected (Only this): 12/04 15:30 プライベート FVRD (7) → 12/04 18:15 プライベート FVMG (7) → 12/07 10:01 CM General phAAA (1) (selection across two weeks works).
- Toast success. Assigned FVRD + 12/07; **FVMG skipped** (1 point left < 7); LA 1996 Consumed 8, Remaining 0. Note: lessons are processed by start time (selection order = time order here).

### PX-32667 — PASS (assign + refund) · observation
- D (Student 26060902 Khanh Tran): LA 2001 Priority&General 3, LA 2002 General 10. Lesson 12/04 19:00 プライベート FVNn (cost 7), Only this.
- Consume rows: 2001 → 3, 2002 → 4 (2 rows, same session a3Mff000000459B). LA 2001 Remaining 0, 2002 Remaining 6.
- Remove via UI (✕ → Update → Only this Lesson → Save): toast "You have removed student successfully."; session deleted; LA 2001 back to 3, 2002 back to 10 (each source refunded exactly).
- Observation: the 2 Lesson_Consume_Point rows stay with Student_Session = null after refund (not deleted). Ask dev if intended (audit) — not a fail.

### PX-32668 — PASS
- E (Diem Nguyen Student 0106): 2004 Special&Priority (プライベート) 2, 2005 Priority&General 2, 2006 Special (プライベート) 2, 2007 General 10 (start 2025-04-01), 2008 General 5 (start 2024-01-01). Lesson 12/11 15:30 プライベート FVRE (cost 7), Only this.
- Consume rows: 2004 2 · 2005 2 · 2006 2 · 2008 1 → all priority LAs used before General; General part taken from 2008 (earlier start, fewer remaining); 2007 untouched.

### PX-32669 — ❌ FAIL (bug candidate, not created yet)
- D: 2001 Priority&General 3 (start 2025-04-01), 2002 General 10 (start 2025-04-01), **2039 General 3 (start 2026-11-01, created for this case + SPO R3975-SPO-D3)**. Lesson 12/11 19:00 プライベート FVNo (cost 7), Only this.
- Expected (PRD Ac 01.5 / BR-15: same point type → earlier start_date first): 2001 3 → 2002 4; 2039 untouched.
- Actual: 2001 3 → **2039 3** → 2002 1 (LA with later start used before the earlier one).
- Root cause (code, nichibei-preprod StudentSessionHandlerOutSide.LessonAllocationComparator): End_Date_Time → Remaining_Points (fewer first) → CreatedDate; no Start_Date step (= spec finding F-06). No existing Jira bug.

### PX-32670 — ❌ FAIL (= open PO question from 2026-11-16, capacity not enforced)
- Lesson 12/11 17:30 プライベート FVKk, capacity 1 (0/1). Students ticked: A first, then E. Only this.
- Expected: earlier-selected student (A) takes the seat; E not assigned, not charged.
- Actual: toast success; **both** A and E assigned (2/1), both charged 7 (A LA 1994 +7; E 2008 4 + 2007 3). No capacity alert.

### PX-32671 — PASS
- E, chain a1uff00000113ePAAQ (custom new UI, teacher E2E): selected 12/21 and 12/24 → This and the following lessons.
- Assigned 12/21, 12/22, 12/24, 12/28, 12/29, 12/31 — exactly 1 session + 1 consume row (1 point) per lesson; E 2007 Consumed 3 → 9.

### PX-32672 — PASS
- A already in 12/01 (XxgI, from 32662). Selected 12/01 + 12/03 (XxgJ), Only this.
- 12/01: still 1 session + 1 consume row (no 2nd charge); 12/03: assigned, 1 point. LA 1994 Consumed 28 → 29.

### PX-32666 — PASS
- C (Student 26082601 Khanh Tran): 1998 General 2 (to 12-14), 1999 General 5 (from 12-21). Chain a1uH4000000QwH9IAK (ngan cs syllabus, weekly Wed) from 12/02 → This and the following.
- Assigned 12/02, 12/09 (1998) · 12/16 skipped (no active LA) · 12/23, 12/30, 01/06, 01/13, 01/20 (1999) · later lessons skipped. 7 sessions; both LAs Remaining 0.

### PX-32675 — PASS
- Student B ticked, 10 lesson cards selected (week 12/14) → 11th card click: warning toast "Alert — You can only select up to 10 lessons at a time"; Selected Lesson stays 10; not assigned.

### Not run
- PX-32673 (Course Category point changed after assignment) — needs editing a shared Course Category (master data) → waiting Linh's OK.
- PX-32674 (lesson course without Course Category) — no such lesson at オンライン; needs a lesson created on a course without category → waiting Linh's OK.
- PX-13261 (plan auto-added) — not part of this epic.

## Summary (14 cases)
- PASS 9: 32662*, 32663, 32665, 32666, 32667, 32668, 32671, 32672, 32675 (*toast not captured)
- FAIL 2: 32669 (tie-break start_date, F-06), 32670 (capacity not enforced)
- Confirm 1: 32664 (data OK, pre-assign "fewer remaining lessons" confirm popup vs BR-10)
- Not run 2: 32673, 32674
- Toast text on every async assign: "You have assigned students to lesson successfully. Changes will be applied shortly" (cases say "Assign student to lesson successfully!").
