---
ticket_id: LT-108384
ticket_url: https://manabie.atlassian.net/browse/LT-108384
title: "[Nichibei] Multiple Lesson Assignment with Point Consumption (SF Lesson Calendar)"
module: scheduling
bucket: OOP/nichibei
status: Ready for QA
internal_uat_date: 2026-11-16
production_release_date: 2026-11-30
last_updated: 2026-11-13
---

# LT-108384: [Nichibei] Multiple Lesson Assignment with Point Consumption (SF Lesson Calendar)

## Summary

In multi-lesson select mode on the SF Lesson Calendar, staff assign several students (and teachers) to up to 10 lessons in one action, using Only this / This and following / Apply to Next X. For **Nichibei**, every assigned (student, lesson) takes points from the student's point LAs: cost per lesson from Course Category, priority Special&Priority → Priority&General → Special → General, several LAs may fund one lesson, a lesson is never partly funded, unfundable lessons are skipped and processing continues, and removal refunds each source LA. Teachers consume no points.

**Test scope = two tracks** (QA PIC decision, 2026-11-13):

| Track | Tenants | Route (code) | Counting model |
|---|---|---|---|
| **A — Point consumption** | Nichibei | `Use_Custom_Assign_Unassign_Student__c` = ON → `LessonMiddlewareHandler.lwcBulkAssignStudentsToLessonsOOP` → OOP `StudentSessionHandlerOutSide.assignStudentsToLessons` | Points: LA Consumed / Remaining / Total Remaining + `Lesson_Consume_Point__c` per (session, LA) |
| **B — Session count (regression)** | Other tenants (Renseikai and others, core LT-90473 / PBT-2048) | flag OFF → `StudentSessionsHandler.bulkAssignStudentsToLessons` | Student Sessions: LA assigned count / Over Assigned status, no point records |

Track B is in scope because LT-108386 changed the shared LWC (`splitViewRightManaCalendarMultipleAssign`) and the scope query (`LessonRepo.findLessonScopeForAssigningByLessonIds`, `lessonCount`).

> ⚠️ **Blocker re-checked 2026-11-15:** still no `assignStudentsToLessons` in StudentSessionHandlerOutSide on nichibei-preprod (last deploy 2026-10-27; no unmanaged class deployed since 2026-11-13). Test cases drafted in `test-cases/` (23).
>
> ⚠️ **Blocker (2026-11-13):** the OOP method `assignStudentsToLessons` is not present on nichibei-preprod (the class only handles `assignStudentToLesson` / `unassignStudentToLesson` / `assignStudentToLessonV2`). See Q1.

**Sources:** Confluence 2791538751 (PRD v4), 2791342128 (Business Rules BR-01..14), 1303183374 (base Point Consumption), 2142994434 (Apply to Next X). Jira PBT-2355, LT-108385/108386, LT-90473, LT-92191 and the related bugs. Figma PQ0TNO `9283:43165`, MX4Kun `7051:269`. Code: erp-salesforce `origin/develop` db2764f565 and nichibei-preprod OOP classes.

---

## Acceptance Criteria


### US 01 — Assign students to multiple lessons with point consumption

- Ac 01.1 [CONFIRM] Students processed first (in selection order, each student to all selected lessons before next), then teachers. Order matters for capacity.
- Ac 01.2 [CONFIRM] Selected lessons processed in selection order (not date order); inside one recurring selection, target lessons by start date-time.
- Ac 01.3 [IMPLEMENTED] Target lessons: one-time → that lesson; Only this → that lesson; This and following → all remaining in chain; Next X → min(X, remaining). Fewer than X → no message after assignment (static hint in pop-up). Same option/X for every selected lesson, each own remaining count.
- Ac 01.4 [IMPLEMENTED] Cost per lesson = Course Master → Course Category → Point Consumption; no batch total; different selected lessons may differ.
- Ac 01.5 [IMPLEMENTED] Eligible LA: active on lesson date, remaining > 0, course rule allows (Special only own course). Priority: Special&Priority → Priority&General → Special → General; tie-break start_date → end_date → fewer remaining → created_at. One lesson may be funded by several LAs; sufficiency on total; never partly funded.
- Ac 01.6 [IMPLEMENTED] Skip and continue: unfundable lesson skipped with no points taken; continue between selected lessons and inside a chain.
- Ac 01.7 [IMPLEMENTED] Each student independent; error message only if no student assigned to anything.
- Ac 01.8 [CONFIRM] No double assignment and no double charge on overlapping ranges / already-assigned; same-date different records assigned independently.
- Ac 01.9 [CONFIRM] Validation order: non-point validations → course category → sufficient points → assign + take points; failure at 1–2 leaves balances untouched.
- Ac 01.10 [IMPLEMENTED] Existing failure cases (Ac 03.6/03.7) and over-assignment alert (Ac 02.4) unchanged.
- Ac 01.11 [IMPLEMENTED] Removal refunds exact points taken, to each source LA; original value if category point changed; removing one lesson refunds only that lesson.

### US 02 — Assign teachers in the same action

- Ac 02.1 [IMPLEMENTED] Teachers consume no points; existing validations (working hours, clash, permissions); independent of student result.

### US 03 — See what was assigned and what was skipped

- Ac 03.1 [IMPLEMENTED] ≥1 assignment succeeded → 'Assign student to lesson successfully!' (授業に生徒を配置しました); none → 'There is no available course/points to be assigned for selected students' (選択された生徒には授業登録に必要なポイントまたはコースがありません。); fewer than X → no extra message.
- Ac 03.2 [NEW — PROPOSED, open question] Partial-result summary + per-student skipped lessons with reason (insufficient points, no active LA for date, no LA matches course, already assigned, capacity, location, enrollment status, clash).

### Scope

- **In:** SF > Lesson Calendar multi-lesson select mode; max 10 lessons per action; one-time, recurring, mixed; Only this / This and following / Apply to Next X; multiple students (points per student); multiple teachers (no points)
- **Out:** Reallocated students (excluded from multi-select, LT-90473); Removing students from multiple lessons in one action; Reallocation with point consumption; Trial Lesson Allocation; BO

### Feature Configuration (sources disagree — see Q8)

- **prd:** Partner config — Nichibei only; multi-select gated by Enable_Enhance_Lesson_V2__c; non-point clients unchanged
- **release_note:** No config (OOP improvement only). Uses the same flag as Multiple Lesson Assignment in core.
- **code:** OOP route gated by Lesson_Custom_Settings__c.Use_Custom_Assign_Unassign_Student__c; Apply-to-Next-X gated by Enable_Assigning_Students_To_Next_Lesson__c

---

## Business Rules (Extracted)

| # | AC | Business Rule | Condition | Status | Platform |
|---|---|---|---|---|---|
| BR-01 | Ac 01.1 | All selected students are processed before any selected teacher. | students and teachers selected together | CONFIRM | [SF] |
| BR-02 | Ac 01.1 | Students are processed one by one in the order they were selected; each student is assigned to all selected lessons before the next student starts. | ≥2 students selected | CONFIRM | [SF] |
| BR-03 | Ac 01.1 | Where lesson capacity is limited, the earlier-selected student takes the seat; later student is skipped with the capacity reason and no points taken. | selected students > remaining seats | CONFIRM | [SF] |
| BR-04 | Ac 01.2 | Selected lessons are processed in the order the user selected them (first selected, first assigned) — not lesson date order. | ≥2 lessons selected | CONFIRM | [SF] |
| BR-05 | Ac 01.2 | Inside one selected recurring lesson, target lessons are processed by lesson start date-time ascending. | recurring + This and following / Next X | CONFIRM | [SF] |
| BR-06 | Ac 01.3 | One-time selected lesson → target is that lesson only. | one-time lesson | IMPLEMENTED | [SF] |
| BR-07 | Ac 01.3 | Recurring + 'Only this lesson' → target is that lesson only. | recurring + Only this | IMPLEMENTED | [SF] |
| BR-08 | Ac 01.3 | Recurring + 'This and the following lessons' → all remaining lessons in the chain from the selected lesson (Completed/Cancelled excluded). | recurring + This and following | IMPLEMENTED | [SF] |
| BR-09 | Ac 01.3 | Recurring + 'Apply to Next X Lessons' with remaining ≥ X → exactly X lessons. | remaining ≥ X | IMPLEMENTED | [SF] |
| BR-10 | Ac 01.3 | Recurring + 'Apply to Next X Lessons' with remaining < X → only remaining lessons; no message after assignment (static hint in the recurring pop-up only). | remaining < X | IMPLEMENTED | [SF] |
| BR-11 | Ac 01.3 | The same option and same X apply to every selected lesson; each selected lesson calculates its own remaining count. | ≥2 recurring lessons selected at different chain positions | IMPLEMENTED | [SF] |
| BR-12 | Ac 01.4 | Point cost is calculated per lesson from Course Master → Course Category → Point Consumption; lessons of different selected lessons may have different costs; no batch total. | mixed-course selection | IMPLEMENTED | [SF] |
| BR-13 | Ac 01.5 | An LA is eligible for a lesson only if LA start ≤ lesson date ≤ LA end, remaining points > 0, and its course rule allows the lesson (Special matches own course only). Evaluated per lesson date. | per (student, lesson) | IMPLEMENTED | [SF] |
| BR-14 | Ac 01.5 | Points are taken in priority order Special&Priority → Priority&General → Special (course match) → General; a Priority LA outranks a course-matching Special LA. | several eligible LAs | IMPLEMENTED | [SF] |
| BR-15 | Ac 01.5 | Within the same point type: earlier start_date → earlier end_date → fewer remaining points → earlier created_at. | tie in point type | IMPLEMENTED | [SF] |
| BR-16 | Ac 01.5 | One lesson can be funded by several LAs: drain the highest-priority eligible LA, then the next, until the full cost is covered. Sufficiency is tested on the total of all eligible LAs. | cost > highest-priority LA remaining | IMPLEMENTED | [SF] |
| BR-17 | Ac 01.5 / 01.6 | A lesson is never partly funded — full cost covered, or nothing is taken from any LA. | combined eligible total < cost | IMPLEMENTED | [SF] |
| BR-18 | Ac 01.6 | Between selected lessons: an unfundable selected lesson is skipped and the walk continues with the next selected lesson. | insufficient points for a selected lesson | IMPLEMENTED | [SF] |
| BR-19 | Ac 01.6 | Inside a recurring chain: an unfundable lesson is skipped and the walk continues with the next lesson in the same chain (a later LA may become active). 'No points left' is never a stop condition. | points run out mid-chain | IMPLEMENTED | [SF] |
| BR-20 | Ac 01.7 | Each student is independent: points come only from the student's own LAs; one student's shortfall never blocks another student. | ≥2 students, one without points | IMPLEMENTED | [SF] |
| BR-21 | Ac 01.8 | A student is assigned to a given lesson record once, even when two selected lessons expand into overlapping ranges or the student is already assigned. | overlapping ranges / already assigned | CONFIRM | [SF] |
| BR-22 | Ac 01.8 | No points are taken for the duplicate (overlap or already-assigned lesson). | overlapping ranges / already assigned | CONFIRM | [SF] |
| BR-23 | Ac 01.8 | Lessons on the same date that are different records are separate lessons and are assigned/charged independently. | 2 lessons same date | CONFIRM | [SF] |
| BR-24 | Ac 01.9 | Non-point validation failure (location, enrollment status, capacity, require-allocation LA exists, clash, already assigned) → lesson skipped with no LA balance touched. | non-point validation fails | CONFIRM | [SF] |
| BR-25 | Ac 01.9 | Lesson course has no Course Category (cost undeterminable) → lesson skipped with no LA balance touched. | course category missing | CONFIRM | [SF] |
| BR-26 | Ac 01.9 / AC 03.4 | On success: assign, take points, update LA Consumed Points, Remaining Points (= Purchased − Consumed) and student Total Remaining (active LAs only), and record which lesson consumed the points. | assignment succeeds | IMPLEMENTED | [SF] |
| BR-27 | Ac 01.10 | Existing failure cases (no active LA covering date, no LA/general course for lesson course, not enough points) and the over-assignment alert (Ac 02.4) remain unchanged. |  | IMPLEMENTED | [SF] |
| BR-28 | Ac 01.11 | Removing a student returns exactly the points taken, each amount to the specific LA it came from (e.g. 2 to LA-P and 1 to LA-S). | lesson funded by ≥2 LAs | IMPLEMENTED | [SF] |
| BR-29 | Ac 01.11 | If Course Category point value changed after assignment, removal refunds the original value; newly added students use the new value. | category point updated after assignment | IMPLEMENTED | [SF] |
| BR-30 | Ac 01.11 | Removing one lesson of a multi-lesson action refunds only that lesson. | remove from one lesson | IMPLEMENTED | [SF] |
| BR-31 | Ac 02.1 | Teacher assignment consumes no points and keeps existing validations (working hours, clash alert, permissions). | teachers selected | IMPLEMENTED | [SF] |
| BR-32 | Ac 02.1 | Teacher assignment proceeds even if some or all student assignments were skipped for lack of points. | all students skipped | IMPLEMENTED | [SF] |
| BR-33 | Ac 03.1 | At least one student assignment succeeded → success message 'Assign student to lesson successfully!' / 授業に生徒を配置しました. | ≥1 success (incl. partial) | IMPLEMENTED | [SF] |
| BR-34 | Ac 03.1 | No student could be assigned to anything → error 'There is no available course/points to be assigned for selected students' / 選択された生徒には授業登録に必要なポイントまたはコースがありません。 | 0 success | IMPLEMENTED | [SF] |
| BR-35 | Ac 03.2 | [PROPOSED] Partial result shows a summary plus per-student list of skipped lessons with reason. | some assigned, some skipped | NEW — PROPOSED | [SF] |
| BR-36 | Scope | Max 10 lessons per action (as LT-90473). | 11th lesson selected | IMPLEMENTED | [SF] |
| BR-37 | Feature Configuration | Point consumption in the multi-lesson flow applies to Nichibei only; non-point clients' multi-lesson behaviour is unchanged. | org config ON vs OFF | NEW | [SF] |
| BR-38 | Out of scope | Reallocated students cannot be used in multi-lesson select mode; Trial LA, reallocation with points and BO are out of scope. |  | IMPLEMENTED | [SF] |
| BR-39 | Permissions & Location | Existing lesson assignment permissions and Lesson Calendar location rules apply; no new permission set changes. |  | IMPLEMENTED | [SF] |

### Current implementation notes (code read 2026-11-13)

**Nichibei OOP (preprod, existing recurring logic that the multi-lesson method is expected to reuse):**
- BLOCKER: execute() dispatcher handles only assignStudentToLesson / unassignStudentToLesson / assignStudentToLessonV2. No 'assignStudentsToLessons' which core LessonMiddlewareHandler.lwcBulkAssignStudentsToLessonsOOP (LT-108386) invokes. It returns null, so the OOP multi-lesson part is not deployed on preprod and has no Jira ticket.
- Existing recurring logic (assignStudentToRecurringLesson): cost read from FIRST lesson's Course Category only, applied to all lessons. Multi-lesson across different courses needs a per-lesson cost.
- Multi-LA funding implemented: loops priority 1..4, Math.min(remaining, cost) per LA; lesson skipped if not fully funded (no partial). Matches Ac 01.5 / skip-and-continue inside the chain.
- Priority: 1 Priority & matching course, 2 Priority & General, 3 matching course, 4 General. An LA that matches neither the course nor General is ignored.
- Tie-break comparator = End_Date → Remaining_Points (fewer first) → CreatedDate. PRD says start_date → end_date → fewer remaining → created_at: start_date is MISSING.
- LA date window: LA start ≤ lesson date ≤ LA end (date part).
- First lesson of chain with no active LA → throws 'There is no available course/points…' for the whole call (not skip). Course Category null → throws. No sessions created at all → throws same label.
- Point pool query: Require_Allocation__c = FALSE, not archived, WITH USER_MODE FOR UPDATE (row lock → concurrency).
- LA Consumed_Points updated BEFORE student-session insert. Insert uses allOrNone=false, so a failed session insert leaves the points deducted with no session/consume record: points leak.
- Duplicate guard = students already in lesson at query time only (no lock on the session side) → LT-99228 risk under parallel/async calls.
- Session created against the student's LA from the request (lessonAllocationIdMap keyed by student; with several RA LAs per student the last one wins). Lesson_Consume_Point__c rows per (session, LA) record the split.
- Refund revertConsumedPoints: SUM(Lesson_Consume_Point) per LA of removed sessions, subtract from Consumed_Points; skips Reallocate sessions; if the result is < 0 the LA is silently skipped.
- Trial LA: separate path, no points.

**Core (Track B):**
- no points; LA consumption = count of Student Sessions (Assigned/Allocated rollup, Over Assigned status)
- dedupe by Unique_Key lesson_student (existing non-deleted, non-archived sessions)
- Trial LA → Trial session type (LT-93550 fix)
- BaseBatchDML.doBatchInsert size 50, allOrNone=false → silent partial failure
- no over-assign alert on Calendar/BO (LT-94029)
- no local spec/test cases or Qase cases for LT-90473 found by title search

---

## Conflict & Gap Analysis

### Conflicts with Existing System

| # | Tag | Source | AC | Description |
|---|---|---|---|---|
| F-02 | [CONFLICT] | erp-salesforce origin/develop packages/lesson/main/default/classes/LessonRepo.cls — findLessonScopeAssigningFollowingLessons ORDER BY Start_Date_Time__c ASC (one SOQL over all selected lessons); findLessonScopeAssigningOnlyThisLessons WHERE Id IN :lessonIds, no ORDER BY | Ac 01.2 (BR-04) | PRD: selected lessons are processed in the order the user selected them (first selected = first funded). Code builds one lesson list sorted by date (Following/Next X) or with no ordering (Only this), so the selection order is lost before the OOP call. When points are scarce, which lesson gets funded depends on the order. |
| F-03 | [CONFLICT] | erp-salesforce origin/develop packages/lesson/main/default/lwc/splitViewRightManaCalendarMultipleAssign/splitViewRightManaCalendarMultipleAssign.js — teacher (lwcBulkAssignTeachersToLessons) and student calls pushed to tasks and run with await Promise.all(tasks) | Ac 01.1 (BR-01), Ac 02.1 (BR-32) | PRD: all students are processed before any teacher, and teachers are assigned even when students are skipped. Code runs the teacher and student calls in parallel. If the student call throws, Promise.all rejects and the user sees only an error toast, even though the teachers may already be assigned. |
| F-04 | [CONFLICT] | erp-salesforce origin/develop packages/lesson/main/default/lwc/splitViewRightManaCalendarMultipleAssign/splitViewRightManaCalendarMultipleAssign.js — success toast label assignedSuccessStudentsToLessonShortly = 'You have assigned students to lesson successfully. Changes will be applied shortly' / 生徒を授業に配置完了しました。変更はすぐに反映されます | Ac 03.1 (BR-33) | PRD message 'Assign student to lesson successfully!' / 授業に生徒を配置しました differs from the code label. 'Applied shortly' implies async processing, so the toast appears before the OOP outcome is known. Figma (PQ0TNO 9283:58909) shows 'You have assigned teacher to lesson successfully!'. |
| F-05 | [CONFLICT] | nichibei-preprod ApexClass StudentSessionHandlerOutSide (2026-10-27) — assignStudentToRecurringLesson: first lesson with no active LA → throw 'There_is_no_available_course_points…' for the whole call; Course_Category null → throw | Ac 01.6 (BR-18, BR-19), Ac 01.9 (BR-25), Ac 01.7 (BR-20) | PRD: skip-and-continue applies between lessons, inside a chain and across students; a missing Course Category skips that lesson only. The existing OOP recurring logic throws (rolls back everything) when the first lesson has no active LA for a student, or the course has no category. If reused for multi-lesson, one student without an LA on the first date blocks every student and lesson. |
| F-06 | [CONFLICT] | nichibei-preprod ApexClass StudentSessionHandlerOutSide (2026-10-27) — LessonAllocationComparator: End_Date_Time → Remaining_Points (asc) → CreatedDate | Ac 01.5 (BR-15) | PRD tie-break inside the same point type is start_date → end_date → fewer remaining → created_at. Code has no start_date step. |
| F-07 | [CONFLICT] | nichibei-preprod ApexClass StudentSessionHandlerOutSide (2026-10-27); erp-salesforce origin/develop packages/lesson/main/default/classes/StudentSessionsHandler.cls#bulkAssignStudentsToLessons — PRD Ac 01.10: over-assignment alert (Ac 02.4) unchanged; LT-94029 decision: no over-assigned popup on Calendar/BO | Ac 01.10 (BR-27) | Contradiction: Jira LT-94029 decided the over-assigned confirmation is NOT shown on Calendar/BO, while the PRD says the alert stays. Qase PX-14964/14965 (suite 2124) expect 'Show confirmation alert … with over assigned' on Calendar SF multi-assign. |
| F-08 | [CONFLICT] | raw_requirement.configuration — PRD: partner config Nichibei only / release note: no config, same flag as core MLA / code: Use_Custom_Assign_Unassign_Student__c + Enable_Enhance_Lesson_V2__c + Enable_Assigning_Students_To_Next_Lesson__c | Feature Configuration (BR-37) | Three sources name the gate differently. QA needs the exact org settings for Track A (Nichibei, points) and Track B (other tenants, session count), and what happens if Nichibei has the custom flag OFF. |
| F-09 | [REPLACED] | knowledge/domain-knowledge/scheduling/partner-rules/nichibei-lesson-allocation.md — Step 3 picks a single Point LA; 'If points run out mid-chain, may show error'; base PRD 1303183374 AC 03.5 'total points for chain, partially assign up to available' | Ac 01.5 (BR-16), Ac 01.6 (BR-19) | The new rules (several LAs fund one lesson; skip-and-continue, no stop) replace the single-LA model and the 'stop/error mid-chain' wording in the domain knowledge and base PRD AC 03.5. The domain file must be updated after confirmation. |
| F-10 | [EXTENDED] | nichibei-preprod ApexClass StudentSessionHandlerOutSide (2026-10-27) — Points loop: priority 1..4, consume = Math.min(remaining, cost); lesson funded only if the full cost is covered; Lesson_Consume_Point__c per (session, LA) | Ac 01.4, 01.5 (BR-12..BR-17), Ac 01.9 (BR-26) | The existing OOP logic already implements priority order, multi-LA funding and all-or-nothing per lesson. The multi-lesson flow extends it across lessons from different chains and courses. The existing code reads the cost from the FIRST lesson of a chain, so with different courses the cost must be read per lesson (BR-12). |
| F-11 | [REGRESSION RISK] | erp-salesforce origin/develop packages/lesson/main/default/classes/LessonRepo.cls; erp-salesforce origin/develop packages/lesson/main/default/lwc/splitViewRightManaCalendarMultipleAssign/splitViewRightManaCalendarMultipleAssign.js — LT-108386 changed the shared LessonRepo.findLessonScopeForAssigningByLessonIds(lessonIds, savingMethod, lessonCount) and the LWC lessonCount = result.lessonCount + 1 | Ac 01.3 (BR-08..BR-11), BR-37 | Track B (non-Nichibei tenants, core StudentSessionsHandler.bulkAssignStudentsToLessons) uses the same scope query. Assertions that may break: epics/OOP/nichibei/LT-XXXX-nichibei-assign-student/test-cases/nichibei-assign-student-lesson-number.md TC-14963..14966 / Qase PX-14963 'Determine the smaller of (remaining lessons) and (defined number)' for each selected lesson; Qase PX-14934 'Selected lesson and Exactly X lessons assigned'. The '+1' must match the agreed meaning of X (does X include the selected lesson?). |
| F-12 | [REGRESSION RISK] | erp-salesforce origin/develop packages/lesson/main/default/classes/StudentSessionsHandler.cls#bulkAssignStudentsToLessons — Core bulk assign: no points; dedupe by Unique_Key__c; Trial LA → Trial session; doBatchInsert(50, allOrNone=false) | BR-37 (Track B) | The epic must prove that non-point tenants keep LT-90473 behaviour: LA usage counted by student sessions (assigned count, Over Assigned status), no consume records. Past bugs that must stay fixed: LT-94066 (Next X ignored), LT-94051 (Completed/Cancelled not skipped), LT-93550 (Trial LA → Standard session), LT-93534 (selection not reset), LT-93485 (clash popup), LT-93461/62 (bulk publish/cancel), LT-111900 (duplicate after switching location). No local spec or Qase suite exists for LT-90473. |

### Missing in Requirements

| # | Tag | Source | Description |
|---|---|---|---|
| F-01 | [MISSING BEHAVIOR] | nichibei-preprod ApexClass StudentSessionHandlerOutSide (2026-10-27) | BLOCKER. Core LessonMiddlewareHandler.lwcBulkAssignStudentsToLessonsOOP (LT-108386) invokes StudentSessionHandlerOutSide.assignStudentsToLessons, but that method does not exist on nichibei-preprod. The call returns null and no student session or points are created. There is no Jira ticket for the OOP part, and the repo erp-nichibei has been stale since 2026-01. The UI result of a null return is undefined (possibly a success toast with nothing assigned, the same pattern as LT-94021). |
| F-13 | [MISSING BEHAVIOR] | nichibei-preprod ApexClass StudentSessionHandlerOutSide (2026-10-27) | The calendar Student list shows one row per LA. If the user selects two RA=True LA rows of the same student (two courses), the behaviour is undefined: two sessions, one session, which LA holds the session, and which RA LA the assigned count goes to. |
| F-14 | [MISSING BEHAVIOR] | erp-salesforce origin/develop packages/lesson/main/default/classes/StudentSessionsHandler.cls#bulkAssignStudentsToLessons | The PRD lists non-point validations (capacity, location, enrollment status, require-allocation LA, clash, already assigned) that skip the lesson without touching points. Which checks actually run in the multi-lesson path is unknown; LT-93485 showed the clash popup missing. 'Capacity' for Nichibei is not defined (lesson capacity field?). |
| F-15 | [MISSING BEHAVIOR] | PRD 2791538751 Ac 01.3 / 01.8 | Conditional exhaustion: the rules cover Completed/Cancelled lessons in the expanded range (excluded). Not defined: a selected lesson that is itself Draft / Completed / Cancelled (LT-94051), or a chain lesson that is Draft (allowed and charged?). |
| F-16 | [MISSING BEHAVIOR] | PRD Ac 01.11; nichibei-preprod ApexClass StudentSessionHandlerOutSide (2026-10-27) revertConsumedPoints | Only 'removing a student' is defined. Not defined: refund on lesson cancel, lesson delete, chain edit/delete, LA archive/expiry after assignment, removal by the class re-scan, and the silent skip when the refund would make Consumed < 0. |
| F-17 | [MISSING BEHAVIOR] | PRD Ac 03.2; Figma PQ0TNO 9283:43165 | Partial result detail (per student / per skipped lesson with reason) is proposed but has no design and no code. With the fixed success toast the user cannot tell which lessons were skipped. Decide whether it is in scope for the 2026-11-30 release. |
| F-18 | [MISSING BEHAVIOR] | erp-salesforce origin/develop packages/lesson/main/default/lwc/splitViewRightManaCalendarMultipleAssign/splitViewRightManaCalendarMultipleAssign.js | Async/concurrency behaviour is not defined: when the calendar and the LA points refresh; what the user sees if the background job fails after the success toast; two staff assigning the same student at the same time (LA row lock UNABLE_TO_LOCK_ROW); double-click on Assign. |
| F-19 | [MISSING BEHAVIOR] | PRD scope out: Trial LA | Out of scope does not say what happens when a Trial LA student is selected in Nichibei multi-select mode: blocked from selection, assigned as Trial without points, or error? |
| F-20 | [UNDOCUMENTED IN AC] | Figma PQ0TNO 9283:58909; erp-salesforce origin/develop packages/lesson/main/default/lwc/splitViewRightManaCalendarMultipleAssign/splitViewRightManaCalendarMultipleAssign.js | Figma and code show a separate teacher success toast. The AC defines only the student messages. For a mixed action, the number and order of toasts (student success + teacher success, student error + teacher success) is not specified. |
| F-21 | [ROLE GAP] | knowledge/domain-knowledge/scheduling/scheduling-feature-permission-matrix.csv | Behaviour for a CM restricted to some locations selecting lessons or students of other locations (LT-111900, LT-112275), and for Nichibei teacher/centre-staff users who can open the Lesson Calendar, is not stated. |

### Positive / negative assertions per finding

| # | Should | Should NOT |
|---|---|---|
| F-01 | Nichibei multi-lesson assign creates sessions and takes points per BR-12..BR-30 | Not acceptable: success toast while 0 sessions are created; points changed with no session |
| F-02 | Student with points for 1 lesson; select L(later date) then L(earlier date) → only the first-selected lesson is assigned and charged | The earlier-dated lesson must not be funded just because it is earlier (if the PRD rule stands) |
| F-03 | Students + teachers selected, all students lack points → teachers assigned; the message tells the user the students were not assigned | Teachers must not be silently assigned while the only feedback is an error toast |
| F-04 | ≥1 student assigned → the agreed message, in EN and JA | 0 students assigned (BR-34) must not show the success toast |
| F-05 | Student A has no LA covering L1 but covers L2..L5 → A skips L1 and is assigned L2..L5; student B is unaffected | No global error/rollback because of one student or one lesson |
| F-06 | Two General LAs, same end date, LA-1 start earlier with more remaining → LA-1 consumed first | LA with fewer remaining must not win when its start_date is later |
| F-07 | Agreed behaviour: alert shown, or assignment proceeds and LA status = Over Assigned | No silent block; no alert if the decision is 'no popup' |
| F-08 | Flag ON → OOP point route; OFF → core session route | Non-Nichibei tenants never touch points |
| F-09 | Cost 3, LA-P remaining 2 + LA-S remaining 5 → 2 from LA-P, 1 from LA-S | No error mid-chain because points ran out |
| F-10 | Mixed selection: L1 course cost 1, L2 course cost 3 → 1 and 3 points taken respectively | No single batch cost applied to all lessons |
| F-11 | For each selected lesson: sessions = min(remaining, X) counted per the agreed meaning of X; Completed/Cancelled excluded | No off-by-one; no lessons from other chains or locations (LT-112275) |
| F-12 | Renseikai-type tenant: sessions created per scope, LA assigned/allocated count increases by exactly the number of new sessions | No Lesson_Consume_Point__c rows; LA Consumed/Remaining Points unchanged; no duplicate sessions |
| F-13 | Defined rule for the same student selected via 2 LA rows | No double charge for the same lesson |
| F-14 | Each failed validation → lesson skipped, LA balances unchanged | No points taken for a skipped lesson |
| F-15 | Draft and Published lessons handled per the agreed rule | No points for Completed/Cancelled |
| F-16 | Every removal path refunds the exact split to each source LA at the original value | No refund to a different LA; no double refund |
| F-17 | If in scope: summary + skipped list with reasons | If out of scope: record that partial skips are only visible on records |
| F-18 | Single processing per action; failures surfaced | No duplicate session or double charge (LT-99228) |
| F-19 | Defined behaviour for a Trial LA in multi mode | No points taken from a Trial LA |
| F-20 | Agreed toast combination for students + teachers | No contradictory toasts (success and error for the same students) |
| F-21 | Location rules applied per selected lesson | No assignment to a lesson outside the user's locations |
| F-22 | After every assign or remove: for each LA, Consumed_Points__c must equal SUM(Lesson_Consume_Point__c.Consumed_Points__c); every new Standard session must have ≥1 consume row whose total equals the lesson cost. Ask dev whether the OOP bulk path is all-or-nothing per (student, lesson). | See risk statement |
| F-23 | Test: (1) select L1 and L2 of the same chain with Following → each lesson assigned and charged once; (2) the student is already in some lessons → skipped, not charged; (3) double-click Assign or two tabs → no duplicate and no double charge. Ask whether the OOP path relies on Unique_Key__c / a duplicate rule. | See risk statement |
| F-24 | Track B regression: assign a student who already has a session in one of the selected lessons (including an old or imported session) → no duplicate row. Confirm with dev that the LT-104284 backfill covers all tenants. | See risk statement |
| F-25 | Add a volume case per track. Assert the session count and the points ledger after the toast. Ask for the max selection limit and for the error behaviour when a limit is hit. | See risk statement |
| F-26 | Ask: which removal paths refund points (calendar remove, lesson detail remove, cancel lesson, LA update/archive, re-scan)? Test that refund goes to the original LA, split across several LAs exactly as charged. | See risk statement |
| F-27 | Every multi-assign case asserts the downstream records: Student Session rows, Lesson_Consume_Point rows, LA Consumed/Remaining/Total Remaining (Nichibei), and LA assigned count / Over Assigned status (core). Also cover lessons created by import. | See risk statement |
| F-28 | Ask for the status and root cause of MANACS-2530 before UAT. Include remove-after-multi-assign on the calendar in the regression run. | See risk statement |

### Lesson-Learned Risks

| # | Incident | Date | AC | Risk | Guardrail |
|---|---|---|---|---|---|
| 1 | Nichibei — Student Sessions Missing LA → Points Not Deducted | 2026-03-04 | Ac 01.9, 01.11 | In multi-lesson assign (N students × M lessons, plus Next X), one failed session insert (validation, duplicate rule, lock) leaves the LA charged with no session and no Lesson_Consume_Point row. This is the inverse of the 2026-03-04 incident: points are deducted but no lesson is taken. Refund (revertConsumedPoints) sums Lesson_Consume_Point rows, so the leaked points can never be refunded. | After every assign or remove: for each LA, Consumed_Points__c must equal SUM(Lesson_Consume_Point__c.Consumed_Points__c); every new Standard session must have ≥1 consume row whose total equals the lesson cost. Ask dev whether the OOP bulk path is all-or-nothing per (student, lesson). |
| 2 | Aso — Duplicate Student Sessions from Manual Assign + Auto Assign | 2026-04-13 | Ac 01.8 | For Nichibei a duplicate session also means a double charge: two consume records for the same lesson. OOP dedupe checks only students already in the lesson at query time, with no lock on the session side. Double-click on Assign, two staff assigning overlapping lessons, or Following/Next X overlapping with already-selected lessons in the same call could create duplicates and charge twice. | Test: (1) select L1 and L2 of the same chain with Following → each lesson assigned and charged once; (2) the student is already in some lessons → skipped, not charged; (3) double-click Assign or two tabs → no duplicate and no double charge. Ask whether the OOP path relies on Unique_Key__c / a duplicate rule. |
| 3 | Aso — Duplicate Students on Lesson Copy Due to Missing Unique_Key__c Backfill | 2026-06-18 | Ac 01.8 (Track B) | On tenants or legacy sessions where Unique_Key__c is blank (pre-LT-104284 data, sessions created by older imports), multi-lesson assign could add the same student twice to a lesson. | Track B regression: assign a student who already has a session in one of the selected lessons (including an old or imported session) → no duplicate row. Confirm with dev that the LT-104284 backfill covers all tenants. |
| 4 | Renseikai — Published Lesson Missing Student Sessions Due to Salesforce 10,000-Record Bulk Write Limit | 2026-08-18 | Ac 01.1, 03.1 (volume) | Large selections (for example 30 students × 10 lessons × Following of 40 lessons) could hit the DML, CPU or SOQL limits. In the OOP path this rolls back or fails part-way. Since the toast is fixed ('assigned successfully… applied shortly'), the user may see success while nothing or only part was assigned. | Add a volume case per track. Assert the session count and the points ledger after the toast. Ask for the max selection limit and for the error behaviour when a limit is hit. |
| 5 | Renseikai — Manually-Assigned Student Sessions Auto-Removed by Class-Assignment Re-Scan Logic | 2026-08-19 | Ac 01.11 | If a background flow deletes Nichibei sessions created by multi-assign, the points may stay consumed with no lesson. MANACS-2530 (open) shows that remove on the Nichibei calendar already behaves unexpectedly (duplicate lessons appeared). | Ask: which removal paths refund points (calendar remove, lesson detail remove, cancel lesson, LA update/archive, re-scan)? Test that refund goes to the original LA, split across several LAs exactly as charged. |
| 6 | Cross-Domain — Incident Prevention Patterns for Event, Calendar, Live Lesson, and Lesson-Learn Flows | 2026-09-21 | All | Asserting only the UI toast would miss point leaks, duplicate sessions and partial assignment, because the success toast is fixed and processing is async. | Every multi-assign case asserts the downstream records: Student Session rows, Lesson_Consume_Point rows, LA Consumed/Remaining/Total Remaining (Nichibei), and LA assigned count / Over Assigned status (core). Also cover lessons created by import. |
| 7 | MANACS-2530 — Nichibei duplicate lessons after removing a student on Lesson Calendar (open incident, not yet in lesson-learned files) | 2026-08-14 | Ac 01.11 | An unresolved root cause in remove-from-calendar on Nichibei could mix with the multi-lesson refund flow, producing wrong refunds or duplicated lessons. | Ask for the status and root cause of MANACS-2530 before UAT. Include remove-after-multi-assign on the calendar in the regression run. |

Not relevant: Aver — Lesson Report PDF Shows Homework Weeks in Wrong Order (Report PDF date ordering; no assign/points overlap.); Core — Teacher List Filter Fails Silently (SOQL 2 Semi-Join Limit) (Teacher list filter query; multi-assign does not change the filter. The only shared idea is silent errors, already covered by the cross-domain entry.); Core — Calendar Grid May Hit the 50,000 Query-Row Limit (Calendar grid loading, not the assign operation.); Core — BO Lesson List Filter Chain Location → Course → Class (BO lesson list filters; the epic is SF Calendar assign only.); Core — Paged Lists Stop at ~2,000 Rows (OFFSET) (The calendar Student/Teacher list used by multi-assign is first-200 by design, not OFFSET paged; the Add Student popup is out of scope.)

### E2E Scenario Impact

| Scenario | Title | Impact | Action |
|---|---|---|---|
| E2E-11 | Point Consumption (Nichibei) — Priority Chain & Edge Cases | Steps 1-10 model a single lesson and a single LA. New rules: multi-LA funding, skip-and-continue in a chain and across selected lessons, mixed-course costs, per-LA split refund. | update — add a multi-lesson calendar journey: select 3 lessons (mixed courses) + 2 students → verify ledger → remove one lesson → verify split refund |
| NEW | Core Multiple Lesson Assignment (non-point tenants) — session counting | No E2E scenario exists for LT-90473 core multi-assign | create — Renseikai-type journey: multi-lesson + Following/Next X → session count, LA assigned count / Over Assigned, no point records |

### Assumptions Made

- The multi-lesson OOP method will reuse the existing recurring point logic (priority, multi-LA funding, consume records, refund). The implementation notes above come from the existing preprod code, because the new method is not deployed yet (Q1).
- Track B expectations follow LT-90473 behaviour as implemented in core `bulkAssignStudentsToLessons`. LT-90473 has no local spec and no Qase suite.
- Selection max 10 lessons, the Reallocated-student exclusion and BO being out of scope are inherited from LT-90473 as stated in the PRD.
- Slack spec thread for LT-93456 (C037409QQ4S) could not be read (channel_not_found). LT-92197 has no description.
- Qase run 1922 (Next X, PX-14934..14980) shows 39/39 untested in the API; the real results are in a public report from another run.

---

## Clarification Questions

1. **[MISSING BEHAVIOR]** (Ac 01.1–01.11) BLOCKER: core LessonMiddlewareHandler.lwcBulkAssignStudentsToLessonsOOP (LT-108386) calls StudentSessionHandlerOutSide.assignStudentsToLessons, but on nichibei-preprod that class (last deployed 2026-10-27) only handles assignStudentToLesson / unassignStudentToLesson / assignStudentToLessonV2. Where is the OOP point logic for the multi-lesson flow, which org has it deployed for QA, and which ticket tracks it? Until then, what does the user see? A null return currently risks a success toast with nothing assigned, as in LT-94021.
   _Evidence: nichibei-preprod ApexClass StudentSessionHandlerOutSide.execute() — no 'assignStudentsToLessons' branch; manabie-com/erp-nichibei last push 2026-01-14_

2. **[CONFLICT]** (Ac 01.2) Ac 01.2 says the selected lessons are processed in the order the user selected them, not in date order. In code, LessonRepo builds one lesson list for all selected lessons: ordered by Start_Date_Time__c for This and following / Next X, and in no defined order for Only this lesson. So the selection order is lost before the point logic runs. When a student has points for only 1 of 2 selected lessons, which lesson should be funded: the first selected, or the earliest date?
   _Evidence: erp-salesforce develop LessonRepo.findLessonScopeAssigningFollowingLessons (ORDER BY Start_Date_Time__c ASC) / findLessonScopeAssigningOnlyThisLessons (no ORDER BY) vs PRD 2791538751 Ac 01.2_

3. **[CONFLICT]** (Ac 01.1 / Ac 02.1) Ac 01.1 says all students are processed before any teacher, and Ac 02.1 says teachers are still assigned when students are skipped. The LWC sends the teacher call and the student call at the same time (Promise.all). If the student call fails, the user sees only an error toast, although the teachers may already be assigned. Is parallel processing accepted? In that case, what message should the user see?
   _Evidence: splitViewRightManaCalendarMultipleAssign.js — tasks.push(teacher), tasks.push(student), await Promise.all(tasks)_

4. **[CONFLICT]** (Ac 03.1) Ac 03.1 expects 'Assign student to lesson successfully!' / 授業に生徒を配置しました, and 'There is no available course/points…' when no student could be assigned. The code shows a fixed toast 'You have assigned students to lesson successfully. Changes will be applied shortly' / 生徒を授業に配置完了しました。変更はすぐに反映されます. Which text is final? And is processing async? If so, can the 'no available course/points' error still be shown when 0 students are assigned, or will the user always see success?
   _Evidence: LWC label assignedSuccessStudentsToLessonShortly vs PRD Ac 03.1; Figma PQ0TNO 9283:58909 shows only success toasts_

5. **[CONFLICT]** (Ac 01.6 / 01.7 / 01.9) Ac 01.6/01.7/01.9 say: when one lesson cannot be funded, or its course has no Course Category, skip only that lesson and continue with the other lessons and students. The current OOP recurring logic stops the whole call with 'There is no available course/points…' in two cases: when the first lesson has no active LA for a student, and when the Course Category is missing. Will the multi-lesson OOP method skip and continue instead (per student, per lesson)?
   _Evidence: StudentSessionHandlerOutSide.assignStudentToRecurringLesson — throw HandledException for firstLesson with no active LA / Course_Category__r == null_

6. **[CONFLICT]** (Ac 01.5) Ac 01.5: when 2 LAs have the same point type, the order is start_date → end_date → fewer remaining → created_at. The OOP LessonAllocationComparator sorts by end_date → fewer remaining → created date, and does not use start_date. Should start_date be added, or should the AC be updated?
   _Evidence: StudentSessionHandlerOutSide.LessonAllocationComparator vs PRD Ac 01.5_

7. **[CONFLICT]** (Ac 01.10) Ac 01.10 says the over-assignment alert (Ac 02.4) stays unchanged. LT-94029 decided that the over-assigned confirmation popup is NOT shown on Calendar/BO, while Qase PX-14964/14965 still expect the alert on Calendar multi-assign. For Nichibei multi-lesson assign, which applies: show the alert, or assign without an alert and set the LA status to Over Assigned?
   _Evidence: Jira LT-94029; Qase PX-14964, PX-14965 (suite 2124); PRD Ac 01.10_

8. **[CONFLICT]** (Feature Configuration) The gate is described in 3 different ways. PRD: 'Nichibei only'. Release note: 'no config, same flag as core MLA'. Code: Use_Custom_Assign_Unassign_Student__c (OOP point route) + Enable_Enhance_Lesson_V2__c (multi-select) + Enable_Assigning_Students_To_Next_Lesson__c (Next X). Please confirm the exact settings for Nichibei and for the other tenants. Also: is a Nichibei org with Use_Custom_Assign_Unassign_Student__c OFF a supported setup, or must it always be ON?
   _Evidence: PRD 2791538751 Feature Configuration; release note; LessonFeatureToggles.isEnableCustomAssignUnassignStudent_

9. **[LESSON-LEARNED RISK]** (Ac 01.9 / 01.11) Based on the 2026-03-04 Nichibei incident (sessions without LA → points not deducted): the current OOP code updates LA Consumed_Points__c before inserting the student sessions, and the insert allows partial failure (allOrNone=false). Consume records are created only for sessions that were inserted. If a session insert fails, the points are taken with no session and no consume record, and the refund logic (which sums the consume records) can never return them. Is the multi-lesson OOP write all-or-nothing per (student, lesson)?
   _Evidence: lesson-learned/oop.md 2026-03-04; StudentSessionHandlerOutSide.assignStudentToRecurringLesson — Database.update(LA) then Database.insert(sessions, false)_

10. **[LESSON-LEARNED RISK]** (Ac 01.8) Based on the 2026-04-13 Aso incident (duplicate student sessions from 2 assign paths) and LT-99228 (duplicate from the background duplicate check): with the async 'applied shortly' processing, how is a duplicate session (= double charge for Nichibei) prevented in these cases: double-click on Assign, two staff assigning the same student, and selected lessons whose Following ranges overlap? Does the OOP path rely on Unique_Key__c, a duplicate rule, or only on the in-memory check?
   _Evidence: lesson-learned/core.md 2026-04-13; Jira LT-99228; StudentSessionHandlerOutSide getStudentIdsByLessonId (query-time check only)_

11. **[LESSON-LEARNED RISK]** (Ac 01.1 / 03.1) Based on the 2026-08-18 Renseikai incident (10,000-record bulk write limit, failed silently): multi-lesson × multi-student × Following can create many sessions, LA updates and consume rows (one per LA split). Is there a limit on students × expanded lessons per action? What does the user see if a governor limit is hit after the success toast?
   _Evidence: lesson-learned/core.md 2026-08-18; core StudentSessionsHandler doBatchInsert(50, allOrNone=false)_

12. **[LESSON-LEARNED RISK]** (Ac 01.11) Based on the 2026-08-19 Renseikai incident (manual sessions removed by the class re-scan) and the open incident MANACS-2530 (Nichibei duplicate lessons after removing a student on the Lesson Calendar): Ac 01.11 covers only 'remove student'. Do these other paths also refund each source LA the original amount: lesson cancel/delete, recurring chain edit/delete, LA archive, system re-scan removal? Also, what is the status of MANACS-2530? Today revertConsumedPoints silently skips an LA when the refund would make Consumed < 0. Is that accepted?
   _Evidence: lesson-learned/core.md 2026-08-19; Jira MANACS-2530; StudentSessionHandlerOutSide.revertConsumedPoints_

13. **[REGRESSION RISK]** (Ac 01.3) LT-108386 changed the shared lesson-scope query (lessonCount) and the LWC now sends lessonCount = X + 1. For 'Apply to Next X Lessons', does X include the selected lesson (selected + X−1) or exclude it (selected + X)? Existing Qase PX-14934 expects 'Selected lesson and exactly X lessons'. Non-Nichibei tenants (core path) use the same query, so the answer also changes their regression expectations.
   _Evidence: LessonRepo.findLessonScopeForAssigningByLessonIds(lessonIds, savingMethod, lessonCount); LWC lessonCount = result.lessonCount + 1; Qase PX-14934_

14. **[REGRESSION RISK]** (Feature Configuration (non-point tenants)) For non-point tenants, LT-108386 touches the shared core multi-assign (LT-90473 / PBT-2048): the LWC, the scope query and the toasts. Can you confirm their behaviour is unchanged: LA usage counted by student sessions (assigned count / Over Assigned), no point records, and the LT-90473 bug fixes still in place (LT-94066, LT-94051, LT-93550, LT-93534, LT-93485, LT-111900)? Is there an existing LT-90473 test suite QA should re-run, other than the Google Sheet? Also, based on the 2026-06-18 Aso incident (duplicates because legacy sessions had no Unique_Key__c): the core bulk path removes duplicates only by Unique_Key__c. Does the LT-104284 backfill cover every tenant, so that assigning a student who already has an old or imported session never creates a duplicate?
   _Evidence: StudentSessionsHandler.bulkAssignStudentsToLessons; no Qase/local suite found for LT-90473; lesson-learned/core.md 2026-06-18_

15. **[UNDOCUMENTED IN AC]** (Ac 02.1 / 03.1) Figma (PQ0TNO 9283:58909) and the code show a separate teacher toast 'You have assigned teacher to lesson successfully!'. For an action with both students and teachers, which toasts should appear, and in which order? For example: student success + teacher success, or student error + teacher success.
   _Evidence: Figma PQ0TNO 9283:58909; LWC teacher/student toasts_

16. **[MISSING BEHAVIOR]** (Ac 03.2) Ac 03.2 (partial result: which lessons were skipped per student, and why) is marked PROPOSED. There is no Figma design and no code for it. Is it in scope for the 2026-11-30 release? If not, should QA confirm that partial skips are visible only through the records?
   _Evidence: PRD 2791538751 Ac 03.2 [PROPOSED]; Figma PQ0TNO 9283:43165 has no partial-result UI_

17. **[MISSING BEHAVIOR]** (Ac 01.1 / 01.9) Ac 01.1/01.9 mention capacity, location, enrollment-status, require-allocation-LA, clash and already-assigned checks. Which of these does the multi-lesson path actually run? The core bulk path has none of them, and LT-93485 showed the clash popup missing. What is 'capacity' for Nichibei (which field)?
   _Evidence: PRD Ac 01.1 (capacity), Ac 01.9; StudentSessionsHandler.bulkAssignStudentsToLessons; Jira LT-93485_

18. **[MISSING BEHAVIOR]** (Ac 01.1 / 01.7) The calendar Student list shows one row per LA. If a student with 2 RA=True LAs (2 courses) is selected through both rows: should one session per lesson be created, or two? Which LA holds the session and gets the assigned count? Today the code keeps only the last LA per student.
   _Evidence: StudentSessionHandlerOutSide lessonAllocationIdMap.put(studentId, laId)_

19. **[MISSING BEHAVIOR]** (Ac 01.3 / 01.8) The rules exclude Completed/Cancelled lessons inside the expanded range. What should happen when a selected lesson is itself Draft, Completed or Cancelled (see LT-94051)? Are Draft lessons in the chain assigned and charged?
   _Evidence: PRD Ac 01.3; Jira LT-94051_

20. **[MISSING BEHAVIOR]** (Out of scope (Trial)) Trial LA is out of scope. If a Trial LA student is selected in Nichibei multi-select mode, what should happen: blocked from selection, assigned as Trial without points (core behaviour, LT-93550), or an error?
   _Evidence: PRD scope-out; StudentSessionsHandler Trial session type_

21. **[ROLE GAP]** (Permissions & Location) For a CM restricted to certain locations: can they select lessons or students of other locations in multi-select mode (see LT-111900, LT-112275)? Are Nichibei teacher or centre-staff users who can open the Lesson Calendar allowed to use multi-assign?
   _Evidence: PRD Permissions & Location; Jira LT-111900, LT-112275_

> Update this section after questions are posted to Jira:
> ✅ Posted to Jira on YYYY-MM-DD — [view comment](url)

---

## Related Specs

- `knowledge/domain-knowledge/scheduling/partner-rules/nichibei-lesson-allocation.md` — Nichibei point model (single-LA model, outdated by Ac 01.5/01.6 — update after confirmation)
- `epics/OOP/nichibei/LT-XXXX-nichibei-assign-student/` — Apply to Next X (LT-92191) cases TC-14950..15585
- `epics/cross-domain/LT-99546-deduplicate-student-teacher-assignments/spec.md` — duplicate session prevention (Ac 01.8)
- `epics/lesson/LT-90306-lesson-allocation-soft-delete/test-cases/oop/` — archived-LA gaps for point consumption and Next X
- Jira LT-90473 (core MLA), LT-92191 (Next X), LT-94029 (no over-assign popup), LT-99228, MANACS-2530

## Related Test Cases

- Qase suite 372 > 624 Calendar (PX-6778..6793, PX-8540) — single-lesson points on Calendar; reuse the priority/refund data patterns
- Qase suite 372 > 373 Lesson detail (PX-2793..2811, PX-6493) — single-lesson points
- Qase 2193/2194/2195/2196 (PX-15512..15562) — Next X single-lesson
- Qase run 1922 suites 2122–2126 (PX-14934..14980) — Next X incl. Calendar multi students × lessons (PX-14963..14966), duplicate (PX-14968), perf (PX-14975/14976), unassign (PX-14978..14980). PX-14941/14951/14961/14964/14965 expect the over-assign alert, so they need an update after Q7.
- Qase 485 Assign/Unassign Student (PX-4661..11539), PX-550 bulk teachers, PX-21241 right panel
- `knowledge/e2e-scenario` E2E-11 — single-lesson point chain

## QASE Coverage Gaps

- Ac 01.2 / 01.6 — selection order and skip-and-continue across selected lessons: no case
- Ac 01.4 — mixed-course costs in one action: no case
- Ac 01.5 — one lesson funded by several LAs + tie-break start_date: no case
- Ac 01.7 — student independence (one student without points): no case in multi mode
- Ac 01.8 — overlap between selected lessons' ranges: no double charge; no case
- Ac 01.9 — ledger integrity (Consumed = SUM consume records) after multi assign: no case
- Ac 01.11 — split refund to several LAs after multi assign: no case
- Ac 02.1 — teachers assigned when all students are skipped: no case
- Ac 03.1 — final toast text EN/JA in multi mode: no case
- Track B — core multi-lesson session counting (LT-90473) and its bug regressions: no Qase suite
