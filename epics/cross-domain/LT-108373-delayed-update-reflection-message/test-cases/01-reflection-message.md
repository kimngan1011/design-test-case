# Test Cases: LT-108373 — Learner App – Delayed update-reflection message

## Suite: Learner App – Delayed Update-Reflection Message

### Learner App – Lesson Booking – Reservation succeeds – Reflection notice shown on the confirmation page

**Description:** PBT-3052 / Figma row 1 — Component — Notice under the booked lesson card.

**Preconditions:**
- Student MB-S01 is logged in to the Learner App (language English).
- Lesson Booking is enabled for the org (Lesson_Booking__c = true).
- Lesson BK-L01 (2026-12-02 10:00–10:40, Center A1) is open for booking and has a free seat.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student opens Lesson Booking, selects the Subject of BK-L01, taps Apply, taps Reserve on BK-L01 and taps Confirm Reservation. | The Reservation Confirmed page shows the BK-L01 lesson card. |  |
| 2 | Student reads the area under the lesson card. | An info box shows: It may take a few minutes to be reflected in My Reservations. |  |
| 3 | Student taps View my Reservations. | My Reservations opens (BK-L01 may appear after a short delay). |  |

**Severity:** major
**Priority:** high

---

### Learner App – Lesson Booking – Japanese language – Reflection notice shown in Japanese

**Description:** PBT-3052 — EP — JP text.

**Preconditions:**
- Student MB-S01 is logged in to the Learner App (language Japanese).
- Lesson Booking is enabled for the org (Lesson_Booking__c = true).
- Lesson BK-L01 (2026-12-02 10:00–10:40, Center A1) is open for booking and has a free seat.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student reserves BK-L01. | The confirmation page is shown. | language = ja |
| 2 | Student reads the info box. | The text is 予約一覧への反映には数分ほどかかる場合があります。 |  |

**Severity:** minor
**Priority:** medium

---

### Learner App – Lesson Booking – Reservation fails – Reflection notice not shown

**Description:** Code (isSuccess only) — Negative — Failed reservation shows the error result without the notice.

**Preconditions:**
- Student MB-S01 is logged in to the Learner App (language English).
- Lesson Booking is enabled for the org (Lesson_Booking__c = true).
- Lesson BK-L02 becomes full after the Reserve screen is opened (another student takes the last seat).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student opens Reserve for BK-L02, another student fills the last seat, then Student taps Submit. | The failure result is shown. |  |
| 2 | Student reads the page. | No reflection info box is shown. |  |

**Severity:** minor
**Priority:** medium

---

### Learner App – Event Booking – Reservation succeeds – Reflection notice shown

**Description:** PBT-3052 / Figma row 2 — Component — Event booking must show the same notice. Staging 2026-11-16: FAIL — only a one-line snackbar "You have reserved event successfully" (manabie_event not changed, spec Q1).

**Preconditions:**
- Student MB-S01 is logged in to the Learner App (language English).
- Student is eligible for Event Master EM-108373 (Booking Link Expiration Date in the future, Reservation Deadline Hours set) with Activity Event AE-108373-01 (2026-12-05 09:00) that has free capacity.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student opens EM-108373 in the Booking System, taps Reserve on AE-108373-01 and taps Submit. | The Reservation Confirmed page is shown. |  |
| 2 | Student reads the result. | The info It may take a few minutes to be reflected in My Reservations. is shown. |  |

**Severity:** major
**Priority:** high

---

### Learner App – Submit Attendance – Lesson – Success – Two-line message with calendar reflection notice

**Description:** PBT-3052 / Figma row 3 — Component — Snackbar at the top of the screen.

**Preconditions:**
- Student MB-S01 is logged in to the Learner App (language English).
- Student MB-S01 is assigned to lesson AT-L01 on 2026-12-20 09:00 with Attendance Response not yet submitted.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student opens Calendar › Submit Attendance, selects AT-L01, taps Next, selects Absent, enters a reason and taps Submit. | The Calendar is shown. |  |
| 2 | Student reads the green message at the top. | Line 1: Attendance was submitted successfully. Line 2: It may take a few minutes to be reflected in the calendar. |  |

**Severity:** major
**Priority:** high

---

### Learner App – Submit Attendance – Japanese language – Two-line message in Japanese

**Description:** PBT-3052 — EP — JP text.

**Preconditions:**
- Student MB-S01 is logged in to the Learner App (language Japanese).
- Student MB-S01 is assigned to lesson AT-L02 on 2026-12-21 09:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student submits Absent for AT-L02. | The Calendar is shown. | language = ja |
| 2 | Student reads the message. | Line 1: 出欠の送信が完了しました. Line 2: カレンダーへの反映には数分ほどかかる場合があります。 |  |

**Severity:** minor
**Priority:** medium

---

### Learner App – Submit Attendance – Event – Success – Two-line message with calendar reflection notice

**Description:** PBT-3052 — Component — Event attendance response uses the same message.

**Preconditions:**
- Student MB-S01 is logged in to the Learner App (language English).
- Student MB-S01 is a participant of Activity Event AE-108373-02 (2026-12-22 10:00) that asks for attendance response.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student opens Calendar › Submit Attendance › Events, selects AE-108373-02 and submits response Attend. | The success message is shown. |  |
| 2 | Student reads the message. | Line 1: Attendance was submitted successfully. Line 2: It may take a few minutes to be reflected in the calendar. |  |

**Severity:** major
**Priority:** high

---

### Learner App – Submit Attendance – Message closed – Calendar still usable and later shows the response

**Description:** PBT-3052 — Regression — Closing the message has no side effect; the change appears after the delay.

**Preconditions:**
- Student MB-S01 is logged in to the Learner App (language English).
- Student MB-S01 is assigned to lesson AT-L03 on 2026-12-23 09:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student submits Absent for AT-L03 and waits until the message disappears (or taps its close icon if one is shown). | The message closes and the Calendar stays on the same month. |  |
| 2 | Student pulls to refresh the Calendar after a few minutes. | AT-L03 shows the response Absent. |  |
| 3 | HQ or CM Staff opens AT-L03 in Salesforce. | The student's attendance response is Absent. |  |

**Severity:** minor
**Priority:** medium

---

### Learner App – Parent account – Submit Attendance for a child – Same two-line message

**Description:** PBT-3052 — Permission Matrix — Parent view.

**Preconditions:**
- Parent MB-P01 linked to Student MB-S01 is logged in to the Learner App.
- MB-S01 is assigned to lesson AT-L04 on 2026-12-24 09:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Parent selects MB-S01 and submits Absent for AT-L04. | The two-line message with the calendar reflection notice is shown. |  |

**Severity:** minor
**Priority:** medium

---
