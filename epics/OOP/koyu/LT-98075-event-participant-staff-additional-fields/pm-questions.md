# LT-98075 — Questions for PM (draft notes, not sent)

Gom lại để soạn 1 message chung sau khi Linh chốt. Org check: koyu-extuat-2, 2026-11-26.
Source of truth: PS field list `イベント追加項目_API補完_v6.xlsx` (Slack thread C0BNUQF28TT p1787558103709459, Maria 2026-09-11) — not PRD v8.

---

## ✅ Closed by the PS list + Slack thread (no need to ask)

- **Q-A Travel Cost to Minami-Urawa:** PS list = 数値(4) → org Length 4 is correct. PRD row Number(3) is a copy error (it carries the Travel Time label 南浦和までの所要時間). Optional: ask PM to fix the PRD row. Evidence `qa-evidence/LT-98075/travelcost-*.png`.
- **Q-B 6 missing fields:**
  - AE 中止フラグ / 中止日 / 中止理由 → 対象外 in PS list (managed by イベントステータス / 管理用詳細).
  - EP その他のメール → 対象外 (mail function spec not fixed).
  - EP 請求書番号, 強制適用キャンセル料 → not in PS list; Maria 2026-09-15 "if PS didn't add those fields, please ignore". Fee-0 case is covered by キャンセル日（手入力）.
- Org = PS list for all 84 fields (types, labels, picklist values).

## ℹ️ Q-C Event team edit permission — NOT a bug (PSG scope = PS team) → note for PM

- To work as expected: **add PS "Koyu Event New Fields" to PSG 野外体験部_編集_権限セットグループ** (koyu ExtUAT done by QA 2026-11-26 with Linh OK; **prod still needed before 11/30**).
- The PS gives edit on exactly the 84 new fields only (no object / system permission). PSG has no muting PS.
- Retest 2026-11-26 as "linh koyu staff" (app 野外体験部): Event Staff 班番号 A01 / 身長 170.5 / 南浦和までの交通費 9999 saved ✅; Event Master 引き落とし日 2026-12-27 saved ✅. Test values cleared after. Evidence `qa-evidence/LT-98075/2026-11-26/`.

## 🐞 F-1 (→ LT-116630) Activity Event — new fields cannot be edited from the detail page (bug candidate, Linh to decide)

- **Bug:** On Activity Event, nobody (event team or admin) can edit コース記号, 抽選予定, 出発地, スタッフ定員, 宿名 from the UI.
- **Screen + how to open:** Salesforce › app 野外体験部 › Activity Events › open QAT_LT111985_AE_PS (a0TBA000006IKeL2AW).
- **Test user:** linh koyu staff (PSG 野外体験部_編集 + PS Koyu Event New Fields → field edit permission ON). Also checked as admin.
- **Steps:** 1) Open the AE. 2) Look for the edit pencil next to コース記号 / 宿名 in Details. 3) Click Edit (header).
- **Expected:** event team can change these fields on the AE detail page. Source: PRD AC3 "I can edit information in each detail page"; PS list v6 has the 5 AE fields as ✓ (in scope).
- **Actual:** fields are shown read-only — no inline edit pencil (also for admin). Header Edit opens the core Activity Event form (Event Master, Event Name, Location, Start/End, Status, Send To…) without any Koyu field. So there is no UI way to enter them.
- **Why bug:** field permission is already ON, so it is not a permission gap; the page/edit form does not offer the fields (record page Activity_Event_Record_Page2 shows them, but AE Edit goes to the core form). Dev built the pages (Slack 2026-08-27, Long). Impact: event team cannot set course code / lottery status / departure / staffing capacity / inn name.
- Evidence: `2026-11-26/shot-ActivityEvent-set-view.png`, `ae-edit-click.png`.

## 🐞 F-2 (→ LT-116630) Event Master — キャンセル料開始日 not on the page (bug candidate)

- **Bug:** Event Master field キャンセル料開始日 (Cancellation Fee Date) is not shown anywhere on the Event Master detail page.
- **Screen:** app 野外体験部 › Event Master QAT_LT111985_EM › section こうゆう様カスタム.
- **Expected:** both 引き落とし日 and キャンセル料開始日 shown + editable (PRD + PS list v6 ✓).
- **Actual:** section shows only 引き落とし日. Checked all 4 Event Master record pages on org: none contains Koyu_Date_CancellationFee__c (field exists, permission OK).
- **Fix:** drag the field onto Event_Master_Record_Page21 (page used by app 野外体験部). Impact: event team cannot see/enter the cancellation-fee start date.
- Evidence: `2026-11-26/em-inline-edit.png`.

## ❓ Optional — Q-D Teacher can read sensitive staff data (spec Q10)

- 教室_講師_権限セットグループ (teacher) has **read** on Staff 食物ｱﾚﾙｷﾞｰ, 緊急連絡先, 身長, 体重.
- **Question:** Is it OK for teachers to see these staff fields, or should PS hide them?

## 🔎 Self-check 2026-11-26 after Long's reply (sources, not dev opinion)
- PRD v8 (Confluence 2687959044): AC2 view + AC3 edit "in each detail page", AC4 import/update by CSV; field tables include EM + AE.
- Epic LT-98075 / PBT-1837 [Approach]: custom fields for EP + ES; "Updated via CSV import (PBT-1838)"; "view and edit … for each student and staff member in each detail page" (PBT-3047 EP, PBT-3542 ES). AE/EM not named.
- PBT-1838 (Closed): CSV import create/update for AE, ES, EP — EM not in import scope.
- Org: AE detail shows the 5 fields (AC2 ✅); AE list has Import (Data Import Wizard); 43/313 AE got コース記号 via bulk create by Koyu users in Oct (AC4 ✅). Create + Edit AE forms have no Koyu field. EM "Show more actions" = Send Booking Reminders / Delete / Clone / Send Notification (no "Import Activity Event" as PBT-1838 Solution says).
- **F-1 AE edit → NOT a clear bug:** Approach limits UI edit to EP/ES; AE is updated by CSV. PRD AC3 wording is generic → PM to confirm only. Remove from LT-116630.
- **F-2 EM キャンセル料開始日 → still a bug:** AC2 view fails (field on no EM page, 引き落とし日 is shown); EM not in CSV import scope, so no normal way to see/enter it. Long's quote "Koyu_Cancelled_Date 移行対象外" is a different field (AE 中止日), not this one.
- Correction (Linh 2026-11-26): EM **does** have an import path → F-2 = view-only gap (AC2: キャンセル料開始日 not shown on any EM page), not "no way to enter".
- F-1: PRD AC3 ("edit in each detail page", 4 objects) is broader than epic/PBT Approach (UI edit only EP/ES, AE via CSV) → spec conflict, PM decides; not a bug until PM confirms.
- Future PBT search 2026-11-26: no PBT/LT ticket covers AE or EM detail-page view/edit of the Koyu fields. Event PBTs found are other topics: PBT-3778 Form→Event Master (forms), PBT-2407 / PBT-3019 / PBT-1696 notifications, PBT-1968 bulk/recurring AE creation (On Hold; Koyu note: "data can be imported using CSV"), PBT-3072 staff without SF user. Only PBT-1838 (Closed) = CSV import for AE/ES/EP. → AE/EM UI edit is a gap no ticket owns → PM must decide (add to scope or accept CSV-only).

## ✅ Decision (Linh 2026-11-26): AE / EM detail page = out of scope for this epic
- Epic LT-98075 focuses on Event Participant (+ Event Staff) detail pages (PBT-3047, PBT-3542). Skip the AE / EM parts of PRD v8 (AC2/AC3 "each detail page" + field tables EM/AE) for this epic's testing.
- PRD v8 has no section/layout requirement (no "こうゆう様カスタム"); EM table = 引き落とし日 + キャンセル料開始日 "Information for event staff", AE table = 5 fields, no page placement.
- **After the epic test is done → tell PM:** AE / EM view+edit of the Koyu fields on detail pages has no PBT covering it (only CSV import PBT-1838). Facts to include: AE shows 5 fields read-only; EM shows 引き落とし日 only, キャンセル料開始日 not on any EM page.
- LT-116630 (F-1 + F-2) → close as out of scope (Linh OK needed before posting/closing).
- Still in the PM message: Q2 PS → PSG on prod before 11/30, Q3 teacher reads sensitive staff fields, Q4 PRD Minami-Urawa cost row.
- 2026-11-26 17:28: LT-116630 CLOSED (Won't Do, root cause 'out of scope'), comment 224218.
- 2026-11-26 19:25: Qase run 3973 (plan 389, env koyu-external-uat, linked LT-98075): 25 epic cases + PX-13261 auto-added by plan 389; AE/EM PX-32598..32601 excluded. Duplicate run 3974 (no plan, 25 cases) created by mistake → delete after Linh OK.
- 2026-11-27: run 3974 deleted (no results). PX-13261 still in run 3973 — API PATCH cases ignored; Linh to remove in Qase UI.
