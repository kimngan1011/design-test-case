# LT-112274 — EEA | Show Lesson Detail of Another Location in Lesson Calendar — AC execution (no test cases)

- Date: 2026-11-15/16 · Env: Staging (dev-staging) · SF user linhcm (Centre Manager; affiliated Center 1, Center 1B, Ngan_Location_001, …) · Location [E2E] Brand A - Center 1 · date 2026-11-17
- Source of truth: PBT-3937 + grooming thread on LT-112274 (2026-10-06/08: view only, hide editing; keep title hyperlink; hide Related list / CM notes / More action) + PBT-4033 (Teacher Weekly View)
- Code: SF #23374/#23434, BO #26108/#26144 (LT-112275). Flag `Lesson Custom Settings.Enable_Other_Location_Lesson_Detail__c` (default OFF) — turned ON by Admin Admin 2026-11-15 15:23 UTC for this run.
- Videos: `qa-evidence/LT-112274/`. No data created or changed (existing lessons only).

| Check | Result |
|---|---|
| Flag OFF: other-location card grey + time + location, not clickable, no tooltip | PASS (regression) |
| AC1/AC2 Day · Time View · Teacher View shows other-location grey cards | PASS |
| Flag ON: card clickable, tooltip "Click to view lesson detail" (no "drag to move") | PASS |
| AC3.1.1 click → right panel opens Lesson Detail (Center 1B, Ngan_Location_001) | PASS |
| TimeSlot View click → detail | PASS |
| View-only: ⋯ menu, teacher remove ✕, CM Notes edit disabled; title hyperlink kept | PASS |
| Related List / CM Notes tabs | **Deviation**: still shown (Related List fully browsable); grooming said hide → ask PO |
| AC3.1.2 PRD "operate as own lesson" | Superseded by grooming (view only) — PRD text outdated |
| Drag other-location card | PASS (no move, start time unchanged) |
| Own-location lesson regression (⋯ enabled, full actions) | PASS |
| Teacher Weekly View (PBT-4033: select, Assign (0) disabled, counts, orange border, 10-limit) | **BLOCKED** — `Enable_Teacher_Week_View__c` = false on dev-staging |
| BO calendar (FeatureSettingConfig `calendar.other_location_lesson_detail.is_enabled`) | Not tested |
| No-affiliation branch | Struck out in PRD — not tested |

## Teacher Weekly View (2026-11-16, Enable_Teacher_Week_View__c ON)
| Check | Result |
|---|---|
| 7-Day View shows other-location grey cards | PASS (14 cards, teacher E2E - Kim Ngan Staff) |
| Select other-location lesson → detail opens | PASS |
| Selected card style lighter orange border | PASS (`rgba(255,152,0,0.3)` 2px) |
| Only other-location lesson selected → Assign shows (0) + disabled | **FAIL** — button "Assign to lesson" enabled, no count (not clicked, no data changed) |
| Selected Lesson / Assign to lesson counts, 10-limit | Not reached — clicking a 2nd card replaces the selection; how to multi-select in 7-Day View to confirm with dev |
