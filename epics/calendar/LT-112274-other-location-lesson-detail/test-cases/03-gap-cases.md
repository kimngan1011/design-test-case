# LT-112274 — Gap cases (on Qase 2026-11-25: G1–G7 = PX-32566..32572, suite 3904; PX-31689 updated)

Source: epic LT-112274 (PBT-3937 scope "SF/BO lesson calendar, Daily view"), PBT-4033 AC table, grooming thread #camp-b 08/10.
Common precondition unless stated: CM Staff affiliated to Location A + Location B; teacher TE-01 has lesson LS-B01 at Location B on the viewed date.

## New cases

### G1. BO Calendar – Daily View – Other-location card – BO config ON – Click opens view-only Lesson Detail
- Source: PBT-3937 Scope "SF/BO lesson calendar"; AC 3.1.1
- Pre: BO Feature Setting Config `calendar.other_location_lesson_detail.is_enabled` = ON.
| # | Step | Expected |
|---|---|---|
| 1 | BO › Lesson Calendar › Location A › Day › Teacher View | LS-B01 shows as grey card with time + Location B |
| 2 | Click LS-B01 card | Right panel opens Lesson Detail of LS-B01 |
| 3 | Check the ⋯ menu | Not shown (view only) |
| 4 | Drag LS-B01 one hour later | Lesson not moved |
- Priority High · Severity Major

### G2. BO Calendar – Daily View – Other-location card – BO config OFF – Not clickable
- Source: flag default OFF (regression)
- Pre: `calendar.other_location_lesson_detail.is_enabled` = OFF.
| # | Step | Expected |
|---|---|---|
| 1 | BO › Lesson Calendar › Location A › Day › Teacher View | LS-B01 grey card with time + Location B |
| 2 | Click LS-B01 card | No Lesson Detail opens |
- Priority Medium · Severity Major

### G3. Calendar – Other-location Lesson Detail – Teacher list / Student list buttons disabled
- Source: PBT-4033 "Lesson Detail is view-only: … teacher list / student list buttons … are disabled"; grooming 08/10 (view only)
- Pre: SF flag Enable Other Location Lesson Detail = ON; LS-B01 has ≥1 student.
| # | Step | Expected |
|---|---|---|
| 1 | Location A › Day › Teacher View › click LS-B01 | Lesson Detail opens |
| 2 | Check teacher list buttons (add teacher, remove ✕) | Disabled |
| 3 | Check student list buttons (add student, remove student, attendance) | Disabled |
| 4 | Location A › TE-01 › 7-Day View › select LS-B01, repeat steps 2–3 | Same — all disabled |
- Priority High · Severity Major

### G4. Calendar 7-Day View – Other-location card – Selected teacher has clash – Clash icon shown
- Source: PBT-4033 "Clash alert icon on card"
- Pre: Enable Teacher Week View = ON, flag ON, Enable_Clashing_Alert__c = ON. TE-01 has LS-B01 at Location B and another lesson at the same time (clash for TE-01).
| # | Step | Expected |
|---|---|---|
| 1 | Location A › select TE-01 › 7-Day View | LS-B01 grey card shows the clash alert icon |
- Priority Medium · Severity Minor

### G5. Calendar 7-Day View – Other-location card – Only another teacher of the lesson has clash – No clash icon on card
- Source: PBT-4033 "Clashes of the lesson's other teachers … do not show on the card"
- Pre: as G4, but TE-01 has no clash; LS-B01 also has teacher TE-02 (works only at Location B) who has a clashing lesson.
| # | Step | Expected |
|---|---|---|
| 1 | Location A › select TE-01 › 7-Day View | LS-B01 card shows NO clash alert icon |
- Priority Medium · Severity Minor

### G6. Calendar 7-Day View – Other-location Lesson Detail – All teacher clashes shown
- Source: PBT-4033 "Clash in Lesson Detail"
- Pre: same data as G5.
| # | Step | Expected |
|---|---|---|
| 1 | Select LS-B01 card | Lesson Detail opens |
| 2 | Check teacher section | TE-02 clash warning is shown (all teacher clashes of the lesson) |
- Priority Medium · Severity Minor

### G7. Calendar – Daily View – Center Staff (not CM) – Click other-location card opens view-only detail
- Source: PBT-3937 AC 1 "As a Center Manager or Center Staff"
- Pre: Center Staff user (not CM) affiliated to Location A + B; flag ON.
| # | Step | Expected |
|---|---|---|
| 1 | Login as Center Staff › Location A › Day › Teacher View | LS-B01 grey card shown |
| 2 | Click LS-B01 | Lesson Detail opens, ⋯ menu not shown, edit actions disabled |
- Priority Medium · Severity Major

## Update existing

### PX-31689 — step 3 expected
- Current: "Per grooming they are hidden (current build shows them) — confirm with PO."
- New: "Related List and CM Notes tabs are hidden." (agreed in grooming 08/10; bug LT-115894 — PM Maria OK to fix in normal release)
- Steps 1–2 unchanged.
