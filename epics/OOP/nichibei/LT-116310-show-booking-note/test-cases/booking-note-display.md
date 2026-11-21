# Booking Note display — LT-116310

Qase suite: [Nichibei] Booking Note Display – BO and Student App (PX suite 3936). These cases cover the dedicated Student Session Booking Note value introduced by PBT-3846.

## PX-32278 — BO: booked student session

**Preconditions:** Student A booked Published Lesson A with Booking Note `Please arrange front row seat`; Attendance Response is blank. Staff can view the lesson in BO.

1. Open Lesson A details or attendance response view in BO. Student A's session is shown.
2. Inspect Student A's Booking Note. `Please arrange front row seat` is visible even though Attendance Response is blank.

## PX-32279 — BO: subsequent attendance response

**Preconditions:** Student A's Booking Note is `Please arrange front row seat`; a later Attendance Response is `Will arrive 10 minutes late`.

1. Open Student A's lesson or attendance details in BO.
2. Verify Booking Note shows `Please arrange front row seat` and Attendance Response shows `Will arrive 10 minutes late`. Neither value replaces the other.

## PX-32280 — Student App: note before attendance response

**Preconditions:** Student A booked Lesson A with Booking Note `Please arrange front row seat`; Attendance Response is blank.

1. Open Lesson A in the Student App as Student A.
2. Inspect the Attendance Response section. Booking Note `Please arrange front row seat` is visible.

## PX-32281 — Student App: note after attendance response

**Preconditions:** Student A booked Lesson A with Booking Note `Please arrange front row seat` and may submit Attendance Response.

1. Submit Attendance Response with remark `Will arrive 10 minutes late`.
2. Reopen Lesson A's Attendance Response section. Booking Note remains `Please arrange front row seat`; the submitted response is also shown.

## PX-32282 — Empty note and student isolation

**Preconditions:** Student A and Student B have sessions for Lesson A. A has Booking Note `Please arrange front row seat`; B has no Booking Note.

1. Inspect both students in BO. A's note is visible; B has no Booking Note value.
2. Open Lesson A Attendance Response as Student B. A's note is not shown.

The existing BO Collect Attendance case PX-21098 was also updated to read the dedicated Booking Note field and linked to LT-116310.
