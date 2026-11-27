# Test Coverage: LT-111446 — [MB] Cancelled Event display logic

**Jira:** https://manabie.atlassian.net/browse/LT-111446
**Date:** 2026-11-15

---

## 1. Business Rules Extracted

| # | AC | Business Rule |
|---|---|---|
| 1 | 1.1 | Cancelled events listed after all Published/Completed events |
| 2 | 1.1 | Published + Completed are one group |
| 3 | 1.2 | Start date time ascending inside each group (also across locations) |
| 4 | 1.3 | Multi-day events placed by start date time |
| 5 | 1.4 | Past events (start < now) hidden for every status |
| 6 | 2 | Cancelled label before the name, translated |
| 7 | — | Draft events stay hidden |
| 8 | gap | Cancelled event cannot be reserved; reserved/capacity info on Cancelled cards |

## 2. Logic Type Categorization

| AC | Rule # | Logic Type |
|---|---|---|
| 1.1–1.3 | 1, 2, 3, 4 | Ordering / Sort |
| 1.4 | 5 | Boundary/range |
| — | 7 | Conditional (regression) |
| 2 | 6 | Display completeness |
| gap | 8 | State transition / Negative |

## 3. Test Technique Selection

| Logic Type | Techniques |
|---|---|
| Ordering / Sort | Scenario, Pairwise (status × date × location × multi-day) |
| Boundary/range | BVA (now − 1h / now + 2h / yesterday) |
| Display completeness | Component, Equivalence Partitioning (language) |
| State transition | Cross-system (staff cancels → app), Negative (tap) |
| Permission | Permission Matrix (student / parent) |

## 4. Structured Coverage Strategy

| AC | Summary | Logic Type | Technique | Risk | Depth |
|---|---|---|---|---|---|
| 1.1 | Cancelled last | Sort | Scenario | High | Deep |
| 1.1 | Published+Completed one group | Sort | Scenario | High | Standard |
| 1.2 | Start ASC inside group, across locations | Sort | Scenario | High | Deep |
| 1.3 | Multi-day by start | Sort | Scenario | Medium | Standard |
| 1.4 | Past hidden | Boundary | BVA | High | Standard |
| 2 | Label EN / JA, long name | Display | Component, EP | High | Standard |
| gap | Reserve / footer on Cancelled | State | Negative, Decision Table | High | Standard |
| — | Filter + sort, parent view, staff cancel | Cross-system | Regression | Medium | Standard |

## 5. High-Risk Areas

### 🟠 High Risk

| Area | Reason | Approach |
|---|---|---|
| Multi-location order | API orders by Location Name first → violates AC 1.2 | Case 01-06 with 2 locations, earlier date at the "later" name |
| JA label | ja string missing → shows CANCELLED | Case 02-02 on JA device |
| Tap Cancelled card | onTap not disabled | Case 02-05 + check participant not created |

### 🟡 Medium Risk

| Area | Reason | Approach |
|---|---|---|
| Footer hidden | RESERVED chip disappears for reserved + cancelled | Case 02-03, 02-04 |
| Filter then partition | sort runs after filter | Case 01-11 |

## 6. Coverage Gaps vs. Existing Test Cases

| Gap Area | Existing TC | Overlap | New Coverage |
|---|---|---|---|
| Status-group sort | none | None | 01-01 … 01-07 |
| Past Cancelled hidden | booking window PX-19232/18384/19117/29677 (Published only) | Partial | 01-09 |
| Draft hidden | PX-18444, 18981, 19033, 26151, 19130 | Full for Draft alone | 01-10 (Draft + Cancelled mix) |
| Multi-day | PX-26037, 26039 (display only) | Partial | 01-05 |
| Cancelled label | none (PX-17842/18408/17827 = participant response, negative) | None | 02-01 … 02-06 |

## 7. Suggested Test Suite Structure

```
epics/event/LT-111446-cancelled-event-display/test-cases/
├── 01-booking-list-sort.md          → AC 1.1–1.4 + regression (13 cases)
└── 02-event-card-cancelled-label.md → AC 2 + gaps (6 cases)
```
