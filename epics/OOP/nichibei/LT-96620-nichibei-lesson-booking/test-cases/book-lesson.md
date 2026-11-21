# Test Cases: LT-96620 — [Nichibei] Lesson Booking System

## Suite: Book a Lesson

### [Nichibei] Lesson Booking – Booking Confirmation Screen – All required fields displayed

**Description:** AC 03.1 — Equivalence Partitioning: Verify the Booking Confirmation Screen shows all required fields: lesson name, date+time, location+classroom, teacher, and optional remarks field.

**Preconditions:**
Student user has active LA. A bookable lesson (Published, available) exists at student's LA location.

| #   | Action                                                     | Expected Result                                                        | Test Data |
| --- | ---------------------------------------------------------- | ---------------------------------------------------------------------- | --------- |
| 1   | Open Lesson Lists and tap "Reserve" on an available lesson | Booking Confirmation Screen opens                                      | —         |
| 2   | View all fields on the screen                              | Lesson Name, Date+Time, Location, Classroom, Teacher are all displayed | —         |
| 3   | View the remarks section                                   | Optional remarks input field is displayed                              | —         |

---

### [Nichibei] Lesson Booking – Book Lesson – Happy path – Student Session created

**Description:** AC 03.2 — BR-12: CRUD Testing: Full booking flow creates a Student Session record with Booking_Flag=TRUE for the correct student and lesson.

**Preconditions:**
Student user has 1 active LA for Location A. A Published, bookable lesson at Location A has available capacity and is within booking deadline.

| #   | Action                                                      | Expected Result                                                              | Test Data |
| --- | ----------------------------------------------------------- | ---------------------------------------------------------------------------- | --------- |
| 1   | Open Lesson Lists and tap "Reserve" on the available lesson | Booking Confirmation Screen opens                                            | —         |
| 2   | Review details and tap "Confirm"                            | Booking submitted                                                            | —         |
| 3   | View the Booking Success Screen                             | Booking success screen is shown with lesson details and action buttons       | —         |
| 4   | Open My Lessons list                                        | The booked lesson appears in My Lessons list                                 | —         |
| 5   | Verify in Salesforce                                        | A Student Session record exists for (student, lesson) with Booking_Flag=TRUE | —         |

---

### [Nichibei] Lesson Booking – Book Lesson – Draft lesson auto-published silently on booking

**Description:** AC 03.2 — BR-13/BR-30: State Transition: When a student books a Draft lesson, the lesson status must be automatically set to Published. This auto-publish must NOT trigger any push notification to other students assigned to the lesson.

**Preconditions:**
Student A and Student B are both assigned to a Draft lesson at Location A (Bookable_Flag=TRUE, available capacity, within booking deadline). Student A will perform the booking.

| #   | Action                                                                                | Expected Result                                               | Test Data |
| --- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------- | --------- |
| 1   | Confirm lesson status = Draft in Salesforce and Student B is assigned                 | Lesson status = Draft; Student B assignment confirmed         | —         |
| 2   | Student A opens Lesson Lists, taps "Reserve" on the Draft lesson, then taps "Confirm" | Booking Success Screen shown                                  | —         |
| 3   | Verify lesson status in Salesforce after booking                                      | Lesson status = Published (auto-published)                    | —         |
| 4   | Check Student B's device for push notifications                                       | No push notification received by Student B                    | —         |
| 5   | Verify no publish notification event logged in system                                 | No notification event created for the auto-publish transition | —         |

---

### [Nichibei] Lesson Booking – Booking Note – Entered note – Saved in dedicated Student Session field

**Description:** AC 03.2 / PBT-3846 — Equivalence Partitioning — An entered booking note is stored unchanged in the dedicated Booking Note field on the Student Session.

**Preconditions:**

- Student is logged in to the Learner App.
- Student has an active Lesson Allocation for Location A.
- Published Lesson A is bookable, has available capacity, and is within the booking deadline.

| #   | Action | Expected Result | Test Data |
| --- | --- | --- | --- |
| 1 | Student opens Lesson Lists and selects **Reserve** for Published Lesson A | The Booking Confirmation Screen opens for Published Lesson A | lesson = Published Lesson A |
| 2 | Student enters `Please arrange front row seat` in **Add a note (Optional)** | The note input shows `Please arrange front row seat` | booking_note = `Please arrange front row seat` |
| 3 | Student selects **Confirm Reservation** | The Booking Success Screen is shown | booking_note = `Please arrange front row seat` |
| 4 | HQ or CM Staff opens the Student Session created for Student and Published Lesson A in Salesforce | The **Booking Note** (`予約備考`) field value is exactly `Please arrange front row seat`, with no added prefix | expected_booking_note = `Please arrange front row seat` |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Booking – Rebooking after cancellation – Same lesson within deadlines – New Student Session created

**Description:** AC 03.2 + AC 04.4 — State Transition Testing — A student can book the same lesson again after cancelling their self-booked session within the applicable deadlines.

**Preconditions:**

- Student is logged in to the Learner App.
- Student has an active Lesson Allocation for Location A.
- Published Lesson A is bookable, has available capacity, and has no Student Session for Student.
- Booking deadline is `2026-11-04 17:00 JST`.
- Cancellation deadline is `2026-11-04 22:30 JST`.

| # | Action | Expected Result | Test Data |
| --- | --- | --- | --- |
| 1 | Student opens Lesson Lists and books Published Lesson A | The Booking Success Screen is shown and one Student Session is created | lesson_start = `2026-11-05 00:30 JST` (= `2026-11-04 15:30 UTC`); initial_booking_time = `2026-11-03 23:30 JST` (= `2026-11-03 14:30 UTC`) |
| 2 | Student opens My Lessons and confirms cancellation for Published Lesson A | The booking is cancelled and Published Lesson A is removed from My Lessons | cancellation_time = `2026-11-03 23:35 JST` (= `2026-11-03 14:35 UTC`); cancellation_time < cancellation_deadline |
| 3 | HQ or CM Staff confirms that no Student Session remains for Student and Published Lesson A | The cancelled Student Session is deleted | expected_session_count = `0` |
| 4 | Student opens Lesson Lists and books Published Lesson A again | The Booking Success Screen is shown | rebooking_time = `2026-11-03 23:40 JST` (= `2026-11-03 14:40 UTC`); rebooking_time < booking_deadline |
| 5 | HQ or CM Staff opens Student Sessions for Student and Published Lesson A in Salesforce | Exactly one Student Session exists and it was created by the rebooking | expected_session_count = `1`; Booking Flag = `TRUE` |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Booking – Booking Note – Empty note – Dedicated Student Session field remains blank

**Description:** AC 03.2 / PBT-3846 — Equivalence Partitioning — A booking made without a note leaves the dedicated Booking Note field blank.

**Preconditions:**

- Student is logged in to the Learner App.
- Student has an active Lesson Allocation for Location A.
- Published Lesson A is bookable, has available capacity, and is within the booking deadline.

| #   | Action | Expected Result | Test Data |
| --- | --- | --- | --- |
| 1 | Student opens Lesson Lists and selects **Reserve** for Published Lesson A | The Booking Confirmation Screen opens for Published Lesson A | lesson = Published Lesson A |
| 2 | Student leaves **Add a note (Optional)** empty | The note input remains blank | booking_note = empty |
| 3 | Student selects **Confirm Reservation** | The Booking Success Screen is shown | booking_note = empty |
| 4 | HQ or CM Staff opens the Student Session created for Student and Published Lesson A in Salesforce | The **Booking Note** (`予約備考`) field is blank | expected_booking_note = blank |

**Severity:** minor
**Priority:** medium

---

### [Nichibei] Lesson Booking – Salesforce Student Session – Stored note – Booking Note displayed

**Description:** PBT-3846 / LT-111440 — Component — Salesforce displays the dedicated Booking Note field and its stored booking value on the related Student Session.

**Preconditions:**

- Student has a Student Session for Published Lesson A created through the Learner App booking flow.
- The Student Session Booking Note value is `Please arrange front row seat`.
- HQ or CM Staff is logged in to Salesforce.

| # | Action | Expected Result | Test Data |
| --- | --- | --- | --- |
| 1 | HQ or CM Staff opens the Student Session for Student and Published Lesson A in Salesforce | The Student Session record details are displayed | lesson = Published Lesson A |
| 2 | HQ or CM Staff locates the **Booking Note** (`予約備考`) field | The field is displayed and shows `Please arrange front row seat` | expected_booking_note = `Please arrange front row seat` |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Booking – Booking Note – Attendance response submitted later – Booking Note remains unchanged

**Description:** PBT-3846 / LT-111440 — Regression Analysis — A later attendance response does not overwrite the booking note stored on the Student Session.

**Preconditions:**

- Student has a Student Session for Published Lesson A created through the Learner App booking flow.
- The Student Session Booking Note value is `Please arrange front row seat`.
- Student can submit an attendance response for Published Lesson A.
- HQ or CM Staff is logged in to Salesforce.

| # | Action | Expected Result | Test Data |
| --- | --- | --- | --- |
| 1 | Student submits an attendance response for Published Lesson A with `Will arrive 10 minutes late` | The attendance response is accepted | attendance_response = `Will arrive 10 minutes late` |
| 2 | HQ or CM Staff opens the Student Session for Student and Published Lesson A in Salesforce | The Student Session record details are displayed | lesson = Published Lesson A |
| 3 | HQ or CM Staff reviews the Booking Note and Attendance Response values | Booking Note remains `Please arrange front row seat`; Attendance Response shows `Will arrive 10 minutes late` | booking_note = `Please arrange front row seat`; attendance_response = `Will arrive 10 minutes late` |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Booking – Booking Note – Historical Student Session – No Booking Note backfill

**Description:** PBT-3846 / LT-111440 — Regression Analysis — Historical Student Sessions retain existing data and do not receive a Booking Note migration.

**Preconditions:**

- Legacy Student Session A was created before the PBT-3846 Booking Note deployment.
- Legacy Student Session A has Attendance Response value `Booking Note: Existing legacy note`.
- HQ or CM Staff is logged in to Salesforce.

| # | Action | Expected Result | Test Data |
| --- | --- | --- | --- |
| 1 | HQ or CM Staff opens Legacy Student Session A in Salesforce | The Student Session record details are displayed | attendance_response = `Booking Note: Existing legacy note` |
| 2 | HQ or CM Staff reviews the Booking Note and Attendance Response values | Booking Note is blank and Attendance Response remains `Booking Note: Existing legacy note` | expected_booking_note = blank; expected_attendance_response = `Booking Note: Existing legacy note` |

**Severity:** major
**Priority:** high

---

### [Nichibei] Lesson Booking – LA Selection – One active LA – That LA used for booking

**Description:** AC 03.2 — BR-15: Decision Table: When student has exactly one active LA, it is selected for the booking automatically.

**Preconditions:**
Student user has exactly 1 active LA (LA-A). A bookable lesson at LA-A's location is available.

| #   | Action                                        | Expected Result                                      | Test Data |
| --- | --------------------------------------------- | ---------------------------------------------------- | --------- |
| 1   | Book a lesson via app (tap Reserve → Confirm) | Booking Success Screen shown                         | —         |
| 2   | Verify Student Session in Salesforce          | Session is linked to LA-A; points deducted from LA-A | —         |

---

### [Nichibei] Lesson Booking – LA Selection – Location-matching LA prioritized over non-matching

**Description:** AC 03.2 — BR-15: Decision Table (Priority Level 2): When student has 2 active LAs and only one's location matches the lesson location, the location-matching LA is selected.

**Preconditions:**
Student user has 2 active LAs:

- LA-A: location = Location A, active during lesson date
- LA-B: location = Location B, active during lesson date
  Lesson is at Location A.

| #   | Action                                | Expected Result                                              | Test Data |
| --- | ------------------------------------- | ------------------------------------------------------------ | --------- |
| 1   | Book the lesson at Location A via app | Booking Success Screen shown                                 | —         |
| 2   | Verify Student Session in Salesforce  | Session is linked to LA-A (location match); LA-B is not used | —         |

---

### [Nichibei] Lesson Booking – LA Selection – Earliest start date LA selected when locations both match

**Description:** AC 03.2 — BR-15: Decision Table (Priority Level 3): When student has 2 active LAs both with matching location, the LA with the earlier start date is selected.

**Preconditions:**
Student user has 2 active LAs at Location A:

- LA-A: start date = 2026-01-01
- LA-B: start date = 2026-03-01
  Lesson is at Location A. Both LAs are active during lesson date.

| #   | Action                                | Expected Result                                           | Test Data                                        |
| --- | ------------------------------------- | --------------------------------------------------------- | ------------------------------------------------ |
| 1   | Book the lesson at Location A via app | Booking Success Screen shown                              | —                                                |
| 2   | Verify Student Session in Salesforce  | Session is linked to LA-A (earlier start date 2026-01-01) | LA-A start = 2026-01-01; LA-B start = 2026-03-01 |

---

### [Nichibei] Lesson Booking – LA Selection – Earliest created LA selected as final tiebreaker

**Description:** AC 03.2 — BR-15: Decision Table (Priority Level 4): When 2 LAs are equal in location and start date, the LA created earlier is selected.

**Preconditions:**
Student user has 2 active LAs at Location A with the same start date:

- LA-A: created_at = 2026-01-01 09:00
- LA-B: created_at = 2026-01-01 14:00

| #   | Action                               | Expected Result                             | Test Data                                  |
| --- | ------------------------------------ | ------------------------------------------- | ------------------------------------------ |
| 1   | Book a lesson at Location A via app  | Booking Success Screen shown                | —                                          |
| 2   | Verify Student Session in Salesforce | Session is linked to LA-A (created earlier) | LA-A created = 09:00; LA-B created = 14:00 |

---

### [Nichibei] Lesson Booking – Point Consumption – Points deducted from correct Point LA on booking

**Description:** AC 03.2 — BR-31: CRUD Testing: When a student successfully books a lesson, the lesson's Course Category Point_Consumption_Value must be deducted from the selected Point LA (Remaining Points decremented, Consumed Points incremented). Uses the same mechanism as manual staff assignment.

**Preconditions:**
Student has:

- Assignment LA-A: Course = Math, Require_Allocation=TRUE (authorises assignment)
- Point LA-B: Course = General Studies (General_Flag=TRUE), Priority=FALSE, Require_Allocation=FALSE, Remaining Points = 5 pts
  Lesson is at student's LA location, Course = Math. Course Category Point_Consumption_Value = 2 pts.

| #   | Action                                                    | Expected Result                                     | Test Data                                         |
| --- | --------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------- |
| 1   | Record LA-B Remaining Points in Salesforce before booking | Remaining Points = 5 pts; Consumed Points noted     | LA-B Remaining = 5 pts; Course Point Cost = 2 pts |
| 2   | Book the lesson via app (tap Reserve → Confirm)           | Booking Success Screen shown                        | —                                                 |
| 3   | Verify LA-B Remaining Points in Salesforce after booking  | Remaining Points = 3 pts (5 − 2)                    | —                                                 |
| 4   | Verify LA-B Consumed Points in Salesforce after booking   | Consumed Points incremented by 2 pts from pre-value | —                                                 |

---

### [Nichibei] Lesson Booking – Point Consumption – Priority=TRUE Point LA consumed before Priority=FALSE

**Description:** AC 03.2 — BR-31 / Point Priority Algorithm Step 3: When student has both a Priority=TRUE and a Priority=FALSE Point LA for the same course, the Priority=TRUE LA must be selected and consumed first. The Priority=FALSE LA must remain unchanged.

**Preconditions:**
Student has:

- Assignment LA: Course = Math, Require_Allocation=TRUE
- Point LA-1: Course = Math, Priority=TRUE, Require_Allocation=FALSE, Remaining = 10 pts
- Point LA-3: Course = Math, Priority=FALSE, Require_Allocation=FALSE, Remaining = 8 pts
  Lesson course = Math. Course Category Point_Consumption_Value = 2 pts.

| #   | Action                                                      | Expected Result                                           | Test Data                                       |
| --- | ----------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------- |
| 1   | Record LA-1 and LA-3 Remaining Points in Salesforce         | LA-1 Remaining = 10 pts; LA-3 Remaining = 8 pts           | LA-1 = 10 pts; LA-3 = 8 pts; Point Cost = 2 pts |
| 2   | Book the Math lesson via app (tap Reserve → Confirm)        | Booking Success Screen shown                              | —                                               |
| 3   | Verify LA-1 (Priority=TRUE) Remaining Points in Salesforce  | LA-1 Remaining = 8 pts (10 − 2); Priority LA was consumed | —                                               |
| 4   | Verify LA-3 (Priority=FALSE) Remaining Points in Salesforce | LA-3 Remaining = 8 pts unchanged; not consumed            | —                                               |

---

### [Nichibei] Lesson Booking – Validation – Duplicate booking blocked

**Description:** AC 03.3 — BR-16: Negative Testing: Attempting to book a lesson the student is already allocated to must be rejected with the correct error message.

**Preconditions:**
Student user has already booked (or been allocated to) the target lesson. Student attempts to book the same lesson again.

| #   | Action                                                                                            | Expected Result                                            | Test Data |
| --- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------- |
| 1   | Open Lesson Lists                                                                                 | The already-booked lesson is visible (Cancel button shown) | —         |
| 2   | Attempt to submit a second booking for the same lesson (e.g., via rapid double-tap or API replay) | Booking rejected                                           | —         |
| 3   | View error message                                                                                | Error shown: "You have already reserved this lesson."      | —         |
| 4   | Verify Student Session count in Salesforce                                                        | Only 1 Student Session exists for (student, lesson)        | —         |

---

### [Nichibei] Lesson Booking – Validation – Lesson full – Booking blocked

**Description:** AC 03.3 — BR-17: BVA: Booking must be rejected when the lesson has reached maximum capacity at submission time.

**Preconditions:**
A bookable lesson with capacity=1. Another student has already booked it (session count = 1 = capacity).

| #   | Action                                                         | Expected Result                                                       | Test Data    |
| --- | -------------------------------------------------------------- | --------------------------------------------------------------------- | ------------ |
| 1   | Open Lesson Lists                                              | Lesson card visible (may show as full)                                | capacity = 1 |
| 2   | Attempt to book the lesson (e.g., race condition or UI bypass) | Booking rejected at submission                                        | —            |
| 3   | View error message                                             | Error shown: "This lesson is now full. Please choose another lesson." | —            |
| 4   | Verify no new Student Session created                          | Session count in SF remains at capacity                               | —            |

---

### [Nichibei] Lesson Booking – Validation – Past booking deadline – Booking blocked

**Description:** AC 03.3 — BR-18: BVA: Booking must be rejected when submitted after the booking deadline has passed.

**Preconditions:**
Current time is past 5:00 PM JPT the day before the lesson date. Student attempts to submit booking.

| #   | Action                                                             | Expected Result                                                 | Test Data               |
| --- | ------------------------------------------------------------------ | --------------------------------------------------------------- | ----------------------- |
| 1   | Attempt to submit a booking for a lesson past its booking deadline | Booking rejected                                                | deadline already passed |
| 2   | View error message                                                 | Error shown: "The booking deadline has passed for this lesson." | —                       |

---

### [Nichibei] Lesson Booking – Validation – No active LA – Booking blocked

**Description:** AC 03.3 — BR-19: Negative Testing: Booking must be rejected when student has no active Lesson Allocation at submission time.

**Preconditions:**
Student's LA has expired between Lesson Lists and Confirmation step (or LA deleted mid-flow).

| #   | Action                                                        | Expected Result                                                      | Test Data |
| --- | ------------------------------------------------------------- | -------------------------------------------------------------------- | --------- |
| 1   | Begin booking flow (Confirmation Screen already open)         | Booking Confirmation Screen shown                                    | —         |
| 2   | Invalidate student's LA (expire or delete) then tap "Confirm" | Booking rejected                                                     | —         |
| 3   | View error message                                            | Error shown: "You are not eligible to reserve lessons at this time." | —         |

---

### [Nichibei] Lesson Booking – Validation – Insufficient points – Booking blocked

**Description:** AC 03.3 — BR-20/BR-31: Negative Testing: Booking must be rejected when the student's remaining LA points are less than the lesson point cost.

**Preconditions:**
Student user has active LA with 0 remaining points. Lesson point cost > 0.

| #   | Action                                                            | Expected Result                                                       | Test Data                             |
| --- | ----------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------- |
| 1   | Open Lesson Lists and tap "Reserve" on a lesson that costs points | Booking Confirmation Screen opens                                     | remaining points = 0; lesson cost > 0 |
| 2   | Tap "Confirm"                                                     | Booking rejected                                                      | —                                     |
| 3   | View error message                                                | Error shown: "Remaining points are insufficient to book this lesson." | —                                     |

---

### [Nichibei] Lesson Booking – Validation – Rapid double-tap on Confirm – Only one Student Session created

**Description:** AC 03.2 — BR-16 / Client-side Idempotency: When a student taps the "Confirm" button rapidly multiple times during a single booking attempt (e.g., network latency causes student to re-tap thinking the first tap did not register), the server must process only one booking request and create exactly one Student Session. Duplicate in-flight requests must be silently discarded or rejected without creating a second session or charging points twice.

**Preconditions:**
Student A has NOT yet booked Lesson 1. Lesson 1 is bookable (Published, capacity ≥ 2, within deadline).
Student A has an active LA with sufficient points. No existing Student Session for (Student A, Lesson 1).

| #   | Action                                                                                          | Expected Result                                                                                 | Test Data           |
| --- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------- |
| 1   | Student A opens Lesson Lists → taps Reserve on Lesson 1 → Booking Confirmation Screen opens     | Booking Confirmation Screen shown                                                               | Student A; Lesson 1 |
| 2   | Student A taps "Confirm" twice rapidly in quick succession (double-tap or re-tap within ~500ms) | App processes the first tap; second tap is ignored or blocked (button disabled after first tap) | capacity ≥ 2        |
| 3   | Observe the app result                                                                          | Booking Success Screen shown exactly once; no duplicate confirmation dialog or error loop       | —                   |
| 4   | Verify in Salesforce: Student Session count for (Student A, Lesson 1)                           | Exactly 1 Student Session exists with Booking_Flag=TRUE; no duplicate session created           | —                   |
| 5   | Verify lesson capacity count in Salesforce                                                      | Lesson capacity decremented by exactly 1 (not 2); points deducted exactly once from LA          | —                   |

---

### [Nichibei] Lesson Booking – Post-Booking – Booking Success Screen shown

**Description:** AC 03.4 — BR-21: CRUD Testing: After a successful booking, the app navigates to a Booking Success Screen showing lesson details.

**Preconditions:**
Student user has active LA. A bookable Published lesson exists with capacity and within deadline.

| #   | Action                                                   | Expected Result                                                               | Test Data |
| --- | -------------------------------------------------------- | ----------------------------------------------------------------------------- | --------- |
| 1   | Book an available lesson via app (tap Reserve → Confirm) | Booking Success Screen is shown                                               | —         |
| 2   | View the success screen content                          | Lesson name, date+time, location, teacher are displayed on the success screen | —         |

---

### [Nichibei] Lesson Booking – Post-Booking – Lesson appears in My Lessons list

**Description:** AC 03.4 — BR-1: CRUD Testing: After a successful booking, the lesson appears in the student's My Lessons list.

**Preconditions:**
Student user has active LA. My Lessons list is initially empty.

| #   | Action                                          | Expected Result                                    | Test Data |
| --- | ----------------------------------------------- | -------------------------------------------------- | --------- |
| 1   | Confirm My Lessons list is empty before booking | My Lessons list shows empty state                  | —         |
| 2   | Book an available lesson via app                | Booking Success Screen shown                       | —         |
| 3   | Navigate to My Lessons list                     | The newly booked lesson appears in My Lessons list | —         |

---

## Suite: Booking Deadline – Timezone

### [Nichibei] Lesson Booking – Booking Deadline – Device timezone ahead of lesson timezone – Deadline uses lesson timezone

**Description:** AC 03.3 — BR-26: BVA (Timezone): When the student's device timezone is AHEAD of the lesson's timezone, the booking deadline must still be evaluated in the LESSON timezone. A student whose device shows the deadline has not passed must be able to book if lesson timezone confirms they are within deadline.

**Preconditions:**
Lesson timezone = UTC+9 (JST). Student's device timezone = UTC+11 (AEST, 2 hours ahead).
Lesson date = 2026-05-20. Booking deadline = 2026-05-19 17:00 JST.
Current time = 2026-05-19 16:30 JST (within deadline) = 2026-05-19 18:30 AEST.

| #   | Action                                                       | Expected Result                                       | Test Data                                                 |
| --- | ------------------------------------------------------------ | ----------------------------------------------------- | --------------------------------------------------------- |
| 1   | Confirm current JST time = 16:30 (within 17:00 JST deadline) | Within booking deadline in lesson timezone            | Current time: 16:30 JST / 18:30 AEST; Deadline: 17:00 JST |
| 2   | Open Lesson Lists and tap "Reserve" on the lesson            | Booking Confirmation Screen opens                     | —                                                         |
| 3   | Tap "Confirm"                                                | Booking succeeds                                      | —                                                         |
| 4   | View result                                                  | Booking Success Screen shown; Student Session created | —                                                         |

---

### [Nichibei] Lesson Booking – Booking Deadline – Device timezone behind lesson timezone – Deadline uses lesson timezone

**Description:** AC 03.3 — BR-26: BVA (Timezone): When the student's device timezone is BEHIND the lesson's timezone, the booking must be REJECTED if the deadline has passed in the lesson timezone, even if the device clock shows the deadline has not yet passed.

**Preconditions:**
Lesson timezone = UTC+9 (JST). Student's device timezone = UTC+7 (ICT, 2 hours behind).
Lesson date = 2026-05-20. Booking deadline = 2026-05-19 17:00 JST.
Current time = 2026-05-19 17:30 JST (past deadline) = 2026-05-19 15:30 ICT (device appears to show 1.5h before deadline).

| #   | Action                                                                             | Expected Result                                                           | Test Data                                                |
| --- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1   | Confirm current JST time = 17:30 (past 17:00 JST deadline), device shows 15:30 ICT | Past booking deadline in lesson timezone despite device showing otherwise | Current time: 17:30 JST / 15:30 ICT; Deadline: 17:00 JST |
| 2   | Attempt to submit booking (tap Reserve → Confirm)                                  | Booking rejected                                                          | —                                                        |
| 3   | View error message                                                                 | Error shown: "The booking deadline has passed for this lesson."           | —                                                        |

---

## Suite: Multi-Account – Session Isolation

### [Nichibei] Lesson Booking – Multi-Account – Two students same device – Different lessons – Each session isolated

**Description:** AC 03.2 — BR-12: Session Isolation: When two students use the same device sequentially, each booking must create a Student Session for the correct student only. Switching accounts must not contaminate session ownership.

**Preconditions:**
Student 1 and Student 2 have separate accounts on the same device. Both have active LAs.
Lesson 1 is at Student 1’s LA location (bookable, capacity ≥ 2). Lesson 2 is at Student 2’s LA location (bookable, capacity ≥ 2).

| #   | Action                                                                         | Expected Result                                                               | Test Data           |
| --- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ------------------- |
| 1   | Login as Student 1 → open Lesson Lists → tap Reserve on Lesson 1 → tap Confirm | Booking Success Screen shown for Student 1                                    | Student 1; Lesson 1 |
| 2   | Switch account to Student 2 on the same device                                 | Student 2 home screen shown                                                   | Student 2           |
| 3   | Open Lesson Lists → tap Reserve on Lesson 2 → tap Confirm                      | Booking Success Screen shown for Student 2                                    | Student 2; Lesson 2 |
| 4   | Verify in Salesforce: Student Session for (Student 1, Lesson 1)                | Session exists with Booking_Flag=TRUE; student = Student 1                    | —                   |
| 5   | Verify in Salesforce: Student Session for (Student 2, Lesson 2)                | Session exists with Booking_Flag=TRUE; student = Student 2                    | —                   |
| 6   | Verify no cross-contaminated sessions exist                                    | No session for (Student 1, Lesson 2) and no session for (Student 2, Lesson 1) | —                   |

---

### [Nichibei] Lesson Booking – Multi-Account – Two students same device – Same lesson – Two separate sessions created

**Description:** AC 03.2 — BR-12: Session Isolation: When two students use the same device and both book the same lesson, two independent Student Sessions must be created, each linked to the correct student.

**Preconditions:**
Student 1 and Student 2 have separate accounts on the same device. Both have active LAs for the same location.
Lesson 1 is bookable with capacity ≥ 2.

| #   | Action                                                              | Expected Result                                                                                 | Test Data           |
| --- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------- |
| 1   | Login as Student 1 → open Lesson Lists → Reserve Lesson 1 → Confirm | Booking Success Screen shown for Student 1                                                      | Student 1; Lesson 1 |
| 2   | Switch account to Student 2 on the same device                      | Student 2 home screen shown                                                                     | Student 2           |
| 3   | Open Lesson Lists → Reserve Lesson 1 → Confirm                      | Booking Success Screen shown for Student 2                                                      | Student 2; Lesson 1 |
| 4   | Verify in Salesforce: 2 Student Sessions exist for Lesson 1         | Two separate sessions: one for Student 1, one for Student 2, each with Booking_Flag=TRUE        | capacity ≥ 2        |
| 5   | Verify session ownership                                            | Each session’s student field matches the respective student; no session is shared or duplicated | —                   |

---

### [Nichibei] Lesson Booking – Multi-Account – Student books lesson – Switches to Parent – Parent has no booking access

**Description:** AC 06.1 — BR-29: Session Isolation: After a student books a lesson and switches to a parent account on the same device, the parent must NOT have access to any booking features. The student’s session must remain unaffected.

**Preconditions:**
Student and Parent accounts are both accessible on the same device. Student has active LA.
Lesson 1 is bookable (capacity ≥ 1).

| #   | Action                                                            | Expected Result                                                | Test Data       |
| --- | ----------------------------------------------------------------- | -------------------------------------------------------------- | --------------- |
| 1   | Login as Student → open Lesson Lists → Reserve Lesson 1 → Confirm | Booking Success Screen shown; Student Session created          | Student account |
| 2   | Switch account to Parent on the same device                       | Parent home screen shown                                       | Parent account  |
| 3   | Navigate to Reservation List menu area                            | Reservation List menu is NOT visible for Parent                | —               |
| 4   | Verify in Salesforce: Student Session for (Student, Lesson 1)     | Session still exists with Booking_Flag=TRUE; student = Student | —               |

---

### [Nichibei] Lesson Booking – Multi-Account – Parent logged in then switches to Student – Student books lesson correctly

**Description:** AC 06.1 — BR-29: Session Isolation: When a parent is first logged in (with no booking access), then the account is switched to a student on the same device, the student must be able to book normally and the session must be attributed to the student, not the parent.

**Preconditions:**
Parent and Student accounts are both accessible on the same device. Student has active LA.
Lesson 2 is bookable (capacity ≥ 1).

| #   | Action                                                        | Expected Result                                                       | Test Data         |
| --- | ------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------- |
| 1   | Login as Parent → navigate to home screen                     | Parent home screen shown; Reservation List menu NOT visible           | Parent account    |
| 2   | Switch account to Student on the same device                  | Student home screen shown                                             | Student account   |
| 3   | Open Lesson Lists → Reserve Lesson 2 → Confirm                | Booking Success Screen shown                                          | Student; Lesson 2 |
| 4   | Verify in Salesforce: Student Session for (Student, Lesson 2) | Session exists with Booking_Flag=TRUE; student = Student (not Parent) | —                 |
| 5   | Verify no Student Session created for Parent account          | No session linked to Parent for any lesson                            | —                 |

---

## Suite: Manual Assignment – Interaction

### [Nichibei] Lesson Booking – Manual Assignment – Staff assigns student via SF first – Student books same lesson via app – Duplicate blocked

**Description:** AC 03.3 — BR-16 / Lesson-Learned Risk #1: When a staff member has already manually assigned a student to a lesson via Salesforce (creating a Student Session with Booking_Flag=FALSE/blank), and the student then tries to book the same lesson via app, the duplicate allocation must be blocked.

**Preconditions:**
Lesson 1 is bookable (Bookable Flag=TRUE, capacity ≥ 1, within booking deadline).
Staff has already created a Student Session for Student A in Lesson 1 via Salesforce (Booking_Flag=FALSE).

| #   | Action                                                                             | Expected Result                                             | Test Data           |
| --- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------- |
| 1   | Confirm Student Session (Student A, Lesson 1) exists in SF with Booking_Flag=FALSE | Session exists; manual assignment confirmed                 | Student A; Lesson 1 |
| 2   | Login as Student A in Learner App → open Lesson Lists                              | Lesson 1 is visible in Lesson Lists (Bookable Flag=TRUE)    | —                   |
| 3   | Tap Reserve on Lesson 1 → tap Confirm                                              | App returns error: duplicate allocation                     | —                   |
| 4   | Verify in Salesforce                                                               | No second Student Session created for (Student A, Lesson 1) | —                   |

---

### [Nichibei] Lesson Booking – Manual Assignment – Student books via app while staff simultaneously assigns same student via SF – Only one session created

**Description:** AC 03.3 — BR-16 / Lesson-Learned Risk #1 (Concurrency): Race condition test. Student submits booking via app at the same moment staff creates a Student Session for the same (student, lesson) pair in Salesforce. The read-lock must ensure only one session is committed; no duplicate.

**Preconditions:**
Lesson 1 is bookable. Student A has active LA. No existing session for (Student A, Lesson 1).

| #   | Action                                                                                | Expected Result                                                                                  | Test Data           |
| --- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------- |
| 1   | Student A taps Reserve on Lesson 1 → taps Confirm in app                              | Booking request submitted                                                                        | Student A; Lesson 1 |
| 2   | Simultaneously, staff creates Student Session for (Student A, Lesson 1) in Salesforce | Concurrent write attempted                                                                       | Staff; Lesson 1     |
| 3   | Verify in Salesforce: count of Student Sessions for (Student A, Lesson 1)             | Exactly 1 Student Session exists; no duplicate created                                           | —                   |
| 4   | Verify whichever path succeeded (app or staff)                                        | Either app returns Booking Success OR staff save succeeds — not both; the other returns an error | —                   |

---

### [Nichibei] Lesson Booking – Manual Assignment – App-booked lesson deducts points same as manual staff assignment

**Description:** AC 03.2 — BR-31: Points calculation for a self-booked session must be equivalent to the existing manual staff assignment logic. No special override or bypass.

**Preconditions:**
Student A has a known point balance (e.g. 10 points). Lesson 1 costs 1 point per the existing point deduction logic.

| #   | Action                                                                               | Expected Result                                         | Test Data                       |
| --- | ------------------------------------------------------------------------------------ | ------------------------------------------------------- | ------------------------------- |
| 1   | Record Student A's point balance before booking                                      | Balance = 10 points                                     | Student A; initial balance = 10 |
| 2   | Login as Student A → Lesson Lists → Reserve Lesson 1 → Confirm                       | Booking Success Screen shown                            | Student A; Lesson 1             |
| 3   | Check point balance after booking in Salesforce                                      | Balance = 9 points (deducted 1 point)                   | Expected deduction = 1 point    |
| 4   | Compare with equivalent staff-manual assignment point deduction for same lesson type | Deduction amount is identical to manual assignment path | —                               |

---

## Suite: Cross-Midnight – Stale UI

### [Nichibei] Lesson Booking – Cross-Midnight – Lesson visible at 23:58 JST – Crosses midnight – Reserve blocked by server

**Description:** AC 02.2 — BR-7 / Stale UI: When a student loads Lesson Lists just before midnight (23:58 JST on 2026-05-19) and a lesson has lesson_date=2026-05-20 (tomorrow = today+1 ≥ threshold X=1 → visible), then after midnight passes (now 2026-05-20 00:01 JST), that same lesson_date=2026-05-20 becomes "today" and falls below the threshold. The UI still shows Reserve enabled (stale cache), but the server must reject the booking.

**Preconditions:**
Today = 2026-05-19. Partner config: X = 1. Lesson TZ = UTC+9 (JST).
Lesson A: lesson_date=2026-05-20, Bookable_Flag=TRUE, Published, capacity ≥ 1, within booking deadline.
Student has active LA for lesson's location.

| #   | Action                                                                                            | Expected Result                                                    | Test Data                                                               |
| --- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| 1   | At 23:58 JST (2026-05-19), open Lesson Lists                                                      | Lesson A (2026-05-20) is visible; Reserve button enabled           | Time: 23:58 JST 2026-05-19; lesson_date=2026-05-20; X=1                 |
| 2   | Wait without refreshing until 00:01 JST (midnight passes, now 2026-05-20)                         | UI still shows Lesson A with Reserve enabled (stale cache)         | New server date: 2026-05-20; lesson_date=2026-05-20 = today → below X=1 |
| 3   | Tap Reserve on Lesson A → Booking Confirmation Screen opens (stale UI still shows lesson details) | Confirmation Screen shown (opened from stale Lesson Lists state)   | —                                                                       |
| 4   | Tap Confirm                                                                                       | Booking request sent to server                                     | —                                                                       |
| 5   | View server response                                                                              | Booking rejected — lesson no longer meets advance-days requirement | —                                                                       |
| 6   | Verify no Student Session created in Salesforce for (Student, Lesson A)                           | No session created; Student A's My Lessons unchanged               | —                                                                       |

---

### [Nichibei] Lesson Booking – Stale Confirmation Screen – Booking deadline passes while on Confirmation Screen – Confirm blocked

**Description:** AC 03.3 — BR-18 / Stale UI: When a student opens the Booking Confirmation Screen before the deadline (e.g., 16:55 JST), but the booking deadline passes (17:00 JST) while the student is still on the screen, submitting Confirm at 17:01 JST must be rejected even though the Confirmation Screen still shows an active state.

**Preconditions:**
Today = 2026-05-19. Lesson TZ = UTC+9 (JST).
Lesson B: lesson_date=2026-05-20, booking deadline=2026-05-19 17:00 JST.
Student has active LA; Lesson B has capacity ≥ 1.
Student opens Booking Confirmation Screen at 16:55 JST (5 minutes before deadline).

| #   | Action                                                                                 | Expected Result                                                         | Test Data                                                    |
| --- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | At 16:55 JST, tap Reserve on Lesson B → Booking Confirmation Screen opens              | Confirmation Screen shown with lesson details; still within deadline    | Time: 16:55 JST; Deadline: 17:00 JST; lesson_date=2026-05-20 |
| 2   | Student stays on Confirmation Screen without submitting (e.g., reading lesson details) | Confirmation Screen remains open (deadline has not passed yet)          | —                                                            |
| 3   | At 17:01 JST (deadline now passed), tap Confirm without refreshing                     | Booking request sent to server                                          | Time: 17:01 JST (1 min past deadline)                        |
| 4   | View server response                                                                   | Booking rejected: "The booking deadline has passed for this lesson."    | —                                                            |
| 5   | Verify no Student Session created in Salesforce for (Student, Lesson B)                | No session created; booking correctly blocked at server-side validation | —                                                            |

---

## Suite: Post-Booking – Staff View & Data Integrity

### [Nichibei] Lesson Booking – Post-Booking – LA Lesson Allocated count increments by 1 after booking

**Description:** AC 03.2 — BR-12: Data Integrity: When a student books a lesson via app (creating a Student Session with Booking_Flag=TRUE), the linked LA's Lesson_Allocated count must increment by 1 and the LA status must update accordingly. This mirrors the same counter update triggered by manual staff assignment.

**Preconditions:**
Student A has exactly 1 active LA (LA-A). LA-A's Lesson_Allocated = 0; LA Status = "None Assigned".
A bookable Published lesson exists at LA-A's location, within deadline, capacity ≥ 1.

| #   | Action                                                          | Expected Result                                                             | Test Data                                |
| --- | --------------------------------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------- |
| 1   | Record LA-A Lesson_Allocated count in Salesforce before booking | LA-A Lesson_Allocated = 0; Status = "None Assigned"                         | LA-A Lesson_Allocated = 0 before booking |
| 2   | Student A books the lesson via app (tap Reserve → Confirm)      | Booking Success Screen shown                                                | —                                        |
| 3   | Verify LA-A Lesson_Allocated count in Salesforce after booking  | LA-A Lesson_Allocated = 1 (incremented from 0)                              | —                                        |
| 4   | Verify LA-A status in Salesforce after booking                  | LA Status updated to "Partial Assigned" or "Fully Assigned" per total count | —                                        |

---

### [Nichibei] Lesson Booking – Post-Booking – Student appears in BO Lesson Detail student tab after booking

**Description:** AC 03.2 — BR-12: Cross-system: After a student books a lesson via the Learner App, staff must be able to see that student listed in the BO Lesson Detail student tab. The booking creates a Student Session which populates the staff-visible student list.

**Preconditions:**
Student A has active LA. Lesson 1 is bookable (Published, capacity ≥ 1, within deadline). No students currently in Lesson 1 student tab.
Staff account has BO access.

| #   | Action                                                     | Expected Result                                                          | Test Data           |
| --- | ---------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------- |
| 1   | Staff opens BO → navigates to Lesson 1 → opens Student tab | Student tab is empty (no students assigned yet)                          | —                   |
| 2   | Student A books Lesson 1 via app (tap Reserve → Confirm)   | Booking Success Screen shown                                             | Student A; Lesson 1 |
| 3   | Staff refreshes BO Lesson 1 Student tab                    | Student A appears in the student list                                    | —                   |
| 4   | Verify Student A's entry details in the student tab        | Student A's name visible; attendance status shows the booking assignment | —                   |

---

### [Nichibei] Lesson Booking – Post-Booking – Lesson Report Detail auto-created for booked student

**Description:** AC 03.2 — BR-12: Data Integrity: When booking creates a Student Session, a Lesson Report Detail record must be auto-created for (Student, Lesson) in Salesforce. This is the same record created during manual staff assignment and is required for the Collect Attendance workflow.

**Preconditions:**
Student A has active LA. Lesson 1 is bookable (Published, capacity ≥ 1, within deadline).
No Lesson Report Detail record exists for (Student A, Lesson 1) prior to booking.

| #   | Action                                                                        | Expected Result                                                           | Test Data           |
| --- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------- |
| 1   | Verify no Lesson Report Detail exists for (Student A, Lesson 1) in Salesforce | No record found for (Student A, Lesson 1)                                 | Student A; Lesson 1 |
| 2   | Student A books Lesson 1 via app (tap Reserve → Confirm)                      | Booking Success Screen shown                                              | —                   |
| 3   | Verify Lesson Report Detail in Salesforce after booking                       | A Lesson Report Detail record exists for (Student A, Lesson 1)            | —                   |
| 4   | Verify Lesson Report Detail fields                                            | Record is linked to the correct Student, Lesson, and LA; status = Not Yet | —                   |

---

### [Nichibei] Lesson Booking – Post-Booking – Auto-published Draft lesson becomes visible to other assigned students on Mobile

**Description:** AC 03.2 — BR-13: Cross-system: When booking auto-publishes a Draft lesson (lesson transitions Draft → Published), all other students already assigned to that lesson must immediately see it in their Lesson List on the Learner App. Draft lessons are hidden from students; Published lessons are visible.

**Preconditions:**
Lesson 1 is Draft, Bookable_Flag=TRUE, capacity ≥ 2. Both Student A and Student B are assigned (have a Student Session) for Lesson 1.
Student B's Learner App: Lesson 1 is NOT visible (Draft = hidden). Student A will perform the booking.

| #   | Action                                                   | Expected Result                                                                                  | Test Data                    |
| --- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------- |
| 1   | Confirm Lesson 1 status = Draft in Salesforce            | Lesson 1 status = Draft                                                                          | Lesson 1 = Draft             |
| 2   | Student B opens Lesson List on app                       | Lesson 1 is NOT visible to Student B (Draft lessons hidden from students)                        | Student B; Lesson 1 is Draft |
| 3   | Student A books Lesson 1 via app (tap Reserve → Confirm) | Booking Success Screen shown; lesson auto-published silently                                     | Student A books Lesson 1     |
| 4   | Verify Lesson 1 status in Salesforce after booking       | Lesson 1 status = Published                                                                      | —                            |
| 5   | Student B refreshes Lesson List on app                   | Lesson 1 is NOW visible to Student B (Published lesson becomes visible to all assigned students) | —                            |

---

### [Nichibei] Lesson Booking – Post-Booking – Staff can mark attendance for student who booked via app

**Description:** AC 03.2 — BR-12: End-to-end integration: After a student books via app (creating Student Session + Lesson Report Detail), staff must be able to open BO Collect Attendance, locate the student in the list, select an attendance status, save, and have that status persisted. This verifies the full booking-to-attendance pipeline unique to the Nichibei booking flow.

**Preconditions:**
Student A has booked Lesson 1 via app (Booking_Flag=TRUE). Lesson Report Detail auto-created for (Student A, Lesson 1).
Lesson 1 is Published. Staff has BO access with Collect Attendance permission.
No attendance status recorded for Student A on Lesson 1 yet.

| #   | Action                                                                           | Expected Result                                                                                                                            | Test Data           |
| --- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| 1   | Staff opens BO → Lesson List → clicks Collect Attendance entry point on Lesson 1 | Collect Attendance page opens; Student A is listed in the student list (booking created the Lesson Report Detail that populates this list) | Student A; Lesson 1 |
| 2   | Observe Student A's row in Collect Attendance                                    | Student A visible; attendance status = Not Yet; "Booking Note: [remark]" shown if remark was entered at booking time                       | —                   |
| 3   | Staff selects "Attend" for Student A's row                                       | "Attend" radio button selected for Student A; no error                                                                                     | Status = Attend     |
| 4   | Staff clicks Save                                                                | Save success; confirmation shown or page refreshes without error                                                                           | —                   |
| 5   | Staff re-opens Collect Attendance for Lesson 1                                   | Student A's attendance status = "Attend" (persisted correctly)                                                                             | —                   |

---

### [Nichibei] Lesson Booking – Post-Booking – Student submits attendance response for booked lesson via app

**Description:** AC 03.2 / Submit Attendance Flow: After booking a lesson, a student can separately submit an attendance response (remark or status) for that lesson via the Learner App. This "Submit Attendance" response is saved without the "Booking Note: " prefix — it is a distinct field update from the original booking remark and must be visible to staff in BO Collect Attendance.

**Preconditions:**
Student A has booked Lesson 1 (Booking_Flag=TRUE). Lesson 1 is upcoming and Published.
Student A did NOT enter a remark at booking time (booking remark is blank).

| #   | Action                                                                                   | Expected Result                                                                                                       | Test Data                              |
| --- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 1   | Student A opens Learner App → navigates to Lesson List → locates Lesson 1                | Lesson 1 is visible; shows "Cancel" button (booked lesson)                                                            | Student A; Lesson 1                    |
| 2   | Student A opens the Submit Attendance flow for Lesson 1 (tap attendance response option) | Attendance response screen opens with a remark input field                                                            | —                                      |
| 3   | Student A enters remark: "Will arrive 10 minutes late" and submits                       | Submission confirmed; no error shown                                                                                  | remark = "Will arrive 10 minutes late" |
| 4   | Verify Attendance_Response_Remark in Salesforce for (Student A, Lesson 1)                | Field value = "Will arrive 10 minutes late" — NO "Booking Note: " prefix (Submit Attendance flow, not booking remark) | —                                      |
| 5   | Staff opens BO Collect Attendance for Lesson 1 → locates Student A's row                 | Student A's remark field shows "Will arrive 10 minutes late" without "Booking Note: " prefix                          | —                                      |

---

### [Nichibei] Lesson Booking – Reallocation – Student booked via app – Reallocated to new lesson

**Description:** AC 03.2 + Reallocation — Scenario — A Student Session created by Learner App booking completes the standard staff reallocation flow to Lesson B.

**Preconditions:**

- Student is logged in to the Learner App.
- Student has an active Lesson Allocation for Location A.
- Published Lesson A is bookable, has available capacity, and has no Student Session for Student.
- Lesson B has available capacity and is an eligible candidate in the reallocation lesson list.
- HQ or CM Staff has access to the attendance and reallocation functions in Salesforce.

| # | Action | Expected Result | Test Data |
| --- | --- | --- | --- |
| 1 | Student books Published Lesson A from the Learner App | The Booking Success Screen is shown and a Student Session with Booking Flag = `TRUE` is created for Lesson A | lesson_a_start = `2026-11-05 00:30 JST` (= `2026-11-04 15:30 UTC`); booking_time = `2026-11-03 23:30 JST` (= `2026-11-03 14:30 UTC`) |
| 2 | HQ or CM Staff marks Student as **Absent** and selects **Reallocate** for the Student Session in Lesson A | An Open reallocation request is created for Student and Lesson A | original_lesson = Published Lesson A |
| 3 | HQ or CM Staff opens the reallocation request, selects Lesson B, and confirms | Student is added to Lesson B with session type = `Reallocate` | lesson_b_start = `2026-11-06 00:30 JST` (= `2026-11-05 15:30 UTC`) |
| 4 | HQ or CM Staff reviews the reallocation request and Lesson B Student Sessions | The request status is `Approved`, its linked lesson is Lesson B, its reallocation counter increased by `1`, and Student appears in Lesson B as a Reallocate session | expected_request_status = `Approved`; expected_linked_lesson = Lesson B; expected_counter_increment = `1` |

**Severity:** major
**Priority:** high
