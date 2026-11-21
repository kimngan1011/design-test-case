---
ticket_id: LT-116310
ticket_url: https://manabie.atlassian.net/browse/LT-116310
title: Nichibei | Show Booking Note in Back Office and Student App
module: scheduling
bucket: OOP/nichibei
status: Ready for Internal UAT
internal_uat_date: null
production_release_date: 2026-11-30
last_updated: 2026-11-20
---

# Booking Note display hotfix

The dedicated Student Session Booking Note, introduced by PBT-3846, must be visible in Back Office lesson or attendance details and in the Student App Attendance Response section. The note should remain visible when Attendance Response is blank and after an attendance response is submitted. The target release is 30 November 2026.

The ticket does not specify an exact BO component, display label, or empty-state copy. Test cases assert the visible value and the correct student association rather than a specific layout or prefix. PBT-4259 separately describes Lesson Report detail behavior while Attendance Status is blank; that screen-specific behavior is not assumed here.

Sources: [LT-116310](https://manabie.atlassian.net/browse/LT-116310), [PBT-3846](https://manabie.atlassian.net/browse/PBT-3846), [PBT-4259](https://manabie.atlassian.net/browse/PBT-4259).
