# LT-108384 — [Nichibei] Support Multiple Lesson Assignment (points) — execution (in progress)

- Date: 2026-11-16 · Org: nichibei--qa (alias nichibei-qa, admin) · UI as Kim Ngan Staff (login-as) · yokohama校 · Enhance Lesson V2 ON (turned on by Linh)
- OOP: StudentSessionHandlerOutSide.assignStudentsToLessons present on QA (NOT on nichibei-preprod as of 2026-11-16).
- Key rule found: points are consumed only from LAs with Require_Allocation = FALSE (LessonAllocationOutSideHandler.getLessonAllocationByStudentId); Calendar student list shows LAs with Require_Allocation = TRUE → a student needs both (e.g. Kim Ngan Student 03 26000002). Student 05 (26000004) has only point LAs → cannot be selected on Calendar.
- Course point cost: 英検準1級 / TOEIC → グループレッスン(資格) 1 pt; 基礎文法 → グループレッスン(ベーシック) 3 pt. All tested course masters are Set_As_General = true.

| # | Scenario | Result |
|---|---|---|
| UI-1 | Calendar: tick Student 03 → click 2 lesson cards (extend 200301 TOEIC, lesson 170601 英検準1級) → "Selected Lesson: 2", "Assign to lesson (2)" → recurring popup "Only this Lesson" → Save | ✅ toast "You have assigned students to lesson successfully. Changes will be applied shortly"; LA 6620 (Priority & General) 22→20, one Lesson_Consume_Point per lesson (1 pt each). Note: PRD message "Assign student to lesson successfully!" differs |
| T1 (API) | Student 05: 2 lessons (1 pt + 3 pt) | ✅ both funded from Priority & General LA 6648 (before plain General 6650) — BR-14 |
| T2 (API) | Re-assign same lessons | ✅ skipped ALREADY_ASSIGNED, no extra charge — BR-21/22 |
| T3 (API) | Remove student from 3-pt lesson only | ✅ async (~1 min): session deleted, LA 6648 refunded 3 (consumed 13→10), other lesson untouched — BR-28/30. ⚠️ Lesson_Consume_Point record kept with Student_Session = null (ask dev: intended history?) |
| T4 (API) | Lesson without Course Category | ✅ skipped NO_COURSE_CATEGORY, no charge — BR-25 |
| T5 (API) | Student 04 (only Require=true LAs) | NO_ACTIVE_ALLOCATION for all lessons (expected: no point LAs) |
| UI-2 | Student Nichi 02 (point LA 6659 = 32 pts) · lesson 170601 chain (1 pt) · **Apply to Next 34** | ✅ 32 sessions (2026-11-17 → 12-18), 32 consume records × 1 pt, LA 6659 32→0; lessons 33–34 not assigned, nothing partially charged — BR-09/17/19 |
| UI-3 | Same student with 0 points · extend 200301 · Only this Lesson | ✅ nothing assigned / charged · ❌ toast still "You have assigned students to lesson successfully. Changes will be applied shortly" (PRD Ac 03.1: error "There is no available course/points…") → **bug LT-115897** |
| UI-4 | 2 students (Nichi 03 ticked first, Nichi 04 second) · lesson 170601 2026/11/18 with 1 seat left (cap 2) · Only this Lesson | ⚠️ BOTH assigned and charged 1 pt each → lesson 3/2 (over capacity), no alert. OOP has no capacity check. PRD BR-03 "earlier-selected student takes the seat, later skipped, no points" is marked CONFIRM; Ac 02.4 over-assignment alert "unchanged" → question for PO/dev (not filed) |
| UI-5 | Remove Nichi 04 from that lesson via lesson detail ✕ → Update → Only this Lesson → Save | ✅ toast "You have removed student successfully."; LA 6682 refunded 1 immediately (20→19) — BR-28/30 |
| UI-6 | Student Nichi 05 (35 pts) · lesson 170601 from 2026/11/19 · **This and the following lessons** (~350 lessons, batch) | ✅ 35 sessions (11/19 → 12/23), LA 6679 35→0, rest skipped, no partial — BR-08/19 |
| UI-7 | Student Nichi 01 + teacher Kim Ngan Staff (list switched to Teacher) · extend 200301 2026/11/19 · Only this Lesson | ✅ student session 02:02:41 then teacher 02:02:46 (students before teacher, BR-01); student charged 1 pt (LA 6690 14→15), teacher no points (BR-31); 2 toasts (students, teachers) |
| Code note | BR-04 "process lessons in selection order" | ⚠️ code sorts selected lessons by Start_Date_Time (not selection order) — PRD BR-04 marked CONFIRM; ask PO/dev |

Questions (Linh will ask later):
1. Points are consumed only from LAs with Require_Allocation = FALSE, while the Calendar student list shows only Require_Allocation = TRUE LAs → a point-only student (e.g. 26000004) cannot be selected on Calendar. Intended?
2. BR-04 selection order vs code date order — PRD status CONFIRM (question, not a bug yet).
3. Orphan Lesson_Consume_Point after removal (Student_Session = null) — pre-existing since 2025-11 (~1,366 records), not introduced by this epic.

4. Capacity not enforced in multi-assign (UI-4) — BR-03 vs Ac 02.4.

Not yet run: insufficient points + partial-funding guard (needs a student with low point LAs + a Require=true LA), multi-LA funding of one lesson, This and the following / Next X, two students + capacity, teacher + students, JP message, removal via UI.
Test data: Nichi 03 + Nichi 04 on lesson 11/18 (Nichi 04 removed again), Nichi 04 on 11/16, Nichi 05 on chain 170601 11/19–12/23 (LA 6679 = 0). Student Nichi 02 assigned to 32 lessons of chain 170601 (11/17–12/18), LA 6659 now 0 points. Student 05 still assigned to lesson 170601 a1wBC000000kXrLYAU (11/17); Student 03 assigned to lesson 170601 (11/16 17:00) + extend 200301 (11/17).
