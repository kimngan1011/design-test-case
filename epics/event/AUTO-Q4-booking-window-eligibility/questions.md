# Open questions — Booking window & eligibility rewrite

## Answered (2026-10-09)
- External link before Booking Start Date shows the same banner and a disabled button → NEW-A2 updated.
- Learner App shows `The Event Has Expired` when the event expires while the detail is open → PX-19120 updated.
- Close Booking System job skipping when Paid Event is OFF is a bug → NEW-B2 added (expected to fail until fixed).
- Expiry for PX-21484 is the Activity Event Reservation Deadline (earlier than event start and booking end) → PX-21484 rewritten, NEW-D1 (API) and NEW-D2 (Event Master expiry) added; 60 s wait is enough.
- Reserve must follow JST → NEW-A3 (device UTC+7) and NEW-A4 (device UTC+10) added.
- Server checks Booking Start Date on in-app reserve → step 6 added to PX-19232.
- Run on staging, org code `sf-manabie-dev`, Learner Web https://learner.staging.manabie.io/; suite may create and delete `AUTO-BW-*` records.
- Field and job names are allowed in steps (overrides test-case-rules §7 for this suite).

## Answered (round 2)
- PX-19129 path is Calendar > Booking System > Event Master > Activity Event list; a non-eligible student never sees the event there, so it duplicated PX-19017. PX-19129 is repurposed to the booking-link rule of LT-73558 (anyone with the link can book and is added to participants).
- "The selected student is not eligible…" comes from LT-75474 (closed Won't Do) — NEW-C1 rewritten as a positive case.
- Success texts: internal toast `You have reserved event successfully` + **Reserved** badge; external `Register Event Successfully!` / `A confirmation has been sent to your email address.`
- Inquiry API (LT-96176): POST /services/data/v60.0/sobjects/Inquiry__c with Activity_Event_Id__c; conversion is always manual in the Inquiry module.

## Still open

**Q5. External 3-step form (PX-19117).** Required fields on each step on staging, and is an Application record created?
**A:**

**Q9. Where is the rejected assignment recorded (PX-21484, NEW-D1)?** Object or screen where a tester sees "assignment rejected, reason …" for an Inquiry.
**A:**

**Q16. Feature flag `Event_Enable_AllowViewEventListWithoutLogin` on staging (PX-19129, NEW-E1).** ON or OFF today? Both flows need coverage; the suite should set it explicitly.
**A:**

**Q17 (for PM). Parent with several children in the new booking-link flow (NEW-E1).** LT-94694 AC, PRD PBT-2245 and Figma "New external flow" have no child-selection step and nothing marks it out of scope. Code reserves right after login for the app's current (default) child. Should the app ask which child before reserving (as PM said on 2026-10-07 for the in-app link)?
**A:**

**Q15. Raise the Paid Event job bug?**
**A:**
