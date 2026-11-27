---
ticket_id: LT-98075
ticket_url: https://manabie.atlassian.net/browse/LT-98075
title: "[koyu2] OOP | 523 - Add some fields for Event Participant and Staff"
module: event
bucket: OOP/koyu
status: Ready for QA
internal_uat_date: 2026-10-19
production_release_date: 2026-11-30
last_updated: 2026-11-26
---

# LT-98075: Koyu2 OOP Additional Fields — Event Master / Activity Event / Event Participant / Event Staff

## Summary

Koyu outdoor-event staff need to store extra operational information (lottery result, group, departure point, rentals, allergies, emergency contact, travel time/cost, cancellation info) on event records. The ticket adds **61 information-only OOP fields** (Event Master 2, Event Staff 40, Event Participant 11, Activity Event 8), viewable/editable on each detail page and maintainable by CSV import. No validation or automation is attached ("Just labeling feature" — PBT-1837).

- **Test org:** Koyu (user decision 2026-11-13).
- **Dev evidence:** no LT-98075 commit / field metadata in `erp-salesforce` `origin/develop` → fields are deployed on the org only.
- **Decision:** Travel Cost to Minami-Urawa follows PRD = Number(3) (Figma sample 4000 ignored).

### Sources read

| Source | Status |
|---|---|
| Jira LT-98075, PBT-1837 (implements), PBT-3542 (implements, Staff Detail page) | ✅ |
| PBT-3047 (Participant Detail page, related), PBT-1838 (CSV import, related), PBT-2498 (parent) | ✅ |
| Confluence 2687959044 "Koyu2 \| OOP \| Additional Fields" v8 | ✅ |
| Confluence 2474934351 "Koyu (ph2) Outdoor Event" v2 | ✅ |
| Confluence 1708130318 "No.525_Event Participant Lottery" v3 | ✅ (mostly TBD) |
| Figma MGTsX8TzwApFMOOvpxKkXf — 67:1073 Staff Detail, 67:810 Participant Detail, 67:380 AE Detail | ✅ |
| Google Sheet "Information Sheet (JP only)" | ❌ not accessible |

---

## Acceptance Criteria

**US-01** — As Event PIC, I want to manage some additional information of each event participant/staff efficiently.

- **AC1** — I can use existing (Core) Event Management features without an issue.
- **AC2** — I can view necessary fields/information in each detail page.
- **AC3** — I can edit information in each detail page.
- **AC4** — I can import or update necessary fields/information by CSV import.

### Field inventory


#### Event Master (2)

| # | EN | JP | Type | Remark |
|---|---|---|---|---|
| 1 | Direct Debit Date | 引き落とし日 | Date |  |
| 2 | Cancellation Fee Date | キャンセル料開始日 | Date |  |

#### Event Staff (40)

| # | EN | JP | Type | Remark |
|---|---|---|---|---|
| 1 | Staff Role | 役割 | Picklist | Innkeeper/Rescue/Float (宿長/救護/浮き) |
| 2 | Staff Group No | 班番号 | Text(3) |  |
| 3 | Staff Group Gender | 男女班 | Picklist | Men/Women (男子班/女子班) |
| 4 | Staff Cancel Date | キャンセル日 | Date/Time | TBC Date vs Date/Time; Figma shows date only |
| 5 | Staff Departure Point | 出発地 | Picklist | values not specified |
| 6 | Staff Rental Accessories | 小物レンタル | Checkbox |  |
| 7 | Staff Rental Clothing | ウェアレンタル | Checkbox |  |
| 8 | Staff Rental Ski | スキーレンタル | Checkbox |  |
| 9 | Staff Rental Ski Pass | リフト券 | Checkbox |  |
| 10 | Staff Rental Sleeping Bag | 寝袋レンタル | Picklist | values not specified |
| 11 | Staff Additional Rental | レンタル（追加） | Picklist(Multi-Select) | values not specified |
| 12 | Staff Ski Level | スキーレベル | Picklist | values not specified |
| 13 | Has Food Allergy | 食物ｱﾚﾙｷﾞｰの有無 | Checkbox |  |
| 14 | Food Allergy | 食物ｱﾚﾙｷﾞｰ | Text |  |
| 15 | Has Animal Allergy | 動物ｱﾚﾙｷﾞｰの有無 | Checkbox |  |
| 16 | Animal Allergy | 動物ｱﾚﾙｷﾞｰ | Text |  |
| 17 | Emergency Contact Name | 緊急連絡先氏名 | Text(20) |  |
| 18 | Emergency Contact Phone Number | 緊急連絡先電話番号 | Phone |  |
| 19 | Travel Time to Minami-Urawa | 南浦和までの所要時間 | Number(3) | minutes from home/Main Location |
| 20 | Travel Time to Yokohama | 横浜までの所要時間 | Number(3) | minutes from home/Main Location |
| 21 | Travel Time to Ueno | 上野までの所要時間 | Number(3) | minutes from home/Main Location |
| 22 | Travel Time to Tokyo | 東京までの所要時間 | Number(3) | minutes from home/Main Location |
| 23 | Travel Time to Haneda | 羽田までの所要時間 | Number(3) | minutes from home/Main Location |
| 24 | Travel Time to Nagoya | 名古屋までの所要時間 | Number(3) | minutes from home/Main Location |
| 25 | Travel Time to Shin-Osaka | 新大阪までの所要時間 | Number(3) | minutes from home/Main Location |
| 26 | Travel Cost to Minami-Urawa | 南浦和までの交通費 | Number(3) | PRD: Minami-Urawa Number(3) + JP label duplicated as 所要時間; Figma sample 4000 |
| 27 | Travel Cost to Yokohama | 横浜までの交通費 | Number(4) |  |
| 28 | Travel Cost to Ueno | 上野までの交通費 | Number(4) |  |
| 29 | Travel Cost to Tokyo | 東京までの交通費 | Number(4) |  |
| 30 | Travel Cost to Haneda | 羽田までの交通費 | Number(4) |  |
| 31 | Travel Cost to Nagoya | 名古屋までの交通費 | Number(4) |  |
| 32 | Travel Cost to Shin-Osaka | 新大阪までの交通費 | Number(4) |  |
| 33 | Available Participation Dates | 参加可能日程 | Text(200) |  |
| 34 | Available Participation Count | 参加可能回数 | Number(1) |  |
| 35 | Training Candidate Dates | 研修候補日 | Picklist(Multi-Select) | values not specified |
| 36 | Confirmed Training Date | 研修確定日 | Date/Time | Figma shows date only |
| 37 | Staff Height | 身長 | Number(3) |  |
| 38 | Staff Weight | 体重 | Number(2,1) |  |
| 39 | Staff Shoe Size | 足のサイズ | Number(2,1) |  |
| 40 | Category | 区分 | Text(3) | F = first time |

#### Event Participant (11)

| # | EN | JP | Type | Remark |
|---|---|---|---|---|
| 1 | 1st Lottery Winning Course | 一次募集当選コース | Text(3) | TBC |
| 2 | 2nd Lottery Winning Course | 二次募集当選コース | Text(3) | TBC |
| 3 | 3rd Lottery Winning Course | 三次募集当選コース | Text(3) | TBC |
| 4 | Group Number | 班番号 | Number(2,0) | group roster output (no screen) |
| 5 | Student Departure Point | 出発地 | Text(40) |  |
| 6 | Grade at Participation | 参加時学年 | Picklist | values not specified |
| 7 | Other Emails | その他のメール | Text(400) | TBC: used by communication? |
| 8 | Invoice No | 請求書番号 | Lookup(Invoice) | TBC necessity |
| 9 | Individual | 個別 | Picklist | Individual/Individual Cases (個別/個別案件) |
| 10 | Mandatory cancellation fee | 強制適用キャンセル料 | Text(8) Unique case-insensitive | TBC; text to distinguish 0 yen |
| 11 | Canceled Date | キャンセル日 | Date | manual input |

#### Activity Event (8)

| # | EN | JP | Type | Remark |
|---|---|---|---|---|
| 1 | Course Code | コース記号 | Text(3) |  |
| 2 | Lottery Status | 抽選予定 | Picklist | 抽選予定/－ |
| 3 | Departure Point | 出発地 | Text(40) |  |
| 4 | Staffing Capacity | スタッフ定員 | Number(18,0) | no validation; staffing may exceed capacity |
| 5 | Inn Name | 宿名 | Text(40) |  |
| 6 | Cancelled Flag | 中止フラグ | Checkbox | TBC |
| 7 | Cancelled Date | 中止日 | Date/Time | TBC |
| 8 | Cancelled Reason | 中止理由 | Text(80) | TBC |

---

## Business Rules (Extracted)

| # | AC | Business Rule | Field | Field Behavior | Platform |
|---|---|---|---|---|---|
| BR-01 | AC2/AC3 | Event Master has field 'Direct Debit Date' (JP: 引き落とし日), type Date; viewable and editable on Event Master detail page | Event Master.Direct Debit Date | optional / editable | [SF] |
| BR-02 | AC2/AC3 | Event Master has field 'Cancellation Fee Date' (JP: キャンセル料開始日), type Date; viewable and editable on Event Master detail page | Event Master.Cancellation Fee Date | optional / editable | [SF] |
| BR-03 | AC2/AC3 | Event Staff has field 'Staff Role' (JP: 役割), type Picklist; viewable and editable on Event Staff detail page. Remark: Innkeeper/Rescue/Float (宿長/救護/浮き) | Event Staff.Staff Role | optional / editable | [SF] |
| BR-04 | AC2/AC3 | Event Staff has field 'Staff Group No' (JP: 班番号), type Text(3); viewable and editable on Event Staff detail page | Event Staff.Staff Group No | optional / editable | [SF] |
| BR-05 | AC2/AC3 | Event Staff has field 'Staff Group Gender' (JP: 男女班), type Picklist; viewable and editable on Event Staff detail page. Remark: Men/Women (男子班/女子班) | Event Staff.Staff Group Gender | optional / editable | [SF] |
| BR-06 | AC2/AC3 | Event Staff has field 'Staff Cancel Date' (JP: キャンセル日), type Date/Time; viewable and editable on Event Staff detail page. Remark: TBC Date vs Date/Time; Figma shows date only | Event Staff.Staff Cancel Date | optional / editable | [SF] |
| BR-07 | AC2/AC3 | Event Staff has field 'Staff Departure Point' (JP: 出発地), type Picklist; viewable and editable on Event Staff detail page. Remark: values not specified | Event Staff.Staff Departure Point | optional / editable | [SF] |
| BR-08 | AC2/AC3 | Event Staff has field 'Staff Rental Accessories' (JP: 小物レンタル), type Checkbox; viewable and editable on Event Staff detail page | Event Staff.Staff Rental Accessories | optional / editable | [SF] |
| BR-09 | AC2/AC3 | Event Staff has field 'Staff Rental Clothing' (JP: ウェアレンタル), type Checkbox; viewable and editable on Event Staff detail page | Event Staff.Staff Rental Clothing | optional / editable | [SF] |
| BR-10 | AC2/AC3 | Event Staff has field 'Staff Rental Ski' (JP: スキーレンタル), type Checkbox; viewable and editable on Event Staff detail page | Event Staff.Staff Rental Ski | optional / editable | [SF] |
| BR-11 | AC2/AC3 | Event Staff has field 'Staff Rental Ski Pass' (JP: リフト券), type Checkbox; viewable and editable on Event Staff detail page | Event Staff.Staff Rental Ski Pass | optional / editable | [SF] |
| BR-12 | AC2/AC3 | Event Staff has field 'Staff Rental Sleeping Bag' (JP: 寝袋レンタル), type Picklist; viewable and editable on Event Staff detail page. Remark: values not specified | Event Staff.Staff Rental Sleeping Bag | optional / editable | [SF] |
| BR-13 | AC2/AC3 | Event Staff has field 'Staff Additional Rental' (JP: レンタル（追加）), type Picklist(Multi-Select); viewable and editable on Event Staff detail page. Remark: values not specified | Event Staff.Staff Additional Rental | optional / editable | [SF] |
| BR-14 | AC2/AC3 | Event Staff has field 'Staff Ski Level' (JP: スキーレベル), type Picklist; viewable and editable on Event Staff detail page. Remark: values not specified | Event Staff.Staff Ski Level | optional / editable | [SF] |
| BR-15 | AC2/AC3 | Event Staff has field 'Has Food Allergy' (JP: 食物ｱﾚﾙｷﾞｰの有無), type Checkbox; viewable and editable on Event Staff detail page | Event Staff.Has Food Allergy | optional / editable | [SF] |
| BR-16 | AC2/AC3 | Event Staff has field 'Food Allergy' (JP: 食物ｱﾚﾙｷﾞｰ), type Text; viewable and editable on Event Staff detail page | Event Staff.Food Allergy | optional / editable | [SF] |
| BR-17 | AC2/AC3 | Event Staff has field 'Has Animal Allergy' (JP: 動物ｱﾚﾙｷﾞｰの有無), type Checkbox; viewable and editable on Event Staff detail page | Event Staff.Has Animal Allergy | optional / editable | [SF] |
| BR-18 | AC2/AC3 | Event Staff has field 'Animal Allergy' (JP: 動物ｱﾚﾙｷﾞｰ), type Text; viewable and editable on Event Staff detail page | Event Staff.Animal Allergy | optional / editable | [SF] |
| BR-19 | AC2/AC3 | Event Staff has field 'Emergency Contact Name' (JP: 緊急連絡先氏名), type Text(20); viewable and editable on Event Staff detail page | Event Staff.Emergency Contact Name | optional / editable | [SF] |
| BR-20 | AC2/AC3 | Event Staff has field 'Emergency Contact Phone Number' (JP: 緊急連絡先電話番号), type Phone; viewable and editable on Event Staff detail page | Event Staff.Emergency Contact Phone Number | optional / editable | [SF] |
| BR-21 | AC2/AC3 | Event Staff has field 'Travel Time to Minami-Urawa' (JP: 南浦和までの所要時間), type Number(3); viewable and editable on Event Staff detail page. Remark: minutes from home/Main Location | Event Staff.Travel Time to Minami-Urawa | optional / editable | [SF] |
| BR-22 | AC2/AC3 | Event Staff has field 'Travel Time to Yokohama' (JP: 横浜までの所要時間), type Number(3); viewable and editable on Event Staff detail page. Remark: minutes from home/Main Location | Event Staff.Travel Time to Yokohama | optional / editable | [SF] |
| BR-23 | AC2/AC3 | Event Staff has field 'Travel Time to Ueno' (JP: 上野までの所要時間), type Number(3); viewable and editable on Event Staff detail page. Remark: minutes from home/Main Location | Event Staff.Travel Time to Ueno | optional / editable | [SF] |
| BR-24 | AC2/AC3 | Event Staff has field 'Travel Time to Tokyo' (JP: 東京までの所要時間), type Number(3); viewable and editable on Event Staff detail page. Remark: minutes from home/Main Location | Event Staff.Travel Time to Tokyo | optional / editable | [SF] |
| BR-25 | AC2/AC3 | Event Staff has field 'Travel Time to Haneda' (JP: 羽田までの所要時間), type Number(3); viewable and editable on Event Staff detail page. Remark: minutes from home/Main Location | Event Staff.Travel Time to Haneda | optional / editable | [SF] |
| BR-26 | AC2/AC3 | Event Staff has field 'Travel Time to Nagoya' (JP: 名古屋までの所要時間), type Number(3); viewable and editable on Event Staff detail page. Remark: minutes from home/Main Location | Event Staff.Travel Time to Nagoya | optional / editable | [SF] |
| BR-27 | AC2/AC3 | Event Staff has field 'Travel Time to Shin-Osaka' (JP: 新大阪までの所要時間), type Number(3); viewable and editable on Event Staff detail page. Remark: minutes from home/Main Location | Event Staff.Travel Time to Shin-Osaka | optional / editable | [SF] |
| BR-28 | AC2/AC3 | Event Staff has field 'Travel Cost to Minami-Urawa' (JP: 南浦和までの交通費), type Number(3); viewable and editable on Event Staff detail page. Remark: PRD: Minami-Urawa Number(3) + JP label duplicated as 所要時間; Figma sample 4000 | Event Staff.Travel Cost to Minami-Urawa | optional / editable | [SF] |
| BR-29 | AC2/AC3 | Event Staff has field 'Travel Cost to Yokohama' (JP: 横浜までの交通費), type Number(4); viewable and editable on Event Staff detail page | Event Staff.Travel Cost to Yokohama | optional / editable | [SF] |
| BR-30 | AC2/AC3 | Event Staff has field 'Travel Cost to Ueno' (JP: 上野までの交通費), type Number(4); viewable and editable on Event Staff detail page | Event Staff.Travel Cost to Ueno | optional / editable | [SF] |
| BR-31 | AC2/AC3 | Event Staff has field 'Travel Cost to Tokyo' (JP: 東京までの交通費), type Number(4); viewable and editable on Event Staff detail page | Event Staff.Travel Cost to Tokyo | optional / editable | [SF] |
| BR-32 | AC2/AC3 | Event Staff has field 'Travel Cost to Haneda' (JP: 羽田までの交通費), type Number(4); viewable and editable on Event Staff detail page | Event Staff.Travel Cost to Haneda | optional / editable | [SF] |
| BR-33 | AC2/AC3 | Event Staff has field 'Travel Cost to Nagoya' (JP: 名古屋までの交通費), type Number(4); viewable and editable on Event Staff detail page | Event Staff.Travel Cost to Nagoya | optional / editable | [SF] |
| BR-34 | AC2/AC3 | Event Staff has field 'Travel Cost to Shin-Osaka' (JP: 新大阪までの交通費), type Number(4); viewable and editable on Event Staff detail page | Event Staff.Travel Cost to Shin-Osaka | optional / editable | [SF] |
| BR-35 | AC2/AC3 | Event Staff has field 'Available Participation Dates' (JP: 参加可能日程), type Text(200); viewable and editable on Event Staff detail page | Event Staff.Available Participation Dates | optional / editable | [SF] |
| BR-36 | AC2/AC3 | Event Staff has field 'Available Participation Count' (JP: 参加可能回数), type Number(1); viewable and editable on Event Staff detail page | Event Staff.Available Participation Count | optional / editable | [SF] |
| BR-37 | AC2/AC3 | Event Staff has field 'Training Candidate Dates' (JP: 研修候補日), type Picklist(Multi-Select); viewable and editable on Event Staff detail page. Remark: values not specified | Event Staff.Training Candidate Dates | optional / editable | [SF] |
| BR-38 | AC2/AC3 | Event Staff has field 'Confirmed Training Date' (JP: 研修確定日), type Date/Time; viewable and editable on Event Staff detail page. Remark: Figma shows date only | Event Staff.Confirmed Training Date | optional / editable | [SF] |
| BR-39 | AC2/AC3 | Event Staff has field 'Staff Height' (JP: 身長), type Number(3); viewable and editable on Event Staff detail page | Event Staff.Staff Height | optional / editable | [SF] |
| BR-40 | AC2/AC3 | Event Staff has field 'Staff Weight' (JP: 体重), type Number(2,1); viewable and editable on Event Staff detail page | Event Staff.Staff Weight | optional / editable | [SF] |
| BR-41 | AC2/AC3 | Event Staff has field 'Staff Shoe Size' (JP: 足のサイズ), type Number(2,1); viewable and editable on Event Staff detail page | Event Staff.Staff Shoe Size | optional / editable | [SF] |
| BR-42 | AC2/AC3 | Event Staff has field 'Category' (JP: 区分), type Text(3); viewable and editable on Event Staff detail page. Remark: F = first time | Event Staff.Category | optional / editable | [SF] |
| BR-43 | AC2/AC3 | Event Participant has field '1st Lottery Winning Course' (JP: 一次募集当選コース), type Text(3); viewable and editable on Event Participant detail page. Remark: TBC | Event Participant.1st Lottery Winning Course | optional / editable | [SF] |
| BR-44 | AC2/AC3 | Event Participant has field '2nd Lottery Winning Course' (JP: 二次募集当選コース), type Text(3); viewable and editable on Event Participant detail page. Remark: TBC | Event Participant.2nd Lottery Winning Course | optional / editable | [SF] |
| BR-45 | AC2/AC3 | Event Participant has field '3rd Lottery Winning Course' (JP: 三次募集当選コース), type Text(3); viewable and editable on Event Participant detail page. Remark: TBC | Event Participant.3rd Lottery Winning Course | optional / editable | [SF] |
| BR-46 | AC2/AC3 | Event Participant has field 'Group Number' (JP: 班番号), type Number(2,0); viewable and editable on Event Participant detail page. Remark: group roster output (no screen) | Event Participant.Group Number | optional / editable | [SF] |
| BR-47 | AC2/AC3 | Event Participant has field 'Student Departure Point' (JP: 出発地), type Text(40); viewable and editable on Event Participant detail page | Event Participant.Student Departure Point | optional / editable | [SF] |
| BR-48 | AC2/AC3 | Event Participant has field 'Grade at Participation' (JP: 参加時学年), type Picklist; viewable and editable on Event Participant detail page. Remark: values not specified | Event Participant.Grade at Participation | optional / editable | [SF] |
| BR-49 | AC2/AC3 | Event Participant has field 'Other Emails' (JP: その他のメール), type Text(400); viewable and editable on Event Participant detail page. Remark: TBC: used by communication? | Event Participant.Other Emails | optional / editable | [SF] |
| BR-50 | AC2/AC3 | Event Participant has field 'Invoice No' (JP: 請求書番号), type Lookup(Invoice); viewable and editable on Event Participant detail page. Remark: TBC necessity | Event Participant.Invoice No | optional / editable | [SF] |
| BR-51 | AC2/AC3 | Event Participant has field 'Individual' (JP: 個別), type Picklist; viewable and editable on Event Participant detail page. Remark: Individual/Individual Cases (個別/個別案件) | Event Participant.Individual | optional / editable | [SF] |
| BR-52 | AC2/AC3 | Event Participant has field 'Mandatory cancellation fee' (JP: 強制適用キャンセル料), type Text(8) Unique case-insensitive; viewable and editable on Event Participant detail page. Remark: TBC; text to distinguish 0 yen | Event Participant.Mandatory cancellation fee | optional / editable | [SF] |
| BR-53 | AC2/AC3 | Event Participant has field 'Canceled Date' (JP: キャンセル日), type Date; viewable and editable on Event Participant detail page. Remark: manual input | Event Participant.Canceled Date | optional / editable | [SF] |
| BR-54 | AC2/AC3 | Activity Event has field 'Course Code' (JP: コース記号), type Text(3); viewable and editable on Activity Event detail page | Activity Event.Course Code | optional / editable | [SF] |
| BR-55 | AC2/AC3 | Activity Event has field 'Lottery Status' (JP: 抽選予定), type Picklist; viewable and editable on Activity Event detail page. Remark: 抽選予定/－ | Activity Event.Lottery Status | optional / editable | [SF] |
| BR-56 | AC2/AC3 | Activity Event has field 'Departure Point' (JP: 出発地), type Text(40); viewable and editable on Activity Event detail page | Activity Event.Departure Point | optional / editable | [SF] |
| BR-57 | AC2/AC3 | Activity Event has field 'Staffing Capacity' (JP: スタッフ定員), type Number(18,0); viewable and editable on Activity Event detail page. Remark: no validation; staffing may exceed capacity | Activity Event.Staffing Capacity | optional / editable | [SF] |
| BR-58 | AC2/AC3 | Activity Event has field 'Inn Name' (JP: 宿名), type Text(40); viewable and editable on Activity Event detail page | Activity Event.Inn Name | optional / editable | [SF] |
| BR-59 | AC2/AC3 | Activity Event has field 'Cancelled Flag' (JP: 中止フラグ), type Checkbox; viewable and editable on Activity Event detail page. Remark: TBC | Activity Event.Cancelled Flag | optional / editable | [SF] |
| BR-60 | AC2/AC3 | Activity Event has field 'Cancelled Date' (JP: 中止日), type Date/Time; viewable and editable on Activity Event detail page. Remark: TBC | Activity Event.Cancelled Date | optional / editable | [SF] |
| BR-61 | AC2/AC3 | Activity Event has field 'Cancelled Reason' (JP: 中止理由), type Text(80); viewable and editable on Activity Event detail page. Remark: TBC | Activity Event.Cancelled Reason | optional / editable | [SF] |
| BR-62 | AC1 | Existing core Event Management features (create/edit Event Master, Activity Event, add participants/staff, booking, attendance, notifications) work unchanged on Koyu org with the new fields present | — | — | [SF] |
| BR-63 | AC1 | New fields are information-only: no validation, no automation, no impact on other logic (PBT-1837 comment: 'No validation. Just labeling feature') | — | optional | [SF] |
| BR-64 | AC1 | Staffing Capacity is NOT validated: assigning more staff than Staffing Capacity is allowed | Activity Event.Staffing Capacity | optional | [SF] |
| BR-65 | AC2 | Event Staff Detail page (PBT-3542) shows new staff fields in 'Event Participation Info' section, plus Form Info and System Info sections; header shows Staff Name, Working Time, Activity Event, Master Event | — | — | [SF] |
| BR-66 | AC2 | Event Staff Detail page is reachable from Event Staff list | — | — | [SF] |
| BR-67 | AC2 | Event Participant Detail page (PBT-3047 / LT-101735) shows new participant fields | — | — | [SF] |
| BR-68 | AC3 | Each new field can be edited inline (pencil) or via Edit button and saved | — | editable | [SF] |
| BR-69 | AC3 | Number fields reject values exceeding defined precision (e.g. Number(3) > 999, Number(1) > 9, Number(2,1) > 99.9 or >1 decimal) | — | optional | [SF] |
| BR-70 | AC3 | Text fields reject values exceeding defined length (Text(3), Text(20), Text(40), Text(80), Text(200), Text(400)) | — | optional | [SF] |
| BR-71 | AC3 | Emergency Contact Phone Number is Phone type (format per Salesforce Phone) | Event Staff.Emergency Contact Phone Number | optional | [SF] |
| BR-72 | AC3 | Mandatory cancellation fee is unique (case-insensitive) across Event Participant records - duplicate value rejected | Event Participant.Mandatory cancellation fee | optional | [SF] |
| BR-73 | AC3 | Mandatory cancellation fee accepts '0' as distinct from blank | Event Participant.Mandatory cancellation fee | optional | [SF] |
| BR-74 | AC3 | Has Food Allergy and Food Allergy are independent (no dependency/validation between checkbox and text) | Event Staff.Has Food Allergy | optional | [SF] |
| BR-75 | AC3 | Has Animal Allergy and Animal Allergy are independent (no dependency/validation between checkbox and text) | Event Staff.Has Animal Allergy | optional | [SF] |
| BR-76 | AC4 | New fields of Event Participant can be created/updated via CSV import (PBT-1838 / LT-101737) | — | — | [SF] |
| BR-77 | AC4 | New fields of Event Staff can be created/updated via CSV import (PBT-1838 / LT-101737) | — | — | [SF] |
| BR-78 | AC4 | New fields of Activity Event can be created/updated via CSV import (Import Activity Event) | — | — | [SF] |
| BR-79 | AC4 | Picklist / multi-select picklist values in CSV must match defined values | — | — | [SF] |
| BR-80 | AC4 | PS confirmed CSV must include at least: Participant Group, Staff Group, Staff Role (PBT-1837 comment 2026-02-17) | — | — | [SF] |
| BR-81 | AC1 | JP translations: labels shown in Japanese when user language = JA | — | — | [SF] |
| BR-82 | AC1 | Feature is Koyu OOP: fields exist only on Koyu org; not in core erp-salesforce repo (no field metadata in packages/event on origin/develop) | — | — | [SF] |
| BR-83 | AC3 | Travel Cost to Minami-Urawa accepts 0..999 (Number(3)); 1000 rejected — follow PRD (user decision) | Event Staff.Travel Cost to Minami-Urawa | optional | [SF] |
| BR-84 | AC3 | Other Travel Cost fields accept 0..9999 (Number(4)); 10000 rejected | Event Staff.Travel Cost to * | optional | [SF] |
| BR-85 | AC3 | Mandatory cancellation fee: second participant (same or different Activity Event / Event Master) saving an existing value is rejected with duplicate error | Event Participant.Mandatory cancellation fee | optional | [SF] |
| BR-86 | AC3 | Mandatory cancellation fee: uniqueness is case-insensitive ('abc' vs 'ABC' duplicate) | Event Participant.Mandatory cancellation fee | optional | [SF] |
| BR-87 | AC3 | Mandatory cancellation fee: blank on many participants is allowed (unique ignores null) | Event Participant.Mandatory cancellation fee | optional | [SF] |
| BR-88 | AC3 | Mandatory cancellation fee: value freed after the holding participant is cleared/deleted can be reused | Event Participant.Mandatory cancellation fee | optional | [SF] |
| BR-89 | AC4 | CSV import with duplicate Mandatory cancellation fee (within file or vs existing) fails only those rows | Event Participant.Mandatory cancellation fee | optional | [SF] |
| BR-90 | AC1 | Lottery move (update participant Activity_Event__c Loss→Win AE via CSV or UI) keeps all OOP field values on the participant | Event Participant.* | optional | [SF] |
| BR-91 | AC2 | Event Staff Detail opened from 'Staff Detail' column of Event Staffs list on Activity Event / Master Staff list | — | — | [SF] |
| BR-92 | AC3 | Invoice No is a lookup to Invoice; Figma shows no edit pencil — editability to confirm | Event Participant.Invoice No | lookup | [SF] |

---

## Conflict & Gap Analysis

### Conflicts with Existing System

| # | Tag | Source | AC | Description |
|---|---|---|---|---|
| F-01 | [CONFLICT] | Confluence 2687959044 Additional Fields | AC3 | Unique constraint means only ONE participant in the org can hold '0' (or any amount). Remark implies the same value on many participants. Figma 67:810 also shows currency '¥2,300'. ✅ Saving a unique new value succeeds; blank allowed on many records · ❌ 2nd participant with same value (incl. '0', case variant) rejected with duplicate error |
| F-02 | [CONFLICT] | Confluence 2474934351 Outdoor Event | AC2 | Additional Fields PRD defines only 3 'Lottery Winning Course' fields (winning result, not preferences). Preference fields for daily upsert are missing or out of scope. ✅ 3 winning-course fields exist and are editable/importable · ❌ No preference fields present — gap vs Outdoor flow |
| F-03 | [CONFLICT] | Figma MGTsX8TzwApFMOOvpxKkXf 67:1073 | AC2 | Figma shows date only (2026/03/16, 2026/02/13). PRD remark on Staff Cancel Date still TBC. ✅ Field stores and shows per implemented type · ❌ Time component shown/required unexpectedly |
| F-11 | [REGRESSION RISK] | epics/OOP/koyu/LT-101735-event-participant-detail-page/test-cases/LT-101735-event-participant-detail-page.md | AC2 | Existing TC is generic; layout now inserts 'Event Participation Info' between Order Info and Form Submission. Form Submission section (LT-109454 06-sf-participant-detail-status) must still render. ✅ All 11 fields in section; Form Submission still present · ❌ Section order broken / Form Submission missing |
| F-12 | [REGRESSION RISK] | epics/OOP/koyu/LT-101737-event-participant-staff-csv-import/test-cases/event-participant-staff-csv-import.md | AC4 | New Unique field + 61 new columns in import; existing import TCs only use core columns. Row failure on unique field blocks core column updates in the same row. ✅ Core-only CSV still imports as before · ❌ Row with OOP duplicate fails whole row |
| F-13 | [EXTENDED] | Confluence 2474934351 Outdoor Event | AC1 | OOP values on participant must survive AE move (Loss → Win AE) via UI and CSV. ✅ All OOP values unchanged after move · ❌ Values cleared/reset |
| F-14 | [EXTENDED] | Figma MGTsX8TzwApFMOOvpxKkXf 67:1073 | AC2 | Header: Staff Name, Working Time, Activity Event, Master Event; buttons Edit, View on Backoffice; sections Event Participation Info (40 fields), Form Info, System Info; opened from 'Staff Detail' column on AE Event Staffs list. ✅ Page renders per Figma · ❌ Missing fields/sections |
| F-15 | [EXTENDED] | PBT-1837 comment | AC1 | Information-only fields. ✅ Unchecked + text saved; staff count > capacity allowed · ❌ Validation blocks save |

### Missing in Requirements

| # | Tag | Source | Description |
|---|---|---|---|
| F-04 | [MISSING BEHAVIOR] | Confluence 2687959044 Additional Fields | Participant 'Canceled Date' (manual) vs core Cancellation_Request_Date__c + Koyu cancel flow (PBT-3047 Note4, LT-94674); Staff Cancel Date vs Event Staff Status; AE Cancelled Flag/Date/Reason vs Event_Status__c=Cancelled. No rule whether they sync or stay independent. |
| F-05 | [MISSING BEHAVIOR] | Confluence 2687959044 Additional Fields | Values not defined for: Staff Departure Point, Staff Rental Sleeping Bag, Staff Additional Rental (multi), Staff Ski Level, Training Candidate Dates (multi), Grade at Participation. Information Sheet (Google) not accessible. |
| F-06 | [MISSING BEHAVIOR] | Confluence 2687959044 Additional Fields | Notation ambiguous: SF Number(2,1) = 2 integer + 1 decimal → max 99.9. Staff weight ≥100 kg cannot be stored. |
| F-07 | [MISSING BEHAVIOR] | Confluence 2687959044 Additional Fields | No Figma/detail-page placement for EM fields (Direct Debit Date, Cancellation Fee Date) and AE fields (Course Code, Lottery Status, Departure Point, Staffing Capacity, Inn Name, Cancelled *). AE Figma 67:380 does not show them. Lottery Status values '抽選予定/－' EN unclear. |
| F-08 | [UNDOCUMENTED IN AC] | Figma MGTsX8TzwApFMOOvpxKkXf 67:810 | AC3 says all fields editable; Figma shows Invoice No as read-only link. Necessity of Invoice No is also TBC in PRD. |
| F-09 | [UNDOCUMENTED IN AC] | Confluence 2687959044 Additional Fields | How roster is produced is undefined (report? Download Participant CSV?). Download Participant CSV (LT-101737, PX-3785) may need new columns. |
| F-10 | [ROLE GAP] | scheduling-feature-permission-matrix.csv | FLS for 61 fields per PSG (full_access, center_level_edit, bo_teacher) undefined; staff role sensitive data (allergy, emergency phone, weight) may need restriction. |
| F-16 | [MISSING BEHAVIOR] | PBT-3542 (Core) vs LT-98075 (OOP) | Behavior on non-Koyu orgs undefined: does Staff Detail show an empty 'Event Participation Info' section? |

#### Figma discrepancies

| Tag | Node | Description |
|---|---|---|
| [SPEC-FIGMA MISMATCH] | 67:1073 | Travel Cost to Minami-Urawa: PRD Number(3) (max 999) but Figma sample 4000; other Travel Cost fields are Number(4). PRD JP label also duplicates 南浦和までの所要時間 (time) instead of 交通費 (cost). RESOLVED: follow PRD Number(3). |
| [SPEC-FIGMA MISMATCH] | 67:1073 | Staff Cancel Date: PRD Date/Time (TBC) but Figma shows date only (2026/03/16). |
| [SPEC-FIGMA MISMATCH] | 67:1073 | Confirmed Training Date: PRD Date/Time but Figma shows date only (2026/02/13). |
| [UNDOCUMENTED IN AC] | 67:1073 | Staff detail page header highlights (Staff Name, Working Time, Activity Event, Master Event), 'View on Backoffice' button, 'Form Info' section and Activity/Chatter panel are not in PRD AC. |
| [UNDOCUMENTED IN AC] | 67:1073 | All 40 staff OOP fields grouped in one section 'Event Participation Info' - section name/order not in PRD. |
| [SPEC-FIGMA MISMATCH] | 67:810 | Mandatory Cancellation Fee shown as currency '¥2,300' but PRD = Text(8) Unique (text to distinguish 0). |
| [UNDOCUMENTED IN AC] | 67:810 | Participant OOP fields in section 'Event Participation Info' between Order Info and Form Submission; Invoice No shown as link without edit pencil (read-only?) while AC3 says all fields editable. |
| [UNDOCUMENTED IN AC] | 67:380 | Event Staff Detail is opened via 'Staff Detail' (record number) column in Event Staffs related list on Activity Event. |

### Lesson-Learned Risks

| # | Incident | Date | AC | Risk | Guardrail |
|---|---|---|---|---|---|
| 1 | Aso — Duplicate Students on Lesson Copy Due to Missing Unique_Key__c Backfill | 2026-06-18 | AC4 | Daily participant upsert / lottery-move CSV (LT-101737) rows carrying a duplicate fee value (e.g. '0' for 2 participants) are rejected as a whole row → the participant's Activity Event / preference data in that row is NOT updated, and staff may miss it in the Data Importer error result. | Test CSV upsert with duplicate fee within file and vs existing record; verify only those rows fail, other columns of the failed row are not partially saved, and the error is visible. Ask PO whether Unique is really intended. |
| 2 | Cross-Domain — Incident Prevention Patterns for Event, Calendar, Live Lesson, and Lesson-Learn Flows | 2026-09-21 | AC4 | Re-importing the same CSV, or a CSV with blank OOP columns, may wipe previously entered values (Data Importer blank handling) or create duplicates if Salesforce ID is missing. | Test: re-import same file twice → no change/duplicate; import with blank OOP cells → values kept or cleared per importer setting (confirm expected); import without Id → create path, not duplicate on existing participant. |

### E2E Scenario Impact

| Scenario | Title | Impact | Action |
|---|---|---|---|
| E2E-07 | Event Master — Booking, Mobile Interaction & Status | Step 7 participant detail now has Event Participation Info section | UPDATE (add check of OOP section, Koyu only) |
| E2E-NEW | Koyu Outdoor Event — import, lottery move, OOP info maintenance | No scenario covers Koyu outdoor flow: CSV upsert → lottery move → staff/participant OOP info edit | CREATE |

### Org metadata vs PRD (koyu-extuat describe, 2026-11-15)

Read-only `sf sobject describe` + FieldPermissions on **koyu-extuat** (assumed to be the "Koyu" test org — confirm). SF precision = total digits (Number(2,1) in PRD = precision 3, scale 1).

**Event Master (2/2 present):** Koyu_DirectDebit_Date__c Date, Koyu_Date_CancellationFee__c Date — match.

**Activity Event (5/8 present):**
| PRD field | Org | Diff |
|---|---|---|
| Course Code Text(3) | Koyu_Course_Code__c Text(3) | ✅ |
| Lottery Status 抽選予定/－ | Koyu_Lottery_Satatus__c (API typo "Satatus") 抽選予定/－ | ✅ values; API name typo |
| Departure Point Text(40) | Koyu_Departure_Point__c Text(40) | ✅ |
| Staffing Capacity Number(18,0) | Koyu_Staffing_Capacity__c 18,0 | ✅ |
| Inn Name Text(40) | Koyu_Inn_Name__c Text(40) | ✅ |
| Cancelled Flag / Cancelled Date / Cancelled Reason | — | ❌ **missing** (PRD marked TBC) |
| — | Lodge_demo__c 宿名 Text(100), Lottery_Status_demo__c 抽選予定 (抽選なし/抽選あり) | ⚠️ demo fields with the **same JP labels** as the real fields |

**Event Participant (7/11 present, + 31 extra fields):**
| PRD field | Org | Diff |
|---|---|---|
| 1st/2nd/3rd Lottery Winning Course Text(3) | Koyu_WinningCourse_1st/2nd/3rdLottery__c Text(3) | ✅ |
| Group Number Number(2,0) | Koyu_Group_Number__c 2,0 | ✅ |
| Student Departure Point Text(40) | Koyu_Student_Departure_Point__c Text(40) | ✅ |
| Grade at Participation Picklist | Koyu_Grade_At_Participation__c **Lookup** | ⚠️ type differs |
| Individual 個別/個別案件 | Koyu_Individual_Type__c | ✅ |
| Canceled Date Date (manual) | Koyu_Cancel_Date__c Date **and** Koyu_Cancel_Date_Manual__c Date (キャンセル日（手入力）) | ⚠️ two fields — which is the PRD one? |
| Other Emails Text(400) | — | ❌ missing |
| Invoice No Lookup(Invoice) | — | ❌ missing |
| Mandatory cancellation fee Text(8) Unique | — | ❌ missing (Q1 Unique risk moot unless added) |
| — | 6 preference fields Koyu_1stChoice/2ndChoice_1st/2nd/3rdLottery__c Text(3) | ℹ️ answers Q3: preference fields exist (from another ticket?) |
| — | Emergency contacts ①② (name/relationship/TEL), Height/Weight/Shoe, Ski level, rentals, adult/children/infant counts, photo permission, cancel reason, demo fields | ℹ️ not in LT-98075 — other ticket; out of scope here |

**Event Staff (40/40 present):** differences only:
| PRD | Org | Diff |
|---|---|---|
| Staff Cancel Date Date/Time | Date | ⚠️ Q5 → org = Date |
| Staff Departure Point Picklist | Text(80) | ⚠️ |
| Staff Additional Rental Multi-picklist | Multi-picklist with **0 active values** | ❌ nothing can be selected (also Participant Koyu_Rental_Add__c) |
| Emergency Contact Name Text(20) | Text(255) | ⚠️ |
| Travel Cost to Minami-Urawa Number(3) | Number(4) | ⚠️ conflicts with the 2026-11-13 decision "follow PRD Number(3)" |
| Training Candidate Dates Multi-picklist | Text(200) | ⚠️ |
| Confirmed Training Date Date/Time | Date | ⚠️ |
| Staff Height Number(3) | Number(3,1) (999.9) | ⚠️ decimals allowed |
| Staff Weight Number(2,1) | Number(3,1) (999.9) | ✅ answers Q7 (100 kg+ allowed) |
| Picklist values | Role 宿長/救護/浮き; Gender 男子班/女子班; Sleeping Bag 要/不要; Ski Level 5 values (スキーコースには申し込んでいない / はじめて / ベーシック / ステップアップ / エキスパートスキークラス) | ✅ answers Q6 partly |

**Field-level security (sample fields):**
- Staff fields (Height, Food Allergy …): **edit only via permission set "Koyu Event New Fields"** (1 active user, in no PSG) + some profiles. 野外体験部_編集_権限セットグループ (Outdoor Event edit) = **read only** → Event PIC cannot edit staff info (AC3).
- AE / EM fields: same — 野外体験部_編集 read only.
- Participant fields: edit via 野外体験部_編集 + イベント参加者_インポート + Koyu Event New Fields ✅.
- Teachers (教室_講師_権限セットグループ) can **read** staff allergy / emergency contact / height-weight → Q10.

### New questions from the org check

12. **[CONFLICT]** Participant fields Other Emails, Invoice No, Mandatory cancellation fee and AE Cancelled Flag/Date/Reason are not on koyu-extuat. Dropped from scope, or deploy pending?
13. **[ROLE GAP]** 野外体験部_編集 PSG has read-only on all Staff / AE / EM OOP fields; only permission set "Koyu Event New Fields" (1 user, no PSG) can edit. Should it be added to 野外体験部_編集?
14. **[MISSING BEHAVIOR]** Staff/Participant "レンタル（追加）" multi-picklist has no values — nothing can be selected. Values?
15. **[CONFLICT]** Travel Cost to Minami-Urawa is Number(4) on org (Figma 4000), PRD Number(3). Our 2026-11-13 decision was "follow PRD". Test against PRD (expect bug) or accept org?
16. **[UNDOCUMENTED IN AC]** Participant has two cancel-date fields (キャンセル日 and キャンセル日（手入力）); AE/Participant have demo fields with duplicate JP labels (宿名, 抽選予定). Which are real; will demo fields be removed before prod?
17. **[CONFLICT]** Type differences: Grade at Participation (Lookup vs Picklist), Staff Departure Point (Text 80 vs Picklist), Training Candidate Dates (Text 200 vs Multi-picklist), Emergency Contact Name (255 vs 20), Height (3,1 vs integer). Accept org as final?

### Constraint-driven test focus (user request 2026-11-13)

Constraint-vs-business risks must become explicit test cases, not only questions:

- **Mandatory cancellation fee (Unique, case-insensitive):** duplicate value on 2nd participant (same AE / other AE / other Event Master) rejected; '0' duplicate rejected; 'abc' vs 'ABC' rejected; blank on many participants allowed; value reusable after clear/delete; CSV import with duplicate (in-file and vs existing) fails only those rows; 9-char value rejected.
- **Travel Cost to Minami-Urawa Number(3):** 999 saved, 1000 rejected (UI + CSV). Other Travel Cost Number(4): 9999 saved, 10000 rejected.
- **Number precision:** Number(1) Available Participation Count 9 / 10; Number(3) Height & Travel Time 999 / 1000; Number(2,1) Weight & Shoe Size 99.9 / 100 / 26.55; Number(2,0) Group Number 99 / 100 / 1.5.
- **Text length:** Text(3) 3 / 4 chars; Text(20) Emergency Contact Name; Text(40); Text(80); Text(200); Text(400) Other Emails.
- **Lottery move:** OOP values unchanged after participant AE change (UI + CSV).
- **CSV idempotency:** re-import same file; blank OOP cells.

### Assumptions Made

- Number(p,s) follows Salesforce notation (p = integer digits, s = decimals).
- Fields are information-only; no trigger/flow reacts to them (PBT-1837 comment).
- New fields appear only on Koyu org; CSV import uses existing LT-101737 Data Importer entry points.
- Figma section name "Event Participation Info" is used for Staff and Participant detail pages.

---

## Clarification Questions

1. **[CONFLICT]** (AC3) Event Participant 'Mandatory cancellation fee' is Text(8) **Unique (case-insensitive)**. With Unique, only one participant in the whole org can hold '0' (or '5000'), but the PRD remark says it is used to apply e.g. a 0-yen fee regardless of policy — normally to many participants. Is Unique intended? If not, please remove it. Also Figma shows '¥2,300' (currency) — should it display as plain text?
   _Evidence: F-01; PRD Additional Fields; Figma 67:810_
2. **[LESSON-LEARNED RISK]** (AC4) If Unique stays: in the daily participant CSV upsert / lottery move (LT-101737), a row with a duplicate fee value will fail as a whole row, so that participant's AE move or other data is not updated. Is this acceptable to Koyu operations?
   _Evidence: F-17; lesson-learned 2026-06-18_
3. **[CONFLICT]** (AC2) Outdoor Event PRD (2-2) says the daily upsert stores up to **6 preference fields** (1st-round 1st/2nd choice, 2nd-round …). This ticket only has 3 'Lottery Winning Course' fields. Are the preference fields out of scope / handled elsewhere?
   _Evidence: F-02; Confluence 2474934351_
4. **[MISSING BEHAVIOR]** (AC1) Cancel fields: Participant 'Canceled Date' (manual) vs core 'Cancellation Request Date' / Koyu cancel flow; Staff 'Staff Cancel Date' vs Event Staff Status; AE 'Cancelled Flag/Date/Reason' vs Event Status = Cancelled. Confirm they are fully independent (no sync either way)?
   _Evidence: F-04_
5. **[CONFLICT]** (AC2) Staff Cancel Date and Confirmed Training Date are Date/Time in PRD but Figma shows date only. Which type was implemented / is expected?
   _Evidence: F-03_
6. **[MISSING BEHAVIOR]** (AC3) Picklist values are not defined in the PRD for: Staff Departure Point, Staff Rental Sleeping Bag, Staff Additional Rental, Staff Ski Level, Training Candidate Dates, Grade at Participation (+ Lottery Status EN label). Please share the final value list (EN/JP) — the Information Sheet link is not accessible to QA.
   _Evidence: F-05_
7. **[MISSING BEHAVIOR]** (AC3) Staff Weight / Shoe Size are Number(2,1) → max 99.9. A staff weight of 100 kg+ cannot be saved. Is that OK?
   _Evidence: F-06_
8. **[MISSING BEHAVIOR]** (AC2) Where are the new **Event Master** (Direct Debit Date, Cancellation Fee Date) and **Activity Event** fields shown? No Figma for them; AE Figma does not include them. Is the standard record Details section expected?
   _Evidence: F-07_
9. **[UNDOCUMENTED IN AC]** (AC3) Invoice No has no edit pencil in Figma (AC3: all fields editable). Should Invoice No be editable? Also, how is the 'group roster' for Group Number produced — via Download Participant CSV or a report?
   _Evidence: F-08, F-09_
10. **[ROLE GAP]** (AC2) Which permission sets get view/edit on the new fields? Staff fields include sensitive data (allergy, emergency contact, height/weight) — should non-editor users / teachers be restricted?
   _Evidence: F-10_
11. **[MISSING BEHAVIOR]** (AC1) Event Staff Detail page is Core (PBT-3542) but OOP fields exist only on Koyu. On other orgs, should the 'Event Participation Info' section be hidden (not empty)?
   _Evidence: F-16_

---

## Related Specs

- `epics/OOP/koyu/LT-101737-event-participant-staff-csv-import/spec.md` — CSV import entry points + upsert by Salesforce ID (AC4).
- `epics/event/LT-109454-form-integration-event-master/spec.md` — Form Submission section on Participant Detail must remain.

## Related Test Cases

- `epics/OOP/koyu/LT-101735-event-participant-detail-page/test-cases/LT-101735-event-participant-detail-page.md` — "Koyu OOP fields - Field set appears" (suite 3185) → UPDATE with concrete 11-field list + edit.
- `epics/OOP/koyu/LT-101737-event-participant-staff-csv-import/test-cases/event-participant-staff-csv-import.md` — PX-28145..28162 (suite 3530) regression; add OOP columns.
- `epics/event/LT-109454-form-integration-event-master/test-cases/06-sf-participant-detail-status.md` — Participant detail layout regression.

## QASE Coverage Gaps

- AC2 — Event Staff Detail page: no existing case (navigation, header, 40 fields, Form Info, View on Backoffice).
- AC2/AC3 — Event Master + Activity Event new fields: no case.
- AC3 — Edit + boundary per field type (Text length, Number precision, Phone, Checkbox, Picklist, Multi-picklist, Lookup, Date, Date/Time).
- AC3 — Mandatory cancellation fee uniqueness (see constraint focus).
- AC4 — CSV import of OOP columns (Participant, Staff, AE) incl. invalid picklist, over-length, duplicate unique, blank cells, re-import.
- AC1 — Lottery move keeps OOP values; core cancel flow unaffected; JP labels; non-Koyu org unaffected.

## Qase Import (2026-11-26)

- Parent suite **3943** "[Koyu2] OOP | 523 - Add some fields for Event Participant and Staff (LT-98075)" under Koyu2 (3296).
- 3944 Event Staff – PX-32577..32590 (14) · 3945 Event Participant – PX-32591..32597 (7) · 3946 Activity Event & Event Master – PX-32598..32602 (5).
- All 26 re-fetched and matched the local CSV (title, preconditions, steps). Status Draft, Manual.

## Source of truth update — PS field list v6 + Slack thread (2026-11-26)

- Slack #C0BNUQF28TT thread 2026-08-24 (Long ↔ Maria Nawatani): **Koyu PS created the fields directly on the org**; dev (Long) only built the record pages and dragged fields in. PS finished on Koyu ExtUAT 2026-09-11 and shared the list `イベント追加項目_API補完_v6.xlsx` (Drive 1J_4FxRtMTXdWV7-ghPnoPjPt2mVJR3iP).
- Maria 2026-09-15: Invoice Number / Other Emails — "if PS didn't add those fields, please ignore"; Event Staff "View on Backoffice" button — not needed anymore.
- **Testing basis = PS list v6, not PRD v8.** Scope = 84 fields: Event Master 2, Activity Event 5, Event Staff 40, Event Participant 37.
- Org diff (koyu-extuat-2, 2026-11-26): all 84 present; API names, JP labels, types/lengths and picklist values match the PS list 100%. Only extra org field: EP Koyu_Event_Comment_Calc__c (other ticket).
- Out of scope per PS list: AE 中止フラグ/中止日 (→ イベントステータス), 中止理由 (→ 管理用詳細), EP その他のメール (mail function spec not fixed). Not in PS list: 請求書番号, 強制適用キャンセル料 (purpose covered by キャンセル日（手入力）: back-date cancel day so fee = 0).
- Questions closed by the PS list: Q1/Q2 (Unique fee — field dropped), Q3 (6 preference fields in scope), Q4 AE part, Q5 (Date), Q6 (values listed), Q7 (Weight 999.9), Q9 Invoice, Q12, Q14 (Additional Rental empty by design — global value set Koyu_Rental_Add_Options, items added after go-live), Q15 (Minami-Urawa cost = 数値(4)), Q16 (both cancel dates real), Q17 (types per list).
- Still open: Q10/Q13 → Event team PSG 野外体験部_編集 has read-only FLS on Staff / AE / EM fields (edit only in PS "Koyu Event New Fields", assigned to Manabie PSAdmin only). See pm-questions.md Q-C. Q11 (core page on non-Koyu org) unchanged.
- Cases updated 2026-11-26: 14 changed (PX-32577, 32580, 32582, 32585–32587, 32589, 32591–32595, 32597, 32599), 3 new (PX-32603..32605) → 29 cases; Qase backup of the old 14 in session scratchpad.
