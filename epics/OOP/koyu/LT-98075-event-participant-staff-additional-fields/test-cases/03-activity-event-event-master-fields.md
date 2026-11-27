# Test Cases: LT-98075 — [Koyu] Additional fields for Event Master, Activity Event, Event Participant and Event Staff

## Suite: [Koyu] Activity Event & Event Master – Additional Fields

### [Koyu] Activity Event Detail – Additional fields – Shown and editable by Event PIC

**Description:** AC2 / AC3 — Component + Permission — 5 fields on org; edit is read-only for 野外体験部_編集 today (spec Q13).

**Qase:** PX-32598

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC opens AE-98075-01. | Fields コース記号, 抽選予定, 出発地, スタッフ定員, 宿名 are shown once each (no duplicate demo labels). |  |
| 2 | Event PIC sets コース記号 = W01 and 抽選予定 = 抽選予定 and saves. | Values are saved. |  |

**Severity:** major
**Priority:** high

---

### [Koyu] Activity Event Detail – Cancelled Flag, Date and Reason – Not shown – Cancellation kept in Event Status and admin detail

**Description:** PS field list v6 (イベント追加項目_API補完_v6.xlsx, Slack 2026-09-11): 中止フラグ / 中止日 / 中止理由 = 対象外 (managed by existing イベントステータス and 管理用詳細) — Component.

**Qase:** PX-32599

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC opens AE-98075-01. | 中止フラグ, 中止日 and 中止理由 are not shown; イベントステータス and 管理用詳細 are shown. |  |

**Severity:** minor
**Priority:** medium

---

### [Koyu] Activity Event Detail – Staffing Capacity lower than assigned staff – Saved without error

**Description:** PRD remark — Negative — No validation on staffing capacity.

**Qase:** PX-32600

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).
- AE-98075-01 has 3 Event Staff.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC sets スタッフ定員 = 2 and saves. | 2 is saved without error; the 3 staff stay assigned. |  |

**Severity:** trivial
**Priority:** low

---

### [Koyu] Event Master Detail – Direct Debit Date and Cancellation Fee Date – Shown and editable

**Description:** AC2 / AC3 — Component + Permission.

**Qase:** PX-32601

**Preconditions:**
- Event PIC staff with 野外体験部_編集_権限セットグループ (Outdoor Event edit) is logged in to the Koyu Salesforce org (language Japanese).
- Event Master KOYU-98075 has Activity Event AE-98075-01 (2026-12-20 to 2026-12-22).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Event PIC opens KOYU-98075. | 引き落とし日 and キャンセル料開始日 are shown. |  |
| 2 | Event PIC sets 引き落とし日 = 2026-12-27 and saves. | The date is saved. |  |

**Severity:** minor
**Priority:** medium

---

### Event Staff Detail – Non-Koyu org – Event Participation Info section not shown empty

**Description:** Q11 — Regression (core) — Core Staff Detail page on orgs without the OOP fields.

**Qase:** PX-32602

**Preconditions:**
- HQ or CM Staff is logged in to a non-Koyu Salesforce org (e.g. dev-staging).
- An Event Staff record exists.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens the Event Staff detail. | The page loads without error and no empty Event Participation Info section is shown (per PO answer Q11). |  |

**Severity:** minor
**Priority:** medium

---
