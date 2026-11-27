# Test Cases: LT-109454 — Form integration to Master Event (Event scope)

## Suite: Learner App – Required Forms – Past Event Cutoff

### Learner App – Past Activity Event – Draft form – Listed and opens read-only with no-longer-editable message

**Description:** AC-11 / BR-12 — Decision Table (past + Draft) — After the viewed Activity Event has ended, a Draft form is still listed and opens read-only.

**Preconditions:**
- Event Master `EM-109454-81` has `Health Survey Form 81` attached.
- Activity Event `AE-81` has End Date Time `2026-11-15 17:00 JST`.
- Participant student `Student 81A` saved `Health Survey Form 81` as Draft before the event ended.
- The Learner App language is English.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 81A` opens `AE-81` on the Learner App. | `Health Survey Form 81` is listed with the **Draft** tag. | today = 2026-11-20 10:00 JST; AE-81 End Date Time = 2026-11-15 17:00 JST |
| 2 | Participant student `Student 81A` taps `Health Survey Form 81`. | The form opens with the saved answers and shows "This form is no longer editable." All fields are read-only. | now > End Date Time → read-only |
| 3 | Participant student `Student 81A` looks for **Save as Draft** and **Submit**. | **Save as Draft** and **Submit** are not available. | |

**Severity:** major
**Priority:** high

---

### Learner App – Past Activity Event – Submitted form – Listed read-only with Submitted tag

**Description:** AC-11 / BR-12 — Decision Table (past + Submitted) — After the viewed Activity Event has ended, a Submitted form is listed and opens read-only.

**Preconditions:**
- Event Master `EM-109454-82` has `Health Survey Form 82` attached.
- Activity Event `AE-82` has End Date Time `2026-11-15 17:00 JST`.
- Participant student `Student 82A` submitted `Health Survey Form 82` before the event ended; processing has not finished (status `Submitted`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 82A` opens `AE-82` on the Learner App. | `Health Survey Form 82` is listed with the **Submitted** tag. | today = 2026-11-20 10:00 JST; AE-82 End Date Time = 2026-11-15 17:00 JST |
| 2 | Participant student `Student 82A` taps `Health Survey Form 82`. | The form opens with the submitted answers, read-only, with no **Submit** button. | status = Submitted |

**Severity:** major
**Priority:** high

---

### Learner App – Past Activity Event – Completed form – Listed read-only with Submitted tag

**Description:** AC-11 / AC-17 / BR-12 — Decision Table (past + Completed) — After the viewed Activity Event has ended, a Completed form is listed with the Submitted tag and opens read-only.

**Preconditions:**
- Event Master `EM-109454-83` has `Health Survey Form 83` attached.
- Activity Event `AE-83` has End Date Time `2026-11-15 17:00 JST`.
- Participant student `Student 83A` submitted `Health Survey Form 83` and processing finished (status `Completed`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 83A` opens `AE-83` on the Learner App. | `Health Survey Form 83` is listed with the **Submitted** tag. | today = 2026-11-20 10:00 JST; AE-83 End Date Time = 2026-11-15 17:00 JST |
| 2 | Participant student `Student 83A` taps `Health Survey Form 83`. | The form opens read-only with the submitted answers. | status = Completed |

**Severity:** major
**Priority:** high

---

### Learner App – Past Activity Event – One form opened and one never opened – Only the opened form listed

**Description:** AC-11 / AC-12 / BR-12 — Decision Table (past + no instance) — After the event has ended, a form the participant never opened is hidden while an opened form is still listed.

**Preconditions:**
- Event Master `EM-109454-84` has `Health Survey Form 84` and `Consent Form 84` attached.
- Activity Event `AE-84` has End Date Time `2026-11-15 17:00 JST`.
- Participant student `Student 84A` saved `Health Survey Form 84` as Draft and never opened `Consent Form 84`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 84A` opens `AE-84` on the Learner App. | **Submit Required Forms** lists only `Health Survey Form 84` (Draft). `Consent Form 84` is not listed and no **Create Form** button is shown. | today = 2026-11-20 10:00 JST; AE-84 End Date Time = 2026-11-15 17:00 JST |

**Severity:** major
**Priority:** high

---

### Learner App – Activity Event end boundary – One minute before end – Form still editable

**Description:** BR-12 — BVA (End Date Time − 1 minute) — One minute before the Activity Event End Date Time, the form can still be edited and submitted.

**Preconditions:**
- Event Master `EM-109454-85` has `Health Survey Form 85` attached.
- Activity Event `AE-85` has End Date Time `2026-11-20 17:00 JST`.
- Student `Student 85A` is a participant of `AE-85` and has never opened the form.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | At `2026-11-20 16:59 JST`, participant student `Student 85A` opens `AE-85`. | `Health Survey Form 85` is listed with the **Create Form** button. | today = 2026-11-20; now = 16:59 JST; End Date Time = 17:00 JST |
| 2 | Participant student `Student 85A` taps **Create Form**, completes the form and taps **Submit**. | The submit success message is shown. | now 16:59 < 17:00 → editable |

**Severity:** major
**Priority:** high

---

### Learner App – Activity Event end boundary – One minute after end – Opened form read-only and unopened form hidden

**Description:** BR-12 — BVA (End Date Time + 1 minute) — One minute after the Activity Event End Date Time, an opened form is read-only and an unopened form is hidden.

**Preconditions:**
- Event Master `EM-109454-86` has `Health Survey Form 86` and `Consent Form 86` attached.
- Activity Event `AE-86` has End Date Time `2026-11-20 17:00 JST`.
- Participant student `Student 86A` saved `Health Survey Form 86` as Draft at `2026-11-20 16:00 JST` and never opened `Consent Form 86`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | At `2026-11-20 17:01 JST`, participant student `Student 86A` opens `AE-86`. | Only `Health Survey Form 86` is listed, with the **Draft** tag. `Consent Form 86` is not listed. | today = 2026-11-20; now = 17:01 JST; End Date Time = 17:00 JST |
| 2 | Participant student `Student 86A` taps `Health Survey Form 86`. | The form opens read-only with "This form is no longer editable." | now 17:01 > 17:00 → read-only |

**Severity:** major
**Priority:** high

---

### Learner App – Student in an ended and an upcoming Activity Event – Form read-only in the ended event and editable in the upcoming event

**Description:** BR-12 (grooming 2026-08-24) — Decision Table — The cutoff follows the End Date Time of the Activity Event being viewed, so the same form is read-only in the ended event and editable in the upcoming one.

**Preconditions:**
- Event Master `EM-109454-87` has `Health Survey Form 87` attached.
- Activity Event `AE-87A` has End Date Time `2026-11-15 17:00 JST`.
- Activity Event `AE-87B` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 87A` is a participant of both `AE-87A` and `AE-87B`.
- `Student 87A` saved `Health Survey Form 87` as Draft.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 87A` opens `AE-87A` and taps `Health Survey Form 87`. | The form opens read-only with "This form is no longer editable." | today = 2026-11-20 10:00 JST; AE-87A End = 2026-11-15 17:00 JST (ended) |
| 2 | Participant student `Student 87A` opens `AE-87B` and taps **Continue Form** on `Health Survey Form 87`. | The form opens editable with the saved Draft answers. | AE-87B End = 2026-12-20 17:00 JST (upcoming) |
| 3 | Participant student `Student 87A` completes the form and taps **Submit**. | The submit success message is shown. | |
| 4 | Participant student `Student 87A` opens `AE-87A` again. | `Health Survey Form 87` shows the **Submitted** tag. | |

**Severity:** major
**Priority:** high

---

### Learner App – Student in two Activity Events with different end times – Deadline follows the event being viewed

**Description:** BR-12 / Figma — Decision Table — The Deadline on the form row is the End Date Time of the Activity Event being viewed.

**Preconditions:**
- Event Master `EM-109454-88` has `Health Survey Form 88` attached.
- Activity Event `AE-88A` has End Date Time `2026-12-20 17:00 JST`.
- Activity Event `AE-88B` has End Date Time `2026-12-27 12:00 JST`.
- Student `Student 88A` is a participant of both events. The Learner App language is English and the device time zone is JST.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 88A` opens `AE-88A`. | `Health Survey Form 88` shows "Deadline: Dec 20 Sun · 17:00". | today = 2026-11-20; AE-88A End = 2026-12-20 17:00 JST |
| 2 | Participant student `Student 88A` opens `AE-88B`. | `Health Survey Form 88` shows "Deadline: Dec 27 Sun · 12:00". | AE-88B End = 2026-12-27 12:00 JST |

**Severity:** minor
**Priority:** medium

---

### Learner App – Cutoff across JST and UTC dates – Device in JST – Editable before and read-only after the end time

**Description:** BR-12 — BVA + time zone — The end time falls on different calendar dates in JST and UTC; with the device in JST the cutoff happens at the end time.

**Preconditions:**
- Event Master `EM-109454-89` has `Health Survey Form 89` attached.
- Activity Event `AE-89` has End Date Time `2026-11-20 00:30 JST` (= `2026-11-19 15:30 UTC`).
- Participant student `Student 89A` saved `Health Survey Form 89` as Draft.
- The device time zone is Asia/Tokyo (JST).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | At `2026-11-20 00:20 JST`, participant student `Student 89A` opens `AE-89` and taps **Continue Form**. | The form opens editable. | now = 2026-11-20 00:20 JST (= 2026-11-19 15:20 UTC); End = 2026-11-20 00:30 JST (= 2026-11-19 15:30 UTC) |
| 2 | At `2026-11-20 00:40 JST`, participant student `Student 89A` reopens `AE-89` and taps `Health Survey Form 89`. | The form opens read-only with "This form is no longer editable." | now = 2026-11-20 00:40 JST (= 2026-11-19 15:40 UTC) → after end |

**Severity:** major
**Priority:** high

---

### Learner App – Cutoff across JST and UTC dates – Device in UTC – Same cutoff moment as in JST

**Description:** BR-12 — BVA + time zone — With the device in UTC, the cutoff happens at the same moment as in JST, not at a different calendar date.

**Preconditions:**
- Event Master `EM-109454-90` has `Health Survey Form 90` attached.
- Activity Event `AE-90` has End Date Time `2026-11-20 00:30 JST` (= `2026-11-19 15:30 UTC`).
- Participant student `Student 90A` saved `Health Survey Form 90` as Draft.
- The device time zone is UTC.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | At `2026-11-19 15:20 UTC`, participant student `Student 90A` opens `AE-90` and taps **Continue Form**. | The form opens editable. | now = 2026-11-19 15:20 UTC (= 2026-11-20 00:20 JST); End = 2026-11-19 15:30 UTC (= 2026-11-20 00:30 JST) |
| 2 | At `2026-11-19 15:40 UTC`, participant student `Student 90A` reopens `AE-90` and taps `Health Survey Form 90`. | The form opens read-only with "This form is no longer editable." | now = 2026-11-19 15:40 UTC (= 2026-11-20 00:40 JST) → after end |

**Severity:** major
**Priority:** high

---

### [Exploratory] Learner App – Form opened before the end time and submitted after – Result recorded for PM review

**Description:** BR-12 — Exploratory — The PRD does not define what happens when a form opened before the Activity Event end time is submitted after it. Record the actual result; if the submission is accepted, report it to the PM.

**Preconditions:**
- Event Master `EM-109454-91` has `Health Survey Form 91` attached.
- Activity Event `AE-91` has End Date Time `2026-11-20 17:00 JST`.
- Student `Student 91A` is a participant of `AE-91`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | At `2026-11-20 16:58 JST`, participant student `Student 91A` opens `Health Survey Form 91` and fills the required fields without submitting. | The form is editable. | today = 2026-11-20; now = 16:58 JST; End = 17:00 JST |
| 2 | At `2026-11-20 17:01 JST`, participant student `Student 91A` taps **Submit** on the still-open form. | The result (accepted with success message, or rejected with an error) is recorded in the test result. | now = 17:01 JST > End |
| 3 | Participant student `Student 91A` reopens `AE-91`. | The status tag shown is recorded and matches the result of step 2. | |

**Severity:** minor
**Priority:** medium

---
