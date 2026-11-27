---
ticket_id: LT-111985
ticket_url: https://manabie.atlassian.net/browse/LT-111985
title: "[koyu2] Core | Send Notification from Activity Event"
module: scheduling
bucket: event
status: Ready for Internal UAT
internal_uat_date: 2026-10-19
production_release_date: 2026-11-30
last_updated: 2026-11-25
---

# LT-111985: [koyu2] Core | Send Notification from Activity Event

## Summary

Staff (HQ / CM) send a notification from the **Activity Event (AE) record page** to selected student participants of that AE only, via In-app and/or Email. Recipients follow the AE `Send to` (default parent only). Each send with ≥1 success writes `Sent [date] [time]` to Notification Status and a Chatter post on the AE as history; failures are reported per participant × channel and auto-selected for re-send. Extends US 49 (old "Send Notifications") — gated by Lesson Custom Setting `Enable_Send_Participant_Notification__c`.

Sources: Jira LT-111985 · PRD AE [2587918626 v17](https://manabie.atlassian.net/wiki/spaces/PRDM/pages/2587918626) · PRD EM [2531622932 v9](https://manabie.atlassian.net/wiki/spaces/PRDM/pages/2531622932) · PBT-2407 · Figma node 8153-244563 · Sub-tickets LT-111986 (API), LT-111987 (modal), LT-113203 (improve) — all Done · code `erp-salesforce` origin/develop 5579f587b3 (2026-11-25) · AC execution report `reports/manual-executions/2026-11-16-LT-111985-ae-send-notification.md`.

---

## Acceptance Criteria (PRD AE v17 — differences vs EM PRD; EM ACs apply otherwise)

**US01 — Send from AE page**
- AC 01.1 Modal title "Send Notification".
- AC 01.2 Send Via: In-app user / Email. In-app → in-app Notifications API to selected AE participants; `Send to` decides student and/or parent (default parent only); Title, Content, ActivityEvent_Id attached.
- AC 01.3 Email → email Notifications API; recipient email from Contact; subject = Title, body = Content + note "Please do not reply to this email as it will not be received."
- AC 01.4 Recipients = AE `Send to` (read-only), subtext "Based on Activity Event settings."
- AC 01.5 Send with BR-03 met → sent to all selected participants.
- AC 01.6 All succeeded → modal closes + success message.
- AC 01.7 ≥1 success → Chatter post on AE (BR-05).
- AC 01.8 Notification Status `Sent [date] [time]` for each participant with ≥1 successful channel (BR-06).
- AC 01.9 In-app detail → `View More Details` → Event detail of this AE, can respond (BR-07).
- AC 01.11 Partial failure → modal open, list failed participant + channel + reason; total failure → "There is something wrong. Please try again", nothing recorded.
- AC 01.12 Send disabled while processing; after partial failure selection = failed only, summary `· Failed only`.
- AC 01.13 Unresolvable recipient (no default parent / no email / no app account) = failure with reason.
- AC 01.15 No Add Booking / Insert link button.
- (AC 01.10, 01.14 removed.)

**US02 — Select participants** (EM AC 02.1–02.15 apply, except:)
- AC 02.2 All participants of this AE selected by default.
- AC 02.3 Summary `[T] of [T] participants selected · All locations · Edit selection`.
- AC 02.12 Columns: checkbox, Student Name, Phonetic Name, Grade, Email, Location, School (no Activity Event column).
- AC 02.13 One filter: Location (default "All locations"); no Activity Event filter.
- Inherited from EM: 02.4 title "Select Participants", 02.5 reopen keeps last state, 02.6 Apply updates summary, 02.7 Cancel discards, 02.8 filtered-out stays selected, 02.9/02.10 smart selection bar, 02.11 header checkbox = visible rows only, 02.14 no staff rows, 02.15 zero selected blocked.

**US04 — Chatter history**
- AC 04.1 Chatter tab on AE record, accessible to staff with AE access.
- AC 04.2 ≥1 success → auto post on AE.
- AC 04.3 Post: sender, success count, failure count + failed participants with reason (only if failures), channels, title, preview, timestamp.
- AC 04.4 All failed → no post.

---

## Business Rules (Extracted)

| # | AC | Business Rule | Field | Field Behavior | Platform |
|---|----|---|---|---|---|
| 1 | Config | Setting `Enable_Send_Participant_Notification__c` = ON → AE Event Participants menu shows new **Send Participant Notification** action | Lesson Custom Settings | editable (admin) | [SF] |
| 2 | Config | Setting = OFF → old US 49 **Send Notification** action shown instead | Lesson Custom Settings | editable (admin) | [SF] |
| 3 | Config | Both actions need Custom Permission `Send_Notification_Activity_Event` (in full_access_v2, center_level_edit_v2, Platform_Edit_Activity_Events) | Custom Permission | — | [SF] |
| 4 | Config | Same setting also switches the Event Master button (`Show_Send_Participant_Notification__c` formula) | Event Master | auto-calculated | [SF] |
| 5 | AC 01.1 | Modal title "Send Notification" / お知らせ送信 | Modal title | locked | [SF] |
| 6 | AC 01.4 | Recipients shows AE `Send to` = Student | Recipients | locked | [SF] |
| 7 | AC 01.4 | Recipients shows AE `Send to` = Parent | Recipients | locked | [SF] |
| 8 | AC 01.4 | Recipients shows AE `Send to` = Parent & Student | Recipients | locked | [SF] |
| 9 | AC 01.4 | Recipients subtext "Based on Activity Event settings." / アクティビティイベントの設定に基づく | Recipients subtext | locked | [SF] |
| 10 | BR-02 | Recipients source = AE `Send to`, not Master Event "Who can reserve" | Recipients | auto-calculated | [SF] |
| 11 | AC 02.2 | On open, all student participants of this AE are selected | Participants | auto-filled | [SF] |
| 12 | BR-01 / AC 02.14 | Staff are never listed / never recipients | Participants | — | [SF] |
| 13 | BR-01 | Students of other AEs under the same EM are not listed | Participants | — | [SF] |
| 14 | AC 02.3 | Summary row `[X] of [Y] participants selected · All locations · Edit selection` | Summary | auto-calculated | [SF] |
| 15 | AC 02.12 | Columns: checkbox, Student Name, Phonetic Name, Grade, Email, Location, School; no AE column | Selection table | locked | [SF] |
| 16 | AC 02.13 | Only Location filter; default "All locations"; no AE filter | Filter | editable | [SF] |
| 17 | AC 02.6 | Apply → summary shows confirmed count + location filter | Summary | auto-calculated | [SF] |
| 18 | AC 02.7 | Cancel → summary unchanged, in-progress changes discarded | Summary | — | [SF] |
| 19 | AC 02.5 | Reopen Edit selection → last confirmed rows + filter restored | Selection | — | [SF] |
| 20 | AC 02.8 | Selected participant hidden by filter stays selected and counted | Selection | — | [SF] |
| 21 | AC 02.9 | Filter active, some visible selected → bar `X of Y shown selected` + `Select all Y shown` | Smart bar | — | [SF] |
| 22 | AC 02.9 | All visible selected, others not → `All Y shown selected` + `Select all Z participants` | Smart bar | — | [SF] |
| 23 | AC 02.9 | All selected → `All Z participants selected`, no action; Clear selection clears all | Smart bar | — | [SF] |
| 24 | AC 02.10 | No filter / visible = total → no smart bar | Smart bar | — | [SF] |
| 25 | AC 02.11 | Header checkbox acts on visible rows only; indeterminate when partial | Header checkbox | editable | [SF] |
| 26 | AC 02.15 / BR-03c | 0 participants selected → cannot apply / send | Participants | required | [SF] |
| 27 | BR-03a | No channel ticked → send blocked | Send Via | required | [SF] |
| 28 | BR-03b | Title empty → send blocked | Title | required | [SF] |
| 29 | BR-03 | Content: PRD does not require it; build blocks ("Title and Content are required") — **to confirm** | Content | required? | [SF] |
| 30 | AC 01.15 | No Insert link / Add Booking button | Content toolbar | locked | [SF] |
| 31 | AC 01.2 | In-app, Send to = Student → student app account receives | In-app | — | [SF][ME] |
| 32 | AC 01.2 / BR-02 | In-app, Send to = Parent → **default parent only** receives; other parents not | In-app | — | [SF][ME] |
| 33 | AC 01.2 | In-app, Send to = Parent & Student → student + default parent receive | In-app | — | [SF][ME] |
| 34 | AC 01.3 | Email → subject = Title, body = Content + do-not-reply note, to Contact email per Send to | Email | — | [SF] |
| 35 | AC 01.6 | All succeeded → modal closes; message "Notification sent to X participant(s). See Activity Event Chatter for history." | Message | — | [SF] |
| 36 | BR-10 | Send button disabled (loading) while processing | Send button | locked | [SF] |
| 37 | BR-06 | Each participant with ≥1 channel success gets `Sent [date] [time]` (JP 送付済) appended | Notification Status | auto-calculated | [SF] |
| 38 | BR-06 | Multiple sends shown as array, together with `Reminded …` (US 51) | Notification Status | auto-calculated | [SF] |
| 39 | BR-06 | Not selected / all-channel-failed participants not updated | Notification Status | — | [SF] |
| 40 | BR-07 / AC 01.9 | In-app notification has `View More Details` → Event detail of this AE, can respond | Learner App | — | [ME] |
| 41 | BR-07 | Email has no way to open the event (out of scope) | Email | — | [SF] |
| 42 | BR-09 | Partial failure → modal stays open, message lists failed participant (channel: reason) + re-send hint | Message | — | [SF] |
| 43 | BR-10 | After partial failure: selection = failed only, summary `· Failed only`; Title/Content/Send Via kept | Selection | auto-filled | [SF] |
| 44 | BR-10 | Send again → only failed participants are sent (no duplicate to successful ones) | Send | — | [SF] |
| 45 | BR-10 | User can still change selection via Edit selection after partial failure | Selection | editable | [SF] |
| 46 | BR-09 | Total failure → alert "There is something wrong. Please try again"; modal open; original selection kept | Message | — | [SF] |
| 47 | BR-09 / AC 04.4 | Total failure → no Chatter post, no Notification Status update | Chatter / Status | — | [SF] |
| 48 | BR-11 | Send to has Parent, no default parent → failure "No default parent" / デフォルト保護者未設定 | Reason | — | [SF] |
| 49 | BR-11 | Email, recipient has no email on Contact → "No email address" / メールアドレス未登録 | Reason | — | [SF] |
| 50 | BR-11 | In-app, recipient has no app account → "No app account" / アプリアカウントなし | Reason | — | [SF] |
| 51 | BR-11 | API rejects → "Send error" / 送信エラー | Reason | — | [SF] |
| 52 | BR-11 | Fails on one channel but succeeds on other → counted as sent (Status updated) and failed channel still listed | Result | — | [SF] |
| 53 | AC 04.1 | Chatter tab on AE page, visible to staff with AE access | Chatter tab | — | [SF] |
| 54 | BR-05 | Post header, "sent to [X] participant(s). Please do not re-send…" | Chatter post | auto-calculated | [SF] |
| 55 | BR-05 | "Failed: [Y] participant(s) — name (channel: reason)" only when Y > 0 | Chatter post | auto-calculated | [SF] |
| 56 | BR-05 | Recipients line = Parent (default parent) / Student / Parent (default parent) and Student, in user language | Chatter post | auto-calculated | [SF] |
| 57 | BR-05 | Sent via line = In-app user / Email / In-app user and Email | Chatter post | auto-calculated | [SF] |
| 58 | BR-05 | Message title + first ~150 chars preview | Chatter post | auto-calculated | [SF] |
| 59 | PRD §9 | No staff @mention required (history only) | Chatter post | — | [SF] |
| 60 | PRD §9 | Sent regardless of Response Status (no ACCEPT filter) | Send | — | [SF] |
| 61 | Out of scope | Email/in-app delivery not tracked; API acceptance = success | — | — | [SF] |

---

## Conflict & Gap Analysis

### Conflicts with Existing System

| # | Tag | Source | AC | Description |
|---|---|---|---|---|
| 1 | [CONFLICT] | Jira Release Note (JP) vs code `Enable_Send_Participant_Notification__c.field-meta.xml` | Config | Release note says the setting is "デフォルトでON", field `defaultValue` = **false**. On an org without a post-deploy step the new modal is not shown. |
| 2 | [CONFLICT → resolved] | PRD BR-03 vs build (run 3908, PX-31679) | BR-03 | Build also requires **Content**. Linh 2026-11-25: Content IS required — follow build. |
| 3 | [CONFLICT] | PRD BR-05 vs `EventMasterHandler.buildRecipients` (develop 2026-11-25) | AC 04.3 | `Parent & Student` returned raw (not localized); Parent shows 保護者 without "(default parent)". Still in develop. |
| 4 | [CONFLICT] | PRD AC 04.3 vs `ChatterPostHandler` (develop) | AC 04.3 | No "Failed: Y participant(s) …" line in the post template. Still in develop. |
| 5 | [CONFLICT] | PRD AC 01.1 / AC 02.3 vs build | AC 01.1, 02.3 | Title shows "Send Notifications" (plural); summary "2 of 2 participants" (no "selected"). |
| 6 | [REPLACED] | US 49 Send Notifications (PX-4938) | Entry point | New modal replaces US 49 action when setting ON. PX-4938 already rewritten 2026-11-16. |

### Missing in Requirements

| # | Tag | Source | Description |
|---|---|---|---|
| 1 | [MISSING BEHAVIOR] | Code flexipage visibility rule | Setting OFF → old US 49 action must still work (regression). No AC. |
| 2 | [ROLE GAP] | Custom Permission `Send_Notification_Activity_Event` | Which PSG gets the action (HQ full_access_v2, CM center_level_edit_v2). User without it → action hidden. Not in AC. Also LBAC: CM sees only participants of own location? |
| 3 | [MISSING BEHAVIOR] | PRD §9 Open item 12 | AE Allow Response = "Do Not Accept" — still Open. |
| 4 | [MISSING BEHAVIOR → resolved] | AE status | Linh 2026-11-26: Cancelled / Completed AE sends the same as other statuses. |
| 5 | [MISSING BEHAVIOR] | BR-06 | Notification Status for a participant re-added / reassigned to another AE after a send. |
| 6 | [UNDOCUMENTED IN AC] | Build (run 3908) | Chatter post @mentions AE staff; PRD says not required (info only). |
| 7 | [MISSING BEHAVIOR] | Learner App | Title / Content max length and line breaks (bugs LT-115679, LT-116085 fixed) — no AC. |
| 8 | [ROLE GAP] | AC 04.1 | Who can see the Chatter tab (AE staff without edit, CM other location) — no AC. |

### Lesson-Learned Risks

| # | Incident | Date | AC | Risk | Guardrail |
|---|---|---|---|---|---|
| 1 | LT-112731 — parent opens AE notification while another child is checked out → `getActivityEventDetail` ListException | 2026-10-07 | AC 01.9 | Parent with 2 children: View More Details loads the checked-out child, not the notified one | Case: parent with 2 children, notification for child A, child B selected → open detail |
| 2 | LT-115679 / LT-116085 — line breaks missing in Learner App / Email | 2026-11-12 / 11-17 | AC 01.2, 01.3 | Multi-line Content collapses | Case: 3-line content via In-app + Email |
| 3 | Core 2026-09-21 — incident-prevention must assert downstream records + idempotency | 2026-09-21 | BR-10 | Double click / re-send sends twice | Assert one notification per recipient after double click and after re-send-failed-only |
| 4 | Memory — OWEA "Koyu Admin" unverified on koyu-extuat → every email "Send error" | 2026-11-16 | AC 01.3 | Email tests blocked / false fail | Precondition: OWEA of Booking System Settings is verified |

### E2E Scenario Impact

| Scenario | Title | Impact | Action |
|---|---|---|---|
| (none) | No existing e2e scenario covers event notifications | New flow: staff send → Learner App receive → open detail → respond | CREATE (proposed E2E: AE notification end-to-end) |

### Assumptions Made

- Feature is core (Jira Partner Name = Koyu + All Partners), gated by the setting; tested on Koyu orgs first.
- "Default parent" = the parent flagged default on the student–parent relationship (same as US 49).
- JP UI strings follow PRD §10 when user language = ja.

---

## Clarification Questions

1. **[CONFLICT]** Release note (JP) says `Enable Send Participant Notification` is "デフォルトでON", but in code the field default is `false`. Which orgs get it ON at release 11/30, and who turns it on (post-deploy step)?
   _Evidence: Jira Release Note (Internal) JP vs `Lesson_Custom_Settings__c/fields/Enable_Send_Participant_Notification__c.field-meta.xml` defaultValue false._
2. **[CONFLICT]** Send modal on Activity Event: with Title filled and Content empty, Send shows "Title and Content are required". PRD BR-03 only requires channel + title + participant. Is Content required?
   _Evidence: PRD BR-03 vs PX-31679 (run 3908)._
3. **[CONFLICT]** Chatter post on Activity Event after a partial failure: there is no "Failed: Y participant(s) — name (channel: reason)" line, and Recipients shows raw "Parent & Student" in a JP post (Parent only shows 保護者, no "default parent"). PRD BR-05 / AC 04.3 require both. Fix in this release?
   _Evidence: `ChatterPostHandler` template and `EventMasterHandler.buildRecipients` on develop 2026-11-25; run 3908 PX-31681 failed._
4. **[CONFLICT]** Modal title shows "Send Notifications" and summary row "2 of 2 participants" (no "selected"); Recipients subtext "Based on Activity Event settings." is empty. PRD AC 01.1 / 02.3 / 01.4. Accept as is or fix?
   _Evidence: run 3908 PX-31676 failed (koyu-extuat 2026-11-16)._
5. **[ROLE GAP]** AE page → Event Participants ▾: the action needs Custom Permission `Send_Notification_Activity_Event`. Should CM (center_level_edit_v2) see all participants of the AE, or only those in CM's locations? And should AE staff without edit see the Chatter tab?
   _Evidence: flexipage visibility rule; PRD §5 lists HQ / CM only._
6. **[MISSING BEHAVIOR]** Open item 12: AE with Allow Response = "Do Not Accept" — send normally? Does View More Details still show Accept/Decline?
   _Evidence: PRD §11 item 12 Open since 2026-10-12._
7. **[MISSING BEHAVIOR]** Can staff send from an Activity Event with status Cancelled or Completed?
   _Evidence: no AC on AE status._
8. **[LESSON-LEARNED RISK]** Parent with 2 children, notification for child A while child B is selected in the app → View More Details: does it open child A's event (LT-112731 fixed for this flow)?
   _Evidence: LT-112731 ListException at `ActivityEventHandlerOutside.getActivityEventDetail`._

> Not posted to Jira. Linh answered 2026-11-25 (internal):
> 1. **ON by default for all tenants** — PM Slack thread https://manabiebiz.slack.com/archives/C0BNUQF28TT/p1795410000603069 (Maria, 11/30 release). Field default is still `false` → each org needs the setting ON; test both ON (main) and OFF (fallback).
> 2. **Content is required** (Title + Content). Expected = "Title and Content are required"; PRD BR-03 superseded.
> 3. Follow PRD (BR-05 / AC 04.3) → expected = Failed line + localized "Parent (default parent) and Student". 2 bugs to be filed (Failed line, Recipients). Videos R4/R5 sent to Linh.
> 4. Follow PRD (title "Send Notification", "… participants selected", subtext "Based on Activity Event settings."). Video R1 sent to Linh for decision.
> 5. PRD §5 defines roles only (HQ/CM send, AE Staff view Chatter); AC 04.1 = Chatter for staff with AE page access. **LBAC not defined** → exploratory, not expected-result.
> 6. **Not defined** (Open item 12 still Open) → no case until PO decides.
> 7. Linh 2026-11-26: AE Cancelled / Completed → **send works the same as other statuses** (expected-result case).
> 8. **Defined in general** — AC 01.9: View More Details opens the Event detail of *this* AE → case with parent of 2 children uses AC 01.9 as expected result.

---

## Related Specs

- `epics/event/LT-109454-*` (Form → Event Master) — same AE / EM pages, Learner App event detail.

## Related Test Cases

- `epics/event/LT-111985-ae-send-notification/test-cases/01-ae-send-notification.md` — 13 cases, imported as PX-31676..31687 (suite 3903) + PX-4938 rewritten; run 3908: 8 passed, 3 failed (31676, 31681, 31685), 2 blocked (31679, 31687).

## QASE Coverage Gaps (vs existing 13 cases)

- Config — setting ON/OFF switch (new vs US 49 action), Event Master button also switched; permission hidden.
- AC 01.4 — Recipients for Send to = Parent and = Parent & Student (only Student covered).
- AC 02.5, 02.6, 02.8–02.11 — Location filter, Apply, reopen state, smart bar, header checkbox.
- BR-01 — staff not listed; students of sibling AE not listed.
- BR-06 — multiple sends array + with `Reminded`.
- BR-10 — Edit selection after partial failure; double-click idempotency.
- BR-11 — "No app account", "Send error"; mixed channel (In-app ok + Email fail) counted as sent.
- AC 01.3 — email content (subject, body, do-not-reply note), Parent email.
- AC 01.9 — respond (Accept/Decline) after View More Details; parent with 2 children (LT-112731).
- BR-05 — Sent via "In-app user and Email"; preview truncation at ~150 chars.
- JP UI — modal, summary, messages, reasons (PRD §10).
- Content line breaks in app + email (LT-115679 / LT-116085).


> 2026-11-26 koyu-extuat re-check: Chatter tab IS on the AE page in app **Manabie User**; in app **Manabie Order** (used 11/16) the page has no Chatter tab → page assignment per app, not a code bug.
