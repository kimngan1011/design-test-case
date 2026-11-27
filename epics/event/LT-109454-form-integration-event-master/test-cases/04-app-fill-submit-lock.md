# Test Cases: LT-109454 — Form integration to Master Event (Event scope)

## Suite: Learner App – Required Forms – Fill, Submit & Lock

### Learner App – Required Form – Never opened – Listed without status tag and opens a new form

**Description:** AC-07 — Decision Table — A form the participant has never opened is listed without a status tag; tapping the row creates the instance and opens a new form (the app has no separate Create Form button — the whole row is the entry point).

**Preconditions:**
- Event Master `EM-109454-61` has `Health Survey Form 61` attached.
- Activity Event `AE-61` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 61A` is a participant of `AE-61` and has never opened `Health Survey Form 61`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 61A` opens `AE-61` on the Learner App. | `Health Survey Form 61` is listed with its name, "Deadline: Dec 20 (Sun) · 17:00" and the › arrow. No status tag is shown. | today = 2026-11-20; status = not opened |
| 2 | Participant student `Student 61A` taps the `Health Survey Form 61` row. | An editable new form opens with no answers filled. | |

**Severity:** minor
**Priority:** medium

---

### Learner App – Required Form – Draft saved – Continue Form button and Draft tag shown

**Description:** AC-07 / AC-17 / PRD §11 — Decision Table — A form with an unsubmitted Draft shows the Draft tag and the Continue Form button, and reopens the Draft.

**Preconditions:**
- Event Master `EM-109454-62` has `Health Survey Form 62` attached.
- Activity Event `AE-62` has End Date Time `2026-12-20 17:00 JST`.
- Participant student `Student 62A` saved `Health Survey Form 62` as Draft with Health Condition = `Good`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 62A` opens `AE-62` on the Learner App. | `Health Survey Form 62` shows the **Draft** tag and the **Continue Form** button. | today = 2026-11-20; status = Draft |
| 2 | Participant student `Student 62A` taps **Continue Form**. | The form opens with Health Condition = `Good`. | |

**Severity:** minor
**Priority:** medium

---

### Learner App – Required Form – Opened, closed and opened again – Only one form record kept

**Description:** AC-08 / NFR-02 — CRUD (idempotency) — Opening the same form several times creates only one form record for the student, linked to this Event Master's required form.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-63` has `Health Survey Form 63` attached.
- Activity Event `AE-63` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 63A` is a participant of `AE-63` and has never opened the form.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 63A` taps `Health Survey Form 63`, then goes back without saving. | The Activity Event detail is shown again. | today = 2026-11-20 |
| 2 | Participant student `Student 63A` taps `Health Survey Form 63` again and goes back. | The Activity Event detail is shown again. | |
| 3 | Staff opens the Web Form Submissions list and searches for `Student 63A` and `Health Survey Form 63`. | Exactly one record exists, with Status `Form Sent` and Link Context Key `as:<Id of the required form on EM-109454-63>`. | expected_count = 1 |

**Severity:** critical
**Priority:** high

---

### Learner App – Required Form – Student in two Activity Events of the same Event Master – Same form and status in both

**Description:** AC-08 — Data integrity — A student who participates in two Activity Events of one Event Master has one form instance shown with the same status in both events.

**Preconditions:**
- Event Master `EM-109454-64` has `Health Survey Form 64` attached.
- Activity Events `AE-64A` (End Date Time `2026-12-20 17:00 JST`) and `AE-64B` (End Date Time `2026-12-27 17:00 JST`) belong to `EM-109454-64`.
- Student `Student 64A` is a participant of both `AE-64A` and `AE-64B`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 64A` opens `AE-64A`, taps `Health Survey Form 64`, fills Health Condition = `Good` and taps **Save as Draft**. | The draft success message is shown and the form shows the **Draft** tag. | today = 2026-11-20 |
| 2 | Participant student `Student 64A` opens `AE-64B`. | `Health Survey Form 64` shows the **Draft** tag. | |
| 3 | Participant student `Student 64A` taps **Continue Form** in `AE-64B`. | The form opens with Health Condition = `Good`. | |
| 4 | Staff opens the Web Form Submissions list for `Student 64A` and `Health Survey Form 64`. | Exactly one record exists, with Status `Draft`. | expected_count = 1 |

**Severity:** critical
**Priority:** high

---

### Learner App – Required Form – Parent and student open the same form at the same time – Only one form record created

**Description:** AC-08 / NFR-02 — Concurrent — When the participant student and the linked parent open the same form at the same time, only one form record exists.

**Preconditions:**
- Event Master `EM-109454-65` has `Health Survey Form 65` attached.
- Activity Event `AE-65` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 65A` is a participant of `AE-65` and has never opened the form.
- Parent `Parent 65P` is linked to `Student 65A`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 65A` on device 1 and linked parent `Parent 65P` on device 2 tap `Health Survey Form 65` at the same time. | The form opens on both devices. | today = 2026-11-20 |
| 2 | Linked parent `Parent 65P` fills Health Condition = `Good` and taps **Save as Draft**. | The draft success message is shown. | |
| 3 | Staff opens the Web Form Submissions list for `Student 65A` and `Health Survey Form 65`. | Exactly one record exists, with Status `Draft`. | expected_count = 1 |

**Severity:** critical
**Priority:** high

---

### Learner App – Required Form – Save as Draft in English – Draft message and Draft status shown

**Description:** AC-09 / AC-16 — State Transition — Saving a form as Draft shows the English draft success message and the Draft status on the app and on Salesforce.

**Preconditions:**
- Event Master `EM-109454-66` has `Health Survey Form 66` attached.
- Activity Event `AE-66` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 66A` is a participant of `AE-66`. The Learner App language is English.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 66A` opens `Health Survey Form 66`, fills Health Condition = `Good` and taps **Save as Draft**. | A message with title "Success" and body "Your Health Survey Form 66 has been successfully saved as draft." is shown. | today = 2026-11-20 |
| 2 | Participant student `Student 66A` looks at the form row in `AE-66`. | The form shows the **Draft** tag. | |
| 3 | Staff opens the Event Participant detail of `Student 66A`. | `Health Survey Form 66` shows Status `Draft`. | |

**Severity:** minor
**Priority:** medium

---

### Learner App – Required Form – Save as Draft in Japanese – Japanese draft message shown

**Description:** AC-16 — Component — Saving as Draft with the app in Japanese shows the Japanese draft message.

**Preconditions:**
- Event Master `EM-109454-67` has `Health Survey Form 67` attached.
- Activity Event `AE-67` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 67A` is a participant of `AE-67`. The Learner App language is Japanese.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 67A` opens `Health Survey Form 67`, fills the required fields and taps **Save as Draft**. | A message with title "保存完了" and body "Health Survey Form 67の回答の下書きが保存されました。" is shown. | today = 2026-11-20; language = Japanese |

**Severity:** minor
**Priority:** medium

---

### Learner App – Required Form – Submit in English – Submit message and Submitted tag shown

**Description:** AC-10 / AC-16 / AC-17 — State Transition — Submitting a form shows the English submit success message and the Submitted status on the app and on Salesforce.

**Preconditions:**
- Event Master `EM-109454-68` has `Health Survey Form 68` attached.
- Activity Event `AE-68` has End Date Time `2026-12-20 17:00 JST`.
- Participant student `Student 68A` has a Draft on `Health Survey Form 68`. The Learner App language is English.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 68A` taps **Continue Form**, completes all required fields and taps **Submit**. | A message with title "Success" and body "Your Health Survey Form 68 has been successfully submitted." is shown. | today = 2026-11-20 |
| 2 | Participant student `Student 68A` looks at the form row in `AE-68`. | The form shows the **Submitted** tag. | |
| 3 | Staff opens the Event Participant detail of `Student 68A`. | `Health Survey Form 68` shows Status `Submitted`. | |

**Severity:** minor
**Priority:** medium

---

### Learner App – Required Form – Submit in Japanese – Japanese submit message shown

**Description:** AC-16 — Component — Submitting with the app in Japanese shows the Japanese submit message.

**Preconditions:**
- Event Master `EM-109454-69` has `Health Survey Form 69` attached.
- Activity Event `AE-69` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 69A` is a participant of `AE-69`. The Learner App language is Japanese.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 69A` opens `Health Survey Form 69`, completes all required fields and taps **Submit**. | A message with title "送信完了" and body "Health Survey Form 69の回答が送信されました。" is shown. | today = 2026-11-20; language = Japanese |

**Severity:** minor
**Priority:** medium

---

### Learner App – Required Form – Save fails while offline – No success message shown

**Description:** AC-16 — Negative — No success message is shown when saving or submitting fails.

**Preconditions:**
- Event Master `EM-109454-70` has `Health Survey Form 70` attached.
- Activity Event `AE-70` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 70A` is a participant of `AE-70`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 70A` opens `Health Survey Form 70` and fills the required fields. | The form shows the entered values. | today = 2026-11-20 |
| 2 | The device network is turned off, then participant student `Student 70A` taps **Submit**. | No success message is shown. The form row does not show the **Submitted** tag after the network is restored and the page is reloaded. | network = off |

**Severity:** minor
**Priority:** medium

---

### Learner App – Required Form – Processing completed – Submitted tag still shown

**Description:** AC-17 — State Transition — After processing changes the status from Submitted to Completed, the app still shows the Submitted tag.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-71` has `Health Survey Form 71` attached.
- Activity Event `AE-71` has End Date Time `2026-12-20 17:00 JST`.
- Participant student `Student 71A` submitted `Health Survey Form 71`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the Web Form Submissions list and waits until the submission of `Student 71A` shows Status `Completed`. | The status is `Completed`. | today = 2026-11-20 |
| 2 | Participant student `Student 71A` reopens `AE-71` on the Learner App. | `Health Survey Form 71` shows the **Submitted** tag. No separate "Completed" tag is shown. | status = Completed |

**Severity:** major
**Priority:** high

---

### Learner App – Required Form – Second parent submits while first submission is still processing – Submission rejected and first data kept

**Description:** AC-18 / BR-14 — Decision Table (first status = Submitted) — When the first linked user's submission is still Submitted (not yet Completed), a second linked user's submit is rejected and the first data is kept.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-72` has `Health Survey Form 72` attached (Web Form Config One Time Use Only checked).
- Activity Event `AE-72` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 72A` is a participant of `AE-72`.
- Parents `Parent 72P` and `Parent 72Q` are both linked to `Student 72A`.
- Both parents have `Health Survey Form 72` open on their own devices (language English).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Linked parent `Parent 72P` enters Additional Notes = `From P` and taps **Submit**. | The submit success message is shown. | today = 2026-11-20 |
| 2 | Staff confirms the submission of `Student 72A` shows Status `Submitted` (not yet `Completed`). | The status is `Submitted`. | first_status = Submitted |
| 3 | Linked parent `Parent 72Q` enters Additional Notes = `From Q` and taps **Submit**. | The error "This form has already been submitted." is shown and the form becomes read-only. | |
| 4 | Staff opens the submission of `Student 72A`. | The Form Data shows Additional Notes = `From P`. There is still exactly one submission for `Student 72A`. | expected_notes = From P |

**Severity:** critical
**Priority:** high

---

### Learner App – Required Form – Second parent submit rejected in Japanese – Japanese error shown

**Description:** AC-18 / PRD §11 — Component — The already-submitted error is shown in Japanese when the app language is Japanese.

**Preconditions:**
- Event Master `EM-109454-73` has `Health Survey Form 73` attached.
- Activity Event `AE-73` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 73A` is a participant of `AE-73`.
- Parents `Parent 73P` and `Parent 73Q` are both linked to `Student 73A`. `Parent 73Q` uses the app in Japanese.
- Both parents have `Health Survey Form 73` open.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Linked parent `Parent 73P` completes the form and taps **Submit**. | The submit success message is shown. | today = 2026-11-20 |
| 2 | Linked parent `Parent 73Q` completes the form and taps **送信** (Submit). | The error "このフォームはすでに送信済みです。" is shown and the form becomes read-only. | language = Japanese |

**Severity:** major
**Priority:** high

---

### Learner App – Required Form – Already submitted – Form opens read-only and cannot be submitted again

**Description:** AC-13 / AC-18 — State Transition (blocked) — A submitted form reopened by the participant or the linked parent is read-only.

**Preconditions:**
- Event Master `EM-109454-74` has `Health Survey Form 74` attached.
- Activity Event `AE-74` has End Date Time `2026-12-20 17:00 JST`.
- Participant student `Student 74A` submitted `Health Survey Form 74`.
- Parent `Parent 74P` is linked to `Student 74A`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 74A` taps `Health Survey Form 74` in `AE-74`. | The form opens with the submitted answers. All fields are read-only and **Save as Draft** / **Submit** are not available. | today = 2026-11-20 |
| 2 | Linked parent `Parent 74P` taps `Health Survey Form 74` in `AE-74`. | The form opens read-only with the same answers. | |

**Severity:** major
**Priority:** high

---

### Learner App – Required Form – Participant removed while the form is open – Submission accepted and processed

**Description:** PRD BR-15 — Negative (known limitation) — If the participant is removed while the form is open, the submit still succeeds and is processed.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-75` has `Health Survey Form 75` attached.
- Activity Event `AE-75` (End Date Time `2026-12-20 17:00 JST`) is the only Activity Event of `EM-109454-75` that has `Student 75A` as a participant.
- Linked parent `Parent 75P` has `Health Survey Form 75` open for `Student 75A`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff removes `Student 75A` from `AE-75`. | `Student 75A` is no longer a participant of `AE-75`. | today = 2026-11-20 |
| 2 | Linked parent `Parent 75P` completes the open form and taps **Submit**. | The submit success message is shown. No error is shown. | |
| 3 | Staff opens the Web Form Submissions list for `Student 75A` and `Health Survey Form 75`. | A submission exists with Status `Submitted`, and later `Completed` after processing. | |

**Severity:** major
**Priority:** high

---

### Learner App – Required Form – Form Config set to Draft while the form is open – Submission accepted and processed

**Description:** PRD BR-15 — Negative (known limitation) — If the Web Form Config is set back to Draft while the form is open, the submit still succeeds and is processed.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-76` has `Health Survey Form 76` attached.
- Activity Event `AE-76` has End Date Time `2026-12-20 17:00 JST`.
- Participant student `Student 76A` has `Health Survey Form 76` open.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff changes Web Form Config `Health Survey Form 76` to Status `Draft`. | The status is saved as `Draft`. | today = 2026-11-20 |
| 2 | Participant student `Student 76A` completes the open form and taps **Submit**. | The submit success message is shown. No error is shown. | |
| 3 | Staff opens the Web Form Submissions list for `Student 76A` and `Health Survey Form 76`. | A submission exists with Status `Submitted`, and later `Completed` after processing. | |

**Severity:** major
**Priority:** high

---
