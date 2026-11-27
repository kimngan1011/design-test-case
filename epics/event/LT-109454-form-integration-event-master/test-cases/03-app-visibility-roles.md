# Test Cases: LT-109454 — Form integration to Master Event (Event scope)

## Suite: Learner App – Submit Required Forms – Visibility

### Learner App – Submit Required Forms – Staff-assigned participant student – All required forms listed

**Description:** AC-06 — Permission Matrix — A participant student assigned by Staff sees every required form of the Event Master with its status.

**Preconditions:**
- Event Master `EM-109454-41` has `Health Survey Form 41` and `Event Registration Form 41` attached.
- Activity Event `AE-41` of `EM-109454-41` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 41A` was assigned to `AE-41` by Staff (Assign to Event).
- Feature flag `event.health_survey_form.is_enabled` is ON.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 41A` logs in to the Learner App (language English) and opens `AE-41` from the Calendar. | The Activity Event detail opens. | today = 2026-11-20 |
| 2 | Participant student `Student 41A` scrolls to **Submit Required Forms**. | `Health Survey Form 41` and `Event Registration Form 41` are listed, each with a Deadline and no status tag. | participation = staff-assigned |

**Severity:** critical
**Priority:** high

---

### Learner App – Submit Required Forms – Booked participant student – Same forms listed as assigned participants

**Description:** AC-06 / PRD OQ-3 — Decision Table — A student who booked the event sees the required forms in the same way as a staff-assigned participant.

**Preconditions:**
- Event Master `EM-109454-42` has `Health Survey Form 42` attached.
- Activity Event `AE-42` of `EM-109454-42` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 42A` booked `AE-42` through the booking flow and is a participant.
- Feature flag `event.health_survey_form.is_enabled` is ON.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 42A` opens `AE-42` on the Learner App. | `Health Survey Form 42` is listed under **Submit Required Forms**. | today = 2026-11-20; participation = booked |

**Severity:** critical
**Priority:** high

---

### Learner App – Submit Required Forms – Parent linked to participant student – Same forms listed

**Description:** AC-06 — Permission Matrix — The parent linked to a participant student sees the same required forms.

**Preconditions:**
- Event Master `EM-109454-43` has `Health Survey Form 43` attached.
- Activity Event `AE-43` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 43A` is a participant of `AE-43`.
- Parent `Parent 43P` is linked to `Student 43A` only.
- Feature flag `event.health_survey_form.is_enabled` is ON.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Linked parent `Parent 43P` logs in to the Learner App and opens `AE-43`. | `Health Survey Form 43` is listed under **Submit Required Forms**. | today = 2026-11-20 |

**Severity:** critical
**Priority:** high

---

### Learner App – Submit Required Forms – Non-participant student browsing the event – No forms shown

**Description:** AC-06 / NFR-01 — Permission Matrix (denied) — A student who can see the event but is not a participant sees no required forms.

**Preconditions:**
- Event Master `EM-109454-44` has `Health Survey Form 44` attached and is open for booking.
- Activity Event `AE-44` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 44X` is in the target segment but is NOT a participant of `AE-44`.
- Feature flag `event.health_survey_form.is_enabled` is ON.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Non-participant student `Student 44X` opens `AE-44` from the event booking list on the Learner App. | The event detail opens. | today = 2026-11-20 |
| 2 | Non-participant student `Student 44X` scrolls through the event detail. | **Submit Required Forms** is not shown and `Health Survey Form 44` is not listed anywhere. | participant = no |

**Severity:** critical
**Priority:** high

---

### Learner App – Submit Required Forms – Parent of a non-participant student – No forms shown

**Description:** AC-06 / NFR-01 — Permission Matrix (denied) — A parent whose only child is not a participant sees no required forms.

**Preconditions:**
- Event Master `EM-109454-45` has `Health Survey Form 45` attached and is open for booking.
- Activity Event `AE-45` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 45A` is a participant of `AE-45`.
- Parent `Parent 45Q` is linked only to `Student 45X`, who is NOT a participant.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent `Parent 45Q` opens `AE-45` from the event booking list on the Learner App. | **Submit Required Forms** is not shown. | today = 2026-11-20 |

**Severity:** critical
**Priority:** high

---

### Learner App – Submit Required Forms – Parent with two participant children – Each child shows only their own forms and status

**Description:** AC-06 / NFR-01 — Decision Table — A parent switches between two participant children and each child shows only their own status.

**Preconditions:**
- Event Master `EM-109454-46` has `Health Survey Form 46` attached.
- Activity Event `AE-46` has End Date Time `2026-12-20 17:00 JST`.
- Students `Student 46A` and `Student 46B` are both participants of `AE-46`.
- Parent `Parent 46P` is linked to `Student 46A` and `Student 46B`.
- `Student 46A` has submitted `Health Survey Form 46`. `Student 46B` has not opened it.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Linked parent `Parent 46P` selects `Student 46A` with switch student and opens `AE-46`. | `Health Survey Form 46` shows the **Submitted** tag. | today = 2026-11-20; Student 46A = Submitted |
| 2 | Linked parent `Parent 46P` switches to `Student 46B` and opens `AE-46`. | `Health Survey Form 46` shows no tag and the **Create Form** button. | Student 46B = not opened |
| 3 | Linked parent `Parent 46P` switches back to `Student 46A`. | `Health Survey Form 46` still shows the **Submitted** tag. | |

**Severity:** critical
**Priority:** high

---

### Learner App – Submit Required Forms – Parent submits after switching child – Submission saved for the selected child only

**Description:** AC-06 / NFR-01 — Decision Table — A form submitted by a parent after switching child is saved for the selected child and does not change the other child's data.

**Preconditions:**
- Event Master `EM-109454-47` has `Health Survey Form 47` attached.
- Activity Event `AE-47` has End Date Time `2026-12-20 17:00 JST`.
- Students `Student 47A` (birthday `2014-04-01`) and `Student 47B` (birthday `2016-09-15`) are both participants of `AE-47`.
- Parent `Parent 47P` is linked to both students.
- `Student 47A` has a Draft on `Health Survey Form 47`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Linked parent `Parent 47P` switches to `Student 47B`, opens `AE-47` and taps `Health Survey Form 47`. | A new form opens prefilled with `Student 47B` information (birthday `2016-09-15`). | today = 2026-11-20 |
| 2 | Linked parent `Parent 47P` fills the required fields and taps **Submit**. | The submit success message is shown and the form shows the **Submitted** tag for `Student 47B`. | |
| 3 | Staff opens the Event Participant detail of `Student 47B` and of `Student 47A` in Salesforce. | `Student 47B` shows Status `Submitted`. `Student 47A` still shows Status `Draft`. | |

**Severity:** critical
**Priority:** high

---

### Learner App – Submit Required Forms – Parent with one participant and one non-participant child – Forms shown only for the participant child

**Description:** AC-06 / NFR-01 — Permission Matrix — When only one of the parent's children is a participant, forms are shown only when that child is selected.

**Preconditions:**
- Event Master `EM-109454-48` has `Health Survey Form 48` attached and is open for booking.
- Activity Event `AE-48` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 48A` is a participant of `AE-48`. Student `Student 48B` is not.
- Parent `Parent 48P` is linked to both students.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Linked parent `Parent 48P` selects `Student 48A` and opens `AE-48`. | `Health Survey Form 48` is listed under **Submit Required Forms**. | today = 2026-11-20 |
| 2 | Linked parent `Parent 48P` switches to `Student 48B` and opens `AE-48` from the event booking list. | **Submit Required Forms** is not shown. | |

**Severity:** critical
**Priority:** high

---

### Learner App – Submit Required Forms – Event Master without required forms – Section not shown

**Description:** AC-06 — Negative — When the Event Master has no required forms, the Submit Required Forms section is not shown.

**Preconditions:**
- Event Master `EM-109454-49` has no required forms.
- Activity Event `AE-49` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 49A` is a participant of `AE-49`.
- Feature flag `event.health_survey_form.is_enabled` is ON.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 49A` opens `AE-49` on the Learner App. | The event detail opens and **Submit Required Forms** is not shown. | today = 2026-11-20; required_forms = 0 |

**Severity:** minor
**Priority:** medium

---

### Learner App – Submit Required Forms – Feature flag turned off – Section not shown

**Description:** Release note — Negative — When feature flag `event.health_survey_form.is_enabled` is OFF, required forms are not shown.

**Preconditions:**
- Feature flag `event.health_survey_form.is_enabled` is OFF.
- Event Master `EM-109454-50` has `Health Survey Form 50` attached.
- Activity Event `AE-50` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 50A` is a participant of `AE-50`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 50A` opens `AE-50` on the Learner App. | **Submit Required Forms** is not shown. | today = 2026-11-20; flag = OFF |
| 2 | The feature flag is turned ON and participant student `Student 50A` reopens `AE-50`. | `Health Survey Form 50` is listed under **Submit Required Forms**. | flag = ON |

**Severity:** minor
**Priority:** medium

---

### Learner App – Submit Required Forms – Participant student in English – Section title and form list shown as design

**Description:** AC-06 / Figma — Component — The section and its rows show the title, form name, deadline and button text in English.

**Preconditions:**
- Event Master `EM-109454-51` has `Health Survey Form 51` attached.
- Activity Event `AE-51` has End Date Time `2026-12-20 17:00 JST`.
- Student `Student 51A` is a participant of `AE-51`. The Learner App language is English.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Participant student `Student 51A` opens `AE-51` on the Learner App. | The section title is "Submit Required Forms". The row shows `Health Survey Form 51`, "Deadline: Dec 20 Sun · 17:00" and the **Create Form** button. | today = 2026-11-20; AE-51 End Date Time = 2026-12-20 17:00 JST |

**Severity:** minor
**Priority:** medium

---
