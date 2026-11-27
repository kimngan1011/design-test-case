# Test Cases: LT-111446 — Booking System – Cancelled Event display logic

## Suite: Booking System – Activity Event Card – Cancelled Label

### Booking System – Activity Event Card – Cancelled event – Cancelled label shown before the event name

**Description:** PBT-3767 Scope 2 — Component — A Cancelled event card shows the Cancelled label before the event name; other cards do not.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-13.
- EM-111446-13 has Activity Events at location Center A: AE-C16 Cancelled 2026-12-01 10:00 named Winter Camp, AE-P17 Published 2026-12-02 10:00 named Spring Camp.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A logs in to the Learner App (language English) and opens EM-111446-13 in the Booking System. | The list shows Spring Camp then Winter Camp. | today = 2026-11-16 |
| 2 | Student reads the Winter Camp card. | The label CANCELLED is shown before the name Winter Camp, and the date, time and location are still shown. | status = Cancelled |
| 3 | Student reads the Spring Camp card. | No CANCELLED label is shown. | status = Published |

**Severity:** major
**Priority:** high

---

### Booking System – Activity Event Card – Japanese language – Cancelled label shown in Japanese

**Description:** PBT-3767 Scope 2 + JP release note — Equivalence Partitioning — The label is translated; the JP release note says 「キャンセル」. Every other status chip on the same widget has a JA text (Completed 完了, Submitted 提出済, Absent 欠席…) and the card's other labels are JA (予約済, イベントは満席です); only `cancelled` is missing in manabie_ui messages_ja.arb → bug LT-116693 (reproduced koyu-extuat 2026-11-27).

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-13 (Winter Camp is Cancelled).
- The Learner App language is Japanese.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-13 in the Booking System. | The list is shown in Japanese. | language = ja |
| 2 | Student reads the Winter Camp card. | The label before the name is the Japanese text confirmed by PO (release note: キャンセル); the English text CANCELLED is not shown. | expected label = キャンセル (release note) |

**Severity:** major
**Priority:** high

---

### Booking System – Activity Event Card – Cancelled event that the student reserved – CANCELLED label shown and RESERVED chip hidden

**Description:** PBT-3767 Scope 2 + PO confirmation (Slack 2026-11-11, LT-111446 thread: Cancelled card footer hidden — no availability status, no Reserve button, no Reserved chip; same UI for all partners, no feature flag) — Decision Table — Cancelled + reserved combination.

**Preconditions:**
- Student Student 111446A reserved Activity Event AE-C17 (Event Master EM-111446-14, start 2026-12-01 10:00) while it was Published.
- HQ or CM Staff then set AE-C17 to Cancelled in Salesforce.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-14 in the Booking System. | AE-C17 is listed in the Cancelled group. | today = 2026-11-16 |
| 2 | Student reads the AE-C17 card. | The CANCELLED label is shown and the RESERVED chip is not shown. | reserved = true; status = Cancelled |
| 3 | Student taps the AE-C17 card to expand it. | The expanded card shows no RESERVED chip, no availability status and no Reserve button. |  |

**Severity:** minor
**Priority:** medium

---

### Booking System – Activity Event Card – Cancelled event with free seats – Capacity message not shown

**Description:** PO confirmation (Slack 2026-11-11, LT-111446 thread: Cancelled card footer hidden — no availability status) — Negative — Cancelled cards show no capacity message (Only N capacity left / FULL EVENT CAPACITY) in the card footer. Step 4: the PRD, the thread and Figma say nothing about the Event Capacity row in the expanded card, so the current build is approved by Linh (2026-11-27): the row stays.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-15.
- EM-111446-15 has Activity Events: AE-C18 Cancelled 2026-12-01 10:00 with capacity 10 and 2 participants, AE-P18 Published 2026-12-02 10:00 with capacity 10 and 8 participants.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-15 in the Booking System. | AE-P18 is shown before AE-C18. | today = 2026-11-16 |
| 2 | Student reads the AE-P18 card. | The capacity message Only 2 capacity left is shown. | capacity 10 - 8 = 2 |
| 3 | Student reads the AE-C18 card. | No capacity message is shown. | capacity 10 - 2 = 8; status = Cancelled |
| 4 | Student taps the AE-C18 card to expand it. | The expanded card shows the Event Capacity row with 8 capacity left, and no Reserve button. | capacity 10 - 2 = 8; approved build behavior (staging 2026-11-16) |

**Severity:** minor
**Priority:** medium

---

### Booking System – Activity Event Card – Tap a Cancelled event – Student cannot reserve it

**Description:** PO confirmation (Slack 2026-11-11, LT-111446 thread: Cancelled card has no Reserve button) — Negative — A Cancelled event cannot be reserved from the Booking System.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-13 and has not reserved Winter Camp (Cancelled).
- The Event Master reservation period is open.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-13 in the Booking System and taps the Winter Camp card. | The card expands and no Reserve button is shown. | status = Cancelled |
| 2 | HQ or CM Staff opens Winter Camp in Salesforce and opens its participants. | Student 111446A is not a participant of Winter Camp. |  |

**Severity:** major
**Priority:** high

---

### Booking System – Activity Event Card – Long event name on a Cancelled event – Label and name fully readable

**Description:** PBT-3767 Scope 2 — Component — The label does not cut or overlap a long name.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-16.
- EM-111446-16 has Cancelled Activity Event AE-C19 (2026-12-01 10:00) with an 80-character name.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-16 in the Booking System on a 375 px wide phone. | The AE-C19 card shows the CANCELLED label and the name wraps onto more lines without overlapping the label or the location. | name length = 80 characters |

**Severity:** trivial
**Priority:** low

---
