---
ticket_id: LT-113267
ticket_url: https://manabie.atlassian.net/browse/LT-113267
title: Nichibei | Lesson Detail - Add Student Course Status filter to Add Student pop up
module: scheduling
bucket: lesson
status: Ready for Internal UAT
internal_uat_date: 2026-11-16
production_release_date: 2026-11-30
last_updated: 2026-11-26
---

# LT-113267: Lesson Detail – Add Student popup – Student Course Status filter

## Summary

On the Salesforce **Lesson Detail** page, the **Add Student** popup (Student Sessions → Add Students) gets a new **Student Course Status** filter — the same filter as on the Lesson Calendar Student list. Default = **Active + Not Started**; staff can still select **Inactive**. Goal: staff stop picking an old / consumed Lesson Allocation (LA) by mistake (incident MANACS-2611: Nichibei student 加藤 由彩, 2026/09/16 lesson placed on old 入学金 LA 8551 instead of active LA 11323).

**Sources:** Jira LT-113267 (epic), PBT-4101, PBT-3079, child LT-113341 [SF] (Done), QA LT-114793 (staging, Closed — verified 2026-11-09 PSGv1), QA LT-115932 (preprod, In Progress). Slack clarify (Tuyen Hua): Reset = restore every field to its default. Code: erp-salesforce `2fa88ce9c8` (on `develop`, not yet on `main`/`release`).

**Scope:** Core (no feature flag) — Partner Name = Nichibei + All Partners. Lesson Calendar unchanged.

---

## Acceptance Criteria

| AC | Description |
|---|---|
| AC-01 | Opening Add Student from Lesson Detail shows a Student Course Status filter with "Active" and "Not Started" selected by default. |
| AC-02 | With the default filter, only student courses (LAs) with status Active or Not Started are listed. |
| AC-03 | The user can change the filter to include "Inactive" (filter not mandatory) and the list updates. |
| AC-04 | Lesson Calendar behavior is unchanged. |

### Status definition (code — `LessonAllocationHandler.buildGetLessonAllocationListByLessonInfoStmt`)

| Status | Condition on LA | Default |
|---|---|---|
| Active | Start Date ≤ TODAY **and** End Date ≥ TODAY | ✅ |
| Not Started | Start Date > TODAY | ✅ |
| Inactive | End Date < TODAY | ❌ |

- Statuses OR-combined; empty selection = no status condition (all LAs).
- `TODAY` = Salesforce date of the **logged-in user's timezone** — **not the lesson date**.
- Filter applies to **LA rows** (popup lists one row per LA) — answers the epic's "student list or LA list" risk.

---

## Business Rules

| # | AC | Rule | Platform |
|---|---|---|---|
| BR-01 | AC-01 | Popup opens with Student Course Status = chips **Active**, **Not Started**; Inactive not selected. | [SF] |
| BR-02 | AC-01 | Field sits in the filter popover right after **Type** (before Student Classification when that field is shown). | [SF] |
| BR-03 | AC-02 | Popup list on first open already applies Active + Not Started (no Save needed). | [SF] |
| BR-04 | AC-02 | Active LA (start ≤ today ≤ end) listed; Not Started LA (start > today) listed; Inactive LA (end < today) hidden by default. | [SF] |
| BR-05 | AC-02 | Boundary: start = today → Active; start = today+1 → Not Started; end = today → Active; end = today−1 → Inactive. | [SF] |
| BR-06 | AC-02 | Student with an Inactive LA + an Active LA → only the Active LA row by default (MANACS-2611 case). | [SF] |
| BR-07 | AC-03 | Adding Inactive → Inactive LAs also listed; only Inactive → only Inactive LAs. | [SF] |
| BR-08 | AC-03 | Removing all statuses + Save → no status condition (Active, Not Started, Inactive all listed). | [SF] |
| BR-09 | AC-03 | Status filter is AND-combined with existing filters (Location, Academic Year, Course, Grade, Type, School, Student Classification) and name search. | [SF] |
| BR-10 | AC-01 (Slack) | **Reset** restores Student Course Status to Active + Not Started (and Academic Year to the lesson's AY). | [SF] |
| BR-11 | AC-01 (code) | Closing and reopening the popup re-applies the default (no persistence). | [SF] |
| BR-12 | AC-02 (code) | Status is decided by today, not by the lesson date — a past lesson's student whose LA already ended is hidden by default; staff must add Inactive. | [SF] |
| BR-13 | AC-03 | A student added from an Inactive / Not Started row gets a Student Session linked to **that** LA (allocation count of that LA increases). | [SF] |
| BR-14 | AC-04 | Lesson Calendar Student list default (Active + Not Started) and Lesson Master Student list default (Active only) unchanged. | [SF] |
| BR-15 | AC-01 | Labels EN: Student Course Status / Active / Not Started / Inactive; JP: 生徒コースのステータス / アクティブ / 未来のコース / 過去のコース. | [SF] |

---

## Conflict & Gap Analysis

| # | Tag | Source | Description | Status |
|---|---|---|---|---|
| F-01 | [REGRESSION RISK] | Qase PX-1266 last step | "Clear all filters → full eligible list restored": after this epic, Reset keeps Active + Not Started → Inactive LAs no longer come back. | Update PX-1266 step 5 |
| F-02 | [REGRESSION RISK] | Qase PX-1261 | Title says "active LA" but PX-1261 was written when no status filter existed; now default also lists Not Started LAs. | Review wording of PX-1261 |
| F-03 | [MISSING BEHAVIOR] | Code (TODAY, not lesson date) vs LT-57424 | LT-57424 removed lesson-date filtering to show all LAs. New default hides LAs that ended before today even when they cover the (past) lesson date → staff adding a student to a past lesson must add Inactive. | Question Q1 |
| F-04 | [MISSING BEHAVIOR] | Code / MANACS-2611 | The incident LA 8551 was "already consumed" (入学金) — if its End Date is still ≥ today it stays Active and is still listed. Filter only fixes cases where the old LA's End Date < today. | Question Q2 |
| F-05 | [CONFLICT] | Release note JP vs JP labels | Release note says 「有効」「開始前」「無効」, UI labels are 「アクティブ」「未来のコース」「過去のコース」. | Question Q3 (release note fix) |
| F-06 | [EXTENDED] | Code (no flag) | Core change — all tenants using SF Lesson Detail get the filter (Renseikai has Student Classification next to it). | Info |
| F-07 | [UNDOCUMENTED IN AC] | Code `handleReset` | Reset also clears the Location chip (existing behavior) — the lesson location is still applied in the background via the student's location affiliation. | Info — existing behavior |

### Lesson-Learned Risks

| # | Incident | Risk | Guardrail |
|---|---|---|---|
| 1 | SOQL OFFSET ~2,020 rows — Add Student popup (PX-29134) | Status condition added to the same query; scroll limit unchanged. | Re-run PX-29134 with default filter. |
| 2 | Silent empty list on SOQL error (semi-join limit) | Empty list could be an error. | When combining Status + Course + Student Classification, check Aura response = SUCCESS. |

### E2E Scenario Impact

| Scenario | Impact | Action |
|---|---|---|
| E2E-28 Assign Student | Lesson Detail Add Student list now filtered by status by default | Note only |

---

## Clarification Questions (draft — not posted)

1. **[MISSING BEHAVIOR] Past lesson — status by today, not lesson date.** Screen: Lesson Detail → Student Sessions → **Add Students** popup. Ticket: "With the default filter, only student courses with status Active and Not Started are listed." Code decides status with today's date, not the lesson date. Example: lesson on 2026-09-16, Student X's only LA 2026-04-01 → 2026-09-30 (covers the lesson). Today 2026-11-26 → LA = Inactive → Student X is hidden by default; staff must add Inactive to add X to this past lesson. Is this expected, or should the status be based on the lesson date (LT-57424 context)?
2. **[MISSING BEHAVIOR] MANACS-2611 — consumed LA still Active.** Same popup. The filter only hides an LA whose End Date < today. If the old 入学金 LA 8551 still had End Date ≥ today (consumed by count, not by date), it is still Active and still listed next to LA 11323. Can you confirm LA 8551 had End Date < today, i.e. this filter really prevents the incident?
3. **[CONFLICT] JP release note wording.** Release Note (JP) on LT-113267 says 「有効」「開始前」「無効」, but the JP UI labels are 「アクティブ」「未来のコース」「過去のコース」 (same labels as Lesson Calendar). Should the release note use the UI labels?

---

## Related Specs

- `epics/calendar/LT-108376-not-started-default-student-filter/spec.md` — same filter + status rule on Lesson Calendar (PX-29506..29519).
- `epics/cross-domain/LT-99181-closed-down-location-filter/spec.md` — same Add Student query (closed-down location, PX-32161).
