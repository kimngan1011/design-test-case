# LT-108373 — Test coverage

| Flow (Figma 13374-31656) | EN | JA | Negative | Parent | Staging 2026-11-16 |
|---|---|---|---|---|---|
| Lesson booking → Reservation Confirmed + notice | TC1 | TC2 | TC3 (failed reservation → no notice) | – | TC1 PASS |
| Event booking → Reservation Confirmed + notice | TC4 | – | – | – | TC4 FAIL (no bug yet) |
| Submit Attendance – Lesson → 2-line snackbar | TC5 | TC6 | – | TC9 | TC5 PASS |
| Submit Attendance – Event → 2-line snackbar | TC7 | – | – | – | TC7 PASS |
| Response shows later in Calendar + SF | TC8 | – | – | – | not run |

Out of scope until PO answers spec Q2: cancel reservation, multi-event response.
Qase: TC1–4 = PX-32734..32737 (suite 3957), TC5/6/8/9 = PX-32738..32741 (suite 3958), TC7 = PX-32742 (suite 3959).
Preprod run: LT-115950 (due 2026-11-27).
