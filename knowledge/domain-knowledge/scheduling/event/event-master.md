# Event Master

Events are activities managed via Event Master, scheduled for students, and displayed on Calendar.

## Event Master (568 test cases)

The master record defining an event template. Contains event details, target segments, participant rules.

| Feature | Cases | Description |
|---|---:|---|
| **Creating Event Master** | 15 | Create event templates |
| **Editing Event Master** | 5 | Modify event details |
| **Deleting Event Master** | 4 | Remove event records |
| **Searching Event Master** | 2 | Find events |
| **Importing** | 2 | CSV import |
| **Master Record Details** | 95 | Record page with participant/staff lists and related events |

## Target Segments

Define who can participate in an event:

| Segment Type | Operations |
|---|---|
| **Target Location** | Create (7), Edit (4), Delete (3) |
| **Target School** | Create (6), Edit (4), Delete (3) |
| **Target Grade** | Create (6), Edit (4), Delete (3) |
| **Target Course** | Create (6), Edit (4), Delete (3) |

## Required Forms (LT-109454, Koyu2 Core)

Staff attach Web Forms (e.g. Health Survey) to an Event Master; participants fill them on the Learner App. Form engine/prefill/submit = Web Form team (Qase suites 3730, 3732).

| Rule | Detail |
|---|---|
| Object | `Event_Required_Form__c` — Master-Detail `Event_Master__c`, Lookup `Web_Form_Config__c`, formula `Form_Name__c`, history tracked |
| Attach | Forms tab (`Event_Master_Record_Page2`). Add Form lists Published FormConfigs with empty alias only. Attach sets `Web_Form_Alias__c = {EventMasterId}_{n}`; no date restriction |
| 1 config per Event Master | Agreed with PS. Same form structure for another Event Master needs a new FormConfig |
| Identity key | `Web_Form_Submission__c.Link_Context_Key__c = as:<Event_Required_Form__c.Id>` + Contact (student). One instance per Event Master + Student + Form, shared across all AEs of the Event Master. Two users opening a never-opened form at the exact same moment can create 2 records — accepted as rare (LT-115202 Won't Do, PO 2026-11-06); tests open the 2nd device after the 1st form has loaded |
| Remove form | Form Submission records are **never deleted** (Draft included — LT-115204 Won't Do, PO 2026-10-21); alias cleared. Re-attach = new Id → fresh form (old submission not shown). Dialog text: one message for all cases + info line only when data exists (PO 2026-11-07 keeps current, differs from PRD/Figma) |
| FormConfig → Draft | Hidden on Forms tab and app; data kept; **not listed** on Event Participant detail (LT-115203 Won't Do) |
| Remove participant | Student removed from **all** AEs of the Event Master → Draft/Submitted/Completed deleted (`EventParticipantFormTrigger`). Still in another AE → kept |
| Learner App | "Submit Required Forms" in AE detail, participant + linked parent only (switch student per child). Flag `event.health_survey_form.is_enabled`. Tag: Draft / Submitted (Completed must also show "Submitted" — LT-113886; preprod 2026-11-20 still shows "COMPLETED") |
| Past cutoff | Unopened form hidden after End Date Time of the AE being viewed. Editing cutoff = **Web Form Config End Date** (PO 2026-11-10, LT-115200 Won't Do): no End Date → Draft stays editable after the AE ended; End Date passed → web form's own expired page. Deadline on row still = AE End Date Time until LT-115362 (Form End Date, date only). JP deadline "11月 30 (月) · 12:00" accepted |
| Lock | Submitted or Completed → second submit rejected ("This form has already been submitted.") |
| Known limitation | Participant removed / FormConfig Draft while form open → submit still succeeds (PRD BR-15) |
| Staff status | Event Participant detail "Form Submission" section: Form Sent / Draft / Submitted / Completed, date-independent |
| Permissions | `Event_Forms_Staff` (in event editor PSG) — without it the Forms tab is hidden. Site guest user needs `Event_Forms_Site_Guest_User` |
| Delete Event Master | No PRD rule. Current: an EM with forms but **no Activity Event** can be deleted (required forms cascade-deleted; the FormConfig keeps the deleted EM's alias → cannot be attached again). EM with an Activity Event is blocked by the AE rule |

## UI language check (SF / Learner App)

| UI language | Text in the other language | Priority |
|---|---|---|
| English | Japanese label (e.g. Event Master tab "子イベント" for Activity Events) | Acceptable — note only, no bug (Linh 2026-11-20) |
| Japanese | English text shown | **Urgent** — check and report right away |

## Related entities

- **Activity Event** — instances created from this master. See `activity-event.md`.
- **Booking System** — Reservation/booking for events. See `booking-system.md`.
- **Events on Calendar** — display on SF/BO Calendar. See `events-on-calendar.md`.
- **Koyu partner features** — Auto Create Application, Cancel Booked Event, Update Cancel, Draft Status. See `partner-rules/koyu-event-features.md`.
- **Web Form (Required Forms)** — form engine owned by Web Form team. Spec: `epics/event/LT-109454-form-integration-event-master/spec.md`.
