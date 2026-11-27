# LT-115927 (Preprod round, LT-114315) — time log

Times in ICT (UTC+7). Source: Claude Code session log timestamps.

| # | Event | Start | End | Duration | Note |
|---|---|---|---|---|---|
| 1 | Prep: read ticket, check Qase/Jira/org state, propose plan | 2026-11-19 01:34:16 | 01:36:14 | 1m58s | plan + 3 questions sent |
| 2 | Waiting for Linh's decision | 01:36:14 | 01:40:20 | 4m06s | answers: import OK; Toggle OFF → tell Linh which flag; Riso cases in same run, executed on riso-extuat; core list OK |
| 3 | Import 20 cases to Qase (PX-32216..32235, suite 3922) + verify + CSV IDs; create run 3932 (49 cases, plan 389); link LT-115927 | 01:40:20 | 01:43:58 | 3m38s | ticket status not changed (no "In Progress" transition) |
| 4 | Waiting: Linh reads run summary + replies | 01:44:16 | 02:22:32 | 38m16s | reply "giờ đọc" = she was reading |
| 5 | Clarify question ("đọc gì?") → Linh reply | 02:22:38 | 02:26:56 | 4m18s | link cases to epic; 13261 removed; start execution OK |
| 6 | Link 20 cases to epic; set up scripts + find test data on eeanet-extuat; execute PX-32216 (Pass), PX-32217 (Fail) | 02:26:56 | 02:36:20 | 9m24s | not posted to Qase yet; bug question sent to Linh |
| 7 | Waiting: Linh decides bug handling | 02:36:33 | 02:46:11 | 9m38s | reopen LT-115895 + comment preprod result, tag Loi |
| 8 | Reopen LT-115895 (→ New), upload 2 videos, comment 223277 tagging Loi; post PX-32216 Passed / PX-32217 Failed to run 3932 | 02:46:11 | 02:48:02 | 1m51s | |
| 9 | Waiting: Linh reads summary, asks to confirm step "Mở lại bug, comment, post Qase" | 02:48:10 | 02:53:45 | 5m35s | re-verified on Jira + Qase |
| 10 | Waiting: Linh replies "chạy những case còn lại đi" (overnight) | 02:54:08 | 08:02:06 | 5h07m58s | |
| 11 | Exec PX-32218..32233 (16 cases) + LT-115895 vs Loi check → waiting: Linh replies "EEA k cho edit lesson trên BO" | 11-19 09:46:47 | 11:15:11 | 1h28m24s | wait only |
| 12 | Waiting: Linh asks "run này xong chưa?" (overnight) | 11-19 11:18:47 | 11-20 07:19:41 | 20h00m54s | |
| 13 | Waiting: Linh turns OFF Auto_Generate_Lesson_Name__c on eeanet-extuat | 11-20 07:20:28 | 07:34:06 | 13m38s | + answers: core run, 32224/32229 video first, 32221 create CM OK, 32231 check flag |
| 14 | Exec PX-32234 (Pass) + 32231 code check + core 1013/11394/1017/17147/1207 (Pass), 21262 rerun | 11-20 07:34:06 | ~12:19 | ~4h45m | + PX-32221 Pass (74-char CM); Riso blocked (ChangePassword); end ≈ context compaction 05:19 UTC, reply time not in log |
| 15 | Waiting: Linh replies "32231 update case này đi" (no answer yet on Riso login) | ~11-20 12:19 | 13:43:39 | ~1h24m | approx start |
| 16 | Update PX-32231 in Qase + local md/csv | 13:43:39 | ~13:46 | ~3m | |
| 17 | 32224 evidence check: PBT-4208 First Student rule + Student Session query | after Linh msg | | | no bug created — PRD allows ascending Id fallback |
| 18 | 32229 evidence (PBT-4208 Out of Scope) + field history check + create bug LT-116376 + video 122749 | ~13:45 | 13:48 | ~3m | |
| 19 | Update create-bug skill (Source section) + LT-116376 description; Qase 32229 bug link; comment 223525 on LT-115927 | ~13:50 | ~14:00 | ~10m | |
| 20 | First Student: write PX-32272..32275 + fix 32224, import suite 3924, execute on eeanet-extuat (32272/74/75 Fail, 32273 Blocked) + Lesson Schedule "-" check | ~14:00 | ~14:25 | ~25m | run 3932 = 18P/8F/3B/24U |
| 21 | Remove/re-add check + code search schedule '-' UI impact + Extend on '-' schedule + PX-32273 data (LA a1zBI000002ANGjYAO) & run + PX-32277 add/pass + brain/skill updates | ~14:30 | ~15:50 | ~1h20m | run 3932 = 19P/9F/2B/24U |
