# Test Cases: AUTO-Q4 — Booking System – Booking Window & Eligibility (rewrite for automation)

Source: plan "Scheduling Automation Plan — Event and Aver Lesson Report", Track A group "Booking window & eligibility".
Rewrites 10 existing Qase cases in place (IDs kept) and adds 4 new cases split out of them.
Items marked **[TBC Qn]** wait for the answer to question n in `../questions.md`. Pushed to Qase on 2026-10-11 (10 updated, 13 created incl. PX-29677). NEW-E1 (PX-29685) still waits for PM.
Environment: Salesforce staging (org code `sf-manabie-dev`), Learner Web https://learner.staging.manabie.io/. The suite creates and deletes its own `AUTO-BW-*` records.
Field and job names are allowed in steps and test data for this suite (user decision 2026-10-09, overrides test-case-rules §7).

Shared anchors used by every case (automation computes them relative to the run date; values below are the reference run):

- today (JST, Asia/Tokyo) = 2026-10-12
- Staff timezone (Salesforce user) = Asia/Tokyo
- When HQ or CM Staff opens the booking system, the date picked as **Booking Start Date** is saved at 00:00 and the date picked as **Booking Link Expiration Date** is saved at 23:59, both in the staff timezone.

---

## Suite: Booking System – Booking Start Date

### Booking System – Learner App – Student – Before Booking Start Date – Reserve disabled with start-date banner

**ID:** PX-19232 (update)

**Description:** LT-94674 AC 01.5 / regression LT-103965 — BVA (now < Booking Start Date, reject) — A student cannot reserve an Activity Event before the Event Master's Booking Start Date; the app shows when booking opens.

**Preconditions:**
- Event Master `AUTO-BW-EM01` exists with Send To = Parent & Student and Who Can Reserve = Student Only and Parent Only
- `AUTO-BW-EM01` is open to the booking system with Booking Start Date = 2026-10-13 00:00 and Booking Link Expiration Date = 2026-10-19 23:59
- Activity Event `AUTO-BW-AE01` under `AUTO-BW-EM01` is Published, Event Capacity = 5, Start Date Time = 2026-10-26 10:00, location = the student's location
- Student A is in the Master Participant list of `AUTO-BW-EM01`
- Student A has no Event Participant record on `AUTO-BW-AE01`
- Learner App language = English

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Student A logs in to the Learner App | The Learner App home screen is shown | today = 2026-10-12; Booking Start Date = 2026-10-13 00:00 JST; browser timezone = Asia/Tokyo |
| 2 | Student A opens **Booking System** and selects `AUTO-BW-EM01` | `AUTO-BW-EM01` is listed and its activity list shows `AUTO-BW-AE01` | now 2026-10-12 < start 2026-10-13 00:00 → listed but not bookable |
| 3 | Student A opens `AUTO-BW-AE01` | A warning banner shows `This event will be available for booking from 2026/10/13` | Date format yyyy/MM/dd |
| 4 | Student A looks at the **Reserve** button | The **Reserve** button is disabled and tapping it does nothing | |
| 5 | HQ or CM Staff opens `AUTO-BW-AE01` in Salesforce and opens the participant list | Student A is not in the participant list of `AUTO-BW-AE01` | Participant count for Student A on `AUTO-BW-AE01` = 0 |
| 6 | Student A's reserve request for `AUTO-BW-AE01` is sent straight to the server, bypassing the disabled button | The server refuses the request with `Booking window has not started yet` and no participant is created | Guards LT-103965 even if the button wrongly becomes enabled; error code BOOKING_WINDOW_CLOSED |

**Severity:** critical
**Priority:** high

---

### Booking System – Learner App – Parent – Before Booking Start Date – Reserve disabled for the selected child

**ID:** PX-29678 (pushed 2026-10-11; was NEW-A1 — new, split from PX-19232 for the Parent actor)

**Description:** Regression LT-103965 — BVA (now < Booking Start Date, reject) — A parent cannot reserve an Activity Event for a child before the Booking Start Date.

**Preconditions:**
- Event Master `AUTO-BW-EM01` and Activity Event `AUTO-BW-AE01` are set up as in PX-19232
- Parent P is linked to Student A
- Student A has no Event Participant record on `AUTO-BW-AE01`
- Learner App language = English

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P logs in to the Learner App | The Learner App home screen is shown | today = 2026-10-12; Booking Start Date = 2026-10-13 00:00 JST |
| 2 | Parent P opens **Booking System** with Student A selected and opens `AUTO-BW-AE01` | A warning banner shows `This event will be available for booking from 2026/10/13` | Selected child = Student A |
| 3 | Parent P looks at the **Reserve** button | The **Reserve** button is disabled and tapping it does nothing | |
| 4 | HQ or CM Staff opens the participant list of `AUTO-BW-AE01` in Salesforce | Student A is not in the participant list | Participant count for Student A = 0 |

**Severity:** critical
**Priority:** high

---

### Booking System – External Booking Link – Before Booking Start Date – Reservation not possible

**ID:** PX-29679 (pushed 2026-10-11; was NEW-A2 — new, split from PX-19232 for the external path)

**Description:** Regression LT-103965 — BVA (now < Booking Start Date, reject) — A user opening the external booking link cannot complete a reservation before the Booking Start Date.

**Preconditions:**
- Event Master `AUTO-BW-EM01` and Activity Event `AUTO-BW-AE01` are set up as in PX-19232
- The external booking link of `AUTO-BW-EM01` is copied from its **Booking Link** field
- No Contact exists with email `auto-bw-ext-a2+<run id>@manabie-test.com`

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | External user opens the external booking link in a new browser session | The booking page loads and lists `AUTO-BW-AE01` | today = 2026-10-12; Booking Start Date = 2026-10-13 00:00 JST |
| 2 | External user opens `AUTO-BW-AE01` | A warning banner shows `This event will be available for booking from 2026/10/13` | Same banner as the Learner App |
| 3 | External user looks at the **Register and Reserve** button | The button is disabled and tapping it does nothing | |
| 4 | HQ or CM Staff searches Contacts and the participant list of `AUTO-BW-AE01` in Salesforce | No Contact with the test email exists and no participant was added | Email = auto-bw-ext-a2+<run id>@manabie-test.com |

**Severity:** critical
**Priority:** high

---

### Booking System – Learner App – Student – On Booking Start Date – Reserve enabled and reservation recorded

**ID:** PX-18384 (update)

**Description:** LT-94674 AC 01.5 — BVA (now ≥ Booking Start Date, accept) — From 00:00 on the Booking Start Date the student can reserve, and the reservation is recorded in Salesforce.

**Preconditions:**
- Event Master `AUTO-BW-EM02` exists with Send To = Parent & Student and Who Can Reserve = Student Only and Parent Only
- `AUTO-BW-EM02` is open to the booking system with Booking Start Date = 2026-10-12 00:00 and Booking Link Expiration Date = 2026-10-19 23:59
- Activity Event `AUTO-BW-AE02` under `AUTO-BW-EM02` is Published, Event Capacity = 5, Start Date Time = 2026-10-26 10:00
- Student A is in the Master Participant list of `AUTO-BW-EM02` and has no Event Participant record on `AUTO-BW-AE02`

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Student A logs in to the Learner App and opens `AUTO-BW-AE02` from **Booking System** | `AUTO-BW-AE02` detail is shown with no start-date banner | today = 2026-10-12; Booking Start Date = 2026-10-12 00:00 JST; now ≥ start → bookable |
| 2 | Student A taps **Reserve** | The **Booking Confirmation** screen is shown | |
| 3 | Student A taps **Confirm Reservation** | A toast `You have reserved event successfully` is shown and the `AUTO-BW-AE02` card shows a green **Reserved** badge | |
| 4 | HQ or CM Staff opens the participant list of `AUTO-BW-AE02` in Salesforce | Student A is listed once, Reserved By = Register by Student | Participant count for Student A = 1 |

**Severity:** major
**Priority:** high

---

### Booking System – Learner App – Device clock behind JST – Reserve follows JST, not the device clock

**ID:** PX-29680 (pushed 2026-10-11; was NEW-A3 — new, from answer Q11)

**Description:** Regression LT-103965 — BVA with timezone (device UTC+7, JST already past start) — Reserve availability follows Japan time; a device set to Vietnam time must not keep the event locked after 00:00 JST on the start date.

**Preconditions:**
- Event Master `AUTO-BW-EM11` is open to the booking system with Booking Start Date = 2026-10-12 00:00 JST and Booking Link Expiration Date = 2026-10-19 23:59 JST
- Activity Event `AUTO-BW-AE11` under `AUTO-BW-EM11` is Published, Event Capacity = 5
- Student A is in the Master Participant list of `AUTO-BW-EM11` and has no Event Participant record on `AUTO-BW-AE11`
- The test runs between 00:00 and 01:59 JST on 2026-10-12 (device date is still 2026-10-11) [automation: fixed fake clock]

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Student A opens `AUTO-BW-AE11` in the Learner App on a browser set to Asia/Ho_Chi_Minh | No start-date banner is shown and **Reserve** is enabled | now = 2026-10-12 01:00 JST = 2026-10-11 23:00 ICT; start = 2026-10-12 00:00 JST → bookable by JST |
| 2 | Student A taps **Reserve** and **Confirm Reservation** | A toast `You have reserved event successfully` is shown and the card shows **Reserved** | |
| 3 | HQ or CM Staff opens the participant list of `AUTO-BW-AE11` | Student A is listed once | Participant count = 1 |

**Severity:** major
**Priority:** high

---

### Booking System – Learner App – Device clock ahead of JST – Reserve stays disabled until JST start

**ID:** PX-29681 (pushed 2026-10-11; was NEW-A4 — new, from answer Q11)

**Description:** Regression LT-103965 — BVA with timezone (device UTC+10, JST still before start) — A device set ahead of Japan time must not unlock Reserve before 00:00 JST on the start date.

**Preconditions:**
- Event Master `AUTO-BW-EM12` is open to the booking system with Booking Start Date = 2026-10-13 00:00 JST and Booking Link Expiration Date = 2026-10-19 23:59 JST
- Activity Event `AUTO-BW-AE12` under `AUTO-BW-EM12` is Published, Event Capacity = 5
- Student A is in the Master Participant list of `AUTO-BW-EM12`
- The test runs at 2026-10-12 23:30 JST (device clock already 2026-10-13 00:30) [automation: fixed fake clock]

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Student A opens `AUTO-BW-AE12` in the Learner App on a browser set to Australia/Brisbane (UTC+10) | The banner `This event will be available for booking from 2026/10/13` is shown and **Reserve** is disabled | now = 2026-10-12 23:30 JST = 2026-10-13 00:30 AEST; start 2026-10-13 00:00 JST not reached |
| 2 | HQ or CM Staff opens the participant list of `AUTO-BW-AE12` | Student A is not listed | Participant count = 0 |

**Severity:** major
**Priority:** high

---

## Suite: Booking System – Booking Link Expiration

### Booking System – External Booking Link – On Expiration Date – Link valid and reservation recorded

**ID:** PX-19117 (update)

> Register Information required fields on staging (from screenshots 2026-10-09): Student — Last Name, First Name, Gender, Birthday, Grade (optional: Last/First Name Phonetic, Current School, Has siblings enrolled?). Parent — Last Name, First Name, Relationship (default Guardian; optional phonetic names). Contact — Phone, Email. Address — Postal Code, Prefecture, City, Street 1 (optional Street 2). Additional Information — all optional (Location Preference, Inquiry Source, Which Juku, Which class, 1st–3rd choice of school). Accept Term & Condition must be ticked. Application creation is covered by other cases.

**Description:** Regression LT-74232 (site timezone UTC made links expire at 0h) — BVA (expiration day, accept) — The external booking link stays valid all day on its expiration date and a reservation through it is recorded.

**Preconditions:**
- Event Master `AUTO-BW-EM03` exists with Send To = Parent & Student and Who Can Reserve = Student Only and Parent Only
- `AUTO-BW-EM03` is open to the booking system with Booking Start Date = 2026-10-05 00:00 and Booking Link Expiration Date = 2026-10-12 23:59
- Activity Event `AUTO-BW-AE03` under `AUTO-BW-EM03` is Published, Event Capacity = 5, Start Date Time = 2026-10-26 10:00
- No Contact exists with email `auto-bw-ext-03+<run id>@manabie-test.com`

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | External user opens the external booking link of `AUTO-BW-EM03` | The booking page loads, no expired message is shown, and `AUTO-BW-AE03` is listed | today = 2026-10-12; expiration = 2026-10-12 23:59 JST; run time between 00:00 and 23:00 JST → valid |
| 2 | External user selects `AUTO-BW-AE03`, taps **Reserve**, chooses to register as a new user and confirms the reservation | The stepper shows **Select an Event** and **Confirm Reservation** done and the **Register Information** page is open | URL `#/bookingRegisterScreen?activity_event_id=<AE03 Id>` |
| 3 | External user fills every required field and ticks **Accept Term & Condition** | **Confirm Registration** is enabled and no field shows an error | Student: Last Name = AutoBW, First Name = Ext03, Gender = Male, Birthday = 2015/04/01, Grade = <staging grade>. Parent: Last Name = AutoBW, First Name = Parent03, Relationship = Guardian. Contact: Phone = 0312345678, Email = auto-bw-ext-03+<run id>@manabie-test.com. Address: Postal Code = 1000001, Prefecture = 東京都, City = Chiyoda, Street 1 = 1-1-1. Optional fields left empty |
| 4 | External user clicks **Confirm Registration** | The success screen shows `Register Event Successfully!`, `A confirmation has been sent to your email address.`, the event name `AUTO-BW-AE03`, date and time `2026/10/26 - 10:00 - <end>` and the location | |
| 5 | HQ or CM Staff opens the participant list of `AUTO-BW-AE03` in Salesforce | One participant for the new student is listed, Reserved By = reserved by external | Participant count for the new student = 1 |

**Severity:** critical
**Priority:** high

---

### Close Booking System Job – Expiration Date is today – Event Master stays open

**ID:** PX-19121 (update)

**Description:** Regression LT-83072 — BVA (expiration = today, job must not close) — The nightly Close Booking System job does not close an Event Master on its own expiration date.

**Preconditions:**
- Paid Event feature is ON for the org
- Event Master `AUTO-BW-EM04` is open to the booking system with Booking Start Date = 2026-10-05 00:00 and Booking Link Expiration Date = 2026-10-12 23:59
- Activity Event `AUTO-BW-AE04` under `AUTO-BW-EM04` is Published and Student A is in its Master Participant list

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | The Close Booking System job (`CloseBookingSystemScheduler`) runs once on demand | The job finishes without error | today = 2026-10-12; job closes Event Masters whose expiration date ≤ 2026-10-11 |
| 2 | HQ or CM Staff opens `AUTO-BW-EM04` in Salesforce | **Open To Booking System** is still checked | expiration 2026-10-12 > 2026-10-11 → stays open |
| 3 | Student A opens **Booking System** in the Learner App | `AUTO-BW-EM04` is listed | |

**Severity:** critical
**Priority:** high

---

### Close Booking System Job – Expiration Date was yesterday – Event Master closed and hidden

**ID:** PX-29682 (pushed 2026-10-11; was NEW-B1 — new, split from PX-19121 step 3)

**Description:** Regression LT-83072 — BVA (expiration = yesterday, job must close) — The job closes an Event Master the day after its expiration date and the event leaves the booking system.

**Preconditions:**
- Paid Event feature is ON for the org
- Event Master `AUTO-BW-EM05` is open to the booking system with Booking Start Date = 2026-10-01 00:00 and Booking Link Expiration Date = 2026-10-11 23:59
- Activity Event `AUTO-BW-AE05` under `AUTO-BW-EM05` is Published and Student A is in its Master Participant list

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | The Close Booking System job (`CloseBookingSystemScheduler`) runs once on demand | The job finishes without error | today = 2026-10-12; threshold = 2026-10-11 (today-1) |
| 2 | HQ or CM Staff opens `AUTO-BW-EM05` in Salesforce | **Open To Booking System** is unchecked | expiration 2026-10-11 ≤ 2026-10-11 → closed |
| 3 | Student A opens **Booking System** in the Learner App | `AUTO-BW-EM05` is not listed | |

**Severity:** critical
**Priority:** high

---

### Close Booking System Job – Paid Event feature OFF – Expired Event Master still closed

**ID:** PX-29683 (pushed 2026-10-11; was NEW-B2 — new; currently expected to FAIL — job exits early when Paid Event is OFF, bug to raise)

**Description:** Regression LT-83072 — Decision Table (Paid Event = OFF, expiration = yesterday → close) — Closing expired Event Masters must not depend on the Paid Event feature.

**Preconditions:**
- Paid Event feature is OFF for the org (restore the original value after the test)
- Event Master `AUTO-BW-EM13` is open to the booking system with Booking Start Date = 2026-10-01 00:00 and Booking Link Expiration Date = 2026-10-11 23:59
- Student A is in the Master Participant list of `AUTO-BW-EM13`

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | The Close Booking System job (`CloseBookingSystemScheduler`) runs once on demand | The job finishes without error | today = 2026-10-12; Paid Event = OFF |
| 2 | HQ or CM Staff opens `AUTO-BW-EM13` in Salesforce | **Open To Booking System** is unchecked | Today the job returns before closing anything (CloseBookingSystemScheduler.cls line 18) |
| 3 | Student A opens **Booking System** in the Learner App | `AUTO-BW-EM13` is not listed | |

**Severity:** major
**Priority:** high

---

### Booking System – Learner App – Student – Booking link expires while activity detail is open – Reservation blocked

**ID:** PX-19120 (update)

**Description:** Regression LT-73841 — State Transition (open → expired while the page is open) — A student who opened an Activity Event before expiry cannot reserve it after the booking link expires.

**Preconditions:**
- Event Master `AUTO-BW-EM06` is open to the booking system with Booking Start Date = 2026-10-05 00:00 and Booking Link Expiration Date = 2026-10-12 23:59
- Activity Event `AUTO-BW-AE06` under `AUTO-BW-EM06` is Published, Event Capacity = 5
- Student A is in the Master Participant list of `AUTO-BW-EM06` and has no Event Participant record on `AUTO-BW-AE06`

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Student A opens `AUTO-BW-AE06` from **Booking System** in the Learner App | The activity detail shows an enabled **Reserve** button | today = 2026-10-12; expiration = 2026-10-12 23:59 JST → open |
| 2 | HQ or CM Staff changes the **Booking Link Expiration Date** of `AUTO-BW-EM06` to 2026-10-11 and saves, while Student A keeps the detail open | The Event Master saves with expiration 2026-10-11 23:59 | Simulates the booking link passing midnight; expiration 2026-10-11 23:59 < now → expired |
| 3 | Student A taps **Reserve** and then **Confirm Reservation** | The reservation is refused and a popup shows the title `The Event Has Expired`, the text `The event is no longer available to reserve. Please choose a different slot.` and a **Back To Booking** button | |
| 4 | Student A taps **Back To Booking** | The popup closes and the app returns to the Activity Event list of `AUTO-BW-EM06` | QA definition 2026-10-09. Today the app opens the Event Master list instead — known bug LT-112978 |
| 5 | HQ or CM Staff opens the participant list of `AUTO-BW-AE06` in Salesforce | Student A is not in the participant list | Participant count for Student A = 0 |

**Severity:** critical
**Priority:** high

---

### Booking System – External Booking Link – New user – Link expires during registration – Link-expired page and no records created

**ID:** PX-19119 (update)

**Description:** LT-77083 — State Transition (open → expired before submit) — An external user who submits the registration form after the link expires sees the expired screen and nothing is created in Salesforce.

**Preconditions:**
- Event Master `AUTO-BW-EM07` is open to the booking system with Booking Start Date = 2026-10-05 00:00 and Booking Link Expiration Date = 2026-10-12 23:59
- Activity Event `AUTO-BW-AE07` under `AUTO-BW-EM07` is Published, Event Capacity = 5
- No Contact exists with email `auto-bw-ext-07+<run id>@manabie-test.com`

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | External user opens the external booking link of `AUTO-BW-EM07`, reserves `AUTO-BW-AE07` as a new user and fills every required field on **Register Information** without confirming | **Confirm Registration** is enabled | today = 2026-10-12; expiration = 2026-10-12 23:59 JST → open; email = auto-bw-ext-07+<run id>@manabie-test.com |
| 2 | HQ or CM Staff changes the **Booking Link Expiration Date** of `AUTO-BW-EM07` to 2026-10-11 and saves | The Event Master saves with expiration 2026-10-11 23:59 | Simulates the link passing midnight |
| 3 | External user clicks **Confirm Registration** | The app replaces the form with the full page `The link has been expired`; there is no **Back To Booking** button | New-user registration path (register form) — code routes to the expired page, not the expired popup |
| 4 | HQ or CM Staff searches Salesforce for the test email and opens the participant list of `AUTO-BW-AE07` | No Contact, no Application and no participant exist for the test email | |

**Severity:** critical
**Priority:** high

---

## Suite: Booking System – Eligibility (Target Segment and Master Participant)

### Booking System – Learner App – Student outside target segment and participant list – Event Master not listed

**ID:** PX-19017 (update)

**Description:** LT-75474 regression — Decision Table (target segment = No, participant list = No → hidden) — The booking system list hides an Event Master from a student who matches no target segment and is not a master participant.

**Preconditions:**
- Event Master `AUTO-BW-EM08` is open to the booking system with Booking Start Date = 2026-10-05 00:00 and Booking Link Expiration Date = 2026-10-19 23:59
- `AUTO-BW-EM08` has Target Location = Location A and Target Grade = Grade 1
- The Master Participant list of `AUTO-BW-EM08` is empty
- Activity Event `AUTO-BW-AE08` under `AUTO-BW-EM08` is Published at Location A
- Student X is enrolled at Location D in Grade 3
- Student Y is enrolled at Location A in Grade 1 (control student)

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Student Y logs in to the Learner App and opens **Booking System** | `AUTO-BW-EM08` is listed | Location A + Grade 1 → matches target segment |
| 2 | Student X logs in to the Learner App and opens **Booking System** | `AUTO-BW-EM08` is not listed | Location D + Grade 3 → no match; not a master participant |

**Severity:** major
**Priority:** high

---

### Booking System – Booking Link – Student outside target segment and master participant – Activity Event list shown and reservation recorded

**ID:** PX-19129 (repurposed; the old "permission message" expectation is obsolete)

**Description:** LT-73558 AC "Student/Parent open booking link of an event master" — Decision Table (booking link path: target segment and master participant are not checked) — Anyone who opens the booking link and logs in can reserve; the student is then added to the Event Master and Activity Event participants. The in-app path keeps the eligibility filter (PX-19017).

**Preconditions:**
- Event Master `AUTO-BW-EM08`, Activity Event `AUTO-BW-AE08` and Student X are set up as in PX-19017 (Student X: Location D, Grade 3; target = Location A + Grade 1; master participant list empty)
- The **Booking Link** of `AUTO-BW-EM08` is copied from Salesforce
- Feature flag `Event_Enable_AllowViewEventListWithoutLogin` = ON on staging (confirmed 2026-10-09)

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Student X opens the booking link of `AUTO-BW-EM08` in a new browser session | The Activity Event list of `AUTO-BW-EM08` is shown and lists `AUTO-BW-AE08` | Not logged in yet |
| 2 | Student X opens `AUTO-BW-AE08` and taps **Reserve** | The login screen opens | |
| 3 | Student X logs in | The reservation completes, a toast `You have reserved event successfully` is shown and the card shows **Reserved** | |
| 4 | HQ or CM Staff opens `AUTO-BW-EM08` and `AUTO-BW-AE08` in Salesforce | Student X is in the Master Participant list of `AUTO-BW-EM08` and in the participant list of `AUTO-BW-AE08` | Per LT-73558: student added to event master and activity event after reserving |

**Severity:** major
**Priority:** high

---

### Booking System – Booking Link – Parent logged in reserves for a child outside target segment – Reservation recorded for the selected child

**ID:** PX-29684 (pushed 2026-10-11; was NEW-C1 — rewritten; LT-75474 "not eligible" error was closed Won't Do)

**Description:** LT-73558 booking-link AC / LT-98984 (closed: works as designed) — Decision Table — A logged-in parent opening the booking link chooses a child on the student selection screen and can reserve for that child even if the child is outside the target segment.

**Preconditions:**
- Unleash `User_Authentication_Learner_AllowParentUserLogin` = ON and `User_UserManagement_Learner_EnableSwitchChildrenFeature` = ON for the org (otherwise parents cannot log in to the booking flow)
- Event Master `AUTO-BW-EM08` and Activity Event `AUTO-BW-AE08` are set up as in PX-19017
- Parent Q is linked to Student Y (Location A, Grade 1, eligible) and Student X (Location D, Grade 3, not eligible)
- Parent Q is already logged in to Learner Web

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent Q opens the booking link of `AUTO-BW-EM08` | The student selection screen is shown with Student Y and Student X | Booking link opened while logged in (verified layer 2) |
| 2 | Parent Q selects Student X | The Activity Event list of `AUTO-BW-EM08` is shown and lists `AUTO-BW-AE08` | |
| 3 | Parent Q opens `AUTO-BW-AE08`, taps **Reserve** and confirms | A toast `You have reserved event successfully` is shown | |
| 4 | HQ or CM Staff opens the participant list of `AUTO-BW-AE08` | Student X is listed with Reserved By = Register by Parent; Student Y is not listed | Booking recorded for the selected child only |

**Severity:** critical
**Priority:** high

---

### Booking System – Learner App – Parent switches between eligible and non-eligible children – List follows the selected child

**ID:** PX-19016 (update)

**Description:** LT-75473 regression — Decision Table (child eligible → listed; child not eligible → hidden) — When a parent switches the selected child, the Event Master list is re-evaluated each time.

**Preconditions:**
- Event Master `AUTO-BW-EM09` is open to the booking system with Booking Start Date = 2026-10-05 00:00 and Booking Link Expiration Date = 2026-10-19 23:59
- `AUTO-BW-EM09` has Target Location = Location A
- The Master Participant list of `AUTO-BW-EM09` contains Student A only
- Parent P is linked to Student A (Location A) and Student B (Location C, not a master participant)

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P logs in to the Learner App and opens **Booking System** with Student A selected | `AUTO-BW-EM09` is listed | Student A: Location A → eligible |
| 2 | Parent P switches the selected child to Student B | `AUTO-BW-EM09` is no longer listed | Student B: Location C, not a participant → not eligible |
| 3 | Parent P switches the selected child back to Student A | `AUTO-BW-EM09` is listed again | Catches a stale list after switching |

**Severity:** major
**Priority:** high

---

### Booking System – Booking Link (new flow) – Parent with two children not logged in – Child to book for is confirmed before the reservation [TBC PM]

**ID:** PX-29685 (pushed 2026-10-11; was NEW-E1 — new; gap in LT-94694 — no AC, PRD or Figma step for choosing the child)

**Description:** LT-94694 AC 01.3–01.4 / gap — Decision Table (parent, 2 children, not logged in) — After the parent logs in from **Reserve**, the app must make clear which child the reservation is for before it is recorded. Today the code reserves immediately for the app's current (default) child.

**Preconditions:**
- Unleash `User_Authentication_Learner_AllowParentUserLogin` = ON and `User_UserManagement_Learner_EnableSwitchChildrenFeature` = ON for the org (otherwise parents cannot log in to the booking flow)
- Feature flag `Event_Enable_AllowViewEventListWithoutLogin` = ON
- Event Master `AUTO-BW-EM17` is open to the booking system (start 2026-10-05 00:00, expiration 2026-10-19 23:59); Activity Event `AUTO-BW-AE17` is Published, capacity 5
- Parent R is linked to Student R1 (default child at login) and Student R2
- Parent R is not logged in

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent R opens the booking link of `AUTO-BW-EM17` | The Activity Event list is shown without login | |
| 2 | Parent R opens `AUTO-BW-AE17` and taps **Reserve** | The login screen opens | |
| 3 | Parent R logs in | The app asks Parent R to choose Student R1 or Student R2 before reserving [TBC PM — current code skips this and reserves for Student R1] | Expected per PM comment 2026-10-07: "they have to select which student to reserve for" |
| 4 | Parent R selects Student R2 and confirms | A toast `You have reserved event successfully` is shown | |
| 5 | HQ or CM Staff opens the participant list of `AUTO-BW-AE17` | Student R2 is listed; Student R1 is not | |

**Severity:** critical
**Priority:** high

---

### Booking System – Booking Link – Parent with two children already logged in – Student selection screen decides who is booked

**ID:** PX-29686 (pushed 2026-10-11; was NEW-E2 — new; existing behaviour, verified layer 2)

**Description:** LT-73558 booking-link AC — Decision Table (parent logged in, 2 children) — Opening the booking link while logged in shows the student selection screen first, and the reservation is recorded for the chosen child.

**Preconditions:**
- Unleash `User_Authentication_Learner_AllowParentUserLogin` = ON and `User_UserManagement_Learner_EnableSwitchChildrenFeature` = ON for the org (otherwise parents cannot log in to the booking flow)
- Event Master `AUTO-BW-EM17` and Activity Event `AUTO-BW-AE18` (capacity 5) are set up as in NEW-E1
- Parent R is linked to Student R1 (default) and Student R2 and is logged in to Learner Web

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent R opens the booking link of `AUTO-BW-EM17` | The student selection screen lists Student R1 and Student R2 | URL contains `verified_layer=2` |
| 2 | Parent R selects Student R2 | The Activity Event list of `AUTO-BW-EM17` is shown | |
| 3 | Parent R opens `AUTO-BW-AE18`, taps **Reserve** and confirms | A toast `You have reserved event successfully` is shown and the card shows **Reserved** | |
| 4 | HQ or CM Staff opens the participant list of `AUTO-BW-AE18` | Student R2 is listed with Reserved By = Register by Parent; Student R1 is not | |

**Severity:** critical
**Priority:** high

---

### Booking System – Learner Web – Parent refreshes the Event Master page after switching child – Booking stays with the selected child

**ID:** PX-29687 (pushed 2026-10-11; was NEW-E3 — new; regression LT-100192)

**Description:** Regression LT-100192 — State Transition (switch child → refresh → reserve) — Refreshing the page must not silently move the parent back to the default child and book the wrong student.

**Preconditions:**
- Unleash `User_Authentication_Learner_AllowParentUserLogin` = ON and `User_UserManagement_Learner_EnableSwitchChildrenFeature` = ON for the org (otherwise parents cannot log in to the booking flow)
- Event Master `AUTO-BW-EM18` is open to the booking system with Target Location = Location A; Activity Event `AUTO-BW-AE19` is Published, capacity 5
- Parent R is linked to Student R1 (default, Location D, not eligible) and Student R2 (Location A, eligible)
- Parent R is logged in to Learner Web (mobile viewport 390×844)

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent R switches the active child to Student R2 and opens Calendar > Booking System > `AUTO-BW-EM18` | The Activity Event list shows `AUTO-BW-AE19` | |
| 2 | Parent R refreshes the browser page | The page still shows Student R2 as the active child and `AUTO-BW-AE19` is listed | |
| 3 | Parent R reserves `AUTO-BW-AE19` | A toast `You have reserved event successfully` is shown | |
| 4 | HQ or CM Staff opens the participant list of `AUTO-BW-AE19` | Student R2 is listed; Student R1 is not | |

**Severity:** critical
**Priority:** high

---

### Booking System – Booking Link – Existing account logged in – Booking link expires while activity detail is open – Expired popup and Back To Booking

**ID:** PX-29677 (created in Qase 2026-10-09, suite 2620; was NEW-F1)

**Description:** LT-77083 / LT-73841 — State Transition (open → expired before reserve) — A user who opened the booking link and logged in with an existing account gets the expired popup (not the link-expired page) when the link expires before they reserve.

**Preconditions:**
- Event Master `AUTO-BW-EM19` is open to the booking system with Booking Start Date = 2026-10-05 00:00 and Booking Link Expiration Date = 2026-10-12 23:59
- Activity Event `AUTO-BW-AE20` is Published, capacity 5
- Student A has an existing Learner account and no participant record on `AUTO-BW-AE20`

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Student A opens the booking link of `AUTO-BW-EM19`, logs in and opens `AUTO-BW-AE20` | The activity detail shows an enabled **Reserve** button | today = 2026-10-12 |
| 2 | HQ or CM Staff changes the **Booking Link Expiration Date** of `AUTO-BW-EM19` to 2026-10-11 and saves | The Event Master saves with expiration 2026-10-11 23:59 | Simulates passing midnight |
| 3 | Student A taps **Reserve** and confirms | A popup shows `The Event Has Expired`, `The event is no longer available to reserve. Please choose a different slot.` and **Back To Booking** | Server error "Event is expired." |
| 4 | Student A taps **Back To Booking** | The popup closes and the app returns to the Activity Event list of `AUTO-BW-EM19` | QA definition 2026-10-09; today the app opens the Event Master list — known bug LT-112978 |
| 5 | HQ or CM Staff opens the participant list of `AUTO-BW-AE20` | Student A is not listed | |

**Severity:** critical
**Priority:** high

---

## Suite: [Renseikai] Assign Event Participants from Inquiry

### [Renseikai] Assign Event – Inquiry converted in the UI after the Activity Event Reservation Deadline – Contact created, assignment rejected

**ID:** PX-21484 (update)

**Description:** LT-96176 AC 5.3 — Negative — When the Activity Event's Reservation Deadline has passed, converting the Inquiry still creates the Contact, but the student is not added as a participant.

**Preconditions:**
- Feature "Assign Event Participants from Inquiry" is ON for the org
- Feature "Reservation Deadline" is ON for the org
- Event Master `AUTO-BW-EM14` is open to the booking system with Booking Start Date = 2026-10-01 00:00 and Booking Link Expiration Date = 2026-10-31 23:59
- Activity Event `AUTO-BW-AE14` under `AUTO-BW-EM14` is Published with Start Date Time = 2026-10-26 10:00 and Reservation Deadline Date = 2026-10-11 23:59
- Inquiry `AUTO-BW-INQ14` references `AUTO-BW-AE14` and no matching Contact exists

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff creates Inquiry `AUTO-BW-INQ14` in Salesforce with Activity Event = `AUTO-BW-AE14`, then clicks **Convert** and creates a new Contact | The conversion succeeds and the new Contact is created | today = 2026-10-12; Reservation Deadline 2026-10-11 23:59 < now < event start 2026-10-26 10:00 |
| 2 | HQ or CM Staff waits up to 60 seconds and opens the participant list of `AUTO-BW-AE14` | The new Contact is not in the participant list | Poll every 5 s, max 60 s |
| 3 | HQ or CM Staff opens the Contact created in step 1 | The Contact exists with the student name from `AUTO-BW-INQ14` and has no Event Participant record for `AUTO-BW-AE14` | |

**Severity:** major
**Priority:** high

---

### [Renseikai] Assign Event – Inquiry received by API and converted after the Activity Event Reservation Deadline – Contact created, assignment rejected

**ID:** PX-29688 (pushed 2026-10-11; was NEW-D1 — new, from answer Q10: API path)

**Description:** LT-96176 AC 5.3 — Negative — Same rule as PX-21484 when the Inquiry arrives through the partner API and is then converted by staff.

**Preconditions:**
- Same setup as PX-21484 with Activity Event `AUTO-BW-AE15` and Inquiry `AUTO-BW-INQ15`

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | The partner system creates Inquiry `AUTO-BW-INQ15` through the API with Activity Event = `AUTO-BW-AE15` | The API returns 201 and the Inquiry Id | POST /services/data/v60.0/sobjects/Inquiry__c with the LT-96176 sample body + Activity_Event_Id__c = AE15 Id; today = 2026-10-12; Reservation Deadline = 2026-10-11 23:59 |
| 2 | HQ or CM Staff opens `AUTO-BW-INQ15`, clicks **Convert** and creates a new Contact | The new Contact is created | Conversion is always manual in the Inquiry module (LT-96176 solution step 3) |
| 3 | HQ or CM Staff waits up to 60 seconds and opens the participant list of `AUTO-BW-AE15` | The new Contact is not in the participant list | Poll every 5 s, max 60 s |
| 4 | HQ or CM Staff opens the Contact created in step 2 | The Contact exists with the student name sent in the API body and has no Event Participant record for `AUTO-BW-AE15` | |

**Severity:** major
**Priority:** high

---

### [Renseikai] Assign Event – Inquiry converted after the Event Master Booking Link Expiration – Contact created, assignment rejected

**ID:** PX-29689 (pushed 2026-10-11; was NEW-D2 — new; second closing rule in the same check)

**Description:** LT-96176 AC 5.3 — Negative — When the Event Master booking link has expired (Reservation Deadline still open), the assignment is rejected.

**Preconditions:**
- Same features as PX-21484
- Event Master `AUTO-BW-EM16` has Booking Link Expiration Date = 2026-10-11 23:59
- Activity Event `AUTO-BW-AE16` is Published with Start Date Time = 2026-10-26 10:00 and Reservation Deadline Date = 2026-10-20 23:59
- Inquiry `AUTO-BW-INQ16` references `AUTO-BW-AE16` and no matching Contact exists

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff converts `AUTO-BW-INQ16` in the UI and creates a new Contact | The new Contact is created | today = 2026-10-12; expiration 2026-10-11 23:59 < now; Reservation Deadline 2026-10-20 still open |
| 2 | HQ or CM Staff waits up to 60 seconds and opens the participant list of `AUTO-BW-AE16` | The new Contact is not in the participant list | Poll every 5 s, max 60 s |
| 3 | HQ or CM Staff opens the Contact created in step 1 | The Contact exists and has no Event Participant record for `AUTO-BW-AE16` | |

**Severity:** major
**Priority:** high

---
