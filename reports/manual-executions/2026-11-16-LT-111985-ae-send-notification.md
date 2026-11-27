# LT-111985 — [koyu2] Send Notification from Activity Event — AC execution (no test cases)

- Date: 2026-11-16 · Env: **koyu-extuat** (Koyu external UAT, deploy 2026-10-20 ≥ last merge LT-113203 2026-10-14) · SF user: Admin Admin (System Administrator) · Learner Web: learner.prep.tokyo.manabie.io / koyu-external-uat
- PRD: Confluence 2587918626 v17 (AE) + 2531622932 (EM) · PBT-2407
- Data: `QAT_LT111985_EM` + 3 AEs (`_PS` Parent & Student, `_S` Student only, `_P` Parent only), each with S1 26001653 (email ✓, app ✓) + S2 26001821 (no email). S1→parent1 set as default parent during the run, **reverted to false** afterwards. Ids: scratchpad `lt111985/created_records.txt`.
- Videos: `qa-evidence/LT-111985/` (keep data for test-run upload)

## Result per AC

| AC / BR | Result | Evidence |
|---|---|---|
| Entry point on AE page (Event Participants ▾ → Send Notifications) | PASS | R1 |
| AC 01.1 title "Send Notification" | **Minor diff**: shows "Send Notifications" | R1 |
| AC 01.4 Recipients = AE Send To + subtext "Based on Activity Event settings." | Value PASS; **subtext empty** (`<p>` rendered, no text; label exists in org) | R1 |
| AC 02.2 / 02.3 all selected, summary row | Selected PASS; text is "2 of 2 participants · All locations · Edit selection" (no "selected") | R1 |
| AC 02.12 / 02.13 columns + Location filter only, no AE column | PASS | R1 |
| AC 02.7 Cancel keeps summary · AC 02.15 zero participants | PASS (Apply disabled at 0 selected) | R1 |
| BR-03 prerequisites | Channel/Title PASS; **Content also required** ("Title and Content are required") — PRD lists only title | R1 |
| AC 01.15 no Insert link | PASS | R1 |
| AC 01.5/01.6 all success → modal closes + message | PASS ("Notification sent to 2 participant(s). See Activity Event Chatter for notification history.") | R2 |
| BR-10 Send disabled while sending | PASS | R2/R4/R5 |
| AC 01.8 Notification Status `Sent date time` only for successes | PASS (`送付済 2026-11-16 00:19`; S2 stays null on failure) | R2/R4/R5 |
| AC 01.7 / AC 04.2 Chatter post on AE | Post created PASS; see bugs below | R2/R4/R5 |
| AC 04.1 Chatter tab on AE record page | **FAIL** — page tabs: Participants / Event Reports / Related / Details / Activity (post only in feed) | R2 |
| AC 04.3 / BR-05 "Failed: Y participant(s) — name (channel: reason)" line | **FAIL** — missing (code: ChatterPostHandler has no failure line) | R4/R5 |
| BR-05 Recipients text | **FAIL** — Parent & Student shows raw `Parent & Student` in JP post (EventMasterHandler.buildRecipients has no mapping); Parent only shows 保護者 (no "default parent") | R4/R5 |
| Chatter @mention | Post @mentions AE staff (PRD: not required) — info | R2 |
| AC 01.11 partial failure (modal open, list, re-send hint) | PASS | R4/R5 |
| AC 01.12 auto-select failed only + `· Failed only` | PASS ("1 of 2 participants · Failed only") | R4/R5 |
| AC 01.11 total failure alert, no Chatter / Status | PASS ("There is something wrong. Please try again!") | R3, R4 re-send |
| BR-11 No default parent / No email address | PASS (reasons shown) | R4/R5, R3 |
| BR-02 Parent = default parent only | PASS (parent1 received R4/R5; parent2 non-default received nothing) | L-parent1/2 |
| Student receives per Send To | PASS (S1 got R2 + R4, not R5) | L-student1 |
| AC 01.9 View More Details → Event detail of this AE | PASS (QAT_LT111985_AE_P) | L-parent1 |
| AC 01.3 Email channel success | **BLOCKED (env)** — every email fails `UNVERIFIED_SENDER_ADDRESS`: OWEA "Koyu Admin" (salesforce.manabie@manabie.com, Booking System Settings sender) not verified on koyu-extuat → shown as "Send error" | R3 + Apex diag |
| Allow Response = Do Not Accept (Open item 12) | Not tested (PRD open) | — |
| JP UI labels of modal | Not tested | — |

## Bug candidates (not filed)
1. Chatter post missing failed-participants line (AC 04.3).
2. Chatter Recipients not localized for Parent & Student; not "Parent (default parent)".
3. Chatter tab not on AE record page (AC 04.1) — page config on koyu-extuat.
4. Recipients subtext empty.
5. (Question) Content mandatory vs BR-03; modal title plural; summary wording.

## Env note
OWEA "Koyu Admin" must be verified on koyu-extuat before Email can be tested.
