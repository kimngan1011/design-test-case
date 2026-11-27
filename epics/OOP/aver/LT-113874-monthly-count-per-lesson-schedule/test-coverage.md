# Test Coverage: LT-113874 / PBT-4165 - Monthly count per Lesson Schedule

**Date:** 2026-10-22 · **Platforms:** Learner App (Student PDF), Salesforce (data setup)

| BR | Logic type | Technique | Risk | Cases |
|---|---|---|---|---|
| BR-01/02 | Grouping | Equivalence partitioning (same vs other schedule) | High | TC-01, TC-02 |
| BR-03 | Format | Static check | Low | covered in every TC |
| BR-04 | Boundary | BVA (last/first day of month) | High | TC-03 |
| BR-05 | Ordering | Data ordering (created order ≠ date order) | Medium | TC-04 |
| BR-06 | Status | Equivalence partitioning per status | High | TC-05, TC-06, TC-07 |
| BR-08 | Data exclusion | Negative | High | TC-08 |
| BR-09 | Data exclusion | Negative | High | TC-09 |
| BR-10 | Backward compat | State check | Medium | TC-10 |
| BR-07 | Data integrity | Per-student isolation | Medium | Qase 27384 (updated) |

Regression: Qase 27382, 27383, 27384 (updated). Open questions 1–2 in spec are not covered until answered.

Suite: `[Aver] Lesson Report Improvements - Student App PDF Monthly Count` (Qase suite 2633).

## Cross-LA matrix (BR-11 × other rules)

Dimensions: Lesson Schedule (same / different) × LA (same / different) × month boundary × status × membership × date order.

| ID | Schedule | LA | Combined with | Expected X | Covered by |
|---|---|---|---|---|---|
| X-1 | same | different (A,A,B) | — | 3 | TC-11 (Slack case) |
| X-2 | mixed (JH, MATH) | different (A,B) | different schedule interleaved | JH 10/15 = 3 | TC-12 |
| X-3 | same | different | month boundary (LA-A Sep, LA-B Oct) | 1 | TC-13 |
| X-4 | same | different | statuses Cancelled + Draft on LA-A | 3 | TC-14 |
| X-5 | same | different | student removed from LA-A lesson | 2 | TC-15 |
| X-6 | same | different | LA-B lesson dated before LA-A lessons | 2 | TC-16 |
| X-7 | same | different | other student in same schedule | 3 (Student A) | TC-17 |
| X-8 | same | different | LA-A archived mid-month (LT-113705) | 1 | PX-30178 |
| X-9 | same | different | LA-A unarchived | 3 | PX-30179 |
| X-10 | same | different | archive toggle OFF, LA-A hard-deleted | 1 | PX-30180 |
