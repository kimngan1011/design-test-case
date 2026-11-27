# Run 3966 — LT-112274 preprod EEA (eeanet-extuat) — DRAFT, not posted
User: linh SF&BO - EEA_Center_Level_Edit (login-as on SF, real login on BO). Location A = 松本校, B = 長野校. Date 2026-11-26.
Settings: Enable_Other_Location_Lesson_Detail ON, Teacher Week View ON, Clashing Alert ON, Show_Timeslot_In_Lesson OFF.
Videos: scratchpad r3966/vid/PX-*.webm; BO: ~/Downloads/R3966_PX-32566_BO.gif

| Case | Result | Actual |
|---|---|---|
| PX-4630 | Passed | 松本校 Teacher View 12/01: card "10:00 - 11:00 / 長野校", grey fill, at 10:00 |
| PX-22351 | Passed | Card shows only time + 長野校 |
| PX-22352 | ? Linh decide | Grey fill rgb(245,245,245) ✓, but has 1px grey border rgba(0,0,0,.23) (case says no stroke); text color same as own card |
| PX-22353 | Blocked | Needs SF flag OFF (admin action) |
| PX-31688 | Passed | Tooltip "Click to view lesson detail"; right panel opens detail 396601 (長野校) |
| PX-31689 | Failed (LT-115894) | ⋯ disabled, teacher ✕ disabled, CM Notes edit disabled; title link opens record in new tab; Related List + CM Notes tabs still shown |
| PX-31690 | Blocked | EEA has no TimeSlot View (Show_Timeslot_In_Lesson OFF; options Teacher/Classroom View only) |
| PX-31691 | Passed | Drag 1h → no dialog, start unchanged |
| PX-31692 | Passed | Own lesson 396603: ⋯ enabled — Cancel/Complete/Edit/Delete/Duplicate/Change Lesson |
| PX-31693 | Passed | 長野校 grey cards; selected border 2px rgba(255,152,0,.3) vs own 2px rgb(255,152,0); detail ⋯ disabled |
| PX-31694 | Passed | Only 2 長野校 selected: Selected Lesson 2, "Assign to lesson (0)" disabled |
| PX-31695 | Step1 Passed / Step2 not run | 1 own + 2 長野校: Selected Lesson 3, Assign to lesson (1). Step 2 needs ≥10 own lessons |
| PX-32566 | Passed (BO) | Click → detail 396601, no ⋯ menu; drag → not moved (Related List/CM Notes shown = LT-115894) |
| PX-32567 | Blocked | Needs BO config OFF (admin) |
| PX-32568 | Passed | R3916 lesson (student E2E - Kim Ngan Student): teacher ✕ + student ✕ disabled, no add teacher/student/attendance in panel — Day + 7-Day |
| PX-32569 | Passed | 12/03 長野校 card shows clash icon |
| PX-32570 | Passed | 12/04 396607 (only 半田 clash) no icon |
| PX-32571 | Passed | Detail: "半田 聡 — This teacher has a clash with -" |
| PX-32572 | Blocked | Given user is Centre_Manager on all 6 locations, not Center Staff |

## PX-31690 — re-run on Riso (2026-11-26)
- Org riso-extuat, user Linh Riso Staff (CM). Flag Enable_Other_Location_Lesson_Detail already ON (Admin Admin 10:13), Show_Timeslot ON.
- Riso Test › Day 2026/12/03 › TimeSlot View → grey card 15:50-17:10 池袋本部校 (column "Without TimeSlot", teacher 安藤 検証用アルバイト講師001) → click → right panel Lesson Detail opens, ⋯ menu disabled. → **Pass (draft)**
- Note: user not affiliated to 池袋本部校 (Location B) — precondition "CM affiliated A + B" only partly met. Related List / CM Notes tabs also shown (same as LT-115894).
- Data: affiliation a0UBS00000BQTjJ2AX (Linh Riso Staff → Riso Test CM); Draft lesson a29BS000004CUODYA4 (Linh test 12/02 09:40, no teacher — Kim Ngan Staff "not allowed to be assigned"). Unused → delete after Linh OK.
- Evidence: scratchpad r3966/vid/PX-31690.webm, out/PX-31690.png
- PX-22352 posted Passed (Linh OK). PX-22353: run LAST (after turning SF flag OFF).

## PX-32567 — BO config OFF (2026-11-26 17:20, Chrome default profile, user linh SF&BO - EEA_Center_Level_Edit)
- Config `calendar.other_location_lesson_detail.is_enabled` = OFF per Linh (CM user cannot open config page; not seen by Claude).
- BO › Calendar › 松本校 › Day › 2026/12/01 › Teacher View: grey card 10:00-11:00 長野校 (396601) shown, tooltip "Click to view lesson detail".
- Click → right drawer opens Lesson Detail 396601 (General Info / Related List / CM Notes). Expected: no detail. → **FAIL (draft)**, no existing bug in Jira (JQL checked).
- Evidence: scratchpad r3966/vid/PX-32567.gif
- Impact on PX-32566 (Pass, config ON): same behaviour with ON and OFF → 32566 Pass does not prove the config works.
- **UPDATE 17:30:** the run above was done BEFORE Linh turned the EEA config OFF (config was still ON) → not a bug, discard. Re-run after Linh turned OFF on EEA: 松本校 › Day › 12/01 › Teacher View — grey cards 09:00-10:00 / 10:00-11:00 長野校 shown; click → no detail drawer, no tooltip. → **PX-32567 PASS (draft)**. Evidence vid/PX-32567.gif (overwritten). PX-32566 Pass stays valid.

## PX-22353 — SF flag OFF (2026-11-26)
- Flag a21H1000001rKjyIAE set false via CLI (Linh OK), run, then reverted to true.
- 松本校 › Day › 12/01 › Teacher View (login-as linh CM): basic cards "09:00 - 10:00 / 長野校", "10:00 - 11:00 / 長野校". Click 10:00 card → no Lesson Detail panel, no tab, lesson 396601 not shown. → **PASS (draft)**. Evidence vid/PX-22353.webm, out/PX-22353.png
