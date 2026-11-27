---
ticket: LT-107663
title: "[koyu2] Core | Allow adding staff without SF user to Event"
qa_ticket: LT-112369
stories: [LT-107668, LT-107667]
fix_version: v2026.11.30
status: Ready for Internal UAT
qa: Linh
analysis_date: 2026-11-09 (resumed 2026-11-19)
---

# LT-107663 — Event Staff without Salesforce user

## Sources
- Jira epic LT-107663 (description + release note), PBT-3072.
- Slack manabiebiz C0BNPCH3605 thread 1793348220.424959 (Bao, 2026-10-30): staff not shown on Nozomi intUAT was because it had **no Affiliation**, not the non-user logic. Eligibility conditions confirmed (below).
- PS confirmation thread manabie.slack.com C089FBYDND7 — not readable from this Slack app.
- Code: erp-salesforce develop (EventStaffHandler.getStaffByFilter, EventHandler create/unassign EventRelation, LessonUtils.resolveEmailableRecipients).

## Before vs After
| | Before | After |
|---|---|---|
| Add Master Staff / Assign To Event list | Only staff with an ACTIVE Salesforce user | Salesforce user not required |
| Assign staff to Activity Event | Contact + User invitee added to standard Event | Non-user / inactive user: Contact invitee only, no User invitee |

## Eligibility to appear in Add Master Staff / Assign To Event popups (Bao, Slack 2026-10-30)
1. Contact Record Type = Staff
2. Working Status = Available
3. At least 1 Affiliation
4. The user opening the popup can see the Contact
5. Salesforce user NOT required

## User stories / AC
- **US 01** Add staff without SF user to Master Staff and Activity Event
  - AC 01.1 Non-user staff listed in Add Master Staff popup and can be added
  - AC 01.2 Non-user master staff listed in Assign To Event popup and can be assigned
  - AC 01.3 Eligibility rules above
- **US 02** Skip standard Salesforce Event assignment for non-Salesforce users
  - AC 02.1 Assign non-user staff → no error, no User invitee
  - AC 02.2 Staff with active SF user → unchanged (event on their SF calendar)
  - AC 02.3 Unassign non-user staff → no error (LT-107667)

Business rules: see `temp/_stale-LT-107663/business_rules.json` (BR-01..BR-23).

## Open questions
- Q1: Inactive SF user — treated exactly like non-user (listed + no User invitee)? Code says yes; not in ticket text.
- Q2: Send notification to event staff — non-user staff gets email at Contact Email (LT-102390 logic). Confirm expected.
- Q3: Event Staff CSV import with non-user staff — expected to work; not stated.
- Q4: Release note says "contact the person in charge to use" but internal note says "No config" — is there a setting/flag?
