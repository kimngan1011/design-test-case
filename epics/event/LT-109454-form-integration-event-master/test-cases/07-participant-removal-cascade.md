# Test Cases: LT-109454 — Form integration to Master Event (Event scope)

## Suite: Event Participant – Removal – Form Data

### Event Participant – Removed from the only Activity Event – Student kept as Master Participant – Draft form data kept

**Description:** PRD BR-5 / BR-11 — Decision Table (removed from Activity Event only) — Deleting the student's only Activity Event participant keeps the student in the Event Master as a Master Participant, so the Draft form data stays linked.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-121` has `Health Survey Form 121` attached.
- Student `Student 121A` is a participant of Activity Event `AE-121` only.
- `Student 121A` has a Draft on `Health Survey Form 121`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens the Event Participant of `Student 121A` in `AE-121` and clicks **Delete** → **Delete**. | The participant is deleted. `Student 121A` is no longer listed as a participant of `AE-121`. | status before = Draft |
| 2 | Staff opens `EM-109454-121` → **Master Participants** tab. | `Student 121A` is still listed, with Activity Event empty. |  |
| 3 | Staff opens the Web Form Submissions list for `Student 121A` and `Health Survey Form 121`. | The Draft submission still exists with the same answers. | expected_count = 1 |

**Severity:** critical
**Priority:** high

---

### Event Participant – Removed from the Event Master – Submitted form data unlinked from the required form

**Description:** PRD BR-11 — Decision Table (status = Submitted) — When the student no longer has any participant row in the Event Master, the Submitted form data is unlinked from the required form (soft delete).

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-122` has `Health Survey Form 122` attached (Auto Process off).
- Student `Student 122A` is a participant of Activity Event `AE-122` only.
- `Student 122A` submitted `Health Survey Form 122` (status `Submitted`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff deletes the Event Participant of `Student 122A` in `AE-122`. | `Student 122A` remains in the **Master Participants** tab with Activity Event empty. | status before = Submitted |
| 2 | Staff opens the Master Participant row of `Student 122A` and clicks **Delete** → **Delete**. | `Student 122A` is no longer listed in the **Master Participants** tab of `EM-109454-122`. |  |
| 3 | Staff opens the Web Form Submission of `Student 122A` for `Health Survey Form 122`. | The submission is no longer linked to the required form: Link Context Key starts with `deprecated_as:`. |  |

**Severity:** critical
**Priority:** high

---

### Event Participant – Removed from the Event Master – Completed form data unlinked and processed data kept

**Description:** PRD BR-11 / Out of scope (no revert of processed data) — Decision Table (status = Completed) — Removing the student from the Event Master unlinks the Completed form data; records already updated by processing are not reverted.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-123` has `Health Survey Form 123` attached.
- Student `Student 123A` is a participant of Activity Event `AE-123` only.
- `Student 123A` submitted `Health Survey Form 123` and processing finished (status `Completed`, a Health Survey record was created).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff deletes the Event Participant of `Student 123A` in `AE-123`, then deletes the student's Master Participant row. | `Student 123A` has no participant row left in `EM-109454-123`. | status before = Completed |
| 2 | Staff opens the Web Form Submission of `Student 123A` for `Health Survey Form 123`. | Link Context Key starts with `deprecated_as:` (unlinked). |  |
| 3 | Staff opens the Health Survey record created by the submission. | The record still exists, unchanged. |  |

**Severity:** critical
**Priority:** high

---

### Event Participant – Removed from one of two Activity Events – Form data kept and shown in the remaining event

**Description:** LT-109501 — Negative — When the student is removed from one Activity Event but still participates in another of the same Event Master, the form data is kept.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-124` has `Health Survey Form 124` attached.
- Student `Student 124A` is a participant of Activity Events `AE-124A` and `AE-124B` (End Date Time `2026-12-20 17:00 JST`).
- `Student 124A` submitted `Health Survey Form 124` (status `Completed`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff removes `Student 124A` from `AE-124A`. | `Student 124A` is no longer a participant of `AE-124A` and is still a participant of `AE-124B`. | today = 2026-11-20 |
| 2 | Staff opens the Web Form Submissions list for `Student 124A` and `Health Survey Form 124`. | The submission still exists with Status `Completed`. | expected_count = 1 |
| 3 | Participant student `Student 124A` opens `AE-124B` on the Learner App. | `Health Survey Form 124` shows the **Submitted** tag. | |
| 4 | Staff opens the Event Participant detail of `Student 124A` in `AE-124B`. | `Health Survey Form 124` shows Status `Completed`. | |

**Severity:** critical
**Priority:** high

---

### Event Participant – Removed from both Activity Events one after another – Student kept as Master Participant – Draft form data kept

**Description:** PRD BR-5 / BR-11 — Decision Table — Removing the student from every Activity Event keeps the student in the Event Master as a Master Participant, so the Draft stays linked.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-125` has `Health Survey Form 125` attached.
- Student `Student 125A` is a participant of Activity Events `AE-125A` and `AE-125B`.
- `Student 125A` has a Draft on `Health Survey Form 125`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff deletes the Event Participant of `Student 125A` in `AE-125A`. | `Student 125A` is still a participant of `AE-125B`. |  |
| 2 | Staff deletes the Event Participant of `Student 125A` in `AE-125B`. | `Student 125A` is listed in the **Master Participants** tab with Activity Event empty. |  |
| 3 | Staff opens the Web Form Submissions list for `Student 125A` and `Health Survey Form 125`. | The Draft submission still exists with the same answers. | expected_count = 1 |

**Severity:** critical
**Priority:** high

---

### Event Participant – Removed from the Event Master and added back – Fresh form shown

**Description:** PRD BR-11 (inverse) — CRUD — A student removed from the Event Master and added back sees the form as not started; Staff see Form Sent.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-126` has `Health Survey Form 126` attached.
- Student `Student 126A` was the participant of Activity Event `AE-126` only (End Date Time in the future) and submitted `Health Survey Form 126`.
- Staff deleted the student's Event Participant in `AE-126` and the student's Master Participant row (no participant row left in `EM-109454-126`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff adds `Student 126A` back to `AE-126`. | `Student 126A` is a participant of `AE-126` again. |  |
| 2 | Participant student `Student 126A` opens `AE-126` on the Learner App. | `Health Survey Form 126` shows no Submitted tag. |  |
| 3 | Participant student `Student 126A` taps the `Health Survey Form 126` row. | An editable new form opens. The previously submitted answers are not shown. |  |
| 4 | Staff opens the Event Participant detail of `Student 126A`. | `Health Survey Form 126` shows Status `Form Sent`. |  |

**Severity:** critical
**Priority:** high

---

### Event Participant – Moved to another Activity Event by adding first and removing second – Form data kept

**Description:** PRD BR-11 / LT-109501 — Decision Table (move order: add then remove) — Moving a student by first adding them to the new Activity Event and then removing them from the old one keeps the form data.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-127` has `Health Survey Form 127` attached and Activity Events `AE-127A` and `AE-127B` (End Date Time `2026-12-20 17:00 JST`).
- Student `Student 127A` is a participant of `AE-127A` only and submitted `Health Survey Form 127` (status `Completed`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff adds `Student 127A` to `AE-127B`. | `Student 127A` is a participant of `AE-127A` and `AE-127B`. | today = 2026-11-20; order = add then remove |
| 2 | Staff removes `Student 127A` from `AE-127A`. | `Student 127A` is a participant of `AE-127B` only. | |
| 3 | Staff opens the Web Form Submissions list for `Student 127A` and `Health Survey Form 127`. | The submission still exists with Status `Completed`. | expected_count = 1 |
| 4 | Participant student `Student 127A` opens `AE-127B` on the Learner App. | `Health Survey Form 127` shows the **Submitted** tag. | |

**Severity:** critical
**Priority:** high

---

### Event Participant – Moved to another Activity Event by removing first and adding second – Student kept as Master Participant – Form data kept

**Description:** PRD BR-5 / BR-11 — Decision Table (move order: remove then add) — Removing the student from the only Activity Event keeps them as a Master Participant, so after adding them to another Activity Event the same submission is shown.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-128` has `Health Survey Form 128` attached (Auto Process off) and Activity Events `AE-128A` and `AE-128B` (End Date Time in the future).
- Student `Student 128A` is a participant of `AE-128A` only and submitted `Health Survey Form 128` (status `Submitted`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff deletes the Event Participant of `Student 128A` in `AE-128A`. | `Student 128A` is listed in the **Master Participants** tab with Activity Event empty. | order = remove then add |
| 2 | Staff opens the Web Form Submissions list for `Student 128A` and `Health Survey Form 128`. | The submission still exists with Status `Submitted`. | expected_count = 1 |
| 3 | Staff adds `Student 128A` to `AE-128B`. | `Student 128A` is a participant of `AE-128B`. |  |
| 4 | Participant student `Student 128A` opens `AE-128B` on the Learner App and taps `Health Survey Form 128`. | The form shows the **Submitted** tag and opens read-only with the previous answers. |  |

**Severity:** critical
**Priority:** high

---

### Event Participant – One student removed from the Event Master – Other participants' form data unchanged

**Description:** PRD BR-11 — Negative — Removing one student from the Event Master unlinks only that student's form data; other participants keep theirs.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-129` has `Health Survey Form 129` attached (Auto Process off).
- Students `Student 129A` and `Student 129B` are participants of Activity Event `AE-129` only.
- `Student 129A` has a Draft and `Student 129B` submitted `Health Survey Form 129` (status `Submitted`).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff deletes the Event Participant of `Student 129A` in `AE-129`, then deletes the student's Master Participant row. | `Student 129A` has no participant row left. `Student 129B` is still a participant of `AE-129`. |  |
| 2 | Staff opens the Web Form Submissions of `Health Survey Form 129`. | The submission of `Student 129A` has Link Context Key starting with `deprecated_as:`. The submission of `Student 129B` is unchanged (Status `Submitted`, key `as:`). |  |
| 3 | Staff opens the Event Participant detail of `Student 129B`. | `Health Survey Form 129` shows Status `Submitted`. |  |

**Severity:** critical
**Priority:** high

---
