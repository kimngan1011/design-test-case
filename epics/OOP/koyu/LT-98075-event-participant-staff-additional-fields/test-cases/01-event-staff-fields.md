# Test Cases: LT-98075 — [Koyu] Additional fields for Event Master, Activity Event, Event Participant and Event Staff

## Suite: [Koyu] Event Staff – Additional Fields

### [Koyu] Event Staff Detail – Event Participation Info – All 40 additional fields – Shown with Japanese labels

**Description:** AC2 / PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): Event Staff 40 fields — Component — Every field is on the Staff detail page.

**Qase:** PX-32577

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC opens the Event Staff detail of KOYU-STAFF-01. | The Event Participation Info section shows 40 fields: 役割, 班番号, 男女班, キャンセル日, 出発地, 小物レンタル, ウェアレンタル, スキーレンタル, リフト券, 寝袋レンタル, レンタル（追加）, スキーレベル, 食物ｱﾚﾙｷﾞｰの有無, 食物ｱﾚﾙｷﾞｰ, 動物ｱﾚﾙｷﾞｰの有無, 動物ｱﾚﾙｷﾞｰ, 緊急連絡先氏名, 緊急連絡先電話番号, 7 × 所要時間, 7 × 交通費, 参加可能日程, 参加可能回数, 研修候補日, 研修確定日, 身長, 体重, 足のサイズ, 区分. | PS field list v6 (Event Staff rows) |
| 2 | Event PIC checks the Event Staff detail header and buttons. | No "View on Backoffice" button is required on Event Staff (PM 2026-09-15: button no longer needed). |  |

**Severity:** major
**Priority:** high

---

### [Koyu] Event Staff Detail – Event Participation Info – Event PIC with Outdoor Event edit permission – Fields editable

**Description:** AC3 — Permission Matrix — Event PIC can edit. Org check: 野外体験部_編集 has read-only on Staff OOP fields (spec Q13) → expected to fail.

**Qase:** PX-32578

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC clicks the edit pencil on 班番号 of KOYU-STAFF-01, enters A01 and saves. | The value A01 is saved. | Group No = A01 |
| 2 | Event PIC edits 身長 to 170 and saves. | The value 170 is saved. |  |

**Severity:** critical
**Priority:** high

---

### [Koyu] Event Staff Detail – Event Participation Info – Travel Time fields Number(3) – 999 saved and 1000 rejected

**Description:** PRD Number(3) — BVA — Same rule for all 7 所要時間 fields (org 3,0).

**Qase:** PX-32579

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters 999 in 南浦和までの所要時間 and saves. | 999 is saved. | boundary 999 |
| 2 | Event PIC enters 1000 and saves. | Save is blocked with a value-too-large error. | boundary + 1 |
| 3 | Event PIC enters 999 in each other 所要時間 field (横浜, 上野, 東京, 羽田, 名古屋, 新大阪) and saves. | All values are saved. |  |

**Severity:** minor
**Priority:** medium

---

### [Koyu] Event Staff Detail – Event Participation Info – Travel Cost to Minami-Urawa Number(4) – 9999 saved and 10000 rejected

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): 南浦和までの交通費 = 数値(4), same as the other 6 Travel Cost fields — BVA. PRD row Number(3) is a copy error (it carries the Travel Time JP label).

**Qase:** PX-32580

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters 999 in 南浦和までの交通費 and saves. | 999 is saved. |  |
| 2 | Event PIC enters 1000 and saves. | 1000 is saved. |  |
| 3 | Event PIC enters 9999 and saves. | 9999 is saved. | max 9999 |
| 4 | Event PIC enters 10000 and saves. | Save is blocked with a value-too-large error. |  |

**Severity:** minor
**Priority:** medium

---

### [Koyu] Event Staff Detail – Event Participation Info – Other Travel Cost fields Number(4) – 9999 saved and 10000 rejected

**Description:** PRD Number(4) — BVA — 横浜, 上野, 東京, 羽田, 名古屋, 新大阪.

**Qase:** PX-32581

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters 9999 in 東京までの交通費 and saves. | 9999 is saved. |  |
| 2 | Event PIC enters 10000 and saves. | Save is blocked. |  |

**Severity:** minor
**Priority:** medium

---

### [Koyu] Event Staff Detail – Event Participation Info – Height, Weight and Shoe Size – Decimal limits

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): 身長 数値(4,1), 体重 数値(4,1), 足のサイズ 数値(3,1) — BVA — Height/Weight max 999.9, Shoe max 99.9.

**Qase:** PX-32582

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters 身長 = 170.5 and saves. | 170.5 is saved. | Height max 999.9 |
| 2 | Event PIC enters 体重 = 105.5 and saves. | 105.5 is saved. | Weight max 999.9 |
| 3 | Event PIC enters 足のサイズ = 26.5, saves, then 100.0 and saves. | 26.5 is saved; 100.0 is blocked. | Shoe max 99.9 |
| 4 | Event PIC enters 足のサイズ = 26.55 and saves. | The value is stored as 26.6 (rounded to 1 decimal). |  |

**Severity:** minor
**Priority:** medium

---

### [Koyu] Event Staff Detail – Event Participation Info – Available Participation Count Number(1) – 9 saved and 10 rejected

**Description:** PRD Number(1) — BVA.

**Qase:** PX-32583

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters 参加可能回数 = 9 and saves. | 9 is saved. |  |
| 2 | Event PIC enters 10 and saves. | Save is blocked. |  |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Staff Detail – Event Participation Info – Text length limits – Group No and Category 3 characters, Available Dates 200 characters

**Description:** PRD Text(3) / Text(200) — BVA.

**Qase:** PX-32584

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters 班番号 = A12 and 区分 = F. | Both values are saved. | 3 chars / 1 char |
| 2 | Event PIC enters 班番号 = A123. | The field does not accept the 4th character or save is blocked. | 4 chars |
| 3 | Event PIC enters 200 characters in 参加可能日程, then 201 characters. | 200 characters are saved; the 201st is not accepted. |  |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Staff Detail – Event Participation Info – Emergency Contact Name Text(255) – 255 characters saved and 256 rejected

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): 緊急連絡先氏名 = テキスト(255) (PRD Text(20) replaced) — BVA.

**Qase:** PX-32585

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters a 20-character name in 緊急連絡先氏名 and saves. | The name is saved. |  |
| 2 | Event PIC enters a 21-character name and saves. | The name is saved. |  |
| 3 | Event PIC enters a 255-character name and saves. | The name is saved. |  |
| 4 | Event PIC enters a 256-character name. | The 256th character is not accepted or save is blocked. |  |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Staff Detail – Event Participation Info – Picklist fields – Values match the agreed list

**Description:** AC3 / PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11) — Equivalence Partitioning — Role, Group Gender, Sleeping Bag, Ski Level.

**Qase:** PX-32586

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC opens 役割. | Values: 宿長, 救護, 浮き. |  |
| 2 | Event PIC opens 男女班. | Values: 男子班, 女子班. |  |
| 3 | Event PIC opens 寝袋レンタル. | Values: 要, 不要. |  |
| 4 | Event PIC opens スキーレベル. | Values: スキーコースには申し込んでいない, はじめてスキークラス, ベーシックスキークラス, ステップアップスキークラス, エキスパートスキークラス. |  |

**Severity:** minor
**Priority:** medium

---

### [Koyu] Event Staff Detail – Event Participation Info – Additional Rental multi-select – Shown with no option until rentals are registered

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): レンタル（追加） = restricted multi-select on global value set Koyu_Rental_Add_Options; no active option now, rental items are added after go-live — Component.

**Qase:** PX-32587

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC opens レンタル（追加） on KOYU-STAFF-01 in edit mode. | The field is shown as a multi-select with an empty Available list; saving the record with it empty succeeds. | org: 0 active values (expected) |

**Severity:** major
**Priority:** high

---

### [Koyu] Event Staff Detail – Event Participation Info – Allergy checkbox and text – Saved independently without validation

**Description:** PBT-1837 (labels only) — Decision Table — No rule links 有無 and the detail text.

**Qase:** PX-32588

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC ticks 食物ｱﾚﾙｷﾞｰの有無 and leaves 食物ｱﾚﾙｷﾞｰ blank, then saves. | The record is saved. |  |
| 2 | Event PIC unticks 動物ｱﾚﾙｷﾞｰの有無 and enters 猫 in 動物ｱﾚﾙｷﾞｰ, then saves. | The record is saved. |  |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Staff Detail – Event Participation Info – Date fields – Cancel Date and Confirmed Training Date take a date only

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): キャンセル日 and 研修確定日 = 日付 (Date) — EP.

**Qase:** PX-32589

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC sets キャンセル日 = 2026-12-01 and 研修確定日 = 2026-12-10 and saves. | Both are saved and shown as dates without time. |  |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Staff Detail – Event Participation Info – Teacher user – Opens a staff detail – Sensitive fields visibility follows the agreed rule

**Description:** Permission (spec Q10) — Permission Matrix — 教室_講師 PSG currently has read access to allergy, emergency contact, height/weight.

**Qase:** PX-32590

**Preconditions:**
- Teacher user with 教室_講師_権限セットグループ is logged in to the Koyu Salesforce org.
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Staff KOYU-STAFF-01 is an Event Staff of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Teacher opens the Event Staff detail of KOYU-STAFF-01. | Sensitive fields (食物ｱﾚﾙｷﾞｰ, 緊急連絡先, 身長, 体重) follow the PO answer; record what the teacher can see. |  |

**Severity:** minor
**Priority:** medium

---
