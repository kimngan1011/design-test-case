---
ticket_id: LT-113587
ticket_url: https://manabie.atlassian.net/browse/LT-113587
title: Renseikai | Core | Attendance Response Notification improvement (+ LT-113217 lesson selection starts all unchecked)
module: scheduling
bucket: lesson
status: Ready for Internal UAT
internal_uat_date: 2026-11-16
production_release_date: 2026-11-30
last_updated: 2026-11-27
---

# LT-113587 + LT-113217 — Attendance Response: notification content + selection starts unchecked

Both epics change the same Learner App flow (Submit Attendance → notification) in release v2026.11.30, so they are designed and run together.

# Part A — LT-113587 Attendance Response Notification improvement

## Sources
- Epic LT-113587 (PBT-3910), fix version v2026.11.30, Partner = Renseikai + All Partners (core, no config).
- Dev tickets: LT-114060 `[SF] Attendance Response Notification improvement` (PR #24030), LT-115135 `[SF/ME] Improve the content message` (PR #24127 — 「」 around status in JA).
- QA tickets: LT-114753 (Ngân, cases + staging, Closed), LT-115918 (Ngân, preprod, Closed), LT-114710 (Linh, preprod Renseikai, In Progress).
- Existing Qase run 3856 (dev-staging, 11/12 passed): PX-4025..4031, 4034, 30947..30950.
- Code read on `origin/develop` (2026-11-27): `StudentSessionsHandler.cls`, `ChatterPostHandler.cls`, `CreateLessonChatterPostParams.cls`, `LessonUtils.cls`, custom labels + `ja.translation-meta.xml`.

## Business rules

| AC | Rule | Source |
|---|---|---|
| AC 01 | Learner App notification (to **parents** of the student) — title EN `<Student> submits <Status>`; JA `<Student>が事前<Status>連絡を提出しました` | Epic + label `Lesson_Attendance_Response_Submitted_Title` |
| AC 02 | Learner App notification body EN `<Student> has submitted <Status> for lesson <Lesson>.`; JA `<Student>さんが<Lesson>に事前出欠連絡「<Status>」を提出しました。` | Epic + LT-115135 |
| AC 03 | Salesforce Chatter post (to **CM of lesson location + Lesson Teachers**) EN `<Student> has submitted <Status> for lesson <Lesson>. Click to see more detail.` + cc; JA `<Student> さんが<Lesson>に事前出欠連絡「<Status>」を提出しました。 クリックして内容を確認してください。` | Code `CreateLessonChatterPostParams` |
| AC 04 | `<Status>` = only the status; remark/reason is NOT shown ("No need remark but just status is ok") | Epic; code cuts text at first ` (` |
| AC 05 | Language of both channels = org setting Notification Language (Lesson Custom Settings); blank → Japanese | Code `LessonUtils.getNotificationLanguage` |
| AC 06 | Student name = `Last name + space + First name` | Code |
| AC 07 | A notification is sent each time the Attendance Response text changes (not when cleared) | Code (trigger compares old/new value) |

## Observations from code (not in ticket)
- Staff do not get a "title" — the title exists only in the Learner App notification. Staff see the Chatter post text (and the Salesforce bell from the @mention).
- Event attendance response notification (`EventParticipantHandler`) still uses the OLD labels: title `Attendance Response` / `出欠連絡`, body `{0} has submitted an attendance response for {1}.` / `{0}さんが{1}への出欠連絡を送信しました。`.
- `<Status>` is the stored response text, so its language is the language it was saved in, not the notification language. (Unverified on org which language the Learner App stores.)
- If the student has no parent account, the Chatter post for CM/Teacher is skipped too (pre-existing).
- Lesson name is put into the notification's tap data without escaping — a lesson name with `"` may break opening the notification (pre-existing risk).

## Existing case gaps (Ngân's suite 3276)
- JA body expected text in PX-4025/4026/4028/4029/4030/4034 has no 「」 → outdated after LT-115135.
- Those cases check "title" on CM/Teacher Notification Center + Chatter; title only exists on the parent Learner App notification.
- Parent notification (PX-4029/4030 step 6) checks only "receives a notification", not the new title/body.
- No case for: each status value, reason with brackets, response change, language default, Chatter JA brackets, Event notification regression.

## Clarification questions (draft — not posted)
1. **Event scope** — Learner App → Event detail → Submit attendance response. Code: Event notification still says `出欠連絡` / `{0}さんが{1}への出欠連絡を送信しました。`. LT-114710 says "Event attendance-response impact when the shared scope is delivered". Is Event in scope of LT-113587, or must it stay unchanged?
2. **Status language** — Org Notification Language = EN, parent submits from the Learner App in Japanese. Code puts the stored text as-is, so the title can be `Yamada Taro submits 欠席`. Is mixed language OK?
3. **Reason-only edit** — Parent changes only the reason (Absent (fever) → Absent (dentist)). Code sends a new notification with the same title `… submits Absent`. Expected?
4. **Student without parent** — Student with no parent account submits. Code skips the Chatter post to CM/Teacher (`parentManabieIds` empty → continue). Is it intended that staff get nothing?
5. **Brackets** — EN body has no brackets; JA body has 「」; JA title has no 「」 and no さん. Confirm this is final wording (LT-115135 only mentions body).

---

# Part B — LT-113217 Attendance Response lesson selection starts all unchecked

## Sources
- Epic LT-113217 (PBT-4095), fix version v2026.11.30, Partner = All Partners.
- Dev: LT-113355 `[MB] Attendance Response lesson selection starts all unchecked` — student-app commit 7dc21b735ad (PR #14381), file `attendance_filter_widget.dart`.
- QA: LT-114752 (Ngân, staging, Closed), LT-115917 (Ngân, preprod, Closed), LT-114709 (Linh, preprod Renseikai **Lesson + Event**, In Progress — Slack 30 Oct: implementation covers Lesson and Event).
- Existing Qase run 3868 (dev-staging, 19/19 passed): PX-4022..4024, 4042, 4046, 4047, 29638..29641, 31057 (+ notification cases 4025, 4026, 4028, 4029, 4032, 4043, 4044, 30943).

## Business rules

| AC | Rule | Source |
|---|---|---|
| AC B01 | Opening Submit Attendance shows the 7-day list with every item unchecked — Lessons tab AND Events tab | Epic + code (`_checkedLessonIds`, `_checkedEventIds` start empty) |
| AC B02 | Submitting creates a response only for the selected items | Epic |
| AC B03 | Select all selects every item in the displayed period | Epic |
| AC B04 | 7-day display period unchanged | Epic |
| AC B05 | Changing Start Date or End Date clears the selection on both tabs | Code (`_checkedLessonIds = {}; _checkedEventIds = {}` after date pick) |
| AC B06 | Rebuilding the same result list keeps the manual selection (e.g. switching tabs and back) | Code comment "rebuilding the same results preserves the user's manual selection" |

## Existing case gaps (suite 3277)
- No Event tab case for "starts unchecked" / select only some events / select all events (LT-114709 scope = Lesson + Event).
- No case: date change clears the selection; Lesson ↔ Event tab switch keeps selection; un-tick after Select all; reopening the form after submit starts unchecked again; Next with zero items selected.

## Clarification questions (draft — not posted)
6. **Re-pick same date** — Submit Attendance → tick L1 → open Start Date picker → pick the same date. Code clears the selection for any picked date, even the same one. Is losing the selection OK?
7. **Zero selection** — Submit Attendance opens with nothing ticked. What happens when the user taps Next with 0 items — Next disabled, or an error? (Not stated in epic; not visible in the diff.)

## Answers (Linh, 2026-11-27)
- Q1 Event in scope → YES. Current code (develop) still sends the old Event wording → Event cases expected to FAIL until fixed (bug candidate).
- Q2 Current behaviour (student-app `lesson_attendance_response_container.dart`): response saved as `<option label in app language> (<reason>)`, e.g. `欠席 (発熱)`. Org EN + app JA → `Yamada Taro submits 欠席`.
- Q3 PBT-3910 (PRD) = same text as epic; does not define the reason-only edit. Still open.
- Q4 No Jira ticket found. Skip exists since LT-51087 (2024-06-10 "Prevent use case empty parent"), carried into the Chatter path by LT-85860 (2025-09-12); unchanged by LT-114060.
- Q7 Current behaviour (`lesson_submit_attendance_mixin.dart`): Next with 0 selected → error snackbar `Please select at least 1 lesson` / `Please select at least 1 event` (JA `1つ以上の授業を選択してください` / `1つ以上のイベントを選択してください`), stays on page.
- Extra: Remove Response option (JA `取り消し（出席）`) is also a status → case added.
- Q1 correction: "Event in scope" is Linh's assumption, NOT defined by PRD. PBT-3910 only mentions lesson ("for lesson [Lesson Name]"); PBT-4095/LT-113217 only "lesson selection". Event scope for selection comes only from LT-114709 description ("Slack scope confirmation on 30 Oct 2026: implementation covers Lesson and Event") + mobile code (Events tab shares the same widget). → Ask PM to confirm Event for the notification epic.
- Q6 accepted by Linh (re-picking the same date clears the selection is OK).
- Q7 JA translation exists for both: lesson `1つ以上の授業を選択してください`, event `1つ以上のイベントを選択してください` (student-app `manabie_lesson/lib/l10n/messages_ja.arb`).

## Qase import (2026-11-27)
- Suite 3276 "Submit Attendance and Send Notification": PX-32743..32757 (15)
- Suite 3277 "Submit Attendance Page and View Notification Center": PX-32729..32733 (5)
- Suite 3275 "Event" (Submit attendance): PX-32724..32728 (5)
- Existing cases still to update (old JA body without 「」 / title on staff): PX-4025, 4026, 4028, 4029, 4030, 4032, 4034, 30943, 29866 — Ngân's cases, not changed.
