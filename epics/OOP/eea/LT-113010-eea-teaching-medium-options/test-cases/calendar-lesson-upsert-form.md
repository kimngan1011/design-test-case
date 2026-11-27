# Test Cases: LT-113010 — EEA Teaching Medium options on Calendar lesson upsert forms

## Suite: EEA | Add Teaching Medium options (Qase suite 3833)

Scope (Linh, 2026-11-09): only the lesson upsert forms opened from Calendar — SF Calendar, BO Calendar, Available Teacher Calendar. Lesson list / Lesson detail / Lesson Schedule / Import / Learner App are covered by Kim Ngan (PX-31033..31042, LT-114751).

---

### [EEA] SF Calendar – Create Lesson (+Add) – EEA Teaching Medium – Saved value shown on Calendar and Lesson detail

**Description:** LT-113010 — Equivalence partitioning over the 7 EEA values — HQ or CM Staff creates a one-time lesson from the SF Calendar **+Add** button with each EEA Teaching Medium.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- HQ or CM Staff has Create Lesson permission.
- HQ or CM Staff is logged in to Salesforce.
- Location LOC_1, Classroom R1, and Teacher T1 are active.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar on 2026-11-16 and clicks **+Add** | The Create Lesson form opens | today = 2026-11-16; dynamic_teaching_medium = ON |
| 2 | HQ or CM Staff opens the **Teaching Medium** dropdown | The options are exactly 研修, BP, AP, B・A, 別日, HW, 体験 なし. Offline, Online, and Zoom are not listed | |
| 3 | HQ or CM Staff fills a one-time lesson, selects 研修, and clicks **Save** | A success message is shown and the lesson appears on the Calendar | location = LOC_1; classroom = R1; teacher = T1; 2026-11-16 10:00–11:00; teaching_medium = 研修 |
| 4 | HQ or CM Staff clicks the new lesson on the Calendar | The lesson detail panel shows Teaching Medium 研修 | |
| 5 | HQ or CM Staff repeats steps 1–4 for the other six values | Each lesson saves and shows the selected Teaching Medium in the detail panel | BP, AP, B・A, 別日, HW, 体験 なし |

**Severity:** major
**Priority:** high

---

### [EEA] SF Calendar – Create Lesson (Drag and Drop) – EEA Teaching Medium – Saved value shown on Calendar

**Description:** LT-113010 — Entry-point coverage — HQ or CM Staff creates a lesson by dragging on the SF Calendar (Create Lesson Mode) and saves an EEA Teaching Medium.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- Custom setting Enable Calendar Create Lesson Mode is ON.
- HQ or CM Staff has Create Lesson permission.
- HQ or CM Staff is logged in to Salesforce.
- Teacher T1 is active at Location LOC_1.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar on 2026-11-16, selects Teacher T1, and drags over 10:00–11:00 | The Create Lesson form opens with date and time pre-filled | today = 2026-11-16; dynamic_teaching_medium = ON; slot = 10:00–11:00 |
| 2 | HQ or CM Staff opens the **Teaching Medium** dropdown | The options are exactly 研修, BP, AP, B・A, 別日, HW, 体験 なし | |
| 3 | HQ or CM Staff selects BP, fills the required fields, and clicks **Save** | A success message is shown and the lesson appears in the 10:00–11:00 slot | teaching_medium = BP |
| 4 | HQ or CM Staff clicks the new lesson on the Calendar | The lesson detail panel shows Teaching Medium BP | |

**Severity:** major
**Priority:** high

---

### [EEA] SF Calendar – Edit Lesson – One-time Lesson – EEA Teaching Medium changed and shown on Calendar

**Description:** LT-113010 — Entry-point coverage — HQ or CM Staff changes the Teaching Medium of a one-time lesson from the SF Calendar lesson detail panel.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- HQ or CM Staff has Update Lesson permission.
- HQ or CM Staff is logged in to Salesforce.
- One-time lesson L1 exists on 2026-11-16, 10:00–11:00 with Teaching Medium 研修.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar on 2026-11-16, clicks L1, and clicks **Edit** | The Edit Lesson form opens with Teaching Medium 研修 selected | today = 2026-11-16; dynamic_teaching_medium = ON; lesson = L1 |
| 2 | HQ or CM Staff changes Teaching Medium to 別日 and clicks **Save** | A success message is shown | teaching_medium = 別日 |
| 3 | HQ or CM Staff clicks L1 on the Calendar again | The lesson detail panel shows Teaching Medium 別日 | |
| 4 | HQ or CM Staff opens the Lesson detail page of L1 | The Lesson detail page shows Teaching Medium 別日 | |

**Severity:** major
**Priority:** high

---

### [EEA] SF Calendar – Edit Lesson – Recurring Lesson – EEA Teaching Medium applied to Only this and This and following

**Description:** LT-113010 — Decision table (Only this / This and following) — HQ or CM Staff changes the Teaching Medium of a recurring lesson from the SF Calendar.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- HQ or CM Staff has Update Lesson permission.
- HQ or CM Staff is logged in to Salesforce.
- Weekly lesson chain W1 exists on 2026-11-16, 2026-11-23, 2026-11-30, and 2026-12-07, 10:00–11:00.
- All lessons in W1 have Teaching Medium 研修.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar, clicks the 2026-11-23 lesson of W1, and clicks **Edit** | The Edit Lesson form opens with Teaching Medium 研修 | today = 2026-11-16; dynamic_teaching_medium = ON |
| 2 | HQ or CM Staff changes Teaching Medium to HW, clicks **Save**, and chooses **Only this** | A success message is shown | teaching_medium = HW; scope = Only this |
| 3 | HQ or CM Staff opens each lesson of W1 on the Calendar | 2026-11-23 shows HW. 2026-11-16, 2026-11-30, and 2026-12-07 show 研修 | |
| 4 | HQ or CM Staff edits the 2026-11-30 lesson, changes Teaching Medium to AP, clicks **Save**, and chooses **This and following** | A success message is shown | teaching_medium = AP; scope = This and following |
| 5 | HQ or CM Staff opens each lesson of W1 on the Calendar | 2026-11-16 shows 研修, 2026-11-23 shows HW, 2026-11-30 and 2026-12-07 show AP | |

**Severity:** major
**Priority:** high

---

### [EEA] SF Calendar – Duplicate Lesson – EEA Teaching Medium – Copied to the form and saved

**Description:** LT-113010 — Entry-point coverage — HQ or CM Staff duplicates a lesson from the SF Calendar; the EEA Teaching Medium is copied and can be changed.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- HQ or CM Staff has Create Lesson permission.
- HQ or CM Staff is logged in to Salesforce.
- One-time lesson L1 exists on 2026-11-16, 10:00–11:00 with Teaching Medium B・A.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar, clicks L1, and clicks **Duplicate** | The Duplicate Lesson form opens with Teaching Medium B・A | today = 2026-11-16; dynamic_teaching_medium = ON; lesson = L1 |
| 2 | HQ or CM Staff sets the date to 2026-11-17 and clicks **Save** | A success message is shown and lesson L2 appears on 2026-11-17 | date = 2026-11-17 |
| 3 | HQ or CM Staff clicks L2 on the Calendar | The lesson detail panel shows Teaching Medium B・A | |
| 4 | HQ or CM Staff duplicates L1 again, changes Teaching Medium to 体験 なし, sets the date to 2026-11-18, and clicks **Save** | Lesson L3 appears on 2026-11-18 and its detail panel shows Teaching Medium 体験 なし. L1 still shows B・A | teaching_medium = 体験 なし; date = 2026-11-18 |

**Severity:** major
**Priority:** high

---

### [EEA] BO Calendar – Edit Lesson – EEA Teaching Medium changed and shown on Calendar

**Description:** LT-113010 — Entry-point coverage — HQ or CM Staff changes the Teaching Medium of a lesson from the BO Calendar (BO Calendar allows edit only).

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- HQ or CM Staff has Update Lesson permission.
- HQ or CM Staff is logged in to BackOffice.
- One-time lesson L1 exists on 2026-11-16, 10:00–11:00 with Teaching Medium 研修.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens BO Calendar on 2026-11-16, clicks L1, and clicks **Edit** | The edit form opens with Teaching Medium 研修 | today = 2026-11-16; dynamic_teaching_medium = ON; lesson = L1 |
| 2 | HQ or CM Staff opens the **Teaching Medium** dropdown | The options are exactly 研修, BP, AP, B・A, 別日, HW, 体験 なし | |
| 3 | HQ or CM Staff selects AP and clicks **Save** | A success message is shown | teaching_medium = AP |
| 4 | HQ or CM Staff clicks L1 on the BO Calendar again | The lesson detail panel shows Teaching Medium AP | |
| 5 | HQ or CM Staff opens L1 on the SF Calendar | The SF lesson detail panel shows Teaching Medium AP | |

**Severity:** major
**Priority:** high

---

### [EEA] Available Teacher Calendar – Create Lesson – EEA Teaching Medium – Saved value shown on Calendar

**Description:** LT-113010 — Entry-point coverage — HQ or CM Staff creates a lesson from the Available Teacher Calendar panel with an EEA Teaching Medium.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- The org uses the Available Teacher Calendar feature.
- HQ or CM Staff has Create Lesson permission.
- HQ or CM Staff is logged in to Salesforce.
- Teacher T1 is available on 2026-11-16, 10:00–11:00 and appears in the Available Teacher Calendar panel.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Available Teacher Calendar panel for 2026-11-16, 10:00–11:00 and clicks Teacher T1's card | The Create Lesson form opens with Teacher T1 and 10:00–11:00 pre-filled | today = 2026-11-16; dynamic_teaching_medium = ON; slot = 10:00–11:00 |
| 2 | HQ or CM Staff opens the **Teaching Medium** dropdown | The options are exactly 研修, BP, AP, B・A, 別日, HW, 体験 なし | |
| 3 | HQ or CM Staff selects 研修, fills the required fields, and clicks **Save** | A success message is shown and the lesson appears on the Calendar | teaching_medium = 研修 |
| 4 | HQ or CM Staff clicks the new lesson on the Calendar | The lesson detail panel shows Teaching Medium 研修 and Teacher T1 | |

**Severity:** major
**Priority:** high

---

### Calendar – Create and Edit Lesson – Dynamic Teaching Medium config OFF – Offline, Online, and Zoom options unchanged

**Description:** LT-113010 — Regression (config OFF) — Orgs without the EEA config still see the original Teaching Medium options in Calendar lesson forms.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is OFF for the org.
- HQ or CM Staff has Create Lesson and Update Lesson permission.
- HQ or CM Staff is logged in to Salesforce and BackOffice.
- One-time lesson L1 exists on 2026-11-16, 10:00–11:00 with Teaching Medium Offline.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar on 2026-11-16 and clicks **+Add** | The Create Lesson form opens | today = 2026-11-16; dynamic_teaching_medium = OFF |
| 2 | HQ or CM Staff opens the **Teaching Medium** dropdown | The options are Offline, Online, and Zoom. No EEA value is listed | |
| 3 | HQ or CM Staff clicks L1 on the SF Calendar and clicks **Edit** | The Teaching Medium options are Offline, Online, and Zoom with Offline selected | lesson = L1 |
| 4 | HQ or CM Staff opens L1 on the BO Calendar and clicks **Edit** | The Teaching Medium options are Offline, Online, and Zoom with Offline selected | lesson = L1 |

**Severity:** major
**Priority:** high
