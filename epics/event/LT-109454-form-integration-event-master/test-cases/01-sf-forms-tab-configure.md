# Test Cases: LT-109454 — Form integration to Master Event (Event scope)

## Suite: Event Master – Required Forms – Configure

### Event Master – Forms Tab – Attach Form – Staff with edit access attaches a form and it becomes required for participants

**Description:** AC-01 — Decision Table — A form attached by Staff with Event Master edit access becomes a required form for every participant of the Event Master.

**Preconditions:**
- Staff (non-admin, assigned the event editor permission set group that includes `Event_Forms_Staff`) is logged in to Salesforce.
- Event Master `EM-109454-01` exists with Activity Event `AE-01` (End Date Time `2026-12-20 17:00 JST`).
- Student `Yamada Taro` is a participant of `AE-01`.
- Web Form Config `Health Survey Form` has Status `Published` and an empty Web Form Alias.
- Feature flag `event.health_survey_form.is_enabled` is ON.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens Event Master `EM-109454-01` and clicks the **Forms** tab. | The **Required Forms (0)** list is shown with the **+ Add Form** button. | today = 2026-11-20 |
| 2 | Staff clicks **+ Add Form**, selects `Health Survey Form` and clicks **Add**. | `Health Survey Form` is listed under **Required Forms (1)**. | form = Health Survey Form |
| 3 | Participant student `Yamada Taro` opens `AE-01` on the Learner App. | `Health Survey Form` is listed under **Submit Required Forms**. | participant = Yamada Taro |

**Severity:** major
**Priority:** high

---

### Event Master – Forms Tab – Attach Form – All Activity Events already ended – Form attached without date restriction

**Description:** AC-02 — Decision Table — Attaching a form is allowed even when every Activity Event of the Event Master has ended.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-02` has only Activity Event `AE-02` with End Date Time `2026-11-10 17:00 JST`.
- Web Form Config `Health Survey Form 02` has Status `Published` and an empty Web Form Alias.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens Event Master `EM-109454-02` and clicks the **Forms** tab. | The **Required Forms (0)** list is shown. | today = 2026-11-20; AE-02 End Date Time = 2026-11-10 17:00 JST (past) |
| 2 | Staff clicks **+ Add Form**, selects `Health Survey Form 02` and clicks **Add**. | The form is added and listed under **Required Forms (1)**. No date validation message is shown. | form = Health Survey Form 02 |

**Severity:** trivial
**Priority:** low

---

### Event Master – Add Form – Form already attached to another Event Master – Form not offered

**Description:** AC-01 — Negative — One Web Form Config can be attached to only one Event Master, so a form already attached to Event Master A is not listed when adding forms to Event Master B.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-03A` has `Health Survey Form 03` attached.
- Event Master `EM-109454-03B` exists with no required forms.
- Web Form Config `Consent Form 03` has Status `Published` and is not attached to any Event Master.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens Event Master `EM-109454-03B`, clicks the **Forms** tab and clicks **+ Add Form**. | The **Add Form** window opens. | event_master = EM-109454-03B |
| 2 | Staff looks through the form list. | `Consent Form 03` is listed. `Health Survey Form 03` is not listed. | attached_elsewhere = Health Survey Form 03 (EM-109454-03A) |

**Severity:** major
**Priority:** high

---

### Event Master – Add Form – Form removed from its Event Master – Form offered again to other Event Masters

**Description:** AC-01 / AC-04 — CRUD (inverse) — After a form is removed from Event Master A, it becomes available to add to Event Master B.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-04A` has `Health Survey Form 04` attached. No participant has opened the form.
- Event Master `EM-109454-04B` exists with no required forms.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens Event Master `EM-109454-04A`, clicks the **Forms** tab, clicks **Remove** on `Health Survey Form 04` and confirms. | `Health Survey Form 04` is no longer listed on `EM-109454-04A`. | form = Health Survey Form 04 |
| 2 | Staff opens Event Master `EM-109454-04B`, clicks the **Forms** tab and clicks **+ Add Form**. | `Health Survey Form 04` is listed in the **Add Form** window. | event_master = EM-109454-04B |
| 3 | Staff selects `Health Survey Form 04` and clicks **Add**. | `Health Survey Form 04` is listed under **Required Forms (1)** on `EM-109454-04B`. | |

**Severity:** major
**Priority:** high

---

### Event Master – Add Form – Form Config in Draft status – Form not offered

**Description:** AC-01 — Negative — Only Published form configs are offered in the Add Form window.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-05` exists with no required forms.
- Web Form Config `Draft Survey 05` has Status `Draft` and an empty Web Form Alias.
- Web Form Config `Published Survey 05` has Status `Published` and an empty Web Form Alias.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens Event Master `EM-109454-05`, clicks the **Forms** tab and clicks **+ Add Form**. | The **Add Form** window opens. | |
| 2 | Staff looks through the form list. | `Published Survey 05` is listed. `Draft Survey 05` is not listed. | draft = Draft Survey 05; published = Published Survey 05 |

**Severity:** major
**Priority:** high

---

### Event Master – Add Form – No form available to add – Empty message shown

**Description:** Label EventForm_No_Available_Forms — Component — When no Published, unattached form exists, the Add Form window shows the empty message in English and Japanese.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-06` exists with no required forms.
- Every Published Web Form Config is already attached to another Event Master.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff (language English) opens Event Master `EM-109454-06`, clicks the **Forms** tab and clicks **+ Add Form**. | The **Add Form** window shows "No published forms are available to add." | language = English |
| 2 | Staff switches the user language to Japanese and repeats step 1. | The **Add Form** window shows "追加できるフォームがありません". | language = Japanese |

**Severity:** minor
**Priority:** medium

---

### Event Master – Forms Tab – Staff without Event_Forms_Staff permission set – Forms tab not visible

**Description:** Setup / LT-113421 — Permission Matrix — Staff without the `Event_Forms_Staff` permission set does not see the Forms tab; the other Event Master tabs still work.

**Preconditions:**
- Staff (non-admin) with Event Master access but WITHOUT the `Event_Forms_Staff` permission set is logged in to Salesforce.
- Event Master `EM-109454-07` has `Health Survey Form 07` attached and has Target Segments and Master Participants.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens Event Master `EM-109454-07`. | The Event Master detail page opens with no error. | permission_set Event_Forms_Staff = not assigned |
| 2 | Staff looks at the tabs of the record page. | The **Forms** tab is not shown. | |
| 3 | Staff clicks the **Target Segments** tab and then the **Master Participants** tab. | Both tabs show their existing data. | |

**Severity:** major
**Priority:** high

---

### Event Master – Required Forms – Attach and remove a form – Change history recorded

**Description:** Setup — CRUD — History tracking on the required-form record records who attached and removed the form.

**Preconditions:**
- Staff with Event Master edit access is logged in to Salesforce.
- Event Master `EM-109454-08` exists with no required forms.
- Web Form Config `Health Survey Form 08` has Status `Published` and an empty Web Form Alias.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff attaches `Health Survey Form 08` to `EM-109454-08`. | The form is listed under **Required Forms (1)**. | form = Health Survey Form 08 |
| 2 | Staff opens the history of the required form record. | A history entry shows the record was created by the Staff user with the date and time. | |

**Severity:** trivial
**Priority:** low

---

### Event Master – Delete – Event Master still has required forms – Deletion blocked

**Description:** BR-21 — Negative — An Event Master cannot be deleted while it still has child records such as required forms.

**Preconditions:**
- Staff with Event Master edit and delete access is logged in to Salesforce.
- Event Master `EM-109454-09` has `Health Survey Form 09` attached.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens Event Master `EM-109454-09` and clicks **Delete**. | The deletion is blocked with an error. `EM-109454-09` still exists. | event_master = EM-109454-09 |
| 2 | Staff opens the **Forms** tab of `EM-109454-09`. | `Health Survey Form 09` is still listed. | |

**Severity:** trivial
**Priority:** low

---

### Event Master – Forms Tab – Staff with edit access – Existing tabs unaffected by the new Forms tab

**Description:** AC-01 — Regression — The new Forms tab on the replaced Event Master record page does not break the existing tabs for non-admin Staff.

**Preconditions:**
- Staff (non-admin) with the event editor permission set group including `Event_Forms_Staff` is logged in to Salesforce.
- Event Master `EM-109454-10` has Target Segments, Master Participants, Activity Events and `Health Survey Form 10` attached.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Staff opens Event Master `EM-109454-10`. | The page opens with the tabs **Target Segments**, **Master Participants** and **Forms**, and the related Activity Events list. | |
| 2 | Staff clicks **Target Segments**, then **Master Participants**, then **Forms**. | Each tab shows its data with no blank values or error. **Forms** lists `Health Survey Form 10`. | |

**Severity:** major
**Priority:** high

---
