# Test Cases: LT-99181 — Closed Down location filter applied consistently (Lesson team scope)

QA ticket: LT-115959 (Linh). Parent-brand Closed Down rule was split to LT-114553 (In Refinement) → QA ticket LT-116031 (P2) — **out of scope here**.

## Final scope (from merged code, not from the original description)

PR SF #23894 + #23951, BO #26473 + #26504 (merged 2026-10-28/29). The second PR of each repo **removed every parent-brand check**, so the
delivered rule is: *only the location's own status = Closed Down counts*.

| # | Surface | Delivered behaviour | Owner |
|---|---|---|---|
| S1 | Lesson form – **Duplicate** mode (Lesson page + Calendar) | Location pre-filled as before; **Save** is blocked with `This location is already closed down.` / `このロケーションは閉校済みです。` | Linh (Calendar) + Ngân (Lesson page) |
| S2 | Lesson Schedule – **New Lesson** (manual) and **Extend Recurring** | Save is blocked with the same message when the Lesson Schedule's location is Closed Down (any mode, not only duplicate) | Ngân |
| S3 | Activity Event – **Duplicate** | Location pre-filled; Save blocked with the same message, now shown as an error toast | Linh |
| S4 | Lesson detail – **Add Teacher** popup | Teachers whose affiliation is only at a Closed Down location are hidden — with or without the Location filter | Ngân |
| S5 | Lesson detail – **Add Student** popup | Students whose Lesson Allocation location is Closed Down are hidden — with or without the Location filter | Ngân |
| S6 | Add / Assign **Event Participant**, Add / Assign **Event Staff** | Location filter pre-fill (from Event Master Target Locations) skips Closed Down target locations | Linh |
| S7 | BO **Lesson list**, **Lesson Report list**, **Aver Lesson Report list** | Lessons / reports whose Lesson Schedule location is Closed Down are hidden **always** (also when no Location filter) | Ngân (Lesson list) / Linh (reports) |
| S8 | Location Tree (Event Master Target Location, Bulk Publish, Academic Calendar, Eligible Course filter + Order / User screens) | Closed Down still hidden (unchanged). **New:** a center whose parent brand the user cannot see is now shown under that brand (display-only node) instead of as an orphan | Linh + Ngân + other teams |
| S9 | Location dropdowns already covered by LT-86517 (lesson form, calendar, event, BO calendar teacher filter, BO list filters) | No change — regression only | — |

Test data used by all cases:
- Brand `B_OPEN` (Operating) with centers `C_OPEN` (Operating) and `C_CLOSED` (Operating at setup, switched to **Closed Down** after the data below is created).
- Lesson `L_CLOSED` (Published, recurring weekly, Lesson Schedule at `C_CLOSED`), lesson `L_OPEN` at `C_OPEN`.
- Teacher `T_CLOSED` affiliated only with `C_CLOSED`; teacher `T_BOTH` affiliated with `C_OPEN` and `C_CLOSED`; teacher `T_OPEN` affiliated only with `C_OPEN`.
- Student `S_CLOSED` with a Lesson Allocation at `C_CLOSED`; student `S_OPEN` with a Lesson Allocation at `C_OPEN` (same course).
- Event Master `EM1` with Target Locations `C_OPEN` + `C_CLOSED`; Activity Event `AE_CLOSED` at `C_CLOSED`.

---

## Suite: Calendar on SF (Linh)

### Lesson Calendar – Duplicate Lesson – Lesson at Closed Down location – Location pre-filled and Save blocked

**Description:** LT-99181 S1 — Decision (mode = Duplicate × location = Closed Down) — Tuyen 2026-10-26: keep pre-fill, block save.

**Preconditions:**
- HQ or CM Staff is logged in to Salesforce (language English).
- Lesson `L_CLOSED` exists on 2026-11-20 10:00–11:00 at `C_CLOSED`.
- `C_CLOSED` status is Closed Down.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Lesson Calendar on the week of 2026-11-20 and opens lesson `L_CLOSED` | The lesson detail popup opens | today = 2026-11-16 |
| 2 | HQ or CM Staff clicks **Duplicate** | The Duplicate Lesson form opens. **Location** shows `C_CLOSED` | |
| 3 | HQ or CM Staff changes the date to 2026-11-27 and clicks **Save** | The form stays open. Error `This location is already closed down.` is shown. No new lesson is created on 2026-11-27 | |

**Severity:** major · **Priority:** high

---

### Lesson Calendar – Duplicate Lesson – Location changed from Closed Down to Operating – Lesson duplicated

**Description:** LT-99181 S1 — Recovery path after the block.

**Preconditions:** same as the previous case.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Duplicate on `L_CLOSED` | Location shows `C_CLOSED` | |
| 2 | HQ or CM Staff opens the Location dropdown | `C_CLOSED` is not in the list; `C_OPEN` is in the list | |
| 3 | HQ or CM Staff selects `C_OPEN`, sets date 2026-11-27, clears fields that depend on location if asked, and clicks **Save** | Success toast is shown. A new lesson on 2026-11-27 at `C_OPEN` is shown on the Calendar | |

**Severity:** major · **Priority:** high

---

### Lesson Calendar – Duplicate Lesson – Japanese user – Closed Down message shown in Japanese

**Description:** LT-99181 S1 — Translation. Use a new browser context after switching language (cache trap).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff (language 日本語) duplicates `L_CLOSED` and clicks **保存** | Error `このロケーションは閉校済みです。` is shown; no lesson is created | |

**Severity:** minor · **Priority:** medium

---

### Lesson Calendar – Edit Lesson – Lesson at Closed Down location – Changes saved

**Description:** LT-99181 S1 — Negative of the decision table: only Duplicate is blocked; editing an existing record is still allowed (risk accepted by Tuyen 2026-10-26). **Confirm with Loi/Tuyen if Fail.**

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens `L_CLOSED` on the Calendar and clicks **Edit** | The Edit form opens; Location shows `C_CLOSED` | |
| 2 | HQ or CM Staff changes End Time to 11:30 and clicks **Save** | Success toast; `L_CLOSED` shows 10:00–11:30; no closed-down error | |

**Severity:** major · **Priority:** high

---

### Lesson Calendar – Create Lesson – Location dropdown – Closed Down center not listed

**Description:** LT-99181 S9 — Regression of LT-86517 (existing PX-11197 / PX-11636).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff clicks **+ Add** on the Calendar and opens the Location dropdown | `C_OPEN` is listed; `C_CLOSED` is not listed; typing "C_CLOSED" returns no result | |

**Severity:** major · **Priority:** high

---

## Suite: Event (Linh)

### Activity Event – Duplicate – Event at Closed Down location – Save blocked with error toast

**Description:** LT-99181 S3 — Duplicate × Closed Down.

**Preconditions:**
- Activity Event `AE_CLOSED` exists at `C_CLOSED` on 2026-11-20.
- `C_CLOSED` status is Closed Down.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens `AE_CLOSED` and clicks **Duplicate** | The Duplicate form opens; Location shows `C_CLOSED` | |
| 2 | HQ or CM Staff sets date 2026-11-27 and clicks **Save** | Error toast `This location is already closed down.` is shown; the popup stays open; no Activity Event is created | |

**Severity:** major · **Priority:** high

---

### Activity Event – Duplicate – Location changed to Operating – Event duplicated

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff duplicates `AE_CLOSED`, changes Location to `C_OPEN` (C_CLOSED is not in the Location lookup), and clicks **Save** | Success toast; new Activity Event at `C_OPEN` is created | |

**Severity:** minor · **Priority:** medium

---

### Activity Event – Edit – Event at Closed Down location – Changes saved

**Description:** LT-99181 S3 — only Duplicate is blocked. **Confirm if Fail.**

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff edits `AE_CLOSED`, changes the end time, and clicks **Save** | Success toast; no closed-down error | |

**Severity:** major · **Priority:** high

---

### Add Event Participant – Location filter pre-fill – Closed Down target location skipped

**Description:** LT-99181 S6 — Event Master target locations `C_OPEN` + `C_CLOSED`.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens an Activity Event of `EM1` and clicks **Add Participant** | The Location filter is pre-filled with `C_OPEN` only | |
| 2 | HQ or CM Staff looks at the student list | Only students of `C_OPEN` are listed | |

**Severity:** major · **Priority:** high

---

### Assign to Event – Add Participant – Location filter pre-fill – Closed Down target location skipped

Same data and expected result as above, from Event Master `EM1` → **Assign to Event** → Participant tab.

**Severity:** major · **Priority:** high

---

### Add Event Staff – Location options and pre-fill – Closed Down target location skipped

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens an Activity Event of `EM1` and clicks **Add Staff** | Location filter pre-filled with `C_OPEN` only; `C_CLOSED` is not offered | |

**Severity:** major · **Priority:** high

---

### Assign to Event – Add Staff – Location filter pre-fill – Closed Down target location skipped

Same as above from Event Master `EM1` → **Assign to Event** → Staff tab.

**Severity:** major · **Priority:** high

---

### Add Event Participant – All target locations Closed Down – No default Location filter; student list depends on the student source

**Description:** LT-99181 S6 — Edge confirmed by Linh 2026-11-16 / 2026-11-19. When every Target Location of the Event Master is Closed Down, no Location is pre-filled in any participant popup.
- **Add Master Participant** (on the Event Master) lists all students the staff can access.
- **Assign To Event → Participant** only lists students that come from the Event Master's **Target Segment** or **Master Participants**. If the Event Master has neither, the list is empty — this is expected (there is no student source), not a bug.

**Precondition:**
- Logged in as HQ or CM Staff (language English).
- Center `C_OPEN` (Operating) and center `C_CLOSED` belong to brand `B_OPEN`. `C_CLOSED` was switched to Closed Down after the data below was created.
- Event Master `EM2`: Target Location = only `C_CLOSED`; **no Target Segment**; **no Master Participant** yet.
- Activity Event `AE_EM2` belongs to `EM2`.
- Student `S_OPEN` (main location `C_OPEN`) exists.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Open Event Master `EM2` → related list **Master Participant** → click **Add Master Participant** | Popup opens; the **Location** filter has **no default value** (`C_CLOSED` is not pre-filled) | `EM2` |
| 2 | In the popup, open the Filter (funnel icon) and click the **Location** field | Location field is empty; `C_CLOSED` is not offered as an option | |
| 3 | Look at the student list without changing any filter, then close the popup without adding anyone | **All** students the staff can access are listed (e.g. `S_OPEN` and students of other Operating locations), not narrowed by location | |
| 4 | Open Activity Event `AE_EM2` → click **Assign To Event** → look at the **Participant** pane | No default Location in the Participant filter. The student list is **empty**, because `EM2` has no Target Segment and no Master Participant yet (no student source) | `AE_EM2` |
| 5 | Close the popup. Go back to `EM2` → **Add Master Participant** → tick `S_OPEN` → click **Add** | `S_OPEN` is shown in the Master Participant list of `EM2` | `S_OPEN` |
| 6 | Open `AE_EM2` → **Assign To Event** → **Participant** pane → open the Filter (funnel) and click the **Location** field | No default Location; `C_CLOSED` is not offered as an option; `S_OPEN` is listed (it now comes from the Master Participants) | |

**Severity:** minor · **Priority:** medium

---

### Event Master – Target Location tree – Closed Down center not listed

**Description:** LT-99181 S8/S9 — regression (existing PX-11635 area).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens Event Master `EM1` → **New Target Location** | Tree shows `B_OPEN > C_OPEN`; `C_CLOSED` is not shown | |

**Severity:** major · **Priority:** high

---

## Suite: BO (Linh)

### BO Lesson Report list – No Location filter – Report of lesson at Closed Down location still listed

**Description:** Expected per Tuyen 2026-10-27 "remain current behavior to show all lessons when filter is cleared"; fix direction of bug LT-116055 = **show all** (Linh 2026-11-18). Same code as BO Lesson list → **FAILS until LT-116055 is fixed** (planned next sprint, Slack thread 2026-11-17).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ Staff opens Back Office → Lesson Report list with no filter, Global Location = all | The report of `L_CLOSED` is listed together with the report of `L_OPEN` | |
| 2 | HQ Staff searches the student name of `L_CLOSED` | The report of `L_CLOSED` is found | |
| 3 | Open the Location filter dropdown | `C_CLOSED` is not offered (only the dropdown hides Closed Down) | |

**Severity:** major · **Priority:** high

---

### Aver Lesson Report list – No Location filter – Report of lesson at Closed Down location still listed

Same as above on the Aver org (Aver Lesson Report list). Same code → fails until LT-116055 is fixed.

**Severity:** major · **Priority:** high

---

### BO Lesson Report list / Aver Lesson Report list – Location filter dropdown – Closed Down center not listed

Regression (S9). `C_CLOSED` is not in the Location filter options.

**Severity:** minor · **Priority:** medium

---

### BO Calendar – Teacher Advanced Filter – Location dropdown – Closed Down center not listed

Regression (S9; code only refactored).

**Severity:** minor · **Priority:** medium

---

## Suite: Lesson Management (Ngân — confirmed in Slack thread C0BNPCH3605/1794826975.229989)

### Lesson page – Duplicate Lesson – Lesson at Closed Down location – Save blocked

Same steps as the Calendar duplicate case, started from the Lesson record page → **Duplicate**.

**Severity:** major · **Priority:** high

---

### Lesson page – Edit Lesson – Lesson at Closed Down location – Changes saved

Same as the Calendar edit case, from the Lesson record page. **Confirm if Fail.**

**Severity:** major · **Priority:** high

---

### Lesson Schedule – New Lesson – Lesson Schedule at Closed Down location – Save blocked

**Description:** LT-99181 S2 — the block applies to every mode of this form, not only duplicate. **Q2 resolved (Linh 2026-11-17): expected — Save shows the error because Location cannot be changed in these forms.**

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Lesson Schedule of `L_CLOSED` and clicks **New Lesson** | The form opens with Location `C_CLOSED` | |
| 2 | HQ or CM Staff sets date 2026-12-04 and clicks **Save** | Error `This location is already closed down.`; no lesson is created | |

**Severity:** major · **Priority:** high

---

### Lesson Schedule – Extend Recurring – Lesson Schedule at Closed Down location – Save blocked

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Lesson Schedule of `L_CLOSED` → **Extend Recurring**, sets new End Date 2026-12-31, clicks **Save** | Error `This location is already closed down.`; no new lesson is created | |

**Severity:** major · **Priority:** high

---

### Lesson Detail – Add Teacher popup – Location filter cleared – Teacher of Closed Down location only hidden

**Description:** LT-99181 S4 — Decision table on teacher affiliation. Tuyen 2026-10-27: "Shouldn't show data from closed down location".

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens lesson `L_OPEN` → Lesson Teacher → **Add Teacher**, and clears the Location filter | Popup lists teachers | |
| 2 | HQ or CM Staff searches `T_CLOSED`, `T_BOTH`, `T_OPEN` | `T_CLOSED` not listed; `T_BOTH` listed; `T_OPEN` listed | |
| 3 | HQ or CM Staff searches a teacher with **no** location affiliation | Record result — code hides them (**open question Q3**) | |

**Severity:** major · **Priority:** high

---

### Lesson Detail – Add Teacher popup – Location filter = Operating center – Teacher of Closed Down location hidden

Existing PX-11639 covers this; re-run as regression.

---

### Lesson Detail – Add Student popup – Location filter cleared – Student of Closed Down Lesson Allocation hidden

**Description:** LT-99181 S5.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens lesson `L_OPEN` → **Add Student** and clears the Location filter | Popup lists students of the course | |
| 2 | HQ or CM Staff looks for `S_CLOSED` and `S_OPEN` | `S_CLOSED` not listed; `S_OPEN` listed | |

**Severity:** major · **Priority:** high

---

### BO Lesson list – No Location filter – Lesson at Closed Down location still listed

**Description:** Expected per Tuyen (Slack 2026-10-27): "remain current behavior to show all lessons when filter is cleared". **FAILS now — bug LT-116055** (staging 2026-11-16: SF 118 lessons on 2027/03/31, BO shows 116; the 2 lessons of `[E2E] Brand E - Center 1` are missing).

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | In BO → Lesson Management, open Filter: remove Lesson Status, untick Today, Lesson Start/End Date = lesson date of `L_CLOSED`, Location empty → Apply | Lesson `L_CLOSED` (at `C_CLOSED`) is listed together with lessons of Operating locations | `L_CLOSED` |
| 2 | Open the Location filter dropdown | `C_CLOSED` is not offered (only the dropdown hides Closed Down) | |

**Severity:** major · **Priority:** high

---

### Duplicate Lesson – Course with recurring Course Schedule and no Program Master – Recurrence falls back to End Date

**Description:** Regression — PR #23894 removed this LT-113384 logic by mistake; it was restored by #23968. LT-113384 (bug by Ngân, verified by video only) has NO Qase case; nearest PX-1211 / PX-11413 duplicate a Course Schedule lesson but keep a course that has a Program Master, so they do not cover this. New case.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | Open a lesson created with Recurring = Course Schedule (course with Program Master) → **Duplicate** | Form pre-filled, Recurring = Course Schedule | Course A has Program Master for the academic year |
| 2 | Change Course to a course that has **no** Program Master for that academic year | Recurring setting switches to **End Date** (recurrence type = default); Program Master is empty and not required | Course B has no Program Master |
| 3 | Set one-time (or End Date recurrence), click **Save** | Lesson saved; no "Form invalid" error | |

**Severity:** major · **Priority:** high

---

### Lesson Allocation – Reallocate Lesson popup – Location filter – Closed Down center not listed

**Description:** Loi's screen list "Reallocation/Change Lesson – Location filter". **FAILS now** (staging 2026-11-16, video `qa-evidence/LT-99181/LT-99181-reallocate-location.webm`): the lookup only checks "has an active enrollment", not status. Open question Q8. Owner: Ngân.

**Precondition:** `C_CLOSED` still has at least one student with a current active (Enrolled/Temporary) enrollment. A Student Session in a Lesson Allocation is marked **Reallocate**.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens the Lesson Allocation → Student Sessions → row action ▼ on the session marked Reallocate → **Reallocate Lesson** | Reallocate Lesson popup opens | |
| 2 | Open Filter (funnel), type the name of `C_CLOSED` in **Location** | `C_CLOSED` is **not** in the suggestions; Operating locations are | |

**Severity:** major · **Priority:** high

---

### Lesson Calendar – Change Lesson popup – Location filter – Closed Down center not listed

**Description:** Same lookup as Reallocate. **FAILS now** (staging 2026-11-16, video `qa-evidence/LT-99181/LT-99181-change-lesson-location.webm`). Open question Q8. Owner: Linh.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | HQ or CM Staff opens a lesson with a student on SF Lesson Calendar → lesson drawer menu ▼ → **Change Lesson** | Step 1 "Select Students" opens | |
| 2 | Tick the student → **Next** → open Filter (funnel) on "New Lesson", type the name of `C_CLOSED` in **Location** | `C_CLOSED` is **not** in the suggestions | |

**Severity:** major · **Priority:** high

---

## Suite: Location Tree (cross-team)

### Location Tree – Staff cannot see the parent brand – Center shown under the brand name

**Description:** LT-99181 S8 — new behaviour in the shared Location Tree used by Event Master Target Location, Bulk Publish, Academic Calendar, Eligible Course filter, Order Product Location and User Next Academic Year Grade.

| # | Action | Expected Result | Test Data |
|---|--------|-----------------|-----------|
| 1 | A CM Staff whose location access covers `C_OPEN` but not `B_OPEN` opens Event Master → New Target Location | Tree shows `B_OPEN` as parent with `C_OPEN` underneath (not as a separate orphan row) | |
| 2 | The CM Staff selects `C_OPEN` and saves | `C_OPEN` is saved; `B_OPEN` is not saved as a target location | |

**Severity:** minor · **Priority:** medium

---

# Existing Qase cases impacted (Manabie Scheduling, scanned 7,289 cases on 2026-11-16)

Legend: **UPDATE** = case text must change · **FILL** = case has no steps, write them · **RERUN** = regression only.

## Linh

| Case | Title | Action |
|---|---|---|
| PX-11636 (auto) | Hide "Closed Down" location on lesson calendar filter (student, teacher, reallocation) | RERUN |
| PX-11200 / PX-11600 | SF Calendar location dropdown / lesson creation form location field | RERUN |
| PX-11849 | Location's data do not visible after status changed to Closed Down (SF Calendar) | FILL |
| PX-11199 / PX-11850 | BO Calendar location dropdown / data hidden after Closed Down | RERUN / FILL |
| PX-11411 (auto), 11412 (auto), 11413, 11708 | SF Calendar – Duplicate lesson (one-time, closed date, course schedule, multi-class) | RERUN (Operating location → must still save) |
| PX-11198, PX-29097 | Activity Event location field | RERUN |
| PX-29534, PX-19035, PX-18436 | Activity Event – Duplicate (prefill, Draft) | RERUN |
| PX-11633 | Hide Closed Down on add event participant dialog | FILL + add pre-fill step |
| PX-11634 | Hide Closed Down on add master staff dialog | FILL |
| PX-11635 | Hide Closed Down on Assign to event filter dialog | FILL + add pre-fill step |
| PX-21465, PX-21458, PX-21459, PX-19064, PX-19065, PX-21447 | Assign/Add Staff – Location filter pre-populated from Target Location | RERUN; add a Closed Down target location to the data |
| PX-19007, PX-19052, PX-19046 | Assign to Event – Location filter = union of target + main locations | RERUN; confirm Closed Down target is not in the union |
| PX-713, PX-721, PX-733, PX-19038, PX-21523, PX-21524 | Event Master Target Location (create/edit, Location Tree) | RERUN |
| PX-13741 | Lesson Report List – Location filter selected and cleared | **UPDATE**: filter cleared → Closed Down reports listed (LT-116055 fix = show all) |
| Aver Lesson Report list cases | — no case found for location filter → new case above | NEW |

## Ngân (confirmed)

| Case | Title | Action |
|---|---|---|
| PX-11197 | Create Lesson – Location Field – Closed Down not shown | RERUN |
| PX-1207, 1208, 1211, 1212, 7181–7185, 22484, 28650, 28651, 25926 | Duplicate Lesson (Lesson page) – all patterns | RERUN — PR #23894 broke Duplicate + course schedule (LT-113384 fix restored in #23968) |
| PX-1021, PX-8758, PX-9692 | Lesson Schedule – Add Manual Lesson | RERUN + new blocked case |
| PX-17143 … PX-17181 (39 cases) | Extend Recurring Lesson | RERUN a sample (17155, 17159 auto, 17163 auto, 17169) + new blocked case |
| PX-11639 | Add Teacher Popup – Closed Down teachers not shown in popup **or lesson detail** | **UPDATE** — step 2 (hide already-assigned teacher in lesson detail) is not built by this ticket |
| PX-1214, 1215, 1219, 13222 | Add Teacher Popup – location affiliation / filters | RERUN; add "no-location teacher" check (Q3) |
| PX-22575 … 22579 | Add Teacher Popup – Working Status filter (LT-96237) | RERUN (same query was changed) |
| PX-11638 | Add Student Popup – Closed Down location hidden from filter | RERUN |
| PX-1261, 1262, 1266, 13081, 13082, 29134, 29141, 29277 | Add Student Popup – list / filters / >2,020 LA / archived LA | RERUN (same query was changed) |
| PX-11631, PX-1915 | BO Lesson Detail – Add Student dialog | RERUN |
| PX-11628 | BO Lesson List – Location filter selected and cleared | **UPDATE**: filter cleared → Closed Down lessons listed (LT-116055 fix = show all) |
| PX-21361, 21362, 21365 | Academic Calendar Master – Location selector / apply to all active locations | RERUN (Location Tree code changed) |
| PX-11572 | [EEA] Hide closed down location in edit acquire teacher form | RERUN (OOP, same lookup) |

## Other teams (Location Tree change, S8)
- Order: Product Location hierarchy modal. User: Next Academic Year Grade. → tell their QA: a center whose parent is not visible to the user now shows under the parent name.

---

# Open questions (send to Loi / Tuyen)

- **Q1 — BO lists, no Location filter.** RAISED AS BUG **LT-116055** (reproduced on staging 2026-11-16). Fix = **show all** when the filter is cleared (Linh 2026-11-18); Loi plans it for next sprint (~2h). Lesson Report / Aver Lesson Report lists use the same code; re-check when the bug is fixed.
- **Out of scope (not changed by LT-99181, Slack thread 2026-11-17):** OOP screens Nichibei Assign Student, Nichibei Reallocate popup, EEA Add Student, Riso Add Lesson Allocation, and features no partner uses yet.
- **Q2 — RESOLVED (Linh 2026-11-17):** New Lesson / Extend Recurring on a Closed Down Lesson Schedule → Save shows "This location is already closed down." and nothing is created; expected, because Location is locked in these forms. Not asked.
- **Q3 — Add Teacher popup hides teachers that have no location.** Lesson detail → **Add Teacher**: the Location filter is pre-filled with the lesson's location. When the user removes that Location filter, the popup should list teachers of all locations. After LT-99181 the popup only lists teachers who have at least one Affiliation (location) that is not Closed Down, so a teacher with **no location at all** is no longer listed, even though nothing about them is Closed Down. Before LT-99181 such a teacher was listed. Verified on staging 2026-11-16 — video `LT-99181-add-teacher-no-location.webm`: teacher "LT99181 NoLocation Teacher" is not found with the filter cleared; after adding an Operating location the same teacher is found. Question: should teachers with no location still be listed when the Location filter is cleared (only teachers whose locations are ALL Closed Down hidden), or is hiding them intended?
- **Q4 — Edit.** Resolved: Tuyen 2026-10-27 "just to prevent new data to be created with closed down location" → Edit still saves.
- **Q5 — Event Add Participant, all targets Closed Down.** Resolved by Linh 2026-11-16: no default Location filter, all students listed (case written). Clarified 2026-11-19: Assign To Event lists students only from Target Segment / Master Participants — empty when the EM has neither (case updated, steps 4–6).
- **Q6 — Parent brand rule.** Resolved: in LT-114553 / LT-116031.
- **Q7 — Release note.** Loi's side; not checked by QA.
- **Q8 — Reallocate and Change Lesson popups still offer Closed Down locations.** Loi's screen list (Slack 2026-09-18) includes "Reallocation/Change Lesson – Location filter" and says these screens "already exclude locations when the Center Location status = Closed Down". On staging 2026-11-16 both popups still list and let the user select `[E2E] Brand E - Center 1` (Closed Down, still has 2 students with an active Temporary enrollment):
  - **Reallocate Lesson** popup — Lesson Allocation → Student Sessions → row ▼ → Reallocate Lesson → Filter → Location (video `LT-99181-reallocate-location.webm`).
  - **Change Lesson** popup — SF Lesson Calendar → lesson drawer ▼ → Change Lesson → select student → Next → Filter → Location (video `LT-99181-change-lesson-location.webm`).
  Cause: both use the lookup `lookupActiveEnrollmentLocationOnLesson`, which only keeps locations that have a current active enrollment and does not check Status; LT-99181 did not change it. Question: should these 2 Location filters also hide Closed Down locations (in scope of LT-99181 → bug), or is it out of scope?

## Ready-to-send text (Q3 + Q8) — prepared 2026-11-18; Vietnamese version sent to Linh's DM for review, not sent to Loi yet

> Loi ơi, Linh có 2 câu hỏi về LT-99181 (verified on dev-staging 2026-11-16, videos attached):
>
> **1. Add Teacher popup (Lesson detail) hides teachers that have no location.**
> Lesson detail → Add Teacher → remove the pre-filled Location filter. Since LT-99181 the popup only lists teachers who have at least one Affiliation whose location is not Closed Down (`EligibleSubjectHandler` adds `Id IN (SELECT Contact__c FROM Affiliation__c WHERE Account__r.Status__c != 'Closed Down')`). So a teacher with **no location at all** is no longer listed, although nothing about them is Closed Down. Before LT-99181 they were listed.
> Evidence: teacher "LT99181 NoLocation Teacher" not found with the filter cleared; after adding an Operating location the same teacher is found (`LT-99181-add-teacher-no-location.webm`).
> → Should teachers with no location still be listed when the filter is cleared (hide only teachers whose locations are ALL Closed Down), or is hiding them intended?
>
> **2. Reallocate Lesson and Change Lesson popups still offer Closed Down locations.**
> Your screen list (Slack 2026-09-18) includes "Reallocation/Change Lesson – Location filter" as already excluding Closed Down locations. On dev-staging both popups still list and let me select `[E2E] Brand E - Center 1` (Closed Down, but 2 students still have a Temporary enrollment there that has not ended, so the lookup still returns this location):
> - Reallocate Lesson: Lesson Allocation → Student Sessions → row ▼ → Reallocate Lesson → Filter → Location (`LT-99181-reallocate-location.webm`)
> - Change Lesson: SF Lesson Calendar → lesson drawer ▼ → Change Lesson → select student → Next → Filter → Location (`LT-99181-change-lesson-location.webm`)
> Both use `lookupActiveEnrollmentLocationOnLesson`, which only keeps locations with a current active enrollment and does not check Status; LT-99181 did not change it.
> → Should these 2 Location filters also hide Closed Down locations (in scope → Linh logs a bug), or is it out of scope?

---

# Qase sync (2026-11-18)

- Suite: Manabie Scheduling > OTHERS > [Scheduling] Apply consistent Closed Down location filter (LT-99181) — sub-suites Calendar on SF / Event / BO / Lesson Management / Location Tree.
- New cases: PX-32138..32164 (27). Not imported: Reallocate Lesson + Change Lesson (wait Q8). Add Teacher case PX-32160 imported without the no-location-teacher row (wait Q3).
- Steps added to existing cases (backup before change: `../qase-backup/impacted_cases_before_2026-11-18.csv|json`): PX-11633, 11634, 11635 (filled steps — Location dropdown hides Closed Down), PX-13741, 11628 (step 4 appended to the description table — filter cleared shows Closed Down rows).
- Not changed yet: PX-11849, 11850 (no steps; expected for "data hidden on calendar" not confirmed), PX-11639 (needs a step changed, not added), PX-1214/1215/1219/13222 (wait Q3).
- Run 3928 "[LT-99181] Closed Down location filter – Preprod (Linh)": 44 cases = 19 new Linh cases + 25 impacted Linh cases. PX-32152, 32153, 13741 retest after LT-116055 fix.
- 2026-11-18 (2): Q8 → bug LT-116175 (Loi: missed). Imported PX-32165 Reallocate Lesson (Lesson Management) + PX-32166 Change Lesson (Calendar on SF), fail until LT-116175 fixed. Filled PX-11849 (SF Calendar hides lessons of Closed Down location) + PX-11850 (BO Calendar) — backup before change in qase-backup/. Q3 sent to PM in the LT-99181 scope thread (C0BNUQF28TT, 2026-11-18), waiting → PX-1214/1215/1219/13222 + PX-32160 row. PX-11639 step 2 still to decide.
- Runs in plan 389: 3929 Aso (22 = 21 + plan case 13261), 3930 koyu Event (34 = 33 + 13261). Run 3928 (outside plan) superseded.
- 2026-11-18 (3): Q3 → bug LT-116187 (PM Maria: fix, normal). Step 'no-location teacher is listed' appended to PX-32160, 1214, 1215, 1219, 13222 (fails until LT-116187). To add to run 3929 via UI.
