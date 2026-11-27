# Test Coverage: LT-108384 — [Nichibei] Multiple Lesson Assignment with Point Consumption

**Jira:** https://manabie.atlassian.net/browse/LT-108384 · QA LT-114796
**Date:** 2026-11-15

Business rules BR-01..BR-39: see `spec.md` § Business Rules.

## Structured Coverage Strategy

| Area | BR | Logic Type | Technique | Risk | Depth | Cases |
|---|---|---|---|---|---|---|
| Per-lesson cost, happy path | 06, 12, 26 | Data integrity | EP | Critical | Deep | 01-01 |
| Target lessons (This and following / Next X < X) | 08–10 | Recurrence | State Transition, BVA | High | Standard | 01-02, 01-03 |
| Skip and continue (between selected / inside chain) | 04, 17–19 | Conditional | Decision Table | Critical | Deep | 01-04, 01-05 |
| Multi-LA funding + exact refund | 16, 28 | Data integrity | CRUD | Critical | Deep | 01-06 |
| Never partly funded / error toast | 17, 34 | Validation | Negative | Critical | Standard | 01-07, 01-11 |
| Priority order + tie-break | 14, 15 | Ordering | Decision Table | High | Standard | 01-08, 01-09 |
| Students independent, capacity order | 02, 03, 20 | Conditional | Decision Table, Scenario | High | Standard | 01-10, 01-12 |
| No double assign/charge | 21, 22 | Data integrity | Negative | Critical | Standard | 01-13, 01-14 |
| Teachers no points | 31, 32 | Conditional | Decision Table | High | Standard | 01-15 |
| Refund original value | 29 | State transition | State Transition | High | Standard | 01-16 |
| Missing Course Category | 25 | Validation | Negative | High | Standard | 01-17 |
| Max 10 lessons | 36 | Boundary | BVA | Medium | Standard | 01-18 |
| Core session count (Track B) | 37, LT-90473 | Cross-system | Regression | Critical | Standard | 02-01..02-05 |

## Not covered yet (waiting for answers)

- BR-01/BR-04 processing order details beyond capacity (Q on spec), Ac 03.2 partial-result UI (proposed, no design), toast wording F-04 (code label vs PRD), concurrency / points leak on failed insert (code notes) — add after dev answers.

## Suite Structure

```
test-cases/
├── 01-nichibei-point-consumption.md   → Track A, 18 cases ([Nichibei] prefix)
└── 02-core-session-count-regression.md → Track B, 5 cases (core, non-point org)
```
