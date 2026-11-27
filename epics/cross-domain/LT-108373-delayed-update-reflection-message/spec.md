---
ticket_id: LT-108373
ticket_url: https://manabie.atlassian.net/browse/LT-108373
title: Show message for delaying update reflection in Learner app
module: scheduling
bucket: cross-domain
status: Ready for Internal UAT
internal_uat_date: 2026-11-16
production_release_date: 2026-11-30
last_updated: 2026-11-27
---

# LT-108373: Show message for delaying update reflection in Learner app

## Summary

PBT-3052. After a learner submits something in the Learner App, the change can take a few minutes to show. Add a message so users are not worried. Core, no config, all partners using these features (Maria, 2026-10-20). Children LT-108374 (Booking System Screen, Done), LT-108375 (Mobile Calendar, Done). QA ticket LT-114797.

Targets (PBT): Attendance Response submit, Booking system (Event/Lesson), "Else".
Figma 13374-31656 (`figma-13374-31656.png` in this folder) shows 3 flows:
1. **Lesson booking** → "Reservation Confirmed!" page + info box: "It may take a few minutes to be reflected in My Reservations." / 予約一覧への反映には数分ほどかかる場合があります。
2. **Event booking** → same "Reservation Confirmed!" page + same info box.
3. **Submit Attendance** → green snackbar at the top of Calendar: title "Attendance was submitted successfully" / 出欠の送信が完了しました + "It may take a few minutes to be reflected in the calendar." / カレンダーへの反映には数分ほどかかる場合があります。

## How it is built (student-app origin/develop, read 2026-11-15)

| Flow | Change | PR |
|---|---|---|
| Lesson booking result page (`manabie_lesson` ReserveSubmitResultView) | Info box shown **only when isSuccess** | #14516 (LT-108374) |
| Lesson attendance response (`lesson_attendance_response_container`) | Two-line success snackbar from top, solid background | #14515 (LT-108375) |
| Event attendance response (`course_lesson_feature` event_attendance_response_container) | Same two-line snackbar | #14515 |
| **Event booking** (`manabie_event` reserve_event_container / reserve_event_success_container) | **Not changed** — still one-line snackbar "reserveSuccess", no notice | — |
| Cancel reservation (lesson / event), multiple event responses, survey | Not changed | — |

## Conflict & Gap Analysis

| # | Tag | Source | Description |
|---|---|---|---|
| 1 | [CONFLICT] | Figma row 2 vs manabie_event code | Event booking has no reflection notice (Figma shows it). LT-108374 may have covered only Lesson booking. |
| 2 | [MISSING BEHAVIOR] | PBT "Else" | Cancel reservation (lesson/event), Event detail response, multiple-event response, Booking cancel — no message. In scope? |
| 3 | [UNDOCUMENTED IN AC] | code | Notice only on success; failed reservation shows no notice (reasonable — confirm). |

## Clarification Questions

1. **[CONFLICT]** Figma shows the reflection notice on the **Event** booking "Reservation Confirmed!" page, but the event booking flow was not changed (still a one-line "reserve success" snackbar). Is Event booking in scope of LT-108374?
2. **[MISSING BEHAVIOR]** Should the message also appear after **cancelling** a reservation (lesson / event) and after submitting a response to **multiple events** at once?

## Test cases

`test-cases/01-reflection-message.md` — 9 cases. Qase 2026-11-27: suite 3957 (Internal Booking › PX-32734..32737), 3958 (Submit attendance › Lesson › PX-32738..32741), 3959 (Submit attendance › Event › PX-32742). Updated 2026-11-27 with staging steps (Subject filter, Confirm Reservation, Event booking FAIL). Coverage: `test-coverage.md`.
