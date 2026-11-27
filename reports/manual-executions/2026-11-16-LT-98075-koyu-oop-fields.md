# LT-98075 — [koyu2] OOP | 523 Add fields for Event Participant and Staff — AC execution

- Date: 2026-11-16 · Env: koyu-extuat · Data: QAT_LT111985 records (ES a1IBA000000ssBV2AY, EP a1GBA00000Eo1C92AJ, AE a0TBA000006IKeL2AW) — boundary values written by API and reset to null.
- Evidence: `qa-evidence/LT-98075/` (Event PIC permission video, edit-modal screenshots, bounds.txt). Field-by-field PRD diff: spec.md › "Org metadata vs PRD".

| Area | Result |
|---|---|
| Field presence | EM 2/2 ✅ · AE 5/8 (Cancelled Flag/Date/Reason **missing**) · EP missing **Other Emails, Invoice No, Mandatory cancellation fee** · ES 40/40 |
| レンタル（追加） multi-picklist | Now has 4 values (was 0 on 2026-11-15) ✅ |
| Text lengths (Course Code/Group No/Winning Course 3, Departure 40/80) | ✅ limit enforced (STRING_TOO_LONG) |
| Number limits AvailableCount ≤9, TravelTime ≤999, Height ≤999.9, Shoe ≤99.9, Group Number ≤99 | ✅ |
| Travel Cost Minami-Urawa | ⚠️ 1000 saved (org Number(4)); PRD Number(3) → **conflict Q15** |
| Weight (Staff/Participant) | ⚠️ 100 saved (org 3,1); PRD Number(2,1) → Q7 said 100kg+ OK |
| Group Number scale 0 = 1.5, Shoe Size scale 1 = 26.55 via API | ⚠️ accepted by API — UI rounding not checked |
| **AC3 Event PIC (野外体験部_編集 PSG, user linh koyu staff) edits Staff info** | ❌ **FAIL** — all Koyu fields on Event Staff Edit are read-only |
| Event PIC edits Participant fields | ✅ 班番号/出発地/当選コース editable · ❌ 体重 read-only |
| Event PIC edits AE fields | ❌ read-only (コース記号/出発地/スタッフ定員) |
| CSV import / Lottery move / unique fee | Not executed (fee field missing) |

Bug candidates: (1) 野外体験部_編集 PSG lacks edit FLS for Event Staff / AE OOP fields (+ Participant Weight) — only PS "Koyu Event New Fields" grants it; (2) 6 PRD fields not deployed.
