# Test Cases: LT-98075 — [Koyu] Additional fields for Event Master, Activity Event, Event Participant and Event Staff

## Suite: [Koyu] Event Participant – Additional Fields

### [Koyu] Event Participant Detail – Event Participation Info – All 37 additional fields – Shown and editable

**Description:** AC2 / AC3 / PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): Event Participant 37 fields — Component — その他のメール is out of scope (対象外); 請求書番号 and 強制適用キャンセル料 were not added by PS (PM 2026-09-15: ignore).

**Qase:** PX-32591

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Student KOYU-STU-01 is an Event Participant of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC opens the Event Participant detail of KOYU-STU-01. | The detail shows 37 fields: 一次募集_第一希望, 一次募集_第二希望, 二次募集_第一希望, 二次募集_第二希望, 三次募集_第一希望, 三次募集_第二希望, 写真掲載許可, スキー級, 小物レンタル, ウェアレンタル, スキーレンタル, リフト券, 寝袋レンタル, レンタル（追加）, 身長, 体重, 足のサイズ, 大人, 小人, 幼児（寝具あり、食事あり）, 幼児（寝具なし、食事なし）, 緊急連絡先①氏名, 緊急連絡先①続柄, 緊急連絡先①電話番号, 緊急連絡先②氏名, 緊急連絡先②続柄, 緊急連絡先②電話番号, キャンセル日, キャンセル理由, 一次募集_当選コース, 二次募集_当選コース, 三次募集_当選コース, 班番号, 出発地, 参加時学年, 個別, キャンセル日（手入力）. | PS field list v6 (Event Participant rows) |
| 2 | Event PIC looks for その他のメール, 請求書番号 and 強制適用キャンセル料. | None of the 3 fields is shown. |  |
| 3 | Event PIC edits 一次募集_当選コース = A1 and saves. | A1 is saved. |  |

**Severity:** major
**Priority:** high

---

### [Koyu] Event Participant Detail – Event Participation Info – Lottery Winning Course Text(3) – 3 characters saved and 4 rejected

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): 当選コース テキスト(3) — BVA.

**Qase:** PX-32592

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Student KOYU-STU-01 is an Event Participant of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters ABC in 二次募集当選コース and saves. | ABC is saved. |  |
| 2 | Event PIC enters ABCD. | The 4th character is not accepted or save is blocked. |  |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Participant Detail – Event Participation Info – Group Number Number(2,0) – 99 saved, 100 rejected, 1.5 rounded

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): 班番号 数値(2,0) — BVA.

**Qase:** PX-32593

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Student KOYU-STU-01 is an Event Participant of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters 班番号 = 99 and saves. | 99 is saved. |  |
| 2 | Event PIC enters 100 and saves. | Save is blocked. |  |
| 3 | Event PIC enters 1.5 and saves. | The value is stored as 2. |  |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Participant Detail – Event Participation Info – Individual picklist and Grade at Participation – Values selectable

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11) — EP — 個別 = 個別/個別案件; 参加時学年 = lookup to Grade (MANAERP__Grade__c).

**Qase:** PX-32594

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Student KOYU-STU-01 is an Event Participant of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC opens 個別. | Values: 個別, 個別案件. |  |
| 2 | Event PIC sets 参加時学年 to a grade (search lookup on org) and saves. | The grade is saved. |  |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Participant Detail – Event Participation Info – Cancel date and manual cancel date – Both shown and saved independently

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): キャンセル日 (日付) and キャンセル日（手入力） (日付, used to back-date the cancel day so the cancellation fee becomes 0) — Component. Fields are information only.

**Qase:** PX-32595

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Student KOYU-STU-01 is an Event Participant of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC opens the participant detail. | キャンセル日 and キャンセル日（手入力） are both shown. |  |
| 2 | Event PIC sets キャンセル日（手入力） = 2026-12-01 and saves. | 2026-12-01 is saved; キャンセル日 is unchanged. |  |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Participant Detail – Event Participation Info – Participant moved to another Activity Event – Additional field values unchanged

**Description:** Constraint focus (lottery move) — Regression — OOP values stay after AE change.

**Qase:** PX-32596

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Student KOYU-STU-01 is an Event Participant of AE-98075-01.
- Activity Event AE-98075-02 exists in KOYU-98075.
- KOYU-STU-01 has 一次募集当選コース = A1, 班番号 = 5, 出発地 = 南浦和.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC changes the participant's Activity Event to AE-98075-02 (UI or daily CSV upsert) and saves. | The participant belongs to AE-98075-02. |  |
| 2 | Event PIC opens the participant detail. | 一次募集当選コース = A1, 班番号 = 5, 出発地 = 南浦和. |  |

**Severity:** major
**Priority:** high

---

### [Koyu] Event Participant Detail – Event Participation Info – CSV import with additional fields – Values imported; re-import of the same file changes nothing

**Description:** PBT-1838 / constraint focus — CRUD + idempotency — Uses LT-101737 participant import.

**Qase:** PX-32597

**Preconditions:**
- Staff with イベント参加者_インポート is logged in to the Koyu Salesforce org.
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Student KOYU-STU-01 is an Event Participant of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Staff imports a participant CSV for KOYU-STU-01 with 一次募集_当選コース = B2, 班番号 = 7, 個別 = 個別. | Import succeeds and the detail shows B2, 7, 個別. |  |
| 2 | Staff imports the same file again. | Import succeeds and values are unchanged; no duplicate participant. |  |
| 3 | Staff imports a file with 班番号 = 100. | That row fails with a value error; other rows import. |  |

**Severity:** major
**Priority:** high

---

### [Koyu] Event Participant Detail – Event Participation Info – Family count fields Number(1) – 9 saved and 10 rejected

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): 大人, 小人, 幼児（寝具あり、食事あり）, 幼児（寝具なし、食事なし） = 数値(1) — BVA.

**Qase:** PX-32603

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Student KOYU-STU-01 is an Event Participant of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters 大人 = 9, 小人 = 0, 幼児（寝具あり、食事あり） = 1, 幼児（寝具なし、食事なし） = 9 and saves. | All 4 values are saved. |  |
| 2 | Event PIC enters 小人 = 10 and saves. | Save is blocked with a value-too-large error. | max 9 |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Participant Detail – Event Participation Info – Emergency contacts and photo permission – Values match the PS field list

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): 緊急連絡先①② 氏名 テキスト(255), 続柄 picklist, 電話番号 phone; 写真掲載許可 checkbox — Equivalence Partitioning.

**Qase:** PX-32604

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Student KOYU-STU-01 is an Event Participant of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC opens 緊急連絡先①続柄 and 緊急連絡先②続柄. | Both list: 父, 母, 祖父, 祖母, 叔父/伯父, 叔母/伯母, 保護者, その他. |  |
| 2 | Event PIC sets 緊急連絡先①氏名 = 山田花子, 緊急連絡先①続柄 = 母, 緊急連絡先①電話番号 = 090-1234-5678, ticks 写真掲載許可 and saves. | All values are saved; 写真掲載許可 is ticked. |  |

**Severity:** minor
**Priority:** medium

---

### [Koyu] Event Participant Detail – Event Participation Info – Lottery preference fields Text(3) – 6 fields saved

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): 一次/二次/三次募集_第一希望・第二希望 = テキスト(3) — BVA.

**Qase:** PX-32605

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- Student KOYU-STU-01 is an Event Participant of AE-98075-01.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC enters A01 in each of the 6 希望 fields and saves. | All 6 values are saved. |  |
| 2 | Event PIC enters A012 in 一次募集_第一希望. | The 4th character is not accepted or save is blocked. |  |

**Severity:** trivial
**Priority:** low

---
