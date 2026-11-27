# Test Coverage: LT-111985 — [koyu2] Core | Send Notification from Activity Event

**Jira:** https://manabie.atlassian.net/browse/LT-111985
**Date:** 2026-11-25
**Spec:** `spec.md` (61 BRs, Linh answers 2026-11-25)
**Qase:** suite 3903 (existing PX-31676..31687 + PX-4938), run 3908

**Decisions applied (Linh 2026-11-25):**
- Setting `Enable_Send_Participant_Notification__c` = **ON by default for all tenants** (PM Slack). Field default in code is still `false`, so each org must have it ON. ON = main path; OFF = fallback regression.
- **Content is required** → expected "Title and Content are required" (BR-29 resolved, PRD BR-03 superseded).
- Chatter post, modal title, summary, subtext → **expected = PRD**. Title / summary / subtext wait for Linh's decision after video R1.
- Not defined in PRD → **exploratory only, no expected-result case**: CM LBAC, Allow Response = "Do Not Accept" (Open item 12).
- AE Cancelled / Completed → send works the same as other statuses (Linh 2026-11-26) → case E1.
- Parent with 2 children → expected = AC 01.9 (opens *this* AE).

---

## 1. Business Rules Extracted

Full table: `spec.md` § Business Rules (#1–#61). Grouped:

| Group | BR # | AC |
|---|---|---|
| Config + permission | 1–4 | Config |
| Modal display | 5–10, 14–16, 30 | AC 01.1, 01.4, 01.15, 02.3, 02.12, 02.13 |
| Participant scope + selection | 11–13, 17–26 | AC 02.2, 02.5–02.11, 02.14, 02.15, BR-01 |
| Send prerequisites | 26–29 | BR-03 (+ Content required) |
| Delivery | 31–34, 40, 41, 60 | AC 01.2, 01.3, 01.9 |
| Result handling | 35, 36, 42–52 | AC 01.6, 01.11–01.13, BR-09/10/11 |
| Notification Status | 37–39 | AC 01.8, BR-06 |
| Chatter history | 53–59 | AC 01.7, 04.1–04.4, BR-05 |
| Out of scope | 61 | — |

---

## 2. Logic Type Categorization

| AC | BR # | Logic Type |
|---|---|---|
| Config | 1, 2, 4 | Conditional, Cross-system (AE + EM page) |
| Config | 3 | Permission |
| AC 01.1, 01.4, 02.3, 02.12, 02.13, 01.15 | 5–9, 14–16, 30 | Display completeness |
| BR-02 | 6–8, 10, 31–33 | Conditional (Send to = S / P / P&S) |
| BR-01 / AC 02.14 | 11–13 | Data integrity (scope) |
| AC 02.5–02.11 | 17–25 | Conditional, State transition (selection state) |
| BR-03 | 26–29 | Validation |
| AC 01.2, 01.3 | 31–34 | Cross-system (SF → Learner App / Email) |
| AC 01.9 | 40 | Cross-system, Conditional (parent with 2 children) |
| BR-09/10 | 35, 36, 42–47 | State transition (all / partial / total), Data integrity (idempotency) |
| BR-11 | 48–52 | Conditional (reason per participant × channel) |
| BR-06 | 37–39 | Data integrity, Ordering (array) |
| BR-05 / US04 | 53–59 | Display completeness, Conditional (Failed line only if Y>0), Permission (Chatter tab) |
| PRD §10 | 5, 9, 14, 35, 42, 46, 48–51, 56 | Display completeness (JP) |

---

## 3. Test Technique Selection

| Logic Type | Techniques |
|---|---|
| Conditional | Decision Table (Send to × channel × data), Negative |
| Permission | Permission Matrix (HQ / CM / no custom permission / AE staff) |
| Display completeness | Component (all fields in one case), exact-text assertion EN + JP |
| Validation | Equivalence Partitioning (channel / Title / Content / participants empty) |
| State transition | State Transition (result: all → partial → re-send → total) |
| Data integrity | CRUD (Status, Chatter, notification count), Regression (US 49 OFF path), idempotency |
| Cross-system | Regression + end-to-end (SF send → Learner App / Email → respond) |
| Ordering | Scenario (Status array with 2 sends + Reminded) |

---

## 4. Edge-Case Checklist (Step 4.5)

**A. Config thresholds** — Setting is boolean. ON/OFF both → Yes (rows C1, C2). Config change while modal open → N/A: flexipage reads the setting on page load; covered by reload in C1/C2. Numeric thresholds → N/A (none).

**B. Date / time** — `Sent [date] [time]` format + JST → Yes, assert date/time in user TZ (row R-Status). Cross-midnight / DST → N/A: timestamp only, no date gate.

**C. Concurrent / stale**
- Double-click Send → Yes (row I1).
- Re-send after partial → Yes (row I2, existing PX-31684 covers part).
- Two staff send at the same time → N/A: no shared capacity; each send is independent (PRD Out of scope: duplicate content detection).
- Participant removed from the AE while modal open → exploratory only (not defined).

**D. Permission & role**
- HQ → Yes. CM → Yes (basic send).
- No custom permission → action hidden → Yes.
- AE staff views Chatter tab → Yes.
- CM LBAC (other location participants) → **exploratory only** (PRD not defined).
- Cross-tenant → N/A: AE is org-scoped.
- Flag OFF → Yes (C2).

**E. State transition**
- Result states all / partial / total / re-send → Yes.
- AE status Cancelled / Completed → Yes, send works as normal (row E1).
- Allow Response = "Do Not Accept" → **no case** (Open item 12).

**F. Cross-surface** — SF → Learner App (student, parent) and Email → Yes. Email API down → covered by "Send error" (row F4). OWEA unverified on koyu-extuat → precondition gate.

**G. Downstream effects** — table below.

**H. Display** — table below. **H.1** — see end of section.

### G. Downstream Effects Inventory

| Primary Action | Downstream Effect | Surface | Verification (TC) |
|---|---|---|---|
| Send (all success) | Modal closes + success message | SF modal | PX-4938 (existing) |
| Send (all success) | `Sent [date] [time]` per participant | AE Event Participants | PX-31680 (existing) |
| Send (2nd send) | Status array appended, with `Reminded …` | AE Event Participants | **NEW R-Status** |
| Send | Not-selected participant Status not updated | AE Event Participants | **NEW R-Status** |
| Send | Chatter post on AE | AE Chatter | PX-31681 (existing, expected → PRD) |
| Send | In-app notification to student | Learner App | PX-31682 (existing) |
| Send | In-app to default parent only | Learner App (parents) | PX-31683 (existing) |
| Send to P&S | Student AND default parent both receive | Learner App | **NEW D1** |
| Send via Email | Email subject / body / do-not-reply note | Mailbox | **NEW D2** |
| Notification open | View More Details → respond (Accept / Decline) → response saved on AE | Learner App → SF | **NEW D3** |
| Notification open (parent 2 children) | Opens the notified child's AE | Learner App | **NEW D4** |
| Partial failure | Failed list + auto-select failed only | SF modal | PX-31684 (existing) |
| Partial failure | Chatter Failed line | AE Chatter | PX-31685 (existing, bug) |
| Partial (mixed channel) | Participant counted as sent; failed channel listed | SF modal + Status | **NEW F3** |
| Re-send failed only | Successful participants NOT sent twice | Learner App | **NEW I2** |
| Total failure | Alert, no Chatter, no Status | SF | PX-31686 (existing) |
| Double-click Send | Exactly one notification per recipient | Learner App + Chatter | **NEW I1** |
| Inverse action | N/A — notifications cannot be recalled (PRD BR-09) | — | — |

### H. Display & Ordering Inventory

| Screen / Component | Required Fields | Conditional Fields | Sort Rule | Text to Assert |
|---|---|---|---|---|
| Send modal | Title, Send Via (In-app user, Email), Recipients + subtext, Participants summary, Edit selection, Title*, Content*, Cancel, Send | Result message (partial / total) | — | "Send Notification"; "Based on Activity Event settings."; "[X] of [Y] participants selected · All locations · Edit selection" (pending Linh after video R1) |
| Select Participants modal | checkbox, Student Name, Phonetic Name, Grade, Email, Location, School; Location filter | Smart bar (filter active); header indeterminate | none defined | "All locations"; smart bar texts (EM PRD) |
| Partial failure message | Sent count, failed count, name (channel: reason), re-send hint | `· Failed only` | none defined | PRD §10 EN + JP |
| Chatter post | header, sent count, do-not-re-send, Recipients, Sent via, title, preview | Failed line (Y>0) | — | BR-05 template, Recipients in user language |
| Notification Status | `Sent [date] [time]` entries | `Reminded …` | send order | 送付済 (JP) |
| JP UI | all above in ja | — | — | PRD §10 strings |

Empty state: AE with 0 participants → exploratory (button state not defined).

### H.1 Spec–Figma mismatch

Figma node 8153-244563 is the **Event Master** flow (AE filter, "Based on Event Master settings.", personalized-token note). No AE-specific frames. AE differences exist only in the PRD.

| Component | Field | Spec (PRD AE) | Figma (EM) | Type | Action |
|---|---|---|---|---|---|
| Summary row | "selected" | "… participants selected" | "40 of 40 participants" + separate "selected" tag | 🟡 label | Linh decides with video R1 (Q4) |
| Recipients subtext | text | "Based on Activity Event settings." | "Based on Event Master settings." | expected (AE differs) | Use PRD AE |
| Summary row | filter text | "All locations" | "All activity events・All locations" | expected (AE has no AE filter) | Use PRD AE |

---

## 5. Structured Coverage Strategy

| ID | AC / BR | Summary | Logic Type | Technique | Risk | Depth |
|---|---|---|---|---|---|---|
| C1 | Config #1, #4 | Setting ON → AE shows new action; EM shows new button | Conditional | Decision Table | 🔴 Critical | Standard |
| C2 | Config #2 | Setting OFF → old US 49 action still sends (regression) | Conditional, Regression | Decision Table | 🟠 High | Standard |
| C3 | Config #3 | User without `Send_Notification_Activity_Event` → no action | Permission | Permission Matrix | 🟠 High | Standard |
| C4 | §5 | CM (center_level_edit_v2) can open and send | Permission | Permission Matrix | 🟠 High | Smoke |
| M1 | AC 01.1/01.4/02.2/02.3/01.15 | Modal display | Display | Component | 🟡 Medium | Standard (existing PX-31676) |
| M2 | AC 01.4 #7, #8 | Recipients = "Parent only" / "Parent & Student" | Conditional | Decision Table | 🟡 Medium | Standard |
| S1 | BR-01 #12, #13 | Staff and other-AE students not listed | Data integrity | Negative | 🟠 High | Standard |
| S2 | AC 02.5–02.8 | Location filter → Apply / Cancel / reopen; filtered-out stays selected | Conditional, State | Decision Table | 🟡 Medium | Standard |
| S3 | AC 02.9–02.11 | Smart bar + header checkbox on visible rows | Conditional | Decision Table | 🟡 Medium | Standard |
| V1 | BR-03 #26–29 | No channel / Title / Content / 0 participants → blocked; Content required | Validation | EP, Negative | 🟠 High | Standard (existing PX-31679, update expected) |
| D1 | AC 01.2 #33 | P&S → student + default parent receive; other parent not | Cross-system | Decision Table | 🔴 Critical | Deep |
| D2 | AC 01.3 #34 | Email subject / body / note; student + parent email | Cross-system | Component | 🟠 High | Standard |
| D3 | AC 01.9 #40 | View More Details → respond → response saved | Cross-system | E2E | 🟠 High | Standard |
| D4 | AC 01.9 + LT-112731 | Parent with 2 children → opens notified child's AE | Cross-system | Scenario | 🟠 High | Standard |
| D5 | LT-115679/116085 | Multi-line Content keeps line breaks (app + email) | Cross-system | Regression | 🟡 Medium | Standard |
| F1 | BR-11 #48 | No default parent | Conditional | Decision Table | 🟠 High | existing PX-31684 |
| F2 | BR-11 #49 | No email address | Conditional | Decision Table | 🟠 High | existing PX-31687 |
| F3 | BR-11 #50, #52 | No app account; In-app fails + Email ok → counted as sent | Conditional | Decision Table | 🔴 Critical | Deep |
| F4 | BR-11 #51 | Send error (API reject) | Conditional | Negative | 🟡 Medium | Smoke (env-dependent) |
| F5 | BR-10 #45 | Edit selection after partial failure → custom re-send set | State | State Transition | 🟡 Medium | Standard |
| I1 | BR-10 #36 | Double-click Send → one notification, one Chatter post | Data integrity | Idempotency | 🔴 Critical | Deep |
| I2 | BR-10 #44 | Re-send failed only → successful ones not re-notified | Data integrity | CRUD | 🔴 Critical | Deep |
| R-Status | BR-06 #37–39 | 2nd send appends array (+ Reminded); unselected not updated | Data integrity, Ordering | Scenario | 🟠 High | Standard |
| H1 | BR-05 #55, #56 | Chatter Failed line + localized Recipients | Display | Component | 🟠 High | existing PX-31681/31685 (bugs) |
| H2 | BR-05 #57, #58 | Sent via "In-app user and Email" + preview ~150 chars | Display | BVA (149/150/151 chars) | 🟡 Medium | Standard |
| H3 | AC 04.1 #53 | Chatter tab visible to AE staff on AE page (check each app: Manabie User has it, Manabie Order does not) | Permission | Permission Matrix | 🟡 Medium | Smoke |
| J1 | PRD §10 | JP UI: modal, summary, messages, reasons, Chatter | Display | Component | 🟠 High (EN in JP UI = urgent) | Standard |
| E1 | Linh 11/26 | Send from Cancelled and from Completed AE → works as Published (Status + Chatter + app) | State transition | State Transition | 🟡 Medium | Standard |
| X1 | not defined | CM LBAC, Allow Response "Do Not Accept", AE with 0 participants | — | Exploratory | — | Notes only, no Qase case |

---

## 6. High-Risk Areas

### 🔴 Critical
| Area | Reason | Approach |
|---|---|---|
| Setting ON on every tenant (C1) | Field default `false`; release says ON → if not set, the feature is invisible | Check setting value per org in precheck; C1 on each release org |
| Wrong recipients (D1, F3) | Notification to wrong / missing parent cannot be recalled | Decision table Send to × channel; verify in each Learner App account |
| Duplicate send (I1, I2) | Parents receive the same message twice | Count notifications per account + Chatter posts after double-click and re-send |

### 🟠 High
| Area | Reason | Approach |
|---|---|---|
| OFF fallback (C2) | Tenants that turn it OFF fall back to US 49 | Regression send from old action |
| Permission (C3, C4) | Action hidden / shown to wrong role | Permission matrix |
| Chatter content (H1) | Audit history wrong — 2 bugs open | Track bugs; re-verify |
| Learner App detail (D3, D4) | Past incident LT-112731 | Parent with 2 children |
| JP UI (J1) | Koyu users are JP | Full JP pass |

### 🟡 Medium
| Area | Reason | Approach |
|---|---|---|
| Selection modal (S2, S3) | Count mismatch → wrong set sent | Filter + Apply/Cancel scenarios |
| Preview / line breaks (H2, D5) | Display only | BVA + regression |

---

## 7. Coverage Gaps vs. Existing Test Cases

| Gap Area | Existing Test Case | Overlap | New Coverage Needed |
|---|---|---|---|
| Setting ON/OFF + EM button | — | none | ✅ C1, C2 |
| Permission / CM | — | none | ✅ C3, C4 |
| Modal display | PX-31676 | full | Update expected after Linh's video decision |
| Recipients Parent / P&S display | PX-31676 (Student only) | partial | ✅ M2 |
| Staff / other-AE excluded | PX-31677 (columns) | partial | ✅ S1 |
| Location filter, Apply/Cancel/reopen | PX-31677, PX-31678 | partial | ✅ S2 |
| Smart bar, header checkbox | — | none | ✅ S3 |
| Validation | PX-31679 | full | Update expected: Content required (blocked → can now pass) |
| P&S both receive | PX-31683 (Parent only) | partial | ✅ D1 |
| Email content | PX-31687 (no email only) | none | ✅ D2 (needs OWEA verified) |
| Respond after View More Details | PX-31682 (opens only) | partial | ✅ D3 |
| Parent with 2 children | — | none | ✅ D4 |
| Line breaks | — | none | ✅ D5 |
| No app account / mixed channel | — | none | ✅ F3 |
| Send error | — | none | ✅ F4 |
| Edit selection after partial | PX-31684 | partial | ✅ F5 |
| Double-click idempotency | — | none | ✅ I1 |
| Re-send not duplicated | PX-31686 (total fail) | partial | ✅ I2 |
| Status array / unselected | PX-31680 | partial | ✅ R-Status |
| Chatter Failed line + Recipients | PX-31681, PX-31685 | full | Expected = PRD; link 2 new bugs |
| Sent via both + preview | PX-31681 | partial | ✅ H2 |
| Chatter tab visibility | — | none | ✅ H3 |
| JP UI | — | none | ✅ J1 |
| AE Cancelled / Completed | — | none | ✅ E1 |
| LBAC, Do Not Accept | — | — | Exploratory only (X1) |

PX mapping assumed from run 3908 order: 31676–31679 = cases 1–4, PX-4938 = case 5, 31680–31687 = cases 6–13.

---

## 8. Suggested Test Suite Structure

```
epics/event/LT-111985-ae-send-notification/test-cases/
├── 01-ae-send-notification.md   → existing 13 (update PX-31679 expected; PX-31676 after video decision)
├── 02-config-permission.md      → C1, C2, C3, C4, H3            (5)
├── 03-participants-selection.md → M2, S1, S2, S3                (4)
├── 04-delivery-learner-email.md → D1, D2, D3, D4, D5            (5)
├── 05-failure-resend.md         → F3, F4, F5, I1, I2, R-Status, E1  (7)
└── 06-chatter-jp.md             → H2, J1                        (2)
```

About **23 new cases** + 2 updates. X1 = exploratory notes in the run, no Qase case.
