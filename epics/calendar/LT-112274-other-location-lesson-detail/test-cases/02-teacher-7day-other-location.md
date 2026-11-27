# Test Cases: LT-112274 — EEA | Show Lesson Detail of Another Location in Lesson Calendar

## Suite: 7-Day Teacher Schedule View – Other-location Lessons

### Calendar 7-Day View – Other-location lesson – Select – Detail opens and card gets lighter orange border

**Description:** PBT-4033.

**Preconditions:**
- Enable Teacher Week View = ON, flag ON.
- Teacher TE-01 has lessons at Location A and Location B this week.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Location A calendar › select TE-01 › 7-Day View. | Location B lessons show as grey cards. |  |
| 2 | Click a Location B card. | Card gets a lighter orange border than a normal selected card; detail opens (view only). |  |

**Severity:** major
**Priority:** high

---

### Calendar 7-Day View – Only other-location lessons selected – Assign shows (0) and is disabled

**Description:** PBT-4033. Current build: Assign enabled, no count.

**Preconditions:**
- Same as previous case.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Select only Location B lessons. | Assign button shows (0) and is disabled. |  |

**Severity:** critical
**Priority:** high

---

### Calendar 7-Day View – Mixed selection – Selected Lesson counts all, Assign counts own location only

**Description:** PBT-4033 counts and 10-lesson limit.

**Preconditions:**
- Same as previous case.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Select 1 Location A lesson and 2 Location B lessons. | Selected Lesson = 3; Assign to lesson (1). |  |
| 2 | Select 10 Location A lessons plus Location B lessons. | 10-lesson limit counts only Location A lessons. |  |

**Severity:** major
**Priority:** high

---
