---
ticket_id: LT-113874
ticket_url: https://manabie.atlassian.net/browse/LT-113874
requirement_ticket: PBT-4165
title: Aver | Student App - PDF report: count monthly lesson number per lesson schedule instead of per student LA
module: scheduling
bucket: OOP/aver
status: In Development
internal_uat_date: null
production_release_date: 2026-11-02
last_updated: 2026-10-22
---

# LT-113874 / PBT-4165: Monthly lesson count per Lesson Schedule (Student App PDF)

## Summary
Student App PDF title `指導簿 【生徒用・MM月X回目】` (from LT-105354 US 05) currently counts X across all lessons of the student LA. Aver expects X counted within the **same Lesson Schedule** (subject).
Aver example: 10/16 Japanese History shows `10月・7回目` (7th of 12 LA lessons in Oct) but must show `10月・3回目` (3rd in its schedule, `a1aTK00000GubYLYAZ`).

## Business Rules
| ID | Rule | Source |
|---|---|---|
| BR-01 | X = order of the student's lesson within the same Lesson Schedule in the lesson month. | PBT-4165 Scope |
| BR-02 | Student LA is no longer the grouping for the count. | PBT-4165 Scope |
| BR-03 | Title format unchanged: `指導簿 【生徒用・MM月X回目】`. | PBT-4165 Scope |
| BR-04 | Count restarts at 1 each month per Lesson Schedule. | Success criteria |
| BR-05 | Lessons ordered by lesson date. | Success criteria |
| BR-06 | Lessons of **all statuses** (Draft, Published, Completed, Cancelled) are counted. | Dev note (2026-10-22) |
| BR-07 | Count stays per student (other students in the same schedule do not affect X). | LT-105354 AC 05.2 (kept) |

## Impacted existing test cases (LT-105354, suite 3442)
| Qase | Change |
|---|---|
| 27382 | Preconditions pinned to one Lesson Schedule LS-105354-A |
| 27383 | Preconditions pinned to one Lesson Schedule LS-105354-A |
| 27384 | Preconditions pinned to one Lesson Schedule LS-105354-A |
LT-105354 spec AC 05.2 updated to "same Lesson Schedule, all statuses".

| BR-11 | Count is NOT split by LA: lessons of the same student in the same Lesson Schedule under different LAs are counted together; count does not restart when LA changes. | Slack thread (Tuyen Hua, PBT-4165) |
| BR-08 | Lessons the student was removed from are not counted. | Linh confirmed 2026-10-22 |
| BR-09 | Deleted lessons are not counted. | Linh confirmed 2026-10-22 |
| BR-10 | PDF is regenerated on every Export PDF click, so the title always reflects the current count. | Linh confirmed 2026-10-22 |
| BR-12 | Lessons whose Student Session is archived (LA soft delete) are not counted; unarchived LA lessons are counted again. | LT-90306 AC-5/AC-7, test ticket LT-113705 — Linh confirmed 2026-10-22 |

## Clarification Questions
1. [OPEN — ask PM] Two lessons of the same Lesson Schedule on the same date (different start times, and same start time): in scope? expected order?
- Closed: removed student → not counted; deleted lesson → not counted; PDF regenerated on every Export PDF; no lesson without Lesson Schedule; cross-LA same schedule → continue count (Slack); different Lesson Schedule → separate count (core rule of epic, covered by TC-01/TC-02); LA archived → not counted, unarchived → counted (Linh decided, PX-30178/30179/30180, retest in LA soft delete run 3631).
