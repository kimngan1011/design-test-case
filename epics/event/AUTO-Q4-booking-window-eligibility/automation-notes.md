# Automation notes — Booking window & eligibility

Technical detail for script authors. Not part of the Qase case text (design rule §7).

## Facts from code (checked 2026-10-09)

| Topic | Fact | Source |
|---|---|---|
| Start / expiry saved by UI | Open Booking System saves Booking Start Date at 00:00 and Booking Link Expiration Date at 23:59 in the staff timezone | `lwc/openBookingSystem/openBookingSystem.js` (calculateDate) |
| Fields | `Event_Master__c.Open_To_Booking_System__c` (checkbox), `Booking_Start_Date__c` (DateTime), `Booking_Link_Expiration_Date__c` (DateTime), `Who_Can_Reserve__c`, `Send_To__c`, `Booking_Link__c` | `objects/Event_Master__c/fields` |
| Close job | `CloseBookingSystemScheduler.execute()` closes Event Masters where DAY_ONLY(expiration) ≤ today-1 and Open To Booking = true; returns early if Paid Event is OFF | `classes/CloseBookingSystemScheduler.cls` |
| Learner list | Event master list API returns only Open To Booking = true AND expiration ≥ now | `classes/restapi/EventMastersRestAPI.cls` |
| External reservation API | Refuses: not open (EVENT_NOT_OPEN_TO_BOOKING), start > now or expiration < now (BOOKING_WINDOW_CLOSED), event started, duplicate email (DUPLICATE_RESERVATION), full (EVENT_FULL_CAPACITY) | `classes/restapi/EventReservationRestAPI.cls` |
| App start banner | Shown when device now < start; text `This event will be available for booking from {yyyy/MM/dd}` (JP `このイベントは{dateTime}から予約可能になります`) | `manabie_event/.../activity_event_container.dart`, `messages_*.arb` |
| App expired screen | `The Event Has Expired` / `The event is no longer available to reserve. Please choose a different slot.` / `Back To Booking` (JP `イベントの予約期間切れ` / `このイベントは期限切れのため予約できません。他のイベントを選択してください。` / `予約ページに戻る`) | `manabie_event/lib/l10n` |
| No-permission text | `You don’t have permission to booking system of this event` — curly apostrophe | `manabie_lesson/lib/l10n` |

## Per-case recipe

| Case | Setup (API) | Trigger | Assertions |
|---|---|---|---|
| PX-19232, NEW-A1, NEW-A2 | Create EM with start = today+1 00:00 JST, expiry = today+7 23:59; AE published, capacity 5; Student A as master participant | Learner Web, browser timezone Asia/Tokyo | Banner text with `yyyy/MM/dd`; Reserve disabled; SOQL participant count = 0 |
| PX-18384 | Start = today 00:00 JST | Reserve → Confirm | Success screen; SOQL one participant, Reserved By = Register by Student |
| PX-19117 | Expiry = today 23:59 JST; unique external email per run | External link, 3-step form | Success popup; SOQL participant Reserved By = external; delete created Contact after |
| PX-19121 / NEW-B1 | Expiry = today / today-1 23:59 JST | Anonymous Apex `new CloseBookingSystemScheduler().execute(null);` | SOQL Open_To_Booking_System__c true / false; Learner list contains / omits EM |
| PX-19120 / PX-19119 | Expiry = today 23:59; page open | API update expiry to today-1 23:59 while page is open, then tap Reserve / Submit | Expired screen texts; SOQL no participant, no Contact/Application for the email |
| PX-19017 / PX-19129 / NEW-C1 / PX-19016 | Target Location A (+ Grade 1 for EM08); master participant list as stated | Learner Web as each user | List contains / omits; message per Q1; SOQL count = 0 |
| PX-21484 | Renseikai org; EM expiry = today-1 | Convert inquiry (Q10) | Poll participant list ≤ 60 s; log entry (Q9) |

## Cleanup
- Name every record `AUTO-BW-<case>-<runId>` and delete by recorded Ids only (never by name pattern) — see memory rule.
- Run one Salesforce user per suite run; do not run in parallel with another suite on the same user.
