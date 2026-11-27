# Test Coverage: LT-113267 — Lesson Detail – Add Student popup – Student Course Status filter

Source: `spec.md` (BR-01..BR-15). Status rule = current code (date only, logged-in user's timezone, today — not lesson date).

## Coverage Matrix

| ID | BR | Logic type | Technique | Risk | Depth | Test case |
|---|---|---|---|---|---|---|
| CS-01 | BR-01, BR-02, BR-15 | Default value | Component + Negative | High | Full | TC-01 |
| CS-02 | BR-03, BR-04 | Filter partition | Equivalence Partitioning | High | Full | TC-02 |
| CS-03 | BR-05 (start) | Date boundary | BVA | High | Full | TC-03 |
| CS-04 | BR-05 (end) | Date boundary | BVA | High | Full | TC-04 |
| CS-05 | BR-06 | Incident scenario | Scenario (MANACS-2611) | Critical | Full | TC-05 |
| CS-06 | BR-07 | Selection change | Decision Table | High | Full | TC-06 |
| CS-07 | BR-08 | Empty selection | Negative | Medium | Basic | TC-07 |
| CS-08 | BR-09 | Combination | Pairwise | Medium | Basic | TC-08 |
| CS-09 | BR-10 | Reset | State | Medium | Full | TC-09 |
| CS-10 | BR-11 | Persistence | State | Medium | Basic | TC-10 |
| CS-11 | BR-12 | Past lesson vs today | Scenario | High | Full | TC-11 (pending Q1) |
| CS-12 | BR-13 | Add result | Scenario | Critical | Full | TC-12 |
| CS-13 | BR-15 | Translation | Component | Medium | Basic | TC-13 |
| CS-14 | BR-05 | Timezone | BVA (JST vs ICT) | Medium | Basic | TC-14 |
| CS-15 | BR-14 | Regression | Re-run existing | High | Re-run | PX-29506, PX-29513, PX-29518 |
| CS-16 | F-01, F-02 | Regression update | Update existing | High | Update | PX-1266 step 5, PX-1261 title |
| CS-17 | Lesson-learned #1 | Scroll limit | Re-run existing | Medium | Re-run | PX-29134, PX-29141 |
| CS-18 | Existing Add Student | Regression | Re-run existing | Medium | Re-run | PX-1262, PX-1264, PX-13081, PX-13082, PX-29277, PX-32161, PX-21314..21317 (Renseikai) |

## High-risk areas

- **Incident path (CS-05, CS-12):** old Inactive LA must not appear by default; adding must link the Student Session to the chosen LA.
- **Past lesson (CS-11):** status by today hides LAs that covered the lesson date — expected result depends on Q1.
- **Reset (CS-09):** existing PX-1266 expects "clear all" — conflicts with new default (F-01).

## Roles

HQ Staff and CM Staff (same behavior). Nichibei = main tenant (PSGv1 on staging as in LT-114793); Renseikai = regression for Student Classification position.

## Suite structure

- New suite: **Lesson Detail – Add Student Popup – Student Course Status Filter (LT-113267)** under suite 1648 (Add Student Popup) — 14 new cases.
- Existing cases to update: PX-1266, PX-1261.
- Existing cases to add to the epic run: see CS-15..CS-18.

## Qase import (2026-11-27)

- Suite **3953** created under 1648; cases **PX-32681..32694** (TC-01..TC-14) + **PX-32695** (TC-15, MANACS-2611 fully allocated LA, pending Q2), status Draft, tag LT-113267.
- PX-1266 step 5 updated: "Clear all filters" → Reset restores defaults (Student Course Status = Active + Not Started). Backup kept in scratchpad. Other steps unchanged.
- PX-1261 not changed (wording only — review later).
