# Manual execution — Run 3923 (LT-115976 Aver Homework Scope with text Homework range) — aver-uat

- Date: 2026-11-17 (night, Linh out of office). Executed by Claude, results NOT posted to Qase yet (waiting for Linh's review).
- Org: aver-uat, lesson report page `lessonreport/?lessonId=a16fc000002huPFAAY` (dev report "LONG-R-Oct", Draft, lesson 2026-11-18 12:10, next lesson 2026-11-25).
- Deviation from agreed rule "own R3923 data only": the CM user has no own Lesson Allocation and the admin token is expired, so own lessons could not be created. All checks were done inside the Add Homework dialog with textbook `R3923-…`, then **dialog Cancel + report Cancel**. Verified after the run: 0 `R3923` items on the report, status still Draft.
- Fix deployed: yes (text-only rows give a blank Scope, not `0 - 0`).
- Evidence: scratchpad `r3923/out/PX-<id>.webm` (HQ video with captions), `PX-<id>-s<step>.png`, `results.json`.

## Result per case

| Qase | Case | Proposed result | Actual |
|---|---|---|---|
| PX-31894 | All rows are text → Scope blank | Passed | 過去問/適宜/津田塾 総合政策/復習 → Scope empty |
| PX-31895 | Text mixed with number rows | Passed | `10 - 20` |
| PX-31896 | No range → Scope blank, tab shows -- | Passed | dialog Scope empty; homework tab Scope `--` |
| PX-31897 | p304-306 | Passed | `306 - 306`, then `306 - 320` |
| PX-31898 | Full-width digits | Passed | rows shown `12-26`, `27-41`; Scope `12 - 41` |
| PX-31899 | No whole-number part | Passed | Scope empty |
| PX-31900 | Spaces and open-ended | Passed | `5 - 30` |
| PX-31901 | Largest page in a middle row | Passed | `333 - 3333` |
| PX-31902 | Reversed range | Passed | `12 - 26`, then `1 - 120` |
| PX-31903 | Next lesson date row ignored | Passed | `1 - 8`, row 7 = 500 → still `1 - 8` |
| PX-31904 | Numbers only (4/2 pattern) | Passed | `1 - 12` |
| PX-31905 | Edit rows 1–6 vs row 7 | Passed | `1 - 8` → `1 - 20` → row 7 = 900 → `1 - 20` |
| PX-31909 | Scope typed by hand then row edited (Q3 answered: follow current improvement) | Passed (update case expected) | `手動入力` → row 1 `5-10` → `5 - 10`; row 1 `過去問` → empty |
| PX-31907 | Separators 〜 ~ － ー – (Q1) | Actual only — ask PM | Scope empty |
| PX-32133 | ～ and ‐ (Q1) — not in run yet | Actual only — ask PM | `12～26` → empty; `1‐100` → empty |
| PX-32134 | Chapter-page — not in run yet | Actual only — ask PM | `3-31~3-34` → `3 - 34`; `C4-1ー4-2` → `2 - 2`; `7-17~21` → `7 - 7` |
| PX-32135 | Text-prefixed — not in run yet | Actual only — ask PM | `テーマ31–35`, `セクション6〜8`, `テーマ31–47 復習` → all empty |
| PX-32136 | Decimal / time — not in run yet | Actual only — ask PM | `7～9.5` → empty; `7-9.5` → `7 - 7`; `18:45～22:00` → empty |
| PX-31908 | Start Page blank + Interval 10 (Q2) | Step 2 actual only; step 3 Passed | rows `0-9 … 50-59`, Scope `0 - 59`; `abc` → "Only accept number", dialog Save blocked |
| PX-5695 | Go forward 4 / back 2 | Passed | `1-3, 4-6, 7-9, 10-12, 1-12, 1-12`, last row blank, `1 - 12` |
| PX-5696 | Go forward 2 / back 1 | Passed | `1-3, 4-6, 1-6, 7-9, 10-12, 7-12`, `1 - 12` |
| PX-5697 | Go forward without back | Passed | `1-3 … 16-18`, `1 - 18` |
| PX-5698 | Custom forward 3 / back 2 | Passed | `1-3, 4-6, 7-9, 1-9, 1-9, 10-12`, `1 - 12` |
| PX-5699 | Edit Start/Interval after generating | **Case outdated → update, then Passed** (known + accepted, Linh 2026-11-18) | Start 1→10, Interval 3→5: rows and Scope unchanged (`1-3 … 16-18`, `1 - 18`). Rows update only after clicking a Go forward option again |
| PX-19297 | Edit Start/Interval recalculates (LT-70756) | **Case outdated → update, then Passed** (known + accepted) | Start 10→20, Interval 5→3: rows stay `10-14 … 35-39` |
| PX-5700 | Change Go forward option | Passed | without back `1 - 18` → 4/2 `1 - 12` |
| PX-5702 | Clear | Passed | Start/Interval/option, rows and Scope cleared |
| PX-5704 | Edit one generated row | Passed (+ finding) | row 2 = 50 → rows 3–6 continue `51-53 … 60-62`. Extra: then row 1 = `100-110` → **all rows regenerated, row 2 "50" typed by hand is overwritten** (`111-113`) |
| PX-5741 (= PX-2349, PX-5690) | Skip Start/Interval + Go forward | Passed | rows and Scope blank |
| PX-5743 | Start 5, Interval 0 | Passed | error "The number is too low." under Interval; rows blank |
| PX-5598 | Interval 0 → generated | **Case outdated** (conflicts with PX-5743) | same as 5743: error "The number is too low.", rows blank |
| PX-5596 | Custom X/Y without selecting custom | Partly run — Blocked (needs save) | Start 1, Interval 3, no option → rows blank; save/edit part needs a real save |
| PX-5789 | Full-width symbols in Start Page | Passed | ＠＃％ → "Only accept number" |
| PX-19294 | Full-width number in Start Page | Passed | `１０` → `10`; Interval `5` accepted |
| PX-19298 | Scope editable after auto-calculation | Passed | Scope `10 - 39` → edited `p.10-20 (skip p.15)`, kept on homework tab after dialog Save |
| PX-19293 | Start 1 / Interval 3 per date + Skip | Passed (+ finding) | X on row 2 → row 2 blank, data moves down (`1-3, –, 4-6 … 13-15`). Extra: **Scope stays `1 - 18`** although the largest page is now 15 |
| PX-31906 | Lesson just after midnight JST | Blocked | needs own lesson at 00:30 JST (no own Lesson Allocation, admin token expired) |
| PX-31910 … PX-31918, PX-32137 | Saved outputs (DB value, report reload, PDF, next report, history, Learner App, TC-34) | Blocked | need a real save on own data + admin to read `Aver_Homework__c` |
| PX-19284 | Previous HW section layout | Blocked | Previous Week's Homework on the report is "Empty" — no data |
| PX-19321 | Learner App report tab | Blocked | needs learner login + saved data |
| PX-13261 | Event data migration (pulled in from plan) | Not run | to be removed from the run |

## Findings (not posted, no Jira created)

1. ~~Editing Start Page / Interval after generating does not recalculate the rows~~ — **known and accepted by the team (Linh, 2026-11-18): rows recalculate only after a Go forward option is selected again. Not a bug; update PX-5699 / PX-19297.** (PX-5699, PX-19297). LT-70756 (Done, verified by PM 2025-02-28) expected "Homework range is updated based on Start/Interval page". Now rows and Scope stay old until a Go forward option is clicked again. No existing Jira found. Unknown whether caused by LT-115976 — check on prod or ask Bao.
2. **Scope is not recalculated after Skip (X)** (PX-19293): `1 - 18` stays while rows end at 15. Against LT-115976 rule "Scope = min – max of all kept numbers".
3. **A row typed by hand is overwritten when another row is edited with settings on** (PX-5704 extra step): row 2 typed `50`, then row 1 = `100-110` → row 2 becomes `111-113`. Linh's Q6 answer: a typed row is not overwritten.
4. **PX-5598 outdated**: Interval 0 is rejected ("The number is too low."), same as PX-5743.
5. Q1 actuals for PM (separators and prod shapes): see PX-31907, 32133–32136 rows above.

## Round 2 — 2026-11-18, own data (CM user, no admin needed)

Data created (all `R3923-`): student Contact 003fc00000NGimKAAT; Lesson Allocation a0tfc000007BLTLAA4; schedules a14fc00000BeiNNAAZ (R3923-Scope), a14fc00000BehBFAAZ (R3923-Midnight); lessons a16fc00000379cjAAA (11/18 12:10), a16fc00000379eLAAQ (11/25), a16fc00000379fxAAA (12/02), a16fc00000379hZAAQ (11/19 00:30), a16fc00000379jBAAQ (11/26 00:30); student sessions a25fc000000TNR3AAO, a25fc000000TNSfAAO, a25fc000000TNUHAA4, a25fc000000TNVtAAO, a25fc000000TNXVAA4. Aver reports created by "Add" on 11/18, 11/25 and 11/19 00:30 lessons. Not deleted.

| Qase | Case | Proposed result | Actual |
|---|---|---|---|
| PX-31911 | Report view after save + reload | Passed | dialog `10 - 20` → after reload `10 - 20` |
| PX-31910 | Saved homework text → numbers → text | Passed | `--` → `30 - 45` → `--` |
| PX-31912 | Typed rows saved as typed | Passed | rows 過去問 / p304-306 / 適宜 / 10-12 / 復習 kept; Start/Interval blank; Scope `10 - 306` |
| PX-31913 | One typed row edited – others unchanged | **Failed — bug** | row 4 → `13-15`: row 5 `復習` is **cleared**. Repro (videos PX-repro13 / PX-repro13b): Start/Interval blank, editing a row clears **every row after it** (text or number) inside the dialog |
| PX-31906 | Lesson 00:30 JST | Passed | rows 11/20 … 11/26; row 11/26 = 500 excluded; Scope `1 - 5` |
| PX-31916 | Next lesson report – Previous Week's Homework | Passed | TC14 `10 - 20`, TC03 `--` |
| PX-31917 | Homework History | Passed | TC14 Scope `10 - 20`; TC01 Scope `--` (no `0 - 0`) |
| PX-31914 / 31915 | PDF Teacher / Student | Passed | Lesson R3923 11/18 Published → report Submit → both PDFs: TC14 `10 - 20`, TC03/TC01/TC13 `--`, no `0 - 0` (out/PDF-Teacher.pdf, PDF-Student.pdf). Lesson a16fc00000379cjAAA now Published, report Submitted |
| PX-31918, PX-19321 | Learner App | Blocked | new student has no Learner App login |


**Totals 2026-11-18 (run 3923 = 51 cases):** 39 Passed (incl. 5699/19297/5598 after case update), 1 Failed (31913), 6 actual-only for PM (31907, 32133–32136, 31908), 5 Blocked (5596 save part, 32137, 31918, 19321, 19284). Nothing posted to Qase yet.

## Round 3 — 2026-11-18 (Learner App, org aver-sandbox, student 26002802 = R3923-Student)

- PX-32137 Passed (case step 3 updated: manual Scope kept until a row changes). PX-5596 Passed (case updated: values kept after save/edit). PX-19284 Passed.
- PX-31918 Passed: 11/18 report Submitted → PIC Confirmation "R3923 QA" → Published; Learner Report tab TC14 `10 - 20`, TC01/TC03 `--`.
- PX-19321 (not posted): 11/25 report filled (Input Result TC14 2/3, test 8/10; report texts; BT Today + Next Time), lesson Published, report Published. Steps 1–4 OK (ratio 67% red; Comment 1 hidden). Step 5: "Next Time" shows an empty **Score** label — case expects no Score. Waiting for Linh.
- Lesson a16fc00000379eLAAQ now Published, report Published. Contact 003fc00000NGjtaAAD (username 26002801, same name) exists — origin unknown.

## Round 4 — 2026-11-18 (dev fixes)

- Bao fixed: Skip X recalculates Scope (PX-19293 retest Passed); editing a row without settings keeps other rows (PX-31913 retest Passed; regression 5704/31903/31905 OK).
- Separators 〜 ~ － ー – ～ ‐ now treated like `-`: PX-31907, 32133–32136 Passed (expected filled). PM accepted item 2; follow-up question on teacher intent (C4-1ー4-2 → `1 - 4`, テーマ31–35 → `35 - 35`…) and Start Page blank sent to Linh's DM.
- PX-31908 Untested (waiting PM on Start Page blank). PX-19321 Failed → bug LT-116189 (Learner App Next Time empty Score row).
- New case PX-32167 (BT copied Today's result Score empty) — verified Pass, waiting to be added to run.
- **Run 3923: 49 passed, 1 failed, 1 untested.**
