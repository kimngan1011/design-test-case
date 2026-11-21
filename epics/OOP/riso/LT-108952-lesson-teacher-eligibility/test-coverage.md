# Test Coverage: LT-108952 — Riso Lesson Teacher Eligibility

**Jira:** https://manabie.atlassian.net/browse/LT-108952  
**Date:** 2026-11-09

---

## 1. Business Rules Extracted

| # | AC | Business Rule |
|---|---|---|
| BR-01 | AC-01 | Assignment succeeds only when every selected teacher is Available and Workable Flag is TRUE. |
| BR-02 | AC-02 | A selected teacher who is not Available blocks the assignment without persisting it. |
| BR-03 | AC-02 | The Working Status failure shows the exact EN or JP message for the active UI language. |
| BR-04 | AC-03 | A selected teacher whose Workable Flag is not TRUE blocks the assignment without persisting it. |
| BR-05 | AC-03 | The Workable Flag failure shows the exact EN or JP message for the active UI language. |
| BR-06 | AC-04 | Create and edit assignment paths use the same eligibility validation. |
| BR-07 | AC-05 | Only teachers selected by the action are inspected. |
| BR-08 | AC-05 | Unassign does not invoke eligibility validation. |

## 2. Logic Type Categorization

| AC | Business Rule # | Logic Type |
|---|---|---|
| AC-01 | BR-01 | Validation logic; Conditional logic; Data integrity |
| AC-02 | BR-02, BR-03 | Validation logic; Conditional logic; Display completeness; Data integrity |
| AC-03 | BR-04, BR-05 | Validation logic; Conditional logic; Display completeness; Data integrity |
| AC-04 | BR-06 | Conditional logic; Data integrity; Cross-system impact |
| AC-05 | BR-07, BR-08 | Conditional logic; Data integrity |

## 3. Test Technique Selection

| Logic Type | Applicable Techniques |
|---|---|
| Validation logic | Equivalence Partitioning; Negative |
| Conditional logic | Decision Table; Negative |
| Data integrity | CRUD; Decision Table; Regression |
| Display completeness | Component; Negative (exact error absent) |
| CRUD | CRUD; Regression |
| Cross-system impact | Regression; CRUD |
| Permission logic | Permission Matrix; Decision Table |

## 4. Mandatory Edge-Case Assessment

| Checklist area | Assessment | Coverage disposition |
|---|---|---|
| A. Configuration thresholds | N/A — no configured threshold or range is specified. | No case. |
| B. Date/time | N/A — eligibility is independent of dates; Lesson Import's normal date validation is out of scope. | No case. |
| C. Concurrent/stale state | Yes — staff status or Workable Flag can change after candidate selection or CSV preparation. | High-risk stale-state save/import validation. |
| D. Permission/role | Yes — existing matrix permits HQ Admin and Centre Manager; Centre Staff is not permitted. | One permitted-role smoke per interactive surface; unauthorized regression. |
| E. State transition | N/A — this feature does not change a documented lesson status transition. | No case. |
| F. Cross-surface | Yes — an allowed SF/BO/Schedule action must produce the same Lesson Teacher state; import must not create an invalid Lesson Teacher. | Success and blocked-write assertions by entry point. |
| G. Downstream effects | Yes — assignment creates/updates or removes Lesson Teacher records and may be reflected in BO. | Inventory below. |
| H. Display/ordering | Yes — all interactive surfaces display one of two exact localized validation messages. No ordering requirement is specified. | Exact-copy cases; ordering N/A. |
| H.1 Figma | N/A — no Figma URL is provided by LT-108952. | No mismatch report. |

## 5. Downstream Effects Inventory

| Primary Action | Downstream Effect | Affected Entity / Surface | Verification Owner (TC) |
|---|---|---|---|
| Assign eligible teacher | Lesson Teacher is created or updated once. | SF / BO / Lesson Schedule Detail | Eligibility success cases per surface |
| Assign ineligible teacher | No Lesson Teacher is created or altered. | Source surface and persisted Lesson Teacher list | Status-negative and Workable-negative cases per surface |
| Edit teacher selection | Existing selected teacher state is retained when eligibility fails. | Lesson Teacher list | Edit-negative cases per surface |
| Unassign teacher | Teacher is removed without eligibility validation. | Lesson Teacher record/list | Unassign regression per interactive surface |
| Retry an assignment/import submission | Exactly one Lesson Teacher is created for a successful retry; rejected action stays rejected. | Lesson Teacher records | Stale-state/idempotency regression |

## 6. Display & Ordering Inventory

| Screen / Component | Required Fields | Conditional Fields | Sort Rule | Tooltip / Text to Assert |
|---|---|---|---|---|
| SF Lesson Detail validation | Error container after attempted assignment | Working Status error or Workable Flag error | N/A — no ordering specified | EN Working Status: `The selected teacher's working status is not Available. Please select another teacher.`; JP: `選択された講師は在職していません。他の講師を選択してください。`; EN Workable Flag: `The selected teacher is not allowed to be assigned. Please select another teacher.`; JP: `選択された講師はまだ授業を持つことはできません。他の講師を選択してください。` |
| BO Lesson Detail validation | Error container after attempted assignment | Working Status error or Workable Flag error | N/A — no ordering specified | Same exact EN/JP strings |
| Lesson Schedule Detail validation | Error container after attempted assignment/edit | Working Status error or Workable Flag error | N/A — no ordering specified | Same exact EN/JP strings |

## 7. Structured Coverage Strategy

| AC | Business Rule Summary | Logic Type | Test Technique | Risk Level | Coverage Depth |
|---|---|---|---|---|---|
| AC-01 | Available + Workable=TRUE saves one selected teacher. | Validation; Data integrity | Equivalence Partitioning; CRUD | High | Standard |
| AC-01 | All selected teachers eligible saves a multi-teacher action once each. | Conditional; Data integrity | Decision Table; CRUD | High | Deep |
| AC-02 | Not-Available teacher blocks assignment; no record is added or changed. | Validation; Data integrity | Equivalence Partitioning; Negative | High | Deep |
| AC-02 | Working Status error matches EN and JP exactly. | Display completeness | Component | Medium | Standard |
| AC-03 | Workable Flag false/unset blocks assignment; no record is added or changed. | Validation; Data integrity | Equivalence Partitioning; Negative | High | Deep |
| AC-02, AC-03 | A selected ineligible teacher blocks the entire mixed multi-teacher assignment; no selected teacher is assigned. | Conditional; Data integrity | Decision Table; Negative | High | Deep |
| AC-03 | Workable Flag error matches EN and JP exactly. | Display completeness | Component | Medium | Standard |
| AC-04 | Create and edit paths enforce the same two eligibility checks on SF Lesson Detail. | Conditional; Data integrity | CRUD; Decision Table | High | Deep |
| AC-04 | Create and edit paths enforce the same two eligibility checks on BO Lesson Detail. | Conditional; Data integrity | CRUD; Decision Table | High | Deep |
| AC-04 | Create and edit paths enforce the same two eligibility checks on Lesson Schedule Detail, including recurring scope when exposed. | Conditional; Recurrence; Cross-system impact | CRUD; Regression | High | Deep |
| AC-05 | An invalid, unselected existing teacher does not prevent an eligible selected teacher from being assigned. | Conditional; Data integrity | Decision Table; Negative | High | Deep |
| AC-05 | Unassign succeeds without evaluating the removed teacher's current status or Workable Flag. | Data integrity | CRUD; Regression | Medium | Standard |
| AC-01–05 | Server re-evaluates stale teacher eligibility at save, avoiding a silent invalid write. | Concurrent/stale state; Data integrity | Negative; Regression | High | Standard |
| AC-01–05 | HQ Admin / Centre Manager assignment capability and Centre Staff restriction remain unchanged. | Permission | Permission Matrix; Regression | Medium | Smoke |

## 8. High-Risk Areas Requiring Deeper Testing

### 🔴 Critical Risk

| Area | Reason | Recommended Approach |
|---|---|---|
| None identified | A failure does not directly create billing loss or irreversible data loss. | N/A |

### 🟠 High Risk

| Area | Reason | Recommended Approach |
|---|---|---|
| Blocked-write integrity | A failed validation must not leave a partial Lesson Teacher update or partial multi-select assignment. | Assert persisted teacher list before and after every failed save. |
| Workable Flag enforcement | This is newly added in the epic/PBT but absent from the implementation feature and current Qase search. | Exercise TRUE, FALSE/unset, and mixed selected teachers on every in-scope entry point. |
| Stale state | A teacher can become ineligible after selection or CSV preparation. | Change eligibility before submit where test data controls permit; assert server-side rejection. |

### 🟡 Medium Risk

| Area | Reason | Recommended Approach |
|---|---|---|
| Localized messages | Wrong or non-localized copy reduces actionable feedback. | Assert the full EN and JP strings verbatim for each failed condition. |
| Unassign regression | The validation must not make it impossible to remove a teacher who is now ineligible. | Change assigned teacher to ineligible, then unassign. |
| Role regression | Validation must not alter existing authorization. | Smoke HQ Admin and Centre Manager; negative Centre Staff where the role can reach the entry point. |

## 9. Coverage Gaps vs. Existing Test Cases

| Gap Area | Existing Test Case | Overlap | New Coverage Needed |
|---|---|---|---|
| SF Lesson Detail assignment/unassignment | PX suite 260 — 27 generic assign/unassign cases | Existing success, recurring and BO-sync baseline; no eligibility data. | ✅ Working Status and Workable Flag positive/negative, selected-only, stale-state and exact error-copy cases. |
| BO Lesson Detail | PX suite 1707 — Centre Manager assignment/unassignment cases | Existing action/scope baseline; no eligibility checks. | ✅ Both validations for create/edit and unassign regression. |
| Lesson Schedule Detail | No dedicated identified eligibility suite/case. | No established coverage located. | ✅ Full eligible, two invalid partitions, all-or-nothing mixed selection and recurring behaviour. |
| Lesson Import | Existing import flow handles resolved teacher usernames independently of this feature. | Eligibility validation is explicitly out of scope. | Regression only: confirm unavailable/non-workable teachers continue to be assigned by import. |
| Working Status filtering | PX suites 2970/2971 (LT-96237) | Filters candidate lists; does not prevent an invalid write or cover Workable Flag. | ✅ Do not reuse as acceptance coverage; preserve as regression reference only. |
| Calendar | PX suite 481 | Calendar has generic assign/unassign coverage. | No new case — explicitly out of scope. |

## 10. Suggested Test Suite Structure

```
epics/OOP/riso/LT-108952-lesson-teacher-eligibility/test-cases/
├── lesson-detail-sf-eligibility.md       → AC-01–05 — assign, edit, selected-only and unassign on SF
├── lesson-detail-bo-eligibility.md       → AC-01–05 — assign, edit, selected-only and unassign on BO
├── lesson-schedule-eligibility.md        → AC-01–05 — schedule/recurring entry point
└── lesson-import-eligibility.md          → Out-of-scope regression — existing import assignment remains unchanged
```

All generated cases are intended for existing Qase suite PX/3834. Calendar cases are intentionally excluded.
