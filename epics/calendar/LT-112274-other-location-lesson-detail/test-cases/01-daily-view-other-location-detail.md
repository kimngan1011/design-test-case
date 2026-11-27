# Test Cases: LT-112274 — EEA | Show Lesson Detail of Another Location in Lesson Calendar

## Suite: Calendar – Daily View – Other-location Lesson Detail

### Calendar – Daily View – Other-location card – Flag ON – Click opens Lesson Detail in right panel

**Description:** PBT-3937 AC 3.1.1. Lesson Custom Settings.Enable Other Location Lesson Detail = ON.

**Preconditions:**
- CM Staff is affiliated to Location A and Location B.
- Teacher TE-01 has lesson LS-B01 at Location B on the date.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Open Lesson Calendar for Location A › Day › Time View › Teacher View. | LS-B01 shows as a grey card with time and Location B. |  |
| 2 | Hover the card. | Tooltip "Click to view lesson detail" (no "drag to move"). |  |
| 3 | Click the card. | Right panel opens Lesson Detail of LS-B01 (Location B). |  |

**Severity:** critical
**Priority:** high

---

### Calendar – Daily View – Other-location detail – View only – Actions disabled, title link kept

**Description:** Grooming 2026-10-06/08 (view only).

**Preconditions:**
- Lesson Detail of LS-B01 is open from Location A calendar (flag ON).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Check the ⋯ menu, teacher remove (x) and CM Notes edit. | All are disabled. |  |
| 2 | Click the lesson title link. | Lesson record LS-B01 opens. |  |
| 3 | Check Related List and CM Notes tabs. | Per grooming they are hidden (current build shows them) — confirm with PO. |  |

**Severity:** major
**Priority:** high

---

### Calendar – Daily View – TimeSlot View – Other-location card – Click opens Lesson Detail

**Description:** Scope: Daily view (TimeSlot + Time).

**Preconditions:**
- Same data, flag ON.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Switch to TimeSlot View and click a Location B card. | Right panel opens the lesson detail (view only). |  |

**Severity:** minor
**Priority:** medium

---

### Calendar – Daily View – Other-location card – Drag – Lesson is not moved

**Description:** Other-location lessons cannot be edited.

**Preconditions:**
- Same data, flag ON.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Drag LS-B01 card one hour later and drop. | No move dialog; LS-B01 start time unchanged. |  |

**Severity:** major
**Priority:** high

---

### Calendar – Daily View – Own-location lesson – Flag ON – Full actions still available

**Description:** Regression.

**Preconditions:**
- Lesson LS-A01 at Location A, flag ON.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Open LS-A01 detail from Location A calendar. | ⋯ menu is enabled with Cancel/Complete/Edit/Delete/Duplicate/Change Lesson. |  |

**Severity:** major
**Priority:** high

---
