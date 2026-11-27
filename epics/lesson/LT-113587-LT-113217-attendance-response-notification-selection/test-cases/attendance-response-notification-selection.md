# Test Cases: LT-113587 + LT-113217 — Attendance Response notification content + selection starts unchecked

New cases only. Existing Qase cases (suite 3276/3277, runs 3856/3868) stay; see spec.md for proposed updates.

## Suite: Attendance Response Notification – Learner App (Parent)

### Attendance Response Notification – Learner App – Org language EN – Absent with reason – Title and body show student name and status only

**Qase:** PX-32743 (suite 3276)

**Description:** LT-113587 AC 01, AC 02, AC 04, AC 06 — Equivalence Partitioning — In EN, the parent notification shows `<Last First> submits <Status>` and the new body; the reason is hidden.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- Parent P2 is also linked to Yamada Taro and can receive Learner App notifications.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits attendance for `QA Math 1` with option Absent and reason `fever`. | The submission confirmation is shown. | option = Absent; reason = fever |
| 2 | Parent P2 opens the Learner App notification list. | One new notification for `QA Math 1` is listed. |  |
| 3 | Parent P2 reads the notification title. | Title = `Yamada Taro submits Absent`. | name order = Last First |
| 4 | Parent P2 opens the notification detail. | Body = `Yamada Taro has submitted Absent for lesson QA Math 1.` The reason `fever` is not shown. |  |

**Severity:** major
**Priority:** high

---

### Attendance Response Notification – Learner App – Org language JA – Absent with reason – JA title and body with 「」 around status

**Qase:** PX-32744 (suite 3276)

**Description:** LT-113587 AC 01, AC 02, LT-115135 — Equivalence Partitioning — In JA, the body wraps the status in 「」; the title has no brackets.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = ja.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- The Learner App language of Parent P1 is Japanese.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits attendance for `QA Math 1` with option 欠席 and reason `発熱`. | The submission confirmation is shown. | option = 欠席; reason = 発熱 |
| 2 | Parent P1 opens the Learner App notification list and reads the newest notification title. | Title = `Yamada Taroが事前欠席連絡を提出しました`. |  |
| 3 | Parent P1 opens the notification detail. | Body = `Yamada TaroさんがQA Math 1に事前出欠連絡「欠席」を提出しました。` The reason `発熱` is not shown. |  |

**Severity:** major
**Priority:** high

---

### Attendance Response Notification – Learner App – Tap notification – Opens the lesson detail of the submitted student

**Qase:** PX-32745 (suite 3276)

**Description:** LT-113587 regression — Scenario — The new title/body does not change where the notification opens.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits Late with reason `train delay` for `QA Math 1`. | The submission confirmation is shown. | option = Late |
| 2 | Parent P1 taps the new notification and selects View lesson details. | The `QA Math 1` lesson detail for Yamada Taro opens and shows the Late response. |  |

**Severity:** minor
**Priority:** medium

---

### Attendance Response Notification – Learner App – Lesson name contains quotes and & – Notification shows full name and opens the lesson

**Qase:** PX-32746 (suite 3276)

**Description:** LT-113587 — Error Guessing — The lesson name is placed into the notification as-is; special characters must not break the text or the tap.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro is assigned to published Lesson `Math "A" & B`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits Absent with reason `sick` for `Math "A" & B`. | The submission confirmation is shown. | lesson name = Math "A" & B |
| 2 | Parent P1 opens the notification detail. | Body = `Yamada Taro has submitted Absent for lesson Math "A" & B.` |  |
| 3 | Parent P1 selects View lesson details. | The lesson detail of `Math "A" & B` opens; no error is shown. |  |

**Severity:** minor
**Priority:** medium

---

## Suite: Attendance Response Notification – Salesforce Chatter (CM / Lesson Teacher)

### Attendance Response Notification – Salesforce Chatter – Org language EN – Post shows student name, status and lesson with links

**Qase:** PX-32747 (suite 3276)

**Description:** LT-113587 AC 03, AC 04 — Equivalence Partitioning — CM (lesson location) and Lesson Teacher get one Chatter post with the status; the reason is hidden.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- CM Staff C1 has location = location of `QA Math 1`.
- Teacher T1 is the Lesson Teacher of `QA Math 1` and has a Salesforce user.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits Leave Early with reason `dentist` for `QA Math 1`. | The submission confirmation is shown. | option = Leave Early; reason = dentist |
| 2 | CM Staff C1 opens the Chatter feed of `QA Math 1` in Salesforce. | Exactly one new post: `Yamada Taro has submitted Leave Early for lesson QA Math 1. Click to see more detail.` with cc @C1 and @T1. The reason `dentist` is not shown. |  |
| 3 | CM Staff C1 clicks `Yamada Taro`, goes back, then clicks `QA Math 1` in the post. | `Yamada Taro` opens the student contact record; `QA Math 1` opens the lesson record. |  |
| 4 | Teacher T1 opens the Salesforce notification bell. | Teacher T1 has one mention notification for this post. |  |

**Severity:** major
**Priority:** high

---

### Attendance Response Notification – Salesforce Chatter – Org language JA – Post wraps status in 「」

**Qase:** PX-32748 (suite 3276)

**Description:** LT-113587 AC 03, LT-115135 — Equivalence Partitioning — JA Chatter post wording with 「」.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = ja.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- CM Staff C1 has location = location of `QA Math 1`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits 遅刻 with reason `電車遅延` for `QA Math 1`. | The submission confirmation is shown. | option = 遅刻 |
| 2 | CM Staff C1 opens the Chatter feed of `QA Math 1`. | Exactly one new post: `Yamada Taro さんがQA Math 1に事前出欠連絡「遅刻」を提出しました。 クリックして内容を確認してください。` The reason is not shown. |  |

**Severity:** major
**Priority:** high

---

### Attendance Response Notification – Salesforce Chatter – Staff user language EN, org language JA – Post follows the org language

**Qase:** PX-32749 (suite 3276)

**Description:** LT-113587 AC 05 — Decision Table — The org setting decides the language, not the staff user's language.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = ja.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- CM Staff C1 has location = location of `QA Math 1` and Salesforce user language = English.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits Absent with reason `sick` for `QA Math 1`. | The submission confirmation is shown. | org = ja; C1 user language = en |
| 2 | CM Staff C1 opens the Chatter feed of `QA Math 1`. | The new post is in Japanese: `… さんがQA Math 1に事前出欠連絡「…」を提出しました。 …`. |  |

**Severity:** minor
**Priority:** medium

---

## Suite: Attendance Response Notification – Status, Change & Language

### Attendance Response Notification – Status – Late and Leave Early with reason – Each notification shows only its status

**Qase:** PX-32750 (suite 3276)

**Description:** LT-113587 AC 04 — Equivalence Partitioning — Each status value is shown alone.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- Yamada Taro is also assigned to published Lesson `QA Math 2`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits Late with reason `bus` for `QA Math 1`. | Parent notification title = `Yamada Taro submits Late`. | QA Math 1: Late (bus) |
| 2 | Parent P1 submits Leave Early with reason `club` for `QA Math 2`. | Parent notification title = `Yamada Taro submits Leave Early`; body = `Yamada Taro has submitted Leave Early for lesson QA Math 2.` | QA Math 2: Leave Early (club) |

**Severity:** major
**Priority:** high

---

### [Renseikai] Attendance Response Notification – Status – Attended Remotely with reason – Shows Attended Remotely only

**Qase:** PX-32751 (suite 3276)

**Description:** LT-113587 AC 04 — Equivalence Partitioning — Renseikai-only option Attended Remotely (リモート参加).

**Preconditions:**

- The Renseikai org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- The Attended Remotely option is available in Submit Attendance.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits Attended Remotely with reason `Travel disruption` for `QA Math 1`. | The submission confirmation is shown. | option = Attended Remotely |
| 2 | Parent P1 opens the newest notification. | Title = `Yamada Taro submits Attended Remotely`; body = `Yamada Taro has submitted Attended Remotely for lesson QA Math 1.` `Travel disruption` is not shown. |  |

**Severity:** major
**Priority:** high

---

### Attendance Response Notification – Status – Reason contains brackets – Status cut before the reason

**Qase:** PX-32752 (suite 3276)

**Description:** LT-113587 AC 04 — Boundary / Error Guessing — The reason itself has `(` `)`; only the status is shown.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits Absent with reason `sick (fever)` for `QA Math 1`. | The Student Session Attendance Response shows `Absent (sick (fever))`. | reason = sick (fever) |
| 2 | Parent P1 opens the newest notification. | Title = `Yamada Taro submits Absent`; body = `Yamada Taro has submitted Absent for lesson QA Math 1.` No `(fever)` text. |  |

**Severity:** minor
**Priority:** medium

---

### Attendance Response Notification – Change response – Absent to Late – New notification shows Late

**Qase:** PX-32753 (suite 3276)

**Description:** LT-113587 AC 07 — State Transition — Every changed response sends a new notification with the new status.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- Yamada Taro already has response Absent (sick) for `QA Math 1` and one notification for it.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 changes the response for `QA Math 1` to Late with reason `bus`. | The submission confirmation is shown. | Absent → Late |
| 2 | Parent P1 opens the notification list. | A second notification `Yamada Taro submits Late` is listed above the earlier `Yamada Taro submits Absent`. |  |
| 3 | CM Staff of the lesson location opens the Chatter feed of `QA Math 1`. | A new post `… has submitted Late for lesson QA Math 1. …` is added; the earlier Absent post is unchanged. |  |

**Severity:** major
**Priority:** high

---

### Attendance Response Notification – Change reason only – Same status – New notification with the same status

**Qase:** PX-32754 (suite 3276)

**Description:** LT-113587 AC 07 — State Transition — Only the reason changes; code sends a new notification (see Q3).

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- Yamada Taro already has response Absent (fever) for `QA Math 1`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 re-submits Absent for `QA Math 1` with reason `dentist`. | The Attendance Response shows `Absent (dentist)`. | fever → dentist |
| 2 | Parent P1 opens the notification list. | A new notification `Yamada Taro submits Absent` is listed. (Pending Q3 — expected behaviour to confirm with PM.) |  |

**Severity:** minor
**Priority:** medium

---

### Attendance Response Notification – Language – Org Notification Language blank – Notification and Chatter in Japanese

**Qase:** PX-32755 (suite 3276)

**Description:** LT-113587 AC 05 — Boundary — Blank setting falls back to Japanese.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) is blank.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- CM Staff C1 has location = location of `QA Math 1`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits Absent with reason `sick` for `QA Math 1`. | The submission confirmation is shown. | Notification Language = (blank) |
| 2 | Parent P1 opens the newest notification. | Title uses `…が事前…連絡を提出しました`; body uses `…さんがQA Math 1に事前出欠連絡「…」を提出しました。` |  |
| 3 | CM Staff C1 opens the Chatter feed of `QA Math 1`. | The new post is the Japanese template with 「」. |  |

**Severity:** minor
**Priority:** medium

---

### Attendance Response Notification – Language – Org EN, response submitted in Japanese app – Status shown in the app language

**Qase:** PX-32756 (suite 3276)

**Description:** LT-113587 AC 05 — Decision Table — The status is the option label saved in the app language; the template follows the org language.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- The Learner App language of Parent P1 is Japanese.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits 欠席 with reason `発熱` for `QA Math 1`. | The Student Session Attendance Response shows `欠席 (発熱)`. | app language = ja; org = en |
| 2 | Parent P1 opens the newest notification. | Title = `Yamada Taro submits 欠席`; body = `Yamada Taro has submitted 欠席 for lesson QA Math 1.` (Current behaviour: the app saves the option label in the app language, e.g. `欠席 (発熱)`; the template follows the org language.) |  |

**Severity:** minor
**Priority:** medium

---

## Suite: Submit Attendance – Selection Starts Unchecked (Lesson + Event)

### Submit Attendance – Events tab – Open form – Every event in the 7-day list is unchecked

**Qase:** PX-32724 (suite 3275)

**Description:** LT-113217 AC B01, AC B04 — Equivalence Partitioning — Events tab follows the same unchecked default as Lessons (LT-114709 scope).

**Preconditions:**

- Student Yamada Taro has three published events E1, E2, E3 that accept attendance responses within the 7-day period from 2026-12-01.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 selects 2026-12-01 on the Calendar tab and taps Submit Attendance. | The form opens with the 7-day period 2026/12/01 – 2026/12/07. | today = 2026-11-27; start = 2026-12-01 |
| 2 | Parent P1 opens the Events tab. | E1, E2 and E3 are listed and all three are unchecked. |  |

**Severity:** major
**Priority:** high

---

### Submit Attendance – Events tab – Select one event and submit – Response saved only for that event

**Qase:** PX-32725 (suite 3275)

**Description:** LT-113217 AC B02 — Scenario — No response is created for events the parent did not tick.

**Preconditions:**

- Student Yamada Taro has published events E1, E2, E3 in the 7-day period with no attendance response.
- Parent P1 is linked to Yamada Taro and has opened the Submit Attendance Events tab.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 ticks E2 only and taps Next. | The summary shows 1 selected item with the date of E2. | selected = E2 |
| 2 | Parent P1 selects Absent, enters reason `sick` and submits. | The submission confirmation is shown. |  |
| 3 | HQ or CM Staff opens E1, E2 and E3 participant records in Salesforce. | Only E2 has the response `Absent (sick)`; E1 and E3 have no response. |  |

**Severity:** major
**Priority:** high

---

### Submit Attendance – Events tab – Select all – Every event in the period is selected

**Qase:** PX-32726 (suite 3275)

**Description:** LT-113217 AC B03 — Equivalence Partitioning — Select all still works on the Events tab.

**Preconditions:**

- Student Yamada Taro has exactly three published events E1, E2, E3 in the 7-day period.
- Parent P1 has opened the Submit Attendance Events tab.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 taps Select all. | E1, E2 and E3 are ticked. | event count = 3 |
| 2 | Parent P1 taps Next. | The summary shows 3 selected items and the date range of E1–E3. |  |

**Severity:** minor
**Priority:** medium

---

### Submit Attendance – Switch Lessons and Events tabs – Manual selection kept on each tab

**Qase:** PX-32729 (suite 3277)

**Description:** LT-113217 AC B06 — State Transition — Switching tabs with the same list does not reset the ticks.

**Preconditions:**

- Student Yamada Taro has lessons L1, L2 and events E1, E2 in the 7-day period.
- Parent P1 has opened Submit Attendance on the Lessons tab.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 ticks L1 on the Lessons tab. | Only L1 is ticked. |  |
| 2 | Parent P1 opens the Events tab and ticks E2. | All events start unchecked; after the tap only E2 is ticked. |  |
| 3 | Parent P1 goes back to the Lessons tab. | L1 is still ticked and L2 is unchecked. |  |
| 4 | Parent P1 goes back to the Events tab. | E2 is still ticked and E1 is unchecked. |  |

**Severity:** major
**Priority:** high

---

### Submit Attendance – Change Start or End Date – Selection cleared on both tabs

**Qase:** PX-32730 (suite 3277)

**Description:** LT-113217 AC B05 — State Transition — A new date range starts with nothing ticked again.

**Preconditions:**

- Student Yamada Taro has lessons and events between 2026-12-01 and 2026-12-10.
- Parent P1 has opened Submit Attendance with period 2026/12/01 – 2026/12/07.
- Parent P1 has ticked L1 on the Lessons tab and E1 on the Events tab.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 changes End Date to 2026/12/10. | The lists refresh for 2026/12/01 – 2026/12/10. | end_date 2026-12-07 → 2026-12-10 |
| 2 | Parent P1 reviews the Lessons tab and the Events tab. | No lesson and no event is ticked, including L1 and E1. |  |

**Severity:** minor
**Priority:** medium

---

### Submit Attendance – Select all then untick one – Only the remaining items submitted

**Qase:** PX-32731 (suite 3277)

**Description:** LT-113217 AC B02, AC B03 — Scenario — Unticking after Select all is respected.

**Preconditions:**

- Student Yamada Taro has exactly three lessons L1, L2, L3 in the 7-day period with no response.
- Parent P1 has opened Submit Attendance on the Lessons tab.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 taps Select all, then unticks L2. | L1 and L3 are ticked; L2 is unchecked. |  |
| 2 | Parent P1 taps Next, selects Absent, enters reason `trip` and submits. | The summary showed 2 lessons; the submission confirmation is shown. |  |
| 3 | HQ or CM Staff opens the Student Sessions of L1, L2, L3. | L1 and L3 have `Absent (trip)`; L2 has no response. |  |

**Severity:** major
**Priority:** high

---

### Submit Attendance – Reopen form after a submit – List starts unchecked again

**Qase:** PX-32732 (suite 3277)

**Description:** LT-113217 AC B01 — State Transition — The previous selection is not remembered.

**Preconditions:**

- Student Yamada Taro has lessons L1, L2 in the 7-day period.
- Parent P1 has just submitted Absent for L1 from Submit Attendance.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 taps Submit Attendance again for the same date. | The form opens for the same 7-day period. |  |
| 2 | Parent P1 reviews the Lessons tab. | L1 and L2 are both unchecked. |  |

**Severity:** minor
**Priority:** medium

---

### Submit Attendance – No item ticked – Error message shown and form stays on selection page

**Qase:** PX-32733 (suite 3277)

**Description:** LT-113217 AC B01 — Negative — With the new empty default, Next without a selection shows an error (current app behaviour).

**Preconditions:**

- Student Yamada Taro has lessons L1, L2 and event E1 in the 7-day period.
- Parent P1 has opened Submit Attendance on the Lessons tab and has not ticked anything.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 taps Next. | An error message `Please select at least 1 lesson` (JA: `1つ以上の授業を選択してください`) is shown. The form stays on the selection page and no response is created. | selected = 0; Lessons tab |
| 2 | Parent P1 opens the Events tab without ticking anything and taps Next. | An error message `Please select at least 1 event` (JA: `1つ以上のイベントを選択してください`) is shown and the form stays on the selection page. | selected = 0; Events tab |

**Severity:** minor
**Priority:** medium

---

## Suite: Attendance Response Notification – Event

### Attendance Response Notification – Event – Org language JA – Parent notification uses the new title and body

**Qase:** PX-32727 (suite 3275)

**Description:** LT-113587 Q1 (Event scope assumed by QA; not defined in PRD PBT-3910; pending PM confirmation) — Equivalence Partitioning — Event attendance response notification follows the same new format as lessons.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = ja.
- Student Yamada Taro is a participant of published event `QA Event 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App in Japanese.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits 欠席 with reason `発熱` for `QA Event 1` from Submit Attendance → Events tab. | The submission confirmation is shown. | option = 欠席 |
| 2 | Parent P1 reads the newest notification title. | Title = `Yamada Taroが事前欠席連絡を提出しました`. |  |
| 3 | Parent P1 opens the notification detail. | Body = `Yamada TaroさんがQA Event 1に事前出欠連絡「欠席」を提出しました。` The reason `発熱` is not shown. |  |

**Severity:** major
**Priority:** high

---

### Attendance Response Notification – Event – Org language EN – Parent notification shows student name and status only

**Qase:** PX-32728 (suite 3275)

**Description:** LT-113587 Q1 — Equivalence Partitioning — EN wording for Event.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = en.
- Student Yamada Taro is a participant of published event `QA Event 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App in English.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits Late with reason `bus` for `QA Event 1` from Submit Attendance → Events tab. | The submission confirmation is shown. | option = Late |
| 2 | Parent P1 opens the newest notification. | Title = `Yamada Taro submits Late`; body = `Yamada Taro has submitted Late for <event name> QA Event 1.` (wording of `for lesson` vs event to confirm). The reason `bus` is not shown. |  |

**Severity:** major
**Priority:** high

---

## Suite: Attendance Response Notification – Status, Change & Language

### Attendance Response Notification – Status – Remove Response – Notification shows Remove Response

**Qase:** PX-32757 (suite 3276)

**Description:** LT-113587 AC 04 — Equivalence Partitioning — The Remove Response option (JA 取り消し（出席）) is also a status value; JA label contains full-width brackets.

**Preconditions:**

- The org Notification Language (Lesson Custom Settings) = ja.
- Student Yamada Taro (Last name = Yamada, First name = Taro) is assigned to published Lesson `QA Math 1`.
- Parent P1 is linked to Yamada Taro and is logged in to the Learner App.
- The Learner App language of Parent P1 is Japanese.
- Yamada Taro already has response 欠席 (発熱) for `QA Math 1`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Parent P1 submits 取り消し（出席） with reason `回復` for `QA Math 1`. | The Student Session Attendance Response shows `取り消し（出席） (回復)`. | option = 取り消し（出席） |
| 2 | Parent P1 opens the newest notification. | Title = `Yamada Taroが事前取り消し（出席）連絡を提出しました`; body = `Yamada TaroさんがQA Math 1に事前出欠連絡「取り消し（出席）」を提出しました。` The reason `回復` is not shown. |  |

**Severity:** minor
**Priority:** medium

---
