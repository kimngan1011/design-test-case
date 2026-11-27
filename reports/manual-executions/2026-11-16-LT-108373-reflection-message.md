# LT-108373 — Show message for delaying update reflection in Learner app — AC execution (staging)

- Date: 2026-11-16 · Learner Web staging (v2.2.20261112093012) · org sf-manabie-dev · student 26000036 (E2E - Kim Ngan Student)
- Evidence: qa-evidence/LT-108373/

| Flow (Figma 13374-31656) | Result |
|---|---|
| Event booking → "Reservation Confirmed!" page + "It may take a few minutes to be reflected in My Reservations." | ❌ **FAIL** — reservation of QAT_LT111446_AE1 succeeded but only a one-line snackbar "You have reserved event successfully"; no confirmation page, no reflection notice (code: manabie_event not changed) |
| Lesson booking → confirmation page + notice | ✅ PASS — [Demo LT-108374] Lesson 03 booked (route #/lessonBookingListScreen, Subject filter required): "Reservation Confirmed" + "It may take a few minutes to be reflected in My Reservations." (Lesson_Booking__c turned ON by Linh) |
| Submit Attendance – Lesson → 2-line snackbar | ✅ PASS — QA REG Individual W2, Late: "Attendance was submitted successfully" + "It may take a few minutes to be reflected in the calendar." |
| Submit Attendance – Event → 2-line snackbar | ✅ PASS — [Demo LT-108375] Event 01: same 2-line snackbar |
| JA language / Parent account | Not yet run |

Side notes: Cancelled event ([Demo LT-111458] Cancelled Reserved Nov 22) is listed in Submit Attendance › Events; Events tab shows dates 2026-11-16 vs Lessons 2026/11/16.

Data note: EM QAT_LT111446_EM (dev-staging a14f600000CdiThAAJ) got Booking_Link_Expiration_Date 2026-12-31 + Reservation_Deadline_Hours 2 + Cancellation_Deadline_Hours 4 (needed for booking); student 26000036 now has a reservation on QAT_LT111446_AE1_Pub_1127_C1.
