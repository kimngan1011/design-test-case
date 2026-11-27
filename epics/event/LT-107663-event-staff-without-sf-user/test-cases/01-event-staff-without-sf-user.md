# Test Cases: LT-107663 — Event Staff without Salesforce user

Qase: PX-32236..32260 — suites 3926 (under 2616), 3927 + 3928 (under 2607), 3929 (under 2601). Imported 2026-11-19.

Common test data (Salesforce org, today = 2026-11-19, JST):
- Location **Loc-107663** exists.
- Event Master **EM-107663** (Target Location = Loc-107663) with Activity Event **AE-107663-01** (Published, 2026-12-01 10:00–12:00).
- Staff contacts (Record Type Staff, Working Status Available, Affiliation at Loc-107663 unless stated):
  - **Staff-User** — linked to an active Salesforce user
  - **Staff-NoUser** — no Salesforce user
  - **Staff-Inactive** — linked to an inactive Salesforce user

---

## Suite 1: Event Master – Add Master Staff – Staff without Salesforce user

### TC-01 (PX-32236) Event Master – Add Master Staff – Staff without Salesforce user – Listed in popup

**Description:** AC 01.1 / BR-01 — Decision Table — Staff with no Salesforce user is now listed (before: hidden).

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff-NoUser is not in the Master Staff List of EM-107663.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens EM-107663 and clicks **Add Master Staff**. | The Add Master Staff popup opens. | |
| 2 | HQ or CM Staff searches for Staff-NoUser by name. | Staff-NoUser is shown in the list. | Staff-NoUser |

**Severity:** critical · **Priority:** high

---

### TC-02 (PX-32237) Event Master – Add Master Staff – Staff without Salesforce user – Added to Master Staff List

**Description:** AC 01.1 / BR-11 — Scenario — Adding non-user staff saves without error.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff-NoUser is not in the Master Staff List of EM-107663.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the Add Master Staff popup of EM-107663. | The popup opens. | |
| 2 | HQ or CM Staff ticks Staff-NoUser and clicks **Add**. | A success message is shown. No error is shown. | Staff-NoUser |
| 3 | HQ or CM Staff reads the Master Staff List. | Staff-NoUser is in the list. | |

**Severity:** critical · **Priority:** high

---

### TC-03 (PX-32238) Event Master – Add Master Staff – Staff with inactive Salesforce user – Listed and can be added

**Description:** AC 01.1 / BR-02 — Decision Table — Staff whose Salesforce user is inactive is now listed (before: hidden). Pending Q1.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff-Inactive is not in the Master Staff List of EM-107663.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the Add Master Staff popup and searches for Staff-Inactive. | Staff-Inactive is shown. | Staff-Inactive |
| 2 | HQ or CM Staff ticks Staff-Inactive and clicks **Add**. | Staff-Inactive is in the Master Staff List. No error. | |

**Severity:** major · **Priority:** medium

---

### TC-04 (PX-32239) Event Master – Add Master Staff – Staff with active Salesforce user – Still listed and can be added

**Description:** AC 02.2 / BR-03 — Regression — Normal staff behaviour unchanged.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff-User is not in the Master Staff List of EM-107663.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the Add Master Staff popup and searches for Staff-User. | Staff-User is shown. | Staff-User |
| 2 | HQ or CM Staff ticks Staff-User and clicks **Add**. | Staff-User is in the Master Staff List. | |

**Severity:** major · **Priority:** high

---

### TC-05 (PX-32240) Event Master – Add Master Staff – Staff without Salesforce user and without Affiliation – Not listed

**Description:** AC 01.3 / BR-08 — Decision Table — At least 1 Affiliation is required (root cause of Nozomi intUAT report, Slack 2026-10-30). Applies to HQ staff too: an HQ staff is listed only after being given an Affiliation at a location (e.g. an additional CM role there). Confirmed by PO (Tuyen, Maria) 2026-11-19: https://manabiebiz.slack.com/archives/C0BNUQF28TT/p1795030700878829

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff contact **Staff-NoAff** exists: Record Type Staff, Working Status Available, no Salesforce user, no Affiliation.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the Add Master Staff popup of EM-107663, clears the Location filter, and searches for Staff-NoAff. | Staff-NoAff is not shown. | Staff-NoAff |
| 2 | HQ or CM Staff adds an Affiliation at Loc-107663 to Staff-NoAff, then reopens the popup and searches again. | Staff-NoAff is shown. | Affiliation Loc-107663 |

**Severity:** major · **Priority:** high

---

### TC-06 (PX-32241) Event Master – Add Master Staff – Staff without Salesforce user, Working Status not Available – Not listed

**Description:** AC 01.3 / BR-06 — Decision Table — Working Status must be Available.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff contact **Staff-Unavail** exists: Record Type Staff, Working Status Unavailable, no Salesforce user, Affiliation at Loc-107663.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the Add Master Staff popup of EM-107663 and searches for Staff-Unavail. | Staff-Unavail is not shown. | Working Status = Unavailable |
| 2 | HQ or CM Staff changes Staff-Unavail Working Status to Available, then reopens the popup and searches again. | Staff-Unavail is shown. | Working Status = Available |

**Severity:** major · **Priority:** medium

---

### TC-07 (PX-32242) Event Master – Add Master Staff – Student and Parent contacts without Salesforce user – Not listed

**Description:** AC 01.3 / BR-04 — Equivalence Partitioning — Only Record Type Staff is listed; removing the user rule must not open the list to students/parents.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Student contact **Student-107663** and Parent contact **Parent-107663** exist at Loc-107663 (no Salesforce user).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the Add Master Staff popup and searches for Student-107663. | No result. | Student-107663 |
| 2 | HQ or CM Staff searches for Parent-107663. | No result. | Parent-107663 |

**Severity:** major · **Priority:** high

---

### TC-08 (PX-32243) Event Master – Add Master Staff – CM Staff of another location – Non-user staff not visible is not listed

**Description:** AC 01.3 / BR-09 — Permission — The user opening the popup must be able to see the Contact.

**Preconditions:**
- CM Staff **CM-LocB** is logged in to Salesforce and only has access to location Loc-B.
- Staff-NoUser only has Affiliation at Loc-107663 and is not shared to CM-LocB.
- CM-LocB can edit an Event Master **EM-107663-B** at Loc-B.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | CM-LocB opens the Add Master Staff popup of EM-107663-B, clears the Location filter, and searches for Staff-NoUser. | Staff-NoUser is not shown. | Staff-NoUser |

**Severity:** major · **Priority:** medium

---

### TC-09 (PX-32244) Event Master – Add Master Staff – Filters – Non-user staff filtered the same as user staff

**Description:** AC 01.1 / BR-10 — Scenario — Location, Working Type and name search apply to non-user staff.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff-NoUser has Working Type **Part-time**, Affiliation at Loc-107663 only.
- Location **Loc-Other** exists with no Affiliation for Staff-NoUser.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the Add Master Staff popup and sets Location = Loc-107663. | Staff-NoUser is shown. | Loc-107663 |
| 2 | HQ or CM Staff sets Location = Loc-Other. | Staff-NoUser is not shown. | Loc-Other |
| 3 | HQ or CM Staff sets Location = Loc-107663 and Working Type = Full-time. | Staff-NoUser is not shown. | Full-time |
| 4 | HQ or CM Staff sets Working Type = Part-time. | Staff-NoUser is shown. | Part-time |

**Severity:** normal · **Priority:** medium

---

### TC-10 (PX-32245) Event Master – Add Master Staff – Non-user staff already in Master Staff List – Not listed again

**Description:** AC 01.2 / BR-21 — Scenario — No duplicate master staff.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff-NoUser is already in the Master Staff List of EM-107663.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the Add Master Staff popup and searches for Staff-NoUser. | Staff-NoUser is not shown (or shown as already added, as for user staff today). | |

**Severity:** normal · **Priority:** medium

---

### TC-11 (PX-32246) Event Master – Master Staff List – Remove non-user staff – Removed without error

**Description:** AC 02.3 — Scenario — Remove master staff with no Salesforce user.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff-NoUser is in the Master Staff List of EM-107663 and not assigned to any Activity Event.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff removes Staff-NoUser from the Master Staff List. | Success message. Staff-NoUser is no longer in the list. No error. | |

**Severity:** normal · **Priority:** medium

---

## Suite 2: Activity Event – Assign To Event – Staff without Salesforce user

### TC-12 (PX-32247) Event Master – Assign To Event – Non-user master staff – Listed in staff popup

**Description:** AC 01.2 / BR-12 — Scenario — Non-user master staff can be picked when assigning to an Activity Event.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff-NoUser is in the Master Staff List of EM-107663.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens EM-107663, selects AE-107663-01 and clicks **Assign To Event** (Staff). | The staff popup opens. | |
| 2 | HQ or CM Staff reads the staff list. | Staff-NoUser is shown. | |

**Severity:** critical · **Priority:** high

---

### TC-13 (PX-32248) Activity Event – Assign staff – Non-user staff – Assigned without error

**Description:** AC 02.1 / BR-14 — Scenario — Core fix: assigning a staff with no Salesforce user does not fail.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff-NoUser is in the Master Staff List of EM-107663.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff assigns Staff-NoUser to AE-107663-01 via **Assign To Event** and saves. | Success message. No error. | Staff-NoUser |
| 2 | HQ or CM Staff opens AE-107663-01 and reads the staff list. | Staff-NoUser is listed. | |

**Severity:** critical · **Priority:** high

---

### TC-14 (PX-32249) Activity Event – Assign staff – Non-user staff – Only contact added as invitee to the Salesforce calendar event

**Description:** AC 02.1 / BR-15 — Scenario — No Salesforce user invitee is created for non-user staff.

**Preconditions:**
- Staff-NoUser is assigned to AE-107663-01 (TC-13).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the calendar event (standard Event) linked to AE-107663-01 and reads its invitees / related contacts. | Staff-NoUser contact is in the related contacts. No Salesforce user for Staff-NoUser is an invitee. | |

**Severity:** major · **Priority:** high

---

### TC-15 (PX-32250) Activity Event – Assign staff – Staff with inactive Salesforce user – Assigned without error, no user invitee

**Description:** AC 02.1 / BR-17 — Decision Table — Inactive user treated like non-user. Pending Q1.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Staff-Inactive is in the Master Staff List of EM-107663.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff assigns Staff-Inactive to AE-107663-01 and saves. | Success message. No error. | Staff-Inactive |
| 2 | HQ or CM Staff reads the invitees of the linked calendar event. | Staff-Inactive contact is related. The inactive user is not an invitee. | |

**Severity:** major · **Priority:** medium

---

### TC-16 (PX-32251) Activity Event – Assign staff – Staff with active Salesforce user – Event shown on that user's Salesforce calendar

**Description:** AC 02.2 / BR-16 — Regression — Current behaviour unchanged.

**Preconditions:**
- Staff-User is in the Master Staff List of EM-107663.
- The Salesforce user of Staff-User is not the owner of the linked calendar event.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff assigns Staff-User to AE-107663-01 and saves. | Success message. | Staff-User |
| 2 | HQ or CM Staff reads the invitees of the linked calendar event. | Staff-User contact is related and Staff-User's Salesforce user is an invitee. | |
| 3 | Staff-User logs in to Salesforce and opens their Calendar on 2026-12-01. | AE-107663-01 is shown at 10:00–12:00. | |

**Severity:** critical · **Priority:** high

---

### TC-17 (PX-32252) Activity Event – Assign staff – User and non-user staff in one save – Each gets the right invitees

**Description:** AC 02.1 + 02.2 / BR-20 — Scenario — Mixed save.

**Preconditions:**
- Staff-User and Staff-NoUser are in the Master Staff List of EM-107663 and not assigned to AE-107663-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff ticks Staff-User and Staff-NoUser in the Assign To Event popup for AE-107663-01 and saves. | Success message. Both are in the AE staff list. | |
| 2 | HQ or CM Staff reads the invitees of the linked calendar event. | Both contacts related. Only Staff-User's Salesforce user is an invitee. | |

**Severity:** major · **Priority:** high

---

### TC-18 (PX-32253) Event Master – Assign To Event – Non-user staff already assigned – Cannot be assigned twice

**Description:** AC 01.2 / BR-21 — Scenario — No duplicate assignment.

**Preconditions:**
- Staff-NoUser is assigned to AE-107663-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the Assign To Event popup for AE-107663-01. | Staff-NoUser shows the "already assigned" indicator (same as user staff). | |
| 2 | HQ or CM Staff saves again with Staff-NoUser ticked. | Staff-NoUser is listed once in the AE staff list. | |

**Severity:** normal · **Priority:** medium

---

### TC-19 (PX-32254) Event Master – Assign To Event – Non-user master staff becomes Unavailable – Not listed in staff popup

**Description:** AC 01.3 / BR-13 — State Transition — Eligibility is re-checked in the Assign popup.

**Preconditions:**
- Staff-NoUser is in the Master Staff List of EM-107663 and not assigned to AE-107663-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff changes Staff-NoUser Working Status to Unavailable. | Saved. | Unavailable |
| 2 | HQ or CM Staff opens the Assign To Event popup for AE-107663-01. | Staff-NoUser is not shown. | |
| 3 | HQ or CM Staff reads the Master Staff List of EM-107663. | Staff-NoUser is still in the Master Staff List. | |

**Severity:** normal · **Priority:** low

---

## Suite 3: Activity Event – Unassign staff – Staff without Salesforce user

### TC-20 (PX-32255) Activity Event – Unassign staff – Non-user staff – Removed without error

**Description:** AC 02.3 / BR-18 — Scenario — LT-107667 unassign logic.

**Preconditions:**
- Staff-NoUser is assigned to AE-107663-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff removes Staff-NoUser from the AE-107663-01 staff list. | Success message. No error. Staff-NoUser is not in the AE staff list. | |
| 2 | HQ or CM Staff reads the related contacts of the linked calendar event. | Staff-NoUser contact is no longer related. | |

**Severity:** critical · **Priority:** high

---

### TC-21 (PX-32256) Activity Event – Unassign staff – Staff with active Salesforce user – Event removed from that user's calendar

**Description:** AC 02.2 / BR-19 — Regression.

**Preconditions:**
- Staff-User is assigned to AE-107663-01 (TC-16).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff removes Staff-User from the AE-107663-01 staff list. | Success message. | |
| 2 | HQ or CM Staff reads the invitees of the linked calendar event. | Neither Staff-User contact nor user is related. | |
| 3 | Staff-User opens their Salesforce Calendar on 2026-12-01. | AE-107663-01 is not shown. | |

**Severity:** major · **Priority:** high

---

### TC-22 (PX-32257) Activity Event – Unassign staff – Mixed list, remove only the non-user staff – User staff keeps calendar event

**Description:** AC 02.2 + 02.3 / BR-18, BR-19 — Scenario — Removing one staff does not affect others' invitees.

**Preconditions:**
- Staff-User and Staff-NoUser are both assigned to AE-107663-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff removes only Staff-NoUser from the AE staff list. | Success message. Staff-User stays in the list. | |
| 2 | HQ or CM Staff reads the invitees of the linked calendar event. | Staff-User contact and user are still related. Staff-NoUser is gone. | |

**Severity:** normal · **Priority:** medium

---

## Suite 4: Side effects (pending confirmation)

### TC-23 (PX-32258) Activity Event – Send Notification to staff – Non-user staff with email – Email sent to contact email

**Description:** Side effect LT-102390 / BR-22 — Pending Q2.

**Preconditions:**
- Staff-NoUser has Email `staff-nouser-107663@example.com` and is assigned to AE-107663-01.
- Org-Wide Email Address used by notifications is verified.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff sends a notification to the event staff of AE-107663-01. | Success message. No error. | |
| 2 | QA checks the mailbox of `staff-nouser-107663@example.com`. | The notification email is received. | |

**Severity:** normal · **Priority:** medium

---

### TC-24 (PX-32259) Activity Event – Send Notification to staff – Non-user staff without email – Skipped, others still notified

**Description:** Side effect LT-102390 / BR-22 — Pending Q2.

**Preconditions:**
- Staff-NoUser has no Email. Staff-User is also assigned to AE-107663-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff sends a notification to the event staff of AE-107663-01. | No error. Staff-User receives the email. Staff-NoUser is skipped. | Email = blank |

**Severity:** normal · **Priority:** low

---

### TC-25 (PX-32260) Event Master – Event Staff CSV import – Non-user staff row – Imported into Master Staff List

**Description:** Side effect LT-101737 / BR-23 — Pending Q3.

**Preconditions:**
- HQ or CM Staff has the Import Event Staff permission.
- CSV file has 1 row: Staff = Staff-NoUser, Event Master = EM-107663.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff imports the CSV via the Event Staff import. | Import succeeds with 1 row. | |
| 2 | HQ or CM Staff opens the Master Staff List of EM-107663. | Staff-NoUser is in the list and can be assigned to AE-107663-01. | |

**Severity:** normal · **Priority:** low

---

## Existing Qase cases to re-run (regression)
- Suite 2616 Add master staff: PX-21448..21456, PX-29125
- Suite 2607 Assign to Event (SF): PX-21457..21465, PX-29126
- Suite 431 Remove Staff in Activity Event: PX-3776
- Suite 3530 Event Staff CSV import: PX-28155..28157, PX-28160
- Suite 526 Send notification: PX-4938
