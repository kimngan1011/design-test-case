---
ticket_id: LT-109454
ticket_url: https://manabie.atlassian.net/browse/LT-109454
title: "Koyu2 | Core | Form integration to Master Event (Event scope)"
module: scheduling
bucket: event
status: In Development
internal_uat_date: 2026-10-19
production_release_date: 2026-11-30
last_updated: 2026-11-03
---

# LT-109454: Form integration to Master Event (Event scope)

## Summary

Staff attach one or more required Web Forms (e.g. Health Survey, Event Registration) to an Event Master. Participants of the Event Master, and the parent linked to each participant student, see these forms in the Activity Event detail on the Learner App ("Submit Required Forms"), and can save a draft or submit. Staff see each participant's form status on the Event Participant detail page, regardless of the event date.

**QA scope = Event domain.** The Web Form team owns form rendering, prefill, the Save as Draft / Submit engine, FormQueue / FormSubmission creation, the Forms-tab UI and toasts, and alias generation. Their Qase cases (suites 3730, 3732, 2418, 2315; runs 3735, 3736) are referenced for steps and are not duplicated here.

## Source Context

- PRD v7 (2026-10-21): https://manabie.atlassian.net/wiki/spaces/PRDM/pages/2686550069 (source of truth)
- Figma: https://www.figma.com/design/qmHa3rUESxPnfenYsKXbtv/-Eng--Event-Management?node-id=8663-35493
- Child issues: LT-109466..LT-109502, LT-110552/53/55, LT-112376 (QA task), LT-113272, LT-113421, LT-113780, LT-113886; Web Form side LT-112831 (`as:<junctionId>` key).
- Slack decisions:
  - C0BPM794SKS p1787193191711699: main thread. 1 Web Form Config per 1 Event Master (PS agreed); `Link_Context_Key__c = as:<requiredFormId>`; mobile URL API `GET /forms/v1/url?form_key=<alias>&user_id=`.
  - C0BPM794SKS p1787557284628239: Jason's Q1 on the cutoff. Answered in the 2026-08-24 grooming: cutoff is the End Date Time of the Activity Event being viewed.
  - C0BNUQF28TT p1792487024960119: Maria, 2026-10-20. BR-15 known limitation, AC-17, AC-18.
  - C0BNUQF28TT p1790836588595489: a Draft FormConfig shows nothing on the app; the row stays after the deadline passes.
  - C0BNPCH3605 p1791964480494209: concurrent attach shows an error toast (LT-113272); permission discussion.
- Code: erp-salesforce `d365060dca` (LT-109499). `ActivityEventHandlerOutside.getActivityEventDetail` returns `eventMasterId` and `requiredForms` through `EventRequiredFormExternalService.getRequiredFormsWithStatus(eventMasterId, userId)`. The rest of the code (EventRequiredFormController, EventParticipantFormTrigger, LWCs) is in a repo that is not available locally.

### Data model

| Object | Key fields / behavior |
|---|---|
| `Event_Required_Form__c` (new) | Master-Detail `Event_Master__c`, Lookup `Web_Form_Config__c`, formula `Form_Name__c`, history tracking on |
| `Web_Form_Config__c` (Web Form) | `Status` Draft/Published; `Web_Form_Alias__c = {EventMasterId}_{n}` set on attach, cleared on remove |
| `Web_Form_Submission__c` (Web Form) | `Contact__c` (student), `Form_Config__c`, `Link_Context_Key__c = as:<Event_Required_Form__c.Id>`, `Status` Form Sent → Draft → Submitted → Completed / Failed |
| `MANAERP__Event_Participant__c` | after-delete `EventParticipantFormTrigger`. When the student has no remaining participant row in the Event Master, deletes that student's submissions (all statuses) |

### Setup (release note)

- PS `Event_Forms_Staff`, included in the event editor PSG (e.g. `Koyu_Event_Edit_PSG`).
- PS `Event_Forms_Site_Guest_User` on the Learner site guest user.
- FlexiPages `Event_Master_Record_Page2` and `Event_Participant_Record_Page_Ext2`.
- Flag `event.health_survey_form.is_enabled` ON.
- Verify as a real staff user, not as an admin.

---

## Acceptance Criteria

### US1 — Staff configures required forms on Event Master

| ID | Feature | Acceptance Criteria |
|---|---|---|
| AC-01 | Attach forms | Staff can attach one or more forms to an Event Master. Saved forms become the required-forms set for all participants of that event. |
| AC-02 | No date restriction | Staff can attach forms regardless of whether the event's activities are in the past. |
| ~~AC-03~~ | ~~Optional flag~~ | Removed. All attached forms are required. |
| AC-04 | Remove form with data | Confirmation: "Removing this form deletes all draft form data. Submitted form data will be kept. Are you sure you want to continue?" On confirm: Draft FormSubmissions are deleted; Submitted / Completed FormSubmissions and processed data are kept as-is. |
| AC-05 | Re-attach after removal | Creates fresh instances. Deleted Draft data is not restored. Kept Submitted / Completed submissions are not linked. Students/parents see the form as not started (Create Form) and cannot view the previous submission in the app. |
| AC-19 | FormConfig set back to Draft | Existing Submitted / Completed FormSubmissions and processed data are kept as-is. |

### US2 — Participant sees, fills, saves, submits (mobile)

| ID | Feature | Acceptance Criteria |
|---|---|---|
| AC-06 | Form visibility | A participant (or linked parent) sees the list of required forms with status. A non-participant browsing the event sees no forms. |
| AC-07 | Create vs. existing | No instance for Event Master + Student + Form → create a student-specific URL via the form service. An unsubmitted instance exists → reopen it. |
| AC-08 | Dedup | Never a second instance for the same Event Master + Student + Form. A student in several activities sees one instance per form. |
| AC-09 | Save progress | An incomplete form can be saved; status stays Draft and can be resumed. |
| AC-10 | Submit | Submitting moves the status Draft → Published (Submitted). |
| AC-16 | Success message | Save as draft: "Success" / 「保存完了」, "Your [Form Name] has been successfully saved as draft." / 「[Form Name]の回答の下書きが保存されました。」. Submit: "Success" / 「送信完了」, "Your [Form Name] has been successfully submitted." / 「[Form Name]の回答が送信されました。」. No message on failure. |
| AC-17 | Status tag | Submitted and Completed both show the "Submitted" tag. |
| AC-18 | Already submitted by another linked user | First user has submitted (Submitted or Completed) → the second submit is rejected, the status is not reverted, the first data is kept, the error "This form has already been submitted." / 「このフォームはすでに送信済みです。」 is shown, and the form is read-only. |
| AC-11 | Past event, instance exists | Shown read-only. No edit, no submit. |
| AC-12 | Past event, no instance | Hidden. The create button/link is not shown. |
| AC-13 | Edit after Published | Participant side is locked once Submitted or Completed (BR-14, AC-18). |

### US3 — Staff views participant form status

| ID | Feature | Acceptance Criteria |
|---|---|---|
| AC-14 | Participant Details | Staff see, per student, the required forms and each form's status, regardless of event date. |

### US4 — Staff sends reminder (existing)

| ID | Feature | Acceptance Criteria |
|---|---|---|
| AC-15 | Ad hoc reminder | Existing announcement feature, no change. |

### PRD business rules referenced

- **BR-11:** Removing a participant from the event deletes that student's form record(s), even if Published.
- **BR-12:** Past/closed cutoff is the Activity Event End Date Time.
- **BR-14:** The form is locked after submit.
- **BR-15:** Known limitation. There is no re-validation of participant or FormConfig status at submit time.
- **BR-16:** FormConfig back to Draft keeps Submitted / Completed data.

---

## Business Rules (Extracted)

Owner column: **E** = Event (this spec's test scope), **W** = Web Form (referenced; covered by Web Form Qase).

| # | AC | Business Rule | Field | Field Behavior | Platform | Owner |
|---|---|---|---|---|---|---|
| BR-01 | AC-01 | Staff with `Event_Forms_Staff` attach one or more forms from the Forms tab; they become the required set for all participants | `Event_Required_Form__c` | created | [SF] | E+W |
| BR-02 | AC-02 | Attach allowed even when all AEs are past | AE End Date Time | not validated | [SF] | E |
| BR-03 | AC-01 | On attach, alias = `{EventMasterId}_{highest n + 1}` | `Web_Form_Alias__c` | auto-calc | [SF] | W |
| BR-04 | AC-01 | Add Form lists only Published FormConfigs with an empty alias (1 config per Event Master). Concurrent attach of the same form to 2 Event Masters → error toast (LT-113272) | `Event_Required_Form__c` | unique | [SF] | W |
| BR-05a | AC-04 | Remove without data → simple confirmation (Figma); row removed, alias cleared | `Event_Required_Form__c` | deleted | [SF] | E |
| BR-05b | AC-04 | Remove with data → PRD §11 text (EN/JP) | dialog | display | [SF] | E |
| BR-05c | AC-04/05 | On confirm, Draft submissions deleted (verified by AC-05: not restored after re-attach) | `Web_Form_Submission__c` Draft | deleted | [SF][App] | E |
| BR-05d | AC-04 | Submitted submissions kept | Submission Submitted | kept | [SF] | E |
| BR-05e | AC-04 | Completed submissions and processed SF data kept, not reverted | Completed + processed records | kept | [SF] | E |
| BR-05f | AC-04 | Cancel → nothing changes | — | — | [SF] | E |
| BR-06 | AC-05 | Re-attach → new `Event_Required_Form__c` Id → app shows Create Form; SF shows Form Sent; old submission not shown | `Link_Context_Key__c` | new key | [SF][App] | E |
| BR-07 | AC-19 | FormConfig → Draft: data kept; row hidden on Forms tab (PX-29882) and on app | `Web_Form_Config__c.Status` | Published→Draft | [SF][App] | E |
| BR-08a | AC-06 | Participant student sees "Submit Required Forms" with every form and status | `requiredForms` | display | [App] | E |
| BR-08b | AC-06 | Linked parent sees the same forms | `requiredForms` | display | [App] | E |
| BR-08c | AC-06/NFR-01 | Non-participant (browsing) or a parent not linked → no forms | `requiredForms` | hidden | [App] | E |
| BR-08d | PRD OQ-3 | Booked and staff-assigned participants are identical | — | display | [App] | E |
| BR-08e | Release note | Flag OFF → required forms hidden | flag | hidden | [App] | E |
| BR-08f | AC-06 | Event Master with no required forms → no section | `requiredForms=[]` | hidden | [App] | E |
| BR-09 | AC-08/NFR-02 | One instance per Event Master + Student + Form; same status in every AE of the Event Master | Submission per Contact + key | unique | [SF][App] | E |
| BR-10 | AC-07 | No instance until first open; first open creates the submission (Form Sent) | `Web_Form_Submission__c` | created on open | [App] | W |
| BR-11a–d | AC-17/07 | App tag: Draft → "Draft"; Submitted → "Submitted"; Completed → "Submitted"; not opened → no tag / Create Form | tag | display | [App] | E |
| BR-12a | AC-11/BR-12 | Viewed AE past + Draft → listed, read-only | AE End Date Time | read-only | [App] | E |
| BR-12b | AC-11/BR-12 | Viewed AE past + Submitted/Completed → listed, read-only | AE End Date Time | read-only | [App] | E |
| BR-12c | AC-12/BR-12 | Viewed AE past + no instance → hidden | AE End Date Time | hidden | [App] | E |
| BR-12d | BR-12 + grooming | Cutoff = End Date Time of the AE **being viewed**. The same instance can be read-only in an expired AE and editable in an active AE. Deadline on the row = that AE End Date Time | Deadline | auto-calc | [App] | E |
| BR-13 | AC-14 | Participant detail "Form Submission" lists every required form with status **Form Sent / Draft / Submitted / Completed**, date-independent. A Draft FormConfig is still listed. None attached → "This event has no required forms." | `eventParticipantFormStatus` | read-only | [SF] | E |
| BR-14 | AC-18/BR-14 | Already Submitted **or** Completed → second submit rejected, error, status not reverted, first data kept, read-only | Submission | locked | [App] | E+W |
| BR-15 | PRD BR-11 / LT-109501 | Student removed from **all** AEs of the Event Master → Draft, Submitted and Completed submissions deleted; re-added → fresh form. Removed from one AE but still in another → kept | Submission | deleted | [SF] | E |
| BR-16 | PRD BR-15 | Known limitation: participant removed / FormConfig Draft while the form is open → the submit succeeds and is processed | — | — | [App] | E |
| BR-17 | Setup/LT-113421 | Staff without `Event_Forms_Staff` does not see the Forms tab. Site guest user needs `Event_Forms_Site_Guest_User` | PS | gated | [SF] | E |
| BR-18 | AC-15 | Reminder = existing announcement (no change) | — | — | [SF] | — |
| BR-19 | Setup | `Event_Required_Form__c` history tracking | history | tracked | [SF] | E |
| BR-20 | AC-06/NFR-01 | Parent with several participant children: switch student → each child shows only its own forms, status, prefill and submission | — | — | [App] | E |
| BR-21 | — | An Event Master cannot be deleted while child records exist | Event Master | delete blocked | [SF] | E |

---

## Conflict & Gap Analysis

### Conflicts with Existing System

| # | Tag | Source | AC | Description | Resolution |
|---|---|---|---|---|---|
| 1 | [CONFLICT] | Qase PX-29925 / PX-29926 | AC-18 | Web Form cases expect that a second submit while the first is Submitted succeeds, with last-write-wins | PRD wins: Submitted **or** Completed locks. Web Form QA will update the cases |
| 2 | [CONFLICT] | Qase PX-29928 / 29929 / 29930 | PRD BR-15 | Web Form cases expect an error when the participant was removed or the FormConfig set to Draft while the form was open | PRD BR-15: the submit succeeds and is processed (known limitation) |
| 3 | [CONFLICT] | Figma Remove dialog; LT-109502 labels | AC-04 | Text "deletes all participant/student form data… cannot be undone" | Use the PRD v7 §11 EN/JP text |
| 4 | [REPLACED] | Slack 2026-10-20 (Maria) | AC-04/05/19 | "Removing deletes all form data; orphan = bug" | Superseded by PRD v7 (2026-10-21): only Draft is deleted |
| 5 | [REGRESSION RISK] | LT-101735 Participant detail (suite 3185) | AC-14 | New section on `Event_Participant_Record_Page_Ext2` | Existing sections unchanged; no error when no forms are attached |
| 6 | [REGRESSION RISK] | `Event_Master_Record_Page2`; LT-112611 (MANACS-2648) | AC-01 | Replaced FlexiPage + new PS for non-admin staff | Existing tabs work for staff with and without `Event_Forms_Staff` |

### Missing in Requirements

All items below were resolved on 2026-11-03 (Linh, PRD, Slack, grooming).

| # | Tag | Source | Description | Resolution |
|---|---|---|---|---|
| 1 | [UNDOCUMENTED IN AC] | Figma + PX-30021/22 | "Deadline" on the form row | = End Date Time of the viewed AE (BR-12) |
| 2 | [MISSING BEHAVIOR] | Jason Q1 (Slack) | Student in several AEs with different End Date Time | Cutoff per viewed AE (grooming 2026-08-24) |
| 3 | [UNDOCUMENTED IN AC] | Slack / Figma Add Form | 1 config per Event Master; list = Published + empty alias | BR-04 |
| 4 | [UNDOCUMENTED IN AC] | Figma | Remove dialog without data | BR-05a |
| 5 | [MISSING BEHAVIOR] | AC-14 vs actual values | Status values | Test Form Sent / Draft / Submitted / Completed |
| 6 | [MISSING BEHAVIOR] | AC-14 + AC-19 | Draft FormConfig on Participant detail | Still listed with status |
| 7 | [MISSING BEHAVIOR] | LT-109501 | Removal from one AE vs all | Deleting an AE participant keeps the student in the Event Master as a Master Participant → data kept. BR-11 applies only when the student has no participant row left in the Event Master → all 3 statuses unlinked (`deprecated_as:`), re-add = fresh form (LT-115201 closed Won't Do, 2026-11-06) |
| 8 | [ROLE GAP] | API per `userId` | Parent with 2 participant children | Switch student; per-child data |
| 9 | [ROLE GAP] | PRD §5 | Staff without `Event_Forms_Staff` | Forms tab not visible |
| 10 | [MISSING BEHAVIOR] | Master-Detail | Delete Event Master | Blocked while children exist |
| 11 | [UNDOCUMENTED IN AC] | Release note | Flag `event.health_survey_form.is_enabled` | OFF → hidden |
| 12 | [UNDOCUMENTED IN AC] | Release note | Site guest PS | Setup precondition |

### Lesson-Learned Risks

| # | Incident | Date | AC | Risk | Guardrail |
|---|---|---|---|---|---|
| 1 | Renseikai — manual Student Sessions auto-removed by re-scan | 2026-08-19 | PRD BR-11 | The participant-delete trigger silently wipes **submitted** forms from any delete path (move between AEs, cancel booking, bulk remove) | Test each delete path. Removed from all AEs → all deleted. Still in another AE → kept. Processed SF data not reverted |
| 2 | Aso — `Unique_Key__c` not backfilled | 2026-06-18 | AC-14/17 | Status depends on the new `Link_Context_Key__c`. A submission without the key (older link, announcement URL) counts as "Form Sent" | Assert `as:<requiredFormId>` on every app submission. Submission via a link without the key does not mark the form Submitted. PRD §7 backfill note |
| 3 | Aso — duplicates from manual + auto assign | 2026-04-13 | AC-08/NFR-02 | Parallel entry points / concurrent open create a second submission | Parent + student and two parents open at once; reopen after back-out → exactly one submission per Contact + key |
| 4 | Incident prevention patterns (Event) | 2026-09-21 | AC-06/14/17 | Account switching, flag ON/OFF, assertions that stop at the toast | Full chain: app tag → `Web_Form_Submission__c` → Participant detail; switch student; flag ON/OFF |

### E2E Scenario Impact

| Scenario | Title | Impact | Action |
|---|---|---|---|
| E2E-06 | Event Master — Setup, Activity Event & Calendar | Add a step: attach required forms on the Forms tab | UPDATE |
| E2E-07 | Event Master — Booking, Mobile Interaction & Status | Participant saves and submits a required form; staff checks status on Participant detail | UPDATE |

### Assumptions Made

- Feature code other than LT-109499 was not reviewed (separate repo). Behavior is taken from PRD v7, Slack decisions, Figma and Web Form Qase runs 3735/3736.
- "Form Sent" on the app shows no tag and the "Create Form" entry (Figma; PRD §11).
- Draft deletion on form removal is verified from the user's side: the Draft is not restored after re-attach (AC-05). Hard vs soft delete is not asserted.
- Web Form-owned behavior (rendering, prefill, toasts, alias format, FormQueue) is covered by Web Form Qase suites 3730/3732 and is not re-tested.

---

## Clarification Questions

None open. All questions were answered on 2026-11-03 through PRD v7, Slack decisions, the 2026-08-24 grooming, and confirmation from the QA PIC (Linh). Nothing was posted to Jira.

Follow-ups (not blocking):
- Web Form QA (Hieu) will update PX-29925/29926 (AC-18) and PX-29928/29929/29930 (BR-15).
- PRD BR-12 does not yet record the "AE being viewed" cutoff. Suggest Maria adds it.
- Prefill using the Parent contact on 2 FormConfigs is being checked with PS by Maria (Web Form / PS).

---

## Related Specs

- `epics/OOP/koyu/LT-101735-event-participant-detail-page` — host page of the Form Submission section.
- `epics/event/LT-112611-activity-event-non-admin-permission/spec.md` — non-admin PSG / field-access precedent.
- `epics/event/LT-XXXX-event-master-form/spec.md` — Event Master create/edit.
- `epics/OOP/koyu/LT-101737-event-participant-staff-csv-import/spec.md` — another participant add/remove path (BR-15).
- `epics/OOP/koyu/LT-94674-cancel-booked-event-update`, `LT-104241-feedback-cancel-booked-event-app` — cancel booking may delete the participant (BR-15).
- `epics/OOP/koyu/LT-96096-draft-status-activity-event`, `LT-92177-koyu2-multiple-days-event` — AE status / multi-day End Date Time (BR-12).

## Related Test Cases

- Qase suite 3185 (Event Participant detail page) — regression for the new section.
- Qase suite 3730 (Web Form, Event Master Add Form) PX-29858..29883 — reference only.
- Qase suite 3732 (Web Form, Learner app) PX-29916..30033 — reference only. PX-29925/29926/29928/29929/29930 are pending update.
- Qase suites 2418 (Health Survey), 2315 (form builder) — reference only.
- `knowledge/e2e-scenario/e2e-scenarios.md` E2E-06, E2E-07.

## QASE Coverage Gaps

- AC-04/05 — data after remove: Draft not restored, Submitted/Completed kept and not shown in the app, SF Form Sent after re-attach, processed data kept.
- AC-06 — non-participant / unlinked parent sees nothing; booked vs assigned; flag OFF; Event Master with no forms.
- AC-08 — student in 2 AEs sees the same instance/status; concurrent open creates one submission.
- AC-11 / BR-12 — past AE with an existing instance → read-only (PX-30023 only covers "no instance"); multi-AE cutoff per viewed AE; Deadline = viewed AE End Date Time.
- AC-14 — Participant detail: 4 statuses, date-independent, Draft FormConfig still listed, no forms message.
- AC-17 — Completed shows the "Submitted" tag (LT-113780 / LT-113886).
- AC-18 — second submit while Submitted (not yet Completed) is rejected.
- AC-19 — FormConfig → Draft: app hides it, Participant detail keeps it, data kept.
- PRD BR-11 / BR-15 — participant removed from one AE vs all; move between AEs; re-add → fresh form.
- PRD BR-15 — submit after participant removed / FormConfig Draft succeeds.
- BR-17 — staff without `Event_Forms_Staff` does not see the Forms tab (LT-113421).
- BR-20 — parent switch student between 2 participant children.
- BR-21 — Event Master delete blocked with child records.
