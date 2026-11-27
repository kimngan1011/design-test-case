---
ticket_id: LT-111446
ticket_url: https://manabie.atlassian.net/browse/LT-111446
title: "[MB] Cancelled Event display logic"
module: scheduling
bucket: event
status: Ready for QA
internal_uat_date: 2026-11-16
production_release_date: 2026-11-30
last_updated: 2026-11-15
---

# LT-111446: [MB] Cancelled Event display logic

## Summary

Delivery epic for PBT-3767. On the Learner App Booking System, the Activity Event list of an Event Master puts Published and Completed events first and Cancelled events last, each group sorted by start date time ascending. Cancelled event cards show a "Cancelled" mark before the event name. No configuration is needed (release note).

Children: LT-111457 (sort, Done), LT-111458 (Event Card, Done). QA ticket: LT-114795. Built on staging 2026-11-09 to 2026-11-11.

---

## Acceptance Criteria (PBT-3767)

1. Update the Activity Event list sort:
   1. Group by status: Publish and Completed first, Cancelled last.
   2. Sort by event start date time ascending inside each group.
   3. Multi-day events use the start date time.
   4. Keep the rule that hides past events (`start date time < today`).
2. Prefix cancelled event names with `Cancelled`.

Success criteria repeat the above. JP release note: キャンセル済みのイベントは、イベント名の前に「キャンセル」と表示されます.
Figma link in PBT-3767 (node 5139-13909) shows only the old list; there is no design for a Cancelled card.

---

## Business Rules (Extracted)

| # | AC | Business Rule | Platform |
|---|---|---|---|
| 1 | 1.1 | Cancelled events are listed after every Published/Completed event. | [MB] |
| 2 | 1.1 | Published and Completed are one group (no order between the two statuses). | [MB] |
| 3 | 1.2 | Inside each group, order = start date time ascending. | [MB] + [SF API] |
| 4 | 1.3 | Multi-day events are placed by start date time. | [MB] |
| 5 | 1.4 | Events whose start date time has passed are not listed (all statuses). | [SF API] |
| 6 | 2 | Cancelled cards show a Cancelled mark before the name, translated per language. | [MB] |
| 7 | — | Draft events stay hidden (existing rule). | [SF API] |

---

## How it is built (read from code, 2026-11-15)

- **SF** `ActivityEventHandlerOutside.getActivityEvents` (erp-salesforce PR #24163, outside-packages/dlrs) only adds `eventStatus` to the response. Query: `Start_Date_Time >= now`, location not Closed Down, status != Draft, `ORDER BY Location_Name ASC, Start_Date_Time ASC, CreatedDate ASC`.
- **Mobile** (student-app #14517) `EventUtils.moveCancelledEventsToEnd` is a stable partition of the list returned by the API, applied **after** the filter (search/location/area/grade/day/date/available). It does not re-sort by date. The full list is loaded at once (no paging).
- **Mobile** (student-app #14518) Cancelled card: chip `ManabieChipsStateWidget.cancelled` (text = `cancelled`.toUpperCase()) shown **above** the name; the card footer (capacity text / FULL EVENT CAPACITY / RESERVED chip) is **hidden**; tap is **not** disabled.

---

## Conflict & Gap Analysis

### Conflicts with Existing System

| # | Tag | Source | AC | Description |
|---|---|---|---|---|
| 1 | [CONFLICT] | ActivityEventHandlerOutside ORDER BY | 1.2 | API orders by Location Name first. With 2+ locations in one Event Master, a later event at "Center A" is listed before an earlier event at "Center B" inside the same group. PRD says start date time ascending only. |
| 2 | [CONFLICT] | manabie_ui messages_ja.arb | 2 + JP release note | Key `cancelled` is missing in ja; generated `localization_ja.dart` returns `'Cancelled'`, so JA users see **CANCELLED** instead of 「キャンセル」. |

### Missing in Requirements

| # | Tag | Source | Description |
|---|---|---|---|
| 1 | [UNDOCUMENTED IN AC] | activity_event_item.dart #14518 | Footer hidden on Cancelled cards: capacity message and RESERVED chip disappear. A student who had reserved cannot see that from the list. |
| 2 | [MISSING BEHAVIOR] | activity_event_container.dart | Tap on a Cancelled card still calls onReserve → reservation flow may open for a Cancelled event. |
| 3 | [UNDOCUMENTED IN AC] | PBT-3767 vs build | PRD: "prefix the name with Cancelled"; build: a red chip above the name. No Figma for this card. |
| 4 | [MISSING BEHAVIOR] | Only Available Event toggle / improved filter "available" | Cancelled events with free seats may still pass the "available" filter. |
| 5 | [MISSING BEHAVIOR] | PBT-3767 scope | Other surfaces that show Activity Events (event detail, Calendar on Learner App, notification deep link) are not in scope text; only the Booking list card changed. |

### Lesson-Learned Risks

None found specific to Booking System sort.

### Assumptions Made

- "today" in AC 1.4 = the existing API rule `Start_Date_Time >= now` (time, not date). Test data uses now ± hours.
- Completed with a future start date can be set manually by staff; used only to prove Published + Completed are one group.

---

## Clarification Questions

1. **[CONFLICT]** Inside one status group, should events from different locations be ordered only by start date time? The API currently orders by Location Name first, then start date time.
   _Evidence: `ActivityEventHandlerOutside.cls` — `ORDER BY MANAERP__Location_Name__c ASC, MANAERP__Start_Date_Time__c ASC`_
2. **[CONFLICT]** Japanese label: release note says 「キャンセル」 but the app has no JA text for the chip and shows `CANCELLED`. Which JA text is expected (キャンセル / キャンセル済み)?
   _Evidence: `manabie_ui/lib/l10n/messages_ja.arb` has no `cancelled` key_
3. **[UNDOCUMENTED IN AC]** PRD says "prefix the name"; build shows a chip above the name. Is the chip accepted (no Figma for this card)?
4. **[UNDOCUMENTED IN AC]** Cancelled cards hide the footer. For an event the student had reserved, should RESERVED still show?
5. **[MISSING BEHAVIOR]** What happens when the student taps a Cancelled card — no action, or the detail screen without the Reserve button?
6. **[MISSING BEHAVIOR]** With "Only Available Event" / Available filter ON, should Cancelled events be hidden?

### Answers (Slack, 2026-11-11)

Source: [LT-111446 thread](https://manabiebiz.slack.com/archives/C0BNUQF28TT/p1794383905016589). Dev (Bao) asked: "Cancelled event cards show a 'Cancelled' badge, and the card footer is hidden: no availability status, no 'Reserve' button and no 'Reserved' chip. Is it OK to release this to all partners without a flag?" PO (Maria): the cancel feature itself is configurable, so all partners that use it get the same UI — no flag needed.

- Q3 → badge accepted (Dev described a badge; PO approved the UI).
- Q4 → RESERVED chip hidden on Cancelled cards (accepted).
- Q5 → no Reserve button on Cancelled cards.
- No feature flag: sort and card change apply to every tenant that uses Activity Event cancel.
- Q2 → bug (Linh 2026-11-27): every other chip on ManabieChipsStateWidget has JA text (完了, 提出済, 欠席, 不合格…) and the card's other labels are JA (予約済, イベントは満席です); only `cancelled` is missing in manabie_ui messages_ja.arb → JA users see CANCELLED. Expected キャンセル (release note). Bug LT-116693 (High, reproduced koyu-extuat JA 2026-11-27).
- Q4b → approved build (Linh 2026-11-27): PRD, thread and Figma say nothing about the expanded Event Capacity row → it stays (case PX-32721 step 4).
- Q6 → decided (Linh 2026-11-27): Show only Available event checks capacity only, same as before the epic → Cancelled with free seats stays listed (case PX-32715).
- Nothing left open for PO.
- Q1 decided by Linh 2026-11-26: keep the old order — status → Location Name ASC → start date time ASC (Core Paid Event AC 06.2 wins).
- Q1 source (found 2026-11-26): the Location sort was defined on purpose by Core Paid Event PRD (Confluence 1307476016, epic LT-56276) AC 06.2 "Activity event order sort by location" — group by Event's Location ASC, then start_date_time + created_date. Built by LT-76371 "[ME] Sorting order by location" (Nozomi, PR #12974, 2025-05-16). PBT-3767 Scope 1.2 says start date time ascending inside each status group and does not mention location → conflict between 2 PRDs, not a plain bug. Ask PO which order wins: status → location → start, or status → start.
- Q6 expectation (Linh 2026-11-26): Show only Available event ON → Cancelled hidden. Code: EventUtils._matchesAvailability = `!isFullCapacity` only.
- Q6 history (read 2026-11-26): "available" has always meant "not full" (`reservedCount < eventCapacity`), status never checked: LT-76372 #11782 (2025-05, toggle added), LT-90587 #13252 (2026-02, `_matchesAvailability`, flag Event_Enable_ImproveActivityEventFilter), and the old no-flag path `retainWhere(!isFullCapacity)`. The SF API always returned Cancelled events (only Draft is excluded). LT-111457 #14517 only moves Cancelled to the end after the filter → before and after this epic, a Cancelled event with free seats passes the Available filter.
- Q6 current behavior (koyu-extuat + Learner Web prep build 2.3.20261126050701, student 26001653, 2026-11-27 09:15 JST): EM QAT_LT111446_EM lists AE1 Published 11/27 (30 left) then AE5 CANCELLED 11/29. Toggle "Show only Available event" ON → AE5 CANCELLED still shown (both events stay). EM card also says "2 AVAILABLE EVENTS" (Cancelled counted). Evidence: qa-evidence/LT-111446/koyu-available-OFF-annotated.png, koyu-available-ON-annotated.png. Matches the code; differs from Linh's expectation → PO decision / new requirement, not a regression.
- Staging 2026-11-16: the expanded Cancelled card still shows the row "Event Capacity — 30 capacity left" (detail section, not the footer). Neither the PRD nor the thread says whether this row should be hidden → open question to PO, not a bug yet.
- PRD Scope 1.1.1 (Completed in group 1) cannot happen: SF blocks Completed on future events, and past events are hidden.

---

## Related Test Cases (Qase)

Imported 2026-11-27: epic suite 3954 "Core | Booking System | Cancelled Event display logic" (under 439 Internal Booking) → 3955 List Sort PX-32703..32717 (15), 3956 Card Label PX-32718..32723 (6).

Regression set (impact check 2026-11-10):
- Draft hidden: PX-18444, PX-18981, PX-19033, PX-26151, PX-19130
- Koyu2 multi-day: PX-26037, PX-26039
- Booking window: PX-19232, PX-18384, PX-19117, PX-29677
- Participant Response = Cancelled (not Event Status), use as negative for the label: PX-17842, PX-18408, PX-17827

## QASE Coverage Gaps

- AC 1.1–1.3 sort by status group — no existing case.
- AC 2 Cancelled label — no existing case.
- AC 1.4 past Cancelled event hidden — no existing case.
