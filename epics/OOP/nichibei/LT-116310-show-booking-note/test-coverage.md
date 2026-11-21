# LT-116310 test coverage

| Requirement | Qase case | Verification |
| --- | --- | --- |
| BO displays booking note for the correct student, with blank Attendance Response | PX-21098, PX-32278 | Note remains visible in BO Collect Attendance / lesson details |
| BO shows note and subsequent attendance response independently | PX-32279 | Both values are visible and unchanged |
| Student App Attendance Response displays booking note | PX-32280 | Note visible before any response is submitted |
| Student App retains note after attendance response | PX-32281 | Both values remain visible after submission |
| Empty and per-student isolation | PX-32282 | Empty note does not inherit another student's value |

BO exact placement and display copy are not specified in LT-116310. The Lesson Report detail blank Attendance Status behavior in PBT-4259 is tracked separately.
