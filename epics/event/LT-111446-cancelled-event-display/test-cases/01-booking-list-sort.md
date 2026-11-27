# Test Cases: LT-111446 — Booking System – Cancelled Event display logic

## Suite: Booking System – Activity Event List – Cancelled Event Sort

### Booking System – Activity Event List – Mixed Published and Cancelled events – Cancelled events listed after all Published events

**Description:** PBT-3767 Scope 1.1 — Scenario — Cancelled events move to the bottom even when they start earlier than Published events.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-01 (Booking System enabled).
- EM-111446-01 has 4 Activity Events at location Center A: AE-P1 Published 2026-12-03 10:00, AE-C1 Cancelled 2026-12-01 10:00, AE-P2 Published 2026-12-05 10:00, AE-C2 Cancelled 2026-12-04 10:00.
- All times are JST and today = 2026-11-16.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A logs in to the Learner App (language English) and opens EM-111446-01 in the Booking System. | The Activity Event list is shown with 4 events. | today = 2026-11-16 |
| 2 | Student reads the event order from top to bottom. | The order is AE-P1 (12/03), AE-P2 (12/05), AE-C1 (12/01), AE-C2 (12/04). | Published group: 12/03 < 12/05; Cancelled group: 12/01 < 12/04 |

**Severity:** major
**Priority:** high

---

### Booking System – Activity Event List – Completed event – Not listed and the Published and Cancelled order is kept

**Description:** PBT-3767 Scope 1.1.1 + 1.4 — Scenario — PRD puts Published and Completed in the first group. Salesforce blocks setting a future event to Completed ("You cannot complete future event"), so every Completed event has a past start date time and is hidden by the past-event rule (Scope 1.4). Found on staging run 2026-11-16. This case checks that a Completed event is not listed and does not change the order of the other events.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-02.
- EM-111446-02 has Activity Events at location Center A: AE-D1 Completed with start 2026-11-15 10:00, AE-P3 Published 2026-12-02 10:00, AE-P4 Published 2026-12-03 10:00, AE-C3 Cancelled 2026-11-30 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff opens Published Activity Event AE-P4 (start 2026-12-03) in Salesforce and sets Status to Completed. | Salesforce shows the error You cannot complete future event and AE-P4 stays Published. | today = 2026-11-16 |
| 2 | Student Student 111446A opens EM-111446-02 in the Booking System. | The Activity Event list is shown with 3 events; AE-D1 is not listed. | AE-D1 start 11/15 < today |
| 3 | Student reads the event order from top to bottom. | The order is AE-P3 (12/02), AE-P4 (12/03), AE-C3 (11/30). | Group 1 (Published) by start ASC; Group 2 = Cancelled |

**Severity:** major
**Priority:** high

---

### Booking System – Activity Event List – Several Cancelled events – Sorted by start date time ascending inside the Cancelled group

**Description:** PBT-3767 Scope 1.2 — Scenario — Order inside the Cancelled group follows start date time ascending.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-03.
- EM-111446-03 has Activity Events at location Center A: AE-C4 Cancelled 2026-12-10 10:00, AE-C5 Cancelled 2026-12-02 10:00, AE-C6 Cancelled 2026-12-06 10:00, AE-P5 Published 2026-12-20 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-03 in the Booking System. | The Activity Event list is shown with 4 events. | today = 2026-11-16 |
| 2 | Student reads the event order from top to bottom. | The order is AE-P5 (12/20), AE-C5 (12/02), AE-C6 (12/06), AE-C4 (12/10). | Cancelled group: 12/02 < 12/06 < 12/10 |

**Severity:** minor
**Priority:** medium

---

### Booking System – Activity Event List – Same start date with different start times – Earlier time listed first in each group

**Description:** PBT-3767 Scope 1.2 — Scenario — Time of day decides the order when events start on the same date.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-04.
- EM-111446-04 has Activity Events at location Center A on 2026-12-08: AE-P6 Published 14:00, AE-P7 Published 09:00, AE-C7 Cancelled 16:00, AE-C8 Cancelled 08:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-04 in the Booking System. | The Activity Event list is shown with 4 events. | today = 2026-11-16 |
| 2 | Student reads the event order from top to bottom. | The order is AE-P7 (09:00), AE-P6 (14:00), AE-C8 (08:00), AE-C7 (16:00). | same date 2026-12-08 |

**Severity:** minor
**Priority:** medium

---

### Booking System – Activity Event List – Multi-day events – Sorted by start date time, not end date time

**Description:** PBT-3767 Scope 1.3 — Scenario — A multi-day event is placed by its start date time inside its status group.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-05.
- EM-111446-05 has Activity Events at location Center A: AE-M1 Published multi-day 2026-12-01 10:00 to 2026-12-10 17:00, AE-P8 Published 2026-12-03 10:00, AE-M2 Cancelled multi-day 2026-12-02 10:00 to 2026-12-12 17:00, AE-C9 Cancelled 2026-12-01 15:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-05 in the Booking System. | The Activity Event list is shown with 4 events. | today = 2026-11-16 |
| 2 | Student reads the event order from top to bottom. | The order is AE-M1 (start 12/01), AE-P8 (12/03), AE-C9 (12/01 15:00), AE-M2 (start 12/02). | AE-M1 end 12/10 is ignored; AE-M2 end 12/12 is ignored |

**Severity:** minor
**Priority:** medium

---

### Booking System – Activity Event List – Events at different locations – Sorted by location name then start date time inside each group

**Description:** Linh's decision (2026-11-26) on the conflict between PBT-3767 Scope 1.2 and Core Paid Event PRD AC 06.2 (LT-76371, Nozomi, 2025-05): keep the old order. Order = status group (Published/Completed first, Cancelled last) → Location Name ascending → start date time ascending (then created date). — Scenario — Different locations inside one Event Master.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-06 and can see locations Center A and Center B.
- EM-111446-06 has Activity Events: AE-A1 Published Center A 2026-12-10 10:00, AE-A3 Published Center A 2026-12-03 10:00, AE-B1 Published Center B 2026-12-02 10:00, AE-A2 Cancelled Center A 2026-12-09 10:00, AE-B2 Cancelled Center B 2026-12-01 10:00.
- No location filter is applied in the Booking System.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-06 in the Booking System. | The Activity Event list is shown with 5 events. | today = 2026-11-16 |
| 2 | Student reads the event order from top to bottom. | The order is AE-A3 (Center A 12/03), AE-A1 (Center A 12/10), AE-B1 (Center B 12/02), AE-A2 (Center A 12/09, Cancelled), AE-B2 (Center B 12/01, Cancelled). | rule: status → Location Name ASC → start ASC |

**Severity:** major
**Priority:** high

---

### Booking System – Activity Event List – All events Cancelled – All events listed by start date time ascending with the Cancelled label

**Description:** PBT-3767 Scope 1.2 + 2 — Scenario — A list with only Cancelled events is not empty and keeps start ascending order.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-07.
- EM-111446-07 has Activity Events at location Center A: AE-C10 Cancelled 2026-12-05 10:00, AE-C11 Cancelled 2026-12-01 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-07 in the Booking System. | The list shows AE-C11 (12/01) then AE-C10 (12/05); the empty-list message is not shown. | today = 2026-11-16 |
| 2 | Student reads both cards. | Both cards show the CANCELLED label. |  |

**Severity:** minor
**Priority:** medium

---

### Booking System – Activity Event List – No Cancelled events – Order stays by start date time ascending

**Description:** PBT-3767 Success criteria — Regression — Lists without Cancelled events keep the previous order.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-08.
- EM-111446-08 has Published Activity Events at location Center A: AE-P9 2026-12-04 10:00, AE-P10 2026-12-02 10:00, AE-P11 2026-12-03 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-08 in the Booking System. | The order is AE-P10 (12/02), AE-P11 (12/03), AE-P9 (12/04). | today = 2026-11-16 |
| 2 | Student reads the cards. | No card shows the CANCELLED label. |  |

**Severity:** trivial
**Priority:** low

---

### Booking System – Activity Event List – Past Cancelled and past Published events – Not shown

**Description:** PBT-3767 Scope 1.4 — BVA — The rule that hides events whose start date time has passed still applies to Cancelled events.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-09.
- EM-111446-09 has Activity Events at location Center A: AE-C12 Cancelled 2026-11-15 10:00 (past), AE-P12 Published 2026-11-15 10:00 (past), AE-C13 Cancelled 2026-11-16 at now + 2 hours, AE-C14 Cancelled 2026-11-16 at now - 1 hour, AE-P13 Published 2026-12-01 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-09 in the Booking System. | The list shows AE-P13 then AE-C13 only. | today = 2026-11-16; now = time of test (JST) |
| 2 | Student searches the list for AE-C12, AE-P12 and AE-C14. | AE-C12, AE-P12 and AE-C14 are not shown. | AE-C14 start = now - 1h < now → hidden; AE-C13 start = now + 2h → shown |

**Severity:** major
**Priority:** high

---

### Booking System – Activity Event List – Draft event together with Cancelled events – Draft event stays hidden

**Description:** Regression PX-18444 / PX-18981 — Regression — The new sort does not bring Draft events back into the list.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-10.
- EM-111446-10 has Activity Events at location Center A: AE-R1 Draft 2026-12-01 10:00, AE-C15 Cancelled 2026-12-02 10:00, AE-P14 Published 2026-12-03 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-10 in the Booking System. | The list shows AE-P14 then AE-C15. | today = 2026-11-16 |
| 2 | Student searches the list for AE-R1. | AE-R1 is not shown. |  |

**Severity:** minor
**Priority:** medium

---

### Booking System – Activity Event List – Location filter applied – Cancelled events still listed last in the filtered result

**Description:** PBT-3767 Scope 1.1 — Decision Table — Sorting is applied after the Booking System filter (location / area / grade / date). Order inside a status group = Location Name → start date time (Linh decision 2026-11-27, Core Paid Event AC 06.2).

**Preconditions:**
- The improved Activity Event filter is enabled for the org.
- Student Student 111446A is eligible for Event Master EM-111446-11.
- EM-111446-11 has Activity Events: AE-A3 Cancelled Center A 2026-12-01 10:00, AE-A4 Published Center A 2026-12-05 10:00, AE-B3 Published Center B 2026-12-02 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-11 in the Booking System. | The list shows AE-B3 and AE-A4 before AE-A3. | today = 2026-11-16 |
| 2 | Student opens the filter, selects location Center A and taps Apply. | The list shows AE-A4 (12/05) then AE-A3 (12/01, Cancelled); AE-B3 is not shown. | filter: location = Center A |
| 3 | Student clears the filter. | The list shows AE-A4 (Center A 12/05), AE-B3 (Center B 12/02), AE-A3 (Center A 12/01, Cancelled). |  |

**Severity:** minor
**Priority:** medium

---

### Booking System – Activity Event List – Event cancelled in Salesforce after the list was opened – Event moves to the Cancelled group after reload

**Description:** PBT-3767 Scope 1.1 + 2 — Cross-system — A status change made by staff is reflected in the list order and label.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce.
- Student Student 111446A is eligible for Event Master EM-111446-12.
- EM-111446-12 has Published Activity Events at location Center A: AE-P15 2026-12-01 10:00, AE-P16 2026-12-03 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-12 in the Booking System. | The order is AE-P15, AE-P16. | today = 2026-11-16 |
| 2 | HQ or CM Staff sets the Event Status of AE-P15 to Cancelled in Salesforce and saves. | AE-P15 is saved with Event Status Cancelled. |  |
| 3 | Student goes back and opens EM-111446-12 again. | The order is AE-P16, AE-P15, and AE-P15 shows the CANCELLED label. |  |

**Severity:** major
**Priority:** high

---

### Booking System – Activity Event List – Show only Available event ON – Only full events hidden and Cancelled events with free seats still listed

**Description:** Core Paid Event PRD AC 06.2 (filter "Only Available event", default OFF = show all events) + Linh decision 2026-11-27: "available" = the event still has free capacity, the same rule as before this epic (LT-76372, LT-90587); event status is not checked — Decision Table — Capacity × status. Current behavior seen on koyu-extuat 2026-11-27.

**Preconditions:**
- Student Student 111446A is eligible for Event Master EM-111446-18.
- EM-111446-18 has Activity Events at location Center A: AE-P22 Published 2026-12-01 10:00 with capacity 10 and 2 participants, AE-P23 Published 2026-12-02 10:00 with capacity 2 and 2 participants (full), AE-C22 Cancelled 2026-12-03 10:00 with capacity 10 and 0 participants.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Student Student 111446A opens EM-111446-18 in the Booking System. | The list shows AE-P22, AE-P23, AE-C22; AE-C22 shows the CANCELLED label. | Show only Available event = OFF (default); today = 2026-11-16 |
| 2 | Student opens Filters and turns Show only Available event ON. | The list shows AE-P22 then AE-C22 with the CANCELLED label. AE-P23 (full) is not shown. | AE-C22 has 10 free seats; rule = capacity only |
| 3 | Student turns Show only Available event OFF. | The list shows AE-P22, AE-P23, AE-C22 again, with AE-C22 last. |  |

**Severity:** major
**Priority:** medium

---

### Booking System – Activity Event List – Enable Cancel Event turned OFF after an event was cancelled – Cancelled event still listed last with the Cancelled label

**Description:** PBT-3767 Scope 1.1 + 2 + release note "no configuration is needed" — State Transition — The Cancelled display does not depend on the Lesson Custom Settings field Enable Cancel Event. Slack 2026-11-11 (LT-111446 thread): PO said partners that use the cancel feature see this UI; code (develop 2026-11-26) shows the Booking list API does not read Enable Cancel Event. This case checks the list after the setting is turned OFF.

**Preconditions:**
- Lesson Custom Settings (org default) has Enable Cancel Event = ON.
- Student Student 111446A is eligible for Event Master EM-111446-17.
- EM-111446-17 has Published Activity Events at location Center A: AE-P20 2026-12-01 10:00, AE-P21 2026-12-03 10:00.

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | HQ or CM Staff sets the Event Status of AE-P20 to Cancelled in Salesforce and saves. | AE-P20 is saved with Event Status Cancelled. | Enable Cancel Event = ON |
| 2 | Student Student 111446A opens EM-111446-17 in the Booking System. | The order is AE-P21, AE-P20, and AE-P20 shows the CANCELLED label. | today = 2026-11-16 |
| 3 | System Admin sets Enable Cancel Event = OFF in Lesson Custom Settings (org default) and saves. | The setting is saved as OFF. |  |
| 4 | Student goes back and opens EM-111446-17 again. | The order is still AE-P21, AE-P20; AE-P20 shows the CANCELLED label and no Reserve button. | Enable Cancel Event = OFF |
| 5 | System Admin sets Enable Cancel Event back to ON and saves. | The setting is saved as ON. | restore org setting |

**Severity:** major
**Priority:** medium

---

### Booking System – Activity Event List – Parent account – Cancelled events listed last with the Cancelled label

**Description:** PBT-3767 Success criteria — Permission Matrix — Parents see the same order and label as students.

**Preconditions:**
- Parent Parent 111446A is linked to Student Student 111446A.
- Student 111446A is eligible for Event Master EM-111446-01 (same data as the first sort case).

| # | Action | Expected Result | Test Data |
|---|---|---|---|
| 1 | Parent Parent 111446A logs in to the Learner App, selects Student 111446A and opens EM-111446-01 in the Booking System. | The order is AE-P1, AE-P2, AE-C1, AE-C2. | today = 2026-11-16 |
| 2 | Parent reads the AE-C1 and AE-C2 cards. | Both cards show the CANCELLED label. |  |

**Severity:** minor
**Priority:** medium

---
