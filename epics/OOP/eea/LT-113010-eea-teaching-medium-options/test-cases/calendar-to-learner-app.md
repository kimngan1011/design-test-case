# Test Cases: LT-113010 — EEA Teaching Medium: Learner App after Lesson Calendar actions

## Suite: EEA | Add Teaching Medium options (Qase suite 3833)

Scope (Linh, 2026-11-09): what students and parents see in the Learner App lesson detail after staff create or edit a lesson from the Lesson Calendar. Depends on LT-115270 ([ME] Teaching Medium in Learner App Lesson Detail). QA ticket: LT-114801.

---

### [EEA] Learner App – Lesson Detail – Lesson created on SF Calendar with EEA Teaching Medium – Same value shown to student and parent

**Description:** LT-113010 — Cross-system (SF Calendar → Learner App) — A lesson created from the SF Calendar with an EEA Teaching Medium shows the same value in the Learner App for the student and the parent.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- HQ or CM Staff has Create Lesson permission and is logged in to Salesforce.
- Student S1 has an active Lesson Allocation at Location LOC_1.
- Parent P1 is the parent of Student S1.
- Student S1 and Parent P1 have Learner App accounts.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar on 2026-11-18, clicks **+Add**, creates one-time lesson L1 with Teaching Medium BP and Student S1, and saves as Published | Lesson L1 appears on the Calendar with Student S1 | today = 2026-11-16; dynamic_teaching_medium = ON; lesson_date = 2026-11-18 10:00–11:00; teaching_medium = BP |
| 2 | Student S1 logs in to the Learner App and opens lesson L1 on 2026-11-18 | The lesson detail shows Teaching Medium BP. Offline, Online, and Zoom are not shown | |
| 3 | Parent P1 logs in to the Learner App, selects Student S1, and opens lesson L1 | The lesson detail shows Teaching Medium BP | |

**Severity:** major
**Priority:** high

---

### [EEA] Learner App – Lesson Detail – Teaching Medium edited on SF Calendar – Updated value shown

**Description:** LT-113010 — Cross-system (SF Calendar edit → Learner App) — After staff change the Teaching Medium of a published lesson on the SF Calendar, the Learner App shows the new value, not the old one.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- HQ or CM Staff has Update Lesson permission and is logged in to Salesforce.
- Published one-time lesson L1 exists on 2026-11-18, 10:00–11:00 with Teaching Medium 研修 and Student S1 assigned.
- Student S1 has a Learner App account.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Student S1 logs in to the Learner App and opens lesson L1 | The lesson detail shows Teaching Medium 研修 | today = 2026-11-16; dynamic_teaching_medium = ON; lesson = L1 |
| 2 | HQ or CM Staff opens L1 on Lesson Calendar, clicks **Edit**, changes Teaching Medium to 別日, and clicks **Save** | A success message is shown | teaching_medium = 別日 |
| 3 | Student S1 goes back to the lesson list, pulls to refresh, and opens lesson L1 again | The lesson detail shows Teaching Medium 別日. 研修 is no longer shown | |

**Severity:** major
**Priority:** high

---

### [EEA] Learner App – Lesson Detail – Recurring lesson edited on SF Calendar with This and following – Each lesson shows its own value

**Description:** LT-113010 — Cross-system + Decision table (This and following) — After staff change the Teaching Medium of a recurring chain from the second lesson onward, the Learner App shows the old value for the first lesson and the new value for the rest.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- HQ or CM Staff has Update Lesson permission and is logged in to Salesforce.
- Published weekly lesson chain W1 exists on 2026-11-18, 2026-11-25, and 2026-12-02, 10:00–11:00, with Student S1 assigned.
- All lessons in W1 have Teaching Medium 研修.
- Student S1 has a Learner App account.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the 2026-11-25 lesson of W1 on Lesson Calendar, clicks **Edit**, changes Teaching Medium to HW, clicks **Save**, and chooses **This and following** | A success message is shown | today = 2026-11-16; dynamic_teaching_medium = ON; teaching_medium = HW; scope = This and following |
| 2 | Student S1 logs in to the Learner App and opens the 2026-11-18 lesson of W1 | The lesson detail shows Teaching Medium 研修 | |
| 3 | Student S1 opens the 2026-11-25 and 2026-12-02 lessons of W1 | Both lesson details show Teaching Medium HW | |

**Severity:** major
**Priority:** high

---

### [EEA] Learner App – Lesson Detail – Teaching Medium edited on BO Calendar – Updated value shown

**Description:** LT-113010 — Cross-system (BO Calendar edit → Learner App) — After staff change the Teaching Medium on the BO Calendar, the Learner App shows the new value.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- HQ or CM Staff has Update Lesson permission and is logged in to BackOffice.
- Published one-time lesson L1 exists on 2026-11-18, 10:00–11:00 with Teaching Medium AP and Student S1 assigned.
- Student S1 has a Learner App account.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens L1 on BO Calendar, clicks **Edit**, changes Teaching Medium to 体験 なし, and clicks **Save** | A success message is shown | today = 2026-11-16; dynamic_teaching_medium = ON; teaching_medium = 体験 なし |
| 2 | Student S1 logs in to the Learner App and opens lesson L1 | The lesson detail shows Teaching Medium 体験 なし | |

**Severity:** major
**Priority:** high

---

### [EEA] Learner App – Lesson Detail – Lesson duplicated on SF Calendar – Copied EEA value shown on the new lesson

**Description:** LT-113010 — Cross-system (SF Calendar duplicate → Learner App) — A lesson duplicated on the SF Calendar keeps the EEA Teaching Medium, and the Learner App shows it on the new lesson.

**Preconditions:**
- Dynamic Teaching Medium feature config (`lesson.dynamic_teaching_medium_sf.is_enabled`) is ON for the EEA org.
- HQ or CM Staff has Create Lesson permission and is logged in to Salesforce.
- Published one-time lesson L1 exists on 2026-11-18, 10:00–11:00 with Teaching Medium B・A and Student S1 assigned.
- Student S1 has a Learner App account.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens L1 on Lesson Calendar, clicks **Duplicate**, sets the date to 2026-11-19, keeps Student S1, and saves as Published | Lesson L2 appears on 2026-11-19 with Student S1 | today = 2026-11-16; dynamic_teaching_medium = ON; date = 2026-11-19 |
| 2 | Student S1 logs in to the Learner App and opens lesson L2 on 2026-11-19 | The lesson detail shows Teaching Medium B・A | |

**Severity:** major
**Priority:** high
