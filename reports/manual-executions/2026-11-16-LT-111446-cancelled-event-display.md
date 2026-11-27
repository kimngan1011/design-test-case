# LT-111446 — [MB] Cancelled Event display logic — AC execution (staging)

- Date: 2026-11-16 · Env: dev-staging SF + Learner Web **staging** (learner.staging.manabie.io v2.2.20261112093012, contains #14517/#14518) · org `sf-manabie-dev` · student 26000036
- Data (dev-staging, created by linhcm): QAT_LT111446_EM a14f600000CdiThAAJ + 8 AEs at [E2E] Brand A - Center 1 / [E2E] Center 1B (ids qa-evidence/LT-111446/created-stg.txt). Koyu-extuat copy a1FBA000001youD2AQ (prep app build lacks the feature).
- Evidence: qa-evidence/LT-111446/ (LT-111446-stg-order.webm, stg-order-*.png)

| AC | Result |
|---|---|
| 1.1 Cancelled after Published | ✅ AE4 (11/24) and AE5 (11/29) at the end |
| 1.2 Start date ascending inside group | ❌ **FAIL** — AE2 11/25 @ [E2E] Center 1B listed after AE1 11/27 @ Center 1 (API orders by Location Name first — ActivityEventHandlerOutside) |
| 1.3 Multi-day by start | ✅ AE8 11/26 09:00 before AE3 11/26 10:00 |
| 1.4 Past events hidden | ✅ AE6 cancelled 11/15 hidden · Draft AE7 hidden |
| 2 Cancelled label | ✅ red chip "CANCELLED" (EN) above the name (PRD says prefix — no Figma) · JA not checked (ja.arb has no key → likely shows CANCELLED) |
| Cancelled card footer | capacity text hidden on collapsed card; **expanded card still shows "30 capacity left"** |
| Tap Cancelled card | expands; **no Reserve button** ✅ |
| Completed group | Not testable: validation "You cannot complete future event" → no future Completed events |
