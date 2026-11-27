# LT-111985 – Bug drafts (NOT created yet)

Proposal: 2 tickets.
- Ticket A: Chatter post (Bug 1 + Bug 2). Same post, same PRD rule (BR-05), same code (Chatter post builder).
- Ticket B: Send Notification modal text (Bug 3). Different screen and component.

Environment (customfield_10073): waiting for Linh's answer. Bugs found on koyu-extuat (Koyu External UAT) and still present in develop 5579f587b3.

---

## Ticket A

**Summary:** `[ERPv2] [Activity Event] Chatter post after Send Notification has no Failed line and wrong Recipients text on Activity Event record page`

- **Precondition:**
  - Lesson Custom Settings › Enable Send Participant Notification = ON.
  - Activity Event (AE) with 2 student participants:
    - Student 1 has a default parent and an app account.
    - Student 2 has NO default parent.
  - User: HQ staff (PSG with Custom Permission `Send_Notification_Activity_Event`).
- **Reproduce Steps:**
  1. Open the AE record page › Event Participants ▾ › Send Notifications.
  2. Send via = In-app user, keep all participants selected, enter Title + Content, click Send.
  3. The modal shows "Sent to 1 participant(s). Failed for 1: In-app user · No default parent".
  4. Open the Chatter tab of the AE.
- **Actual Results:**

| | Bug 1 – Failed line missing | Bug 2 – Recipients text wrong |
|---|---|---|
| Where | Chatter post body | "Recipients" (送信対象) line of the Chatter post |
| Test data | AE `QAT_LT111985_AE_PS` (Send to = Parent & Student) and `QAT_LT111985_AE_P` (Parent only); 1 sent, 1 failed | Same AEs |
| Actual | Post only says **"1 名の参加者にお知らせを送信しました。このリマインダーを再送信しないでください。"**. There is no line about the failed participant. | Parent & Student AE: **"送信対象: Parent & Student"** (not translated, no "default parent"). Parent only AE: **"送信対象: 保護者"** (no "default parent"). |
| Expected (PRD BR-05) | When Y > 0, the post has the line **"Failed: [Y] participant(s) — [Student name] ([channel]: [reason])"**. Here: "Failed: 1 participant(s) — linh student 02 (In-app user: No default parent)". | Recipients = **"Parent (default parent)"** / **"Student"** / **"Parent (default parent) and Student"**, in the user's language. |
| Evidence | `BUG-chatter-PS-failed-line-and-recipients.webm` / `.png` | `BUG-chatter-PS-…webm` + `BUG-chatter-P-failed-line-and-recipients.webm` / `.png` |

- **Expected Results:**
  - See the Expected row in the table above (PRD 2587918626 BR-05 / AC 04.3).
- **Notes:**
  - Found on koyu-extuat 2026-11-16, re-checked 2026-11-26. Still in develop 5579f587b3 (Chatter template has no Failed line; `EventMasterHandler.buildRecipients` has no mapping for "Parent & Student").
  - Happens for every Send to value with ≥1 failed participant (Bug 1) and for Parent / Parent & Student (Bug 2).
  - Side note: the post calls the message "リマインダー" (reminder), but this is a notification, not a reminder.

---

## Ticket B

**Summary:** `[ERPv2] [Activity Event] Title, Recipients subtext and participant summary differ from PRD on Send Notification modal`

- **Precondition:**
  - Enable Send Participant Notification = ON.
  - AE with 2 student participants.
  - User: HQ staff with Custom Permission `Send_Notification_Activity_Event`.
- **Reproduce Steps:**
  1. Open the AE record page › Event Participants ▾ › Send Notifications.
  2. Look at the modal title, the Recipients section, and the Participants summary row.
- **Actual Results:**

| | Modal title | Recipients subtext | Participants summary |
|---|---|---|---|
| Actual | **"Send Notifications"** (plural) | Empty (no text under Recipients) | **"2 of 2 participants · All locations · Edit selection"** |
| Expected (PRD) | **"Send Notification"** / お知らせ送信 (AC 01.1) | **"Based on Activity Event settings."** / アクティビティイベントの設定に基づく (AC 01.4) | **"2 of 2 participants selected · All locations · Edit selection"** (AC 02.3) |
| Evidence | `per-case/PX-31676-modal-display.webm`, `r1-open.png` | same | same |

- **Expected Results:**
  - See the Expected row in the table above.
- **Notes:**
  - Found on koyu-extuat 2026-11-16 (Qase PX-31676 failed in run 3908).
  - Text only, no impact on sending.

---

## If Linh still wants ONE ticket

**Summary:** `[ERPv2] [Activity Event] Send Notification texts differ from PRD on Send Notification modal and Chatter post`

Table with 5 columns: Failed line | Recipients line | Modal title | Recipients subtext | Summary row.
Downside: when the dev fixes only some of them, the ticket cannot be closed, and verify/release note is unclear.
