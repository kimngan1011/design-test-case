---
ticket_id: LT-114315
ticket_url: https://manabie.atlassian.net/browse/LT-114315
title: "EEA | Core | Auto-generate Lesson Name"
module: scheduling
bucket: OOP/eea
status: Ready for QA
internal_uat_date: 2026-11-16
production_release_date: 2026-11-30
last_updated: 2026-11-15
---

# LT-114315: EEA | Core | Auto-generate Lesson Name

## Summary

PRD = **PBT-4208** (supersedes the LT-114315 text). For EEA, on the first save of a lesson created via UI, if Lesson Name is blank it is set to the Course Master name: Group → Lesson > Location Course > Course Master; Individual → first student's Lesson Allocation > Location Course > Course Master; fallback `-` without error. Manual names are kept; no regeneration on any update. Toggle `Lesson_Custom_Settings__c.Auto_Generate_Lesson_Name__c` (shared with Riso).

QA ticket LT-114792. Dev tasks LT-114762 (Group) / LT-114763 (Individual) — both **Done** in Jira.

Full impact analysis (conflicting / regression Qase cases, Riso differences, 7 open questions): `impact-existing-tc.md` in this folder.

## Status of the build (checked 2026-11-15)

- No PR / commit / branch for LT-114762, LT-114763 or LT-114315 in any manabie-com repo (gh search) — same as 2026-11-11.
- No unmanaged Apex class on dev-staging references the toggle (managed MANAERP bodies are hidden). dev-staging got a full deploy 2026-11-15 05:58 UTC.
- → Where the EEA code lives and which org to test on is still unknown. Ask dev Pham Van Loi before the UAT.

## Clarification Questions (added to impact-existing-tc.md §3)

8. **Where is the code and which org has it?** Jira dev tasks are Done but no PR exists. Is it in the EEA org only (OOP class / Flow)? Which sandbox should QA use?
9. **Whitespace-only Lesson Name** (e.g. `"   "`) — treated as blank (auto-generated) or kept?

## Test cases

`test-cases/01-group-lesson-name` (6), `02-individual-lesson-name` (6), `03-after-create-and-regression` (8) — 20 cases, local draft, not in Qase.
