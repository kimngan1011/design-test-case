---
ticket_id: LT-108952
ticket_url: https://manabie.atlassian.net/browse/LT-108952
title: Riso | OOP | Lesson Teacher must be Available status
module: scheduling
bucket: OOP/riso
status: Ready for QA
internal_uat_date: null
production_release_date: 2026-12-28
last_updated: 2026-11-09
---

# LT-108952: Riso Lesson Teacher Eligibility

## Summary

For Riso, an assignment must be rejected unless every teacher selected in the assignment action has both `Working Status = Available` and `TOMAS_Workable_Flag__c = TRUE`. The validation applies to the selected teacher or teachers only; it must not block an unassign action or inspect teachers that were not selected for assignment. Lesson Import is explicitly excluded and retains its existing teacher-assignment behaviour.

QA scope is limited to Lesson Detail on Salesforce, Lesson Detail on Back Office, and Lesson Schedule Detail. Calendar and Lesson Import entry points are explicitly out of scope.

---

## Acceptance Criteria

| ID | Acceptance criterion |
|---|---|
| AC-01 | An assignment saves when every selected teacher has `Working Status = Available` and `TOMAS_Workable_Flag__c = TRUE`. |
| AC-02 | An assignment is blocked when at least one selected teacher has a working status other than Available. The entire selected set is rejected; no partial assignment is saved. English message: `The selected teacher's working status is not Available. Please select another teacher.` Japanese message: `選択された講師は在職していません。他の講師を選択してください。` |
| AC-03 | An assignment is blocked when at least one selected teacher has `TOMAS_Workable_Flag__c != TRUE`. The entire selected set is rejected; no partial assignment is saved. English message: `The selected teacher is not allowed to be assigned. Please select another teacher.` Japanese message: `選択された講師はまだ授業を持つことはできません。他の講師を選択してください。` |
| AC-04 | The same validation applies when a Lesson Teacher is created or edited in each in-scope screen. |
| AC-05 | Validation evaluates only the teacher or teachers selected by the assignment action. Unassign is out of validation scope. |

---

## Business Rules (Extracted)

| # | AC | Business Rule | Field | Field Behavior | Platform |
|---|---|---|---|---|---|
| BR-01 | AC-01 | Assignment succeeds only when every selected teacher passes both eligibility checks. | Working Status; `TOMAS_Workable_Flag__c` | Must be `Available`; must be `TRUE` | SF, BO, Lesson Schedule Detail |
| BR-02 | AC-02 | A selected teacher whose status is not Available blocks the assignment. | Working Status | Error shown; no assignment saved | SF, BO, Lesson Schedule Detail |
| BR-03 | AC-02 | The Working Status error is localized by the active UI language. | Error message | Exact EN / JP copy required | SF, BO, Lesson Schedule Detail |
| BR-04 | AC-03 | A selected teacher whose Workable Flag is not TRUE blocks the assignment. | `TOMAS_Workable_Flag__c` | Error shown; no assignment saved | SF, BO, Lesson Schedule Detail |
| BR-05 | AC-03 | The Workable Flag error is localized by the active UI language. | Error message | Exact EN / JP copy required | SF, BO, Lesson Schedule Detail |
| BR-06 | AC-04 | Create and edit assignment paths use the same eligibility validation. | Lesson Teacher | Enforced before the update persists | SF, BO, Lesson Schedule Detail |
| BR-07 | AC-05 | Validation inspects only selected teachers. | Selected teachers | Existing unselected teacher records do not affect the action | SF, BO, Lesson Schedule Detail |
| BR-08 | AC-05 | Removing a teacher does not invoke eligibility validation. | Lesson Teacher | Unassign remains available | SF, BO, Lesson Schedule Detail |
| BR-10 | AC-02, AC-03 | If any selected teacher is ineligible, the assignment is all-or-nothing: no selected teacher is assigned. | Selected teachers | No partial assignment | SF, BO, Lesson Schedule Detail |

---

## Conflict & Gap Analysis

### Conflicts with Existing System

| # | Tag | Source | AC | Description |
|---|---|---|---|---|
| 1 | [CONFLICT] | LT-108963 implementation feature | AC-03 | The implementation feature documents Working Status validation only, while the parent epic requirement and its updated source PBT require Workable Flag validation as well. |

### Missing in Requirements

| # | Tag | Source | Description |
|---|---|---|
| 1 | [MISSING BEHAVIOR] | LT-108952 / PBT-3713 | No precedence is specified if one selected teacher fails both eligibility checks, or if a multi-select contains failures of both types. |
| 2 | [EXTENDED] | User clarification, 2026-11-11 | A mixed selected set is atomic: if any selected teacher is ineligible, no selected teacher is assigned. |
| 3 | [ROLE GAP] | LT-114747; permission matrix | The listed screens do not state which authorized roles execute each flow. Existing permissions show HQ Admin and Centre Manager can assign/unassign; Centre Staff cannot. |
| 4 | [REGRESSION RISK] | PX suites 260, 1707 | Existing assign/unassign regression cases expect successful assignment with generic teacher data and do not establish both eligibility values. |
| 5 | [REPLACED] | User clarification, 2026-11-11 | Lesson Import is excluded: Working Status and Workable Flag validation do not apply, so resolved teachers continue to be assigned by the existing import flow. |

### Lesson-Learned Risks

| # | Incident | Date | AC | Risk | Guardrail |
|---|---|---|---|---|---|
| 1 | No directly related documented Riso incident found | N/A | AC-01–05 | The partner-only field can be omitted from a shared Core assignment path. | Exercise all three Riso surfaces and assert the Workable Flag error exactly. |

### E2E Scenario Impact

| Scenario | Title | Impact | Action |
|---|---|---|---|
| E2E-19 | Teacher assignment, cross-location access and BO visibility | Teacher assignment precondition changes for Riso. | UPDATE |

### Assumptions Made

- Calendar is excluded at the user's direction, despite LT-114712's broader Calendar coverage note.
- `not TRUE` includes a false or unset Workable Flag; this needs confirmation if the field can be null.
- Lesson Import remains unchanged: a resolvable teacher is assigned regardless of Working Status or Workable Flag.
- The intended failure behaviour for a multi-teacher action is atomic, but this is pending confirmation.
- The target Qase destination is PX suite 3834; the suite must be inspected before import.

---

## Clarification Questions

1. **[MISSING BEHAVIOR]** If a selected teacher fails both checks, or a multi-select contains both failure types, which error message has priority?
   _Evidence: `LT-108952` specifies one message per failed condition but no combined-failure rule._
2. **[ROLE GAP]** Which roles must be exercised on SF Lesson Detail, BO Lesson Detail, and Lesson Schedule Detail: HQ Admin, Centre Manager, or both?
   _Evidence: the permission matrix authorizes both roles generally, while the ticket does not name an actor._

> Not posted to Jira.

## Related Specs

- `knowledge/domain-knowledge/scheduling/lesson-management/lesson-teacher.md` — Lesson Teacher assignment methods, recurring scope and SF → BO effects.
- `knowledge/domain-knowledge/scheduling/lesson-management/lesson.md` — lesson creation/editing and recurring Lesson Schedule behaviours.
- `knowledge/domain-knowledge/scheduling/scheduling-feature-permission-matrix.csv` — assign/unassign authorization baseline.

## Related Test Cases

- PX suite 260, **Assign/Unassign a teacher in lesson detail** — SF Lesson Detail regression baseline.
- PX suite 1707, **Center Manager** under Lesson on BO — BO Lesson Detail regression baseline.
- PX suite 481, **Assign/Unassign Teacher** under Calendar Teacher List — intentionally out of scope for this ticket.

## QASE Coverage Gaps

- AC-01–AC-05 — No linked test case exists for LT-108952 or PBT-3713.
- AC-03 / AC-05 — Qase search found no coverage mentioning Workable Flag.
- Lesson Schedule Detail — no dedicated eligibility-validation coverage was identified in the existing related suites.
- Lesson Import — outside the acceptance scope; regression cases preserve its existing no-eligibility-validation behaviour.
