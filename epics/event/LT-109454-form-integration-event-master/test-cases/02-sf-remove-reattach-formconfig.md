# Test Cases: LT-109454 — Form integration to Master Event (Event scope)

## Suite: Event Master – Required Forms – Remove, Re-attach & Form Status

### Event Master – Remove Form – No participant data – Simple confirmation shown and form removed

**Description:** AC-04 (Figma) — CRUD — Removing a form that no participant has opened shows the simple confirmation and removes the form.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce (language English).
- Event Master `EM-109454-21` has `Health Survey Form 21` attached.
- No participant has opened `Health Survey Form 21`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the **Forms** tab of `EM-109454-21` and clicks **Remove** on `Health Survey Form 21`. | A dialog titled "Remove Required Forms ?" shows "Are you sure you want to remove Health Survey Form 21 from this Event Master?" with **Cancel** and **Remove** buttons. | form = Health Survey Form 21; submissions = 0 |
| 2 | Staff clicks **Remove**. | The toast "'Health Survey Form 21' was successfully deleted." is shown and the list shows **Required Forms (0)**. | |
| 3 | Staff opens Web Form Config `Health Survey Form 21`. | The Web Form Alias is empty. | |

**Severity:** minor
**Priority:** medium

---

### Event Master – Remove Form – Participant data exists – Confirmation shows draft-delete message in English

**Description:** AC-04 — Component — When participant data exists, the remove confirmation shows the PRD message in English.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce (language English).
- Event Master `EM-109454-22` has `Health Survey Form 22` attached.
- Participant student `Student 22A` has saved `Health Survey Form 22` as Draft.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the **Forms** tab of `EM-109454-22` and clicks **Remove** on `Health Survey Form 22`. | The dialog shows "Removing this form deletes all draft form data. Submitted form data will be kept. Are you sure you want to continue?" with **Cancel** and **Remove** buttons. | language = English; Student 22A = Draft |

**Severity:** minor
**Priority:** medium

---

### Event Master – Remove Form – Participant data exists – Confirmation shows draft-delete message in Japanese

**Description:** AC-04 / PRD §11 — Component — When participant data exists, the remove confirmation shows the PRD message in Japanese.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce (language Japanese).
- Event Master `EM-109454-23` has `Health Survey Form 23` attached.
- Participant student `Student 23A` has saved `Health Survey Form 23` as Draft.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the **フォーム** (Forms) tab of `EM-109454-23` and clicks **削除** (Remove) on `Health Survey Form 23`. | The dialog shows "このフォームを削除すると、下書き中のフォームデータはすべて削除されます。送信済みのフォームデータは保持されます。続行しますか？". | language = Japanese |

**Severity:** minor
**Priority:** medium

---

### Event Master – Remove Form – Participant data exists – Cancel keeps the form and all form data

**Description:** AC-04 — Negative — Clicking Cancel on the remove confirmation changes nothing.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-24` has `Health Survey Form 24` attached.
- Participant student `Student 24A` has a Draft and participant student `Student 24B` has submitted `Health Survey Form 24`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the **Forms** tab of `EM-109454-24`, clicks **Remove** on `Health Survey Form 24` and clicks **Cancel**. | The dialog closes. `Health Survey Form 24` is still listed under **Required Forms (1)**. | |
| 2 | Staff opens the Event Participant detail of `Student 24A` and of `Student 24B`. | The **Form Submission** section shows `Health Survey Form 24` with Status `Draft` for `Student 24A` and `Submitted` for `Student 24B`. | Student 24A = Draft; Student 24B = Submitted |

**Severity:** critical
**Priority:** high

---

### Event Master – Remove Form – Confirmed – Draft form data deleted

**Description:** AC-04 / AC-05 — Decision Table (status = Draft) — On confirm, a participant's Draft data for the removed form is deleted and is not restored after re-attaching.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-25` has `Health Survey Form 25` attached.
- Participant student `Student 25A` has saved `Health Survey Form 25` as Draft with Health Condition = `Good`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff removes `Health Survey Form 25` from `EM-109454-25` and confirms. | The form is no longer listed on the **Forms** tab. | Student 25A Draft: Health Condition = Good |
| 2 | Staff opens the Web Form Submissions list and searches for `Student 25A` and `Health Survey Form 25`. | No Draft submission exists for `Student 25A` on `Health Survey Form 25`. | |
| 3 | Staff attaches `Health Survey Form 25` to `EM-109454-25` again. Participant student `Student 25A` opens the form on the Learner App. | The form opens as a new form. Health Condition is not filled with `Good`. | |

**Severity:** critical
**Priority:** high

---

### Event Master – Remove Form – Confirmed – Submitted form data kept

**Description:** AC-04 — Decision Table (status = Submitted) — On confirm, a participant's Submitted form data is kept as-is.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-26` has `Health Survey Form 26` attached.
- Participant student `Student 26A` has submitted `Health Survey Form 26` and processing has not finished (status `Submitted`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff removes `Health Survey Form 26` from `EM-109454-26` and confirms. | The form is no longer listed on the **Forms** tab. | Student 26A = Submitted |
| 2 | Staff opens the Web Form Submissions list and searches for `Student 26A` and `Health Survey Form 26`. | The submission still exists with the same Form Data. | |

**Severity:** critical
**Priority:** high

---

### Event Master – Remove Form – Confirmed – Completed form data and processed records kept

**Description:** AC-04 — Decision Table (status = Completed) — On confirm, a Completed submission and the Salesforce data already updated from it are kept as-is.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-27` has `Health Survey Form 27` attached.
- Participant student `Student 27A` submitted `Health Survey Form 27` with Allergy = `Peanut`, processing finished (status `Completed`) and the student's record shows Allergy `Peanut`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff removes `Health Survey Form 27` from `EM-109454-27` and confirms. | The form is no longer listed on the **Forms** tab. | Student 27A = Completed; Allergy = Peanut |
| 2 | Staff opens the Web Form Submissions list and searches for `Student 27A` and `Health Survey Form 27`. | The submission still exists with Status `Completed`. | |
| 3 | Staff opens the student record of `Student 27A`. | Allergy still shows `Peanut`. | |

**Severity:** critical
**Priority:** high

---

### Event Master – Remove Form – Confirmed – Form no longer shown to participants and on Participant detail

**Description:** AC-04 — Cross-system — After removal, the form disappears from the Learner App and from the Event Participant detail.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-28` has `Health Survey Form 28` and `Consent Form 28` attached, with Activity Event `AE-28` (End Date Time `2026-12-20 17:00 JST`).
- Participant student `Student 28A` has a Draft on `Health Survey Form 28`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff removes `Health Survey Form 28` from `EM-109454-28` and confirms. | Only `Consent Form 28` is listed on the **Forms** tab. | today = 2026-11-20 |
| 2 | Participant student `Student 28A` opens `AE-28` on the Learner App. | **Submit Required Forms** lists only `Consent Form 28`. | |
| 3 | Staff opens the Event Participant detail of `Student 28A` in `AE-28`. | The **Form Submission** section lists only `Consent Form 28`. | |

**Severity:** critical
**Priority:** high

---

### Event Master – Re-attach Form – Participant had a Draft – Form shown as not started

**Description:** AC-05 — State Transition — After removal and re-attachment, a participant who had a Draft sees the form as not started.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-29` has `Health Survey Form 29` attached, with Activity Event `AE-29` (End Date Time `2026-12-20 17:00 JST`).
- Participant student `Student 29A` has a Draft on `Health Survey Form 29`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff removes `Health Survey Form 29` and confirms, then attaches `Health Survey Form 29` to `EM-109454-29` again. | `Health Survey Form 29` is listed under **Required Forms (1)**. | today = 2026-11-20 |
| 2 | Participant student `Student 29A` opens `AE-29` on the Learner App. | `Health Survey Form 29` shows no status tag and the **Create Form** button. | |
| 3 | Staff opens the Event Participant detail of `Student 29A`. | `Health Survey Form 29` shows Status `Form Sent`. | |

**Severity:** major
**Priority:** high

---

### Event Master – Re-attach Form – Participant had submitted – Previous submission not shown and fresh form opened

**Description:** AC-05 — State Transition — After removal and re-attachment, a participant who had submitted sees a fresh form and cannot view the previous submission in the app.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-30` has `Health Survey Form 30` attached, with Activity Event `AE-30` (End Date Time `2026-12-20 17:00 JST`).
- Participant student `Student 30A` submitted `Health Survey Form 30` (status `Completed`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff removes `Health Survey Form 30` and confirms, then attaches it to `EM-109454-30` again. | `Health Survey Form 30` is listed under **Required Forms (1)**. | today = 2026-11-20 |
| 2 | Participant student `Student 30A` opens `AE-30` on the Learner App. | `Health Survey Form 30` shows no **Submitted** tag and shows the **Create Form** button. | |
| 3 | Participant student `Student 30A` taps `Health Survey Form 30`. | An editable new form opens. The previously submitted answers are not shown. | |
| 4 | Staff opens the Event Participant detail of `Student 30A`. | `Health Survey Form 30` shows Status `Form Sent`. | |

**Severity:** major
**Priority:** high

---

### Event Master – Remove Form – Form already removed by another Staff – Not-found message shown

**Description:** Label EventForm_Record_Not_Found — Negative — When a second Staff removes a form that the first Staff already removed, a not-found message is shown.

**Preconditions:**
- Staff A and Staff B, both with Event Master edit access, are logged in to Salesforce in separate browsers (language English).
- Event Master `EM-109454-31` has `Health Survey Form 31` attached.
- Both Staff A and Staff B have the **Forms** tab of `EM-109454-31` open.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff A clicks **Remove** on `Health Survey Form 31` and confirms. | Staff A sees "'Health Survey Form 31' was successfully deleted." | |
| 2 | Staff B (page not refreshed) clicks **Remove** on `Health Survey Form 31` and confirms. | Staff B sees "This required form no longer exists. Refresh the page and try again." | |
| 3 | Staff B refreshes the page. | `Health Survey Form 31` is not listed. | |

**Severity:** minor
**Priority:** medium

---

### Event Master – Form Config set back to Draft – Form hidden on Learner App and submitted data kept

**Description:** AC-19 — State Transition — When the Web Form Config is set back to Draft, the form disappears for participants and existing Submitted / Completed data is kept.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-32` has `Health Survey Form 32` attached, with Activity Event `AE-32` (End Date Time `2026-12-20 17:00 JST`).
- Participant student `Student 32A` submitted `Health Survey Form 32` (status `Completed`).
- Participant student `Student 32B` submitted `Health Survey Form 32` (status `Submitted`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens Web Form Config `Health Survey Form 32` and changes Status to `Draft`. | The status is saved as `Draft`. | today = 2026-11-20 |
| 2 | Participant student `Student 32A` opens `AE-32` on the Learner App. | `Health Survey Form 32` is not listed under **Submit Required Forms**. | |
| 3 | Staff opens the Web Form Submissions list for `Health Survey Form 32`. | The submission of `Student 32A` is still `Completed` and that of `Student 32B` is still `Submitted`, with unchanged Form Data. | |

**Severity:** major
**Priority:** high

---

### [Assumption] Event Master – Form Config published again – Form shown again with its kept status

**Description:** AC-19 (inverse) — State Transition — After a Web Form Config is set back to Draft and then Published again, the form is shown again with the participant's kept status. Assumption: not stated in the PRD; record the actual result.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-33` has `Health Survey Form 33` attached, with Activity Event `AE-33` (End Date Time `2026-12-20 17:00 JST`).
- Participant student `Student 33A` submitted `Health Survey Form 33` (status `Completed`).
- Web Form Config `Health Survey Form 33` has been changed to Status `Draft`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff changes Web Form Config `Health Survey Form 33` back to Status `Published`. | The status is saved as `Published`. | today = 2026-11-20 |
| 2 | Staff opens the **Forms** tab of `EM-109454-33`. | `Health Survey Form 33` is listed again. | |
| 3 | Participant student `Student 33A` opens `AE-33` on the Learner App. | `Health Survey Form 33` is listed with the **Submitted** tag. | |

**Severity:** minor
**Priority:** medium

---
