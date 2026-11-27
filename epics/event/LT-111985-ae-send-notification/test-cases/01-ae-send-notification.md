# Test Cases: LT-111985 — [koyu2] Send Notification from Activity Event

## Suite: [Koyu2] Core | Activity Event | Send Notification to Participants

### Activity Event – Send Notifications – Modal – Open from Event Participants menu – Send Via, Recipients, Participants summary shown

**Description:** PRD 2587918626 AC 01.1, 01.4, 02.2, 02.3, 01.15.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Activity Event AE-S01 (Send To = Student only) has 2 student participants ST-01 and ST-02.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Open AE-S01 › Event Participants ▾ › Send Notifications. | The Send Notification modal opens. |  |
| 2 | Check the Recipients section. | It shows the AE Send To value (Student only) with the subtext "Based on Activity Event settings." |  |
| 3 | Check the Participants section. | Summary row reads "2 of 2 participants selected · All locations · Edit selection". |  |
| 4 | Check the Content editor toolbar. | There is no Insert link / Add Booking button. |  |

**Severity:** major
**Priority:** high

---

### Activity Event – Send Notifications – Select Participants – Columns and Location filter only

**Description:** AC 02.12, 02.13 (no Activity Event column/filter).

**Preconditions:**
- Same as previous case.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | In the modal click Edit selection. | Select Participants modal opens with all students selected (2 of 2 selected). |  |
| 2 | Check the table columns. | Columns: checkbox, Student Name, Phonetic Name, Grade, Email, Location, School. No Activity Event column. |  |
| 3 | Open Filter. | Only a Location filter is available. |  |

**Severity:** minor
**Priority:** medium

---

### Activity Event – Send Notifications – Select Participants – Deselect all – Apply blocked; Cancel keeps summary

**Description:** AC 02.7, 02.15.

**Preconditions:**
- Same as previous case.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | In Select Participants, untick ST-01 and ST-02. | Counter shows 0 of 2 selected and Apply is disabled. |  |
| 2 | Click Cancel. | The selection modal closes and the summary row is unchanged (2 of 2). |  |

**Severity:** minor
**Priority:** medium

---

### Activity Event – Send Notifications – Validation – No channel / no title / no content – Send blocked

**Description:** BR-03. Note: build also requires Content (PRD lists Title only) — confirm with PO.

**Preconditions:**
- Same as previous case.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Click Send with nothing filled. | Send Via shows "Complete this field."; nothing is sent. |  |
| 2 | Tick In-app user, leave Title and Content empty, click Send. | Title shows "Complete this field."; nothing is sent. |  |
| 3 | Enter Title only and click Send. | Per PRD the notification is sent; current build shows "Title and Content are required" (to confirm). |  |

**Severity:** minor
**Priority:** medium

---

### Activity Event – Send Notifications – In-app – All participants sent – Modal closes with success message

**Description:** AC 01.5, 01.6, BR-10.

**Preconditions:**
- AE-S01 (Send To = Student only); ST-01 and ST-02 have Learner App accounts.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Open Send Notifications, tick In-app user, enter Title and Content, click Send. | Send button is disabled while sending. |  |
| 2 | Wait for the result. | Modal closes; toast "Notification sent to 2 participant(s). See Activity Event Chatter for notification history." |  |

**Severity:** critical
**Priority:** high

---

### Activity Event – Send Notifications – After success – Notification Status updated per participant

**Description:** AC 01.8, BR-06.

**Preconditions:**
- A notification was sent successfully from AE-S01 to ST-01 and ST-02.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Open AE-S01 Event Participants list, check the Notification Status column. | Each participant shows "Sent <date> <time>" (JP: 送付済 <date> <time>). |  |

**Severity:** major
**Priority:** high

---

### Activity Event – Send Notifications – After success – Chatter post on the Activity Event

**Description:** AC 01.7, 04.1–04.3, BR-05.

**Preconditions:**
- A notification was sent successfully from AE-S01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Open AE-S01 › Chatter tab. | The Chatter tab is available on the Activity Event page. |  |
| 2 | Check the latest post. | Post shows sent count, Recipients, Sent via, Message title and preview (~150 chars). |  |

**Severity:** major
**Priority:** high

---

### Activity Event – Send Notifications – Learner App – Student receives in-app notification – View More Details opens the event

**Description:** AC 01.9, BR-07.

**Preconditions:**
- A notification was sent from AE-S01 to ST-01 via In-app.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | ST-01 opens Learner App › Notifications. | The notification with the entered title and content is listed. |  |
| 2 | Open it and tap View More Details. | Event detail page of AE-S01 opens. |  |

**Severity:** major
**Priority:** high

---

### Activity Event – Send Notifications – Send To Parent – Only the default parent receives the notification

**Description:** BR-02.

**Preconditions:**
- AE-P01 (Send To = Parent only) has ST-01 as participant.
- ST-01 has 2 parents: PA-01 (Default Parent) and PA-02 (not default).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Send an In-app notification from AE-P01 to ST-01. | Send succeeds. |  |
| 2 | PA-01 opens Learner App › Notifications. | The notification is received. |  |
| 3 | PA-02 opens Learner App › Notifications. | No notification is received. |  |

**Severity:** critical
**Priority:** high

---

### Activity Event – Send Notifications – Send To Parent & Student – Student without default parent – Partial failure shown and failed participant auto-selected

**Description:** AC 01.11, 01.12, 01.13, BR-09, BR-10, BR-11.

**Preconditions:**
- AE-PS01 (Send To = Parent & Student) has ST-01 (default parent PA-01) and ST-02 (no default parent).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Send In-app notification to both. | Modal stays open: "Sent to 1 participant(s). Failed for 1:" listing ST-02 with In-app user · No default parent. |  |
| 2 | Check the summary row. | "1 of 2 participants selected · Failed only · Edit selection"; Title, Content and Send Via kept. |  |
| 3 | Check Notification Status. | ST-01 updated; ST-02 not updated. |  |

**Severity:** critical
**Priority:** high

---

### Activity Event – Send Notifications – Partial failure – Chatter post lists failed participants with channel and reason

**Description:** BR-05 failed line, AC 04.3.

**Preconditions:**
- Partial failure from previous case.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Open AE-PS01 Chatter. | Post shows "Failed: 1 participant(s) — <ST-02> (In-app user: No default parent)" and Recipients = Parent (default parent) and Student. |  |

**Severity:** major
**Priority:** high

---

### Activity Event – Send Notifications – Re-send to failed only – All failed – Error alert, no Chatter, no status update

**Description:** AC 01.11 total failure, AC 04.4.

**Preconditions:**
- After a partial failure, only ST-02 (no default parent) is selected.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Click Send again. | Alert "There is something wrong. Please try again" is shown; modal stays open. |  |
| 2 | Check Chatter and Notification Status. | No new Chatter post; ST-02 status not updated. |  |

**Severity:** major
**Priority:** high

---

### Activity Event – Send Notifications – Email – Participant without email address – Failure reason No email address

**Description:** BR-11, AC 01.3.

**Preconditions:**
- AE-S01 (Student only): ST-01 has an email, ST-02 has none. Org-wide sender address is verified.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Send via Email to both. | ST-01 email sent with note "Please do not reply to this email…"; ST-02 listed as Email · No email address. |  |

**Severity:** major
**Priority:** high

---
