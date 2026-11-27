# Manual Case Execution Rules

Rules for executing Qase cases by hand (or by script with video) on any org: staging, preprod, extuat, or a customer UAT.

## 1. Precondition gate — check EVERY line, before step 1

Before running a case, read the case's **Preconditions** field line by line and check each line on the target org. Do not skip any line.

1. **Copy every line** of the precondition into a checklist. Do not summarise or merge lines.
2. **Check each line on the right surface**, with evidence:
   | Line type | How to verify |
   |---|---|
   | Feature config / flag (e.g. `lesson.dynamic_teaching_medium_sf.is_enabled`) | Ask the user or admin for the current value. If you cannot read it, ask. Check it where the config is applied: a BO config is read on BO, never inferred from SF UI. |
   | Org setting / picklist / validation rule | SOQL or Tooling query, or the Setup page |
   | User permission (Create/Update/Delete Lesson, tab access) | Try it with the test user (login-as) and note the menu or button you used |
   | Test data (lesson status, date, student assigned, LA, location) | SOQL on the exact record Id |
   | Accounts (Learner App student/parent, BO login) | Log in |
3. **Record the checklist** at the top of the Qase result comment: `✅ <line> — <evidence>` for each line.
4. **Any line is ❌ or unknown:**
   - Do NOT run the steps and do NOT post Passed or Failed.
   - Post **Blocked**, or leave the case Untested, and name the precondition line that is not met.
   - Ask the user to fix the setup, or to confirm the line.
5. **Re-check before every case and after every pause.** Configs, picklists and permissions can change mid-run: the user toggles them, or a deploy resets them. A check done on an earlier day does not count.

## 2. Before reporting a failure

- Re-read the preconditions and confirm that every line still holds at the time of the failure.
- If a config or setting was OFF or unknown, the result is **Blocked**, not Failed. Do not raise a bug or ask dev to investigate yet.
- Only after the gate passes: search Jira for an existing bug, then report.

## 3. Data safety

- Create only your own data (run-specific prefix, e.g. `R<runId>-`). Never edit existing or customer records.
- Before Edit/Save, confirm the opened record is your own (unique text + Id guard).
- Ask before every admin write: settings, config, status, user settings.

## Why

Run 3916 (2026-11-19): Learner App cases PX-31195..31199 have the precondition "`lesson.dynamic_teaching_medium_sf.is_enabled` is ON". They were executed while the config was OFF on eeanet extuat, and 4 cases were posted as Failed. A dev was asked to investigate, and a ticket time log reported them as bugs. The steps were valid, but the precondition was never checked.
