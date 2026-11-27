# Test Cases: LT-109454 — Form integration to Master Event (Event scope)

## Suite: Event Participant Detail – Form Submission

### Event Participant Detail – Form Submission – Event Master with two required forms – Section lists every form with name and status in English

**Description:** AC-14 — Component — The Form Submission section lists every required form of the Event Master with the Form Name and Status columns.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce (language English).
- Event Master `EM-109454-101` has `Health Survey Form 101` and `Consent Form 101` attached.
- Activity Event `AE-101` has End Date Time `2026-12-20 17:00 JST`.
- Participant student `Student 101A` saved `Health Survey Form 101` as Draft and never opened `Consent Form 101`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens `AE-101`, opens the participant list and clicks `Student 101A`. | The Event Participant detail page opens. | today = 2026-11-20 |
| 2 | Staff looks at the **Form Submission** section. | The section title is "Form Submission" with columns "Form Name" and "Status". Rows: `Health Survey Form 101` – `Draft`; `Consent Form 101` – `Form Sent`. | |

**Severity:** major
**Priority:** high

---

### Event Participant Detail – Form Submission – Staff language Japanese – Section labels shown in Japanese

**Description:** AC-14 / label EventForm_Form_Submission — Component — The section title and column headers are shown in Japanese.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce (language Japanese).
- Event Master `EM-109454-102` has `Health Survey Form 102` attached.
- Student `Student 102A` is a participant of Activity Event `AE-102`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the Event Participant detail of `Student 102A` in `AE-102`. | The section title is "フォーム回答" with columns "フォーム名" and "ステータス". `Health Survey Form 102` is listed. | language = Japanese |

**Severity:** minor
**Priority:** medium

---

### Event Participant Detail – Form Submission – Form never opened – Status Form Sent

**Description:** AC-14 — State Transition (none) — A required form the student has never opened shows Status Form Sent.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-103` has `Health Survey Form 103` attached.
- Student `Student 103A` is a participant of Activity Event `AE-103` and has never opened the form.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the Event Participant detail of `Student 103A` in `AE-103`. | `Health Survey Form 103` shows Status `Form Sent`. | status = not opened |

**Severity:** major
**Priority:** high

---

### Event Participant Detail – Form Submission – Form saved as Draft – Status Draft

**Description:** AC-14 — State Transition (Form Sent → Draft) — After the student saves a draft, the status changes to Draft.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-104` has `Health Survey Form 104` attached.
- Activity Event `AE-104` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 104A` is a participant of `AE-104`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the Event Participant detail of `Student 104A`. | `Health Survey Form 104` shows Status `Form Sent`. | today = 2026-11-20 |
| 2 | Participant student `Student 104A` opens `Health Survey Form 104` on the Learner App and taps **Save as Draft**. | The draft success message is shown. | |
| 3 | Staff refreshes the Event Participant detail of `Student 104A`. | `Health Survey Form 104` shows Status `Draft`. | |

**Severity:** major
**Priority:** high

---

### Event Participant Detail – Form Submission – Form submitted – Status Submitted

**Description:** AC-14 — State Transition (Draft → Submitted) — After the student submits, the status changes to Submitted.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-105` has `Health Survey Form 105` attached.
- Activity Event `AE-105` has End Date Time `2026-12-20 17:00 JST`.
- Participant student `Student 105A` has a Draft on `Health Survey Form 105`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 105A` taps **Continue Form**, completes the form and taps **Submit**. | The submit success message is shown. | today = 2026-11-20 |
| 2 | Staff refreshes the Event Participant detail of `Student 105A` before processing finishes. | `Health Survey Form 105` shows Status `Submitted`. | |

**Severity:** major
**Priority:** high

---

### Event Participant Detail – Form Submission – Processing finished – Status Completed

**Description:** AC-14 — State Transition (Submitted → Completed) — After backend processing finishes, the Participant detail shows Completed.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-106` has `Health Survey Form 106` attached.
- Participant student `Student 106A` submitted `Health Survey Form 106`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff waits until the submission of `Student 106A` shows Status `Completed` in the Web Form Submissions list. | The status is `Completed`. | |
| 2 | Staff opens the Event Participant detail of `Student 106A`. | `Health Survey Form 106` shows Status `Completed`. | |

**Severity:** major
**Priority:** high

---

### Event Participant Detail – Form Submission – Activity Event already ended – Statuses still shown

**Description:** AC-14 / PRD BR-13 — Decision Table — Staff see every required form and status regardless of the event date, including forms the student never opened.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-107` has `Health Survey Form 107` and `Consent Form 107` attached.
- Activity Event `AE-107` has End Date Time `2026-11-15 17:00 JST`.
- Participant student `Student 107A` submitted `Health Survey Form 107` (status `Completed`) and never opened `Consent Form 107`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the Event Participant detail of `Student 107A` in `AE-107`. | Both forms are listed: `Health Survey Form 107` – `Completed`; `Consent Form 107` – `Form Sent`. | today = 2026-11-20; AE-107 End = 2026-11-15 17:00 JST (ended) |

**Severity:** major
**Priority:** high

---

### Event Participant Detail – Form Submission – Form Config set back to Draft – Form still listed with its status

**Description:** AC-14 / AC-19 — State Transition — After the Web Form Config is set back to Draft, the Participant detail still lists the form with the kept status.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-108` has `Health Survey Form 108` attached.
- Participant student `Student 108A` submitted `Health Survey Form 108` (status `Completed`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff changes Web Form Config `Health Survey Form 108` to Status `Draft`. | The status is saved as `Draft`. | |
| 2 | Staff opens the Event Participant detail of `Student 108A`. | `Health Survey Form 108` is still listed with Status `Completed`. | |

**Severity:** major
**Priority:** high

---

### Event Participant Detail – Form Submission – Event Master without required forms – Empty message shown

**Description:** AC-14 / label EventForm_No_Required_Forms — Negative — When the Event Master has no required forms, the section shows the empty message.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-109` has no required forms.
- Student `Student 109A` is a participant of Activity Event `AE-109`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff (language English) opens the Event Participant detail of `Student 109A`. | The **Form Submission** section shows "This event has no required forms." | language = English |
| 2 | Staff switches the user language to Japanese and reopens the page. | The section shows "このイベントには回答が必要なフォームはありません。" | language = Japanese |

**Severity:** minor
**Priority:** medium

---

### Event Participant Detail – Form Submission – Student in two Activity Events – Same status on both participant records

**Description:** AC-08 / AC-14 — Cross-system — A student in two Activity Events of one Event Master shows the same form status on both Event Participant detail pages.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-110` has `Health Survey Form 110` attached.
- Student `Student 110A` is a participant of Activity Events `AE-110A` and `AE-110B`.
- `Student 110A` submitted `Health Survey Form 110` from `AE-110A` (status `Completed`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the Event Participant detail of `Student 110A` in `AE-110A`. | `Health Survey Form 110` shows Status `Completed`. | |
| 2 | Staff opens the Event Participant detail of `Student 110A` in `AE-110B`. | `Health Survey Form 110` shows Status `Completed`. | |

**Severity:** major
**Priority:** high

---

### Event Participant Detail – New Form Submission section – Existing sections still shown

**Description:** AC-14 — Regression (suite 3185) — Adding the Form Submission section does not break the existing sections of the Event Participant detail page.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-111` has `Health Survey Form 111` attached.
- Student `Student 111A` is a participant of Activity Event `AE-111` with participant information already filled in.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the Event Participant detail of `Student 111A`. | The existing sections of the page show their data as before, and the **Form Submission** section is shown with `Health Survey Form 111`. No error is shown. | reference = Qase suite 3185 |

**Severity:** minor
**Priority:** medium

---
