# Execution Order — LT-109454 (Qase run 3849)

Run: https://app.qase.io/run/PX/dashboard/3849 · Ticket: LT-112376 · 115 cases

Thứ tự: cơ bản → phức tạp; dữ liệu đợt trước dùng lại cho đợt sau; case phá dữ liệu để cuối. Qase không hỗ trợ sắp xếp case tuỳ ý trong run, nên dùng file này làm checklist (tìm PX ID trong run để ghi kết quả).

## 1. Làm quen phía Salesforce (14)

Mở Event Master, tab Forms, popup Add Form, attach form. Tạo sẵn dữ liệu dùng cho đợt 2–3.

| # | Case | Title |
|---|---|---|
| 1 | [PX-29858](https://app.qase.io/case/PX-29858) | [Web Form] [EventMaster] EventMaster Detail with EN language - Forms tab - Verify the Forms tab display element in EventMaster |
| 2 | [PX-29859](https://app.qase.io/case/PX-29859) | [Web Form] [EventMaster] EventMaster Detail with JP language - Forms tab - Verify the Forms tab display element in EventMaster |
| 3 | [PX-29871](https://app.qase.io/case/PX-29871) | [Web Form] [EventMaster] EventMaster Detail with EN language - Forms tab - Add Form - Verify the Add Form popup display element correctly |
| 4 | [PX-29872](https://app.qase.io/case/PX-29872) | [Web Form] [EventMaster] EventMaster Detail with JP language - Forms tab - Add Form - Verify the フォームの追加 (Add Form) popup display element correctly |
| 5 | [PX-29873](https://app.qase.io/case/PX-29873) | [Web Form] [EventMaster] EventMaster Detail with EN language - Forms tab - Assign a Form - Verify the toast message display message follow EN language |
| 6 | [PX-29875](https://app.qase.io/case/PX-29875) | [Web Form] [EventMaster] EventMaster Detail with JP language - Forms tab - Assign a Form - Verify the toast message display message follow JP language |
| 7 | [PX-29879](https://app.qase.io/case/PX-29879) | [Web Form] [EventMaster] EventMaster Detail with JP language - Forms tab - Assign a Form - Verify the toast message display message follow JP language |
| 8 | [PX-29874](https://app.qase.io/case/PX-29874) | [Web Form] [EventMaster] EventMaster Detail with EN language - Forms tab - Assign a Form - Verify the FormConfig add and update correctly |
| 9 | [PX-29876](https://app.qase.io/case/PX-29876) | [Web Form] [EventMaster] EventMaster Detail with EN language - Forms tab - Assign multi Form - Verify the FormConfig add and update correctly |
| 10 | [PX-30858](https://app.qase.io/case/PX-30858) | Event Master – Forms Tab – Attach Form – Staff with edit access attaches a form and it becomes required for participants |
| 11 | [PX-30867](https://app.qase.io/case/PX-30867) | Event Master – Forms Tab – Staff with edit access – Existing tabs unaffected by the new Forms tab |
| 12 | [PX-30862](https://app.qase.io/case/PX-30862) | Event Master – Add Form – Form Config in Draft status – Form not offered |
| 13 | [PX-30860](https://app.qase.io/case/PX-30860) | Event Master – Add Form – Form already attached to another Event Master – Form not offered |
| 14 | [PX-30863](https://app.qase.io/case/PX-30863) | Event Master – Add Form – No form available to add – Empty message shown |

## 2. Luồng chính trên Learner App (21)

Participant / phụ huynh thấy form, mở form, lưu nháp, submit.

| # | Case | Title |
|---|---|---|
| 15 | [PX-30881](https://app.qase.io/case/PX-30881) | Learner App – Submit Required Forms – Staff-assigned participant student – All required forms listed |
| 16 | [PX-30883](https://app.qase.io/case/PX-30883) | Learner App – Submit Required Forms – Parent linked to participant student – Same forms listed |
| 17 | [PX-30891](https://app.qase.io/case/PX-30891) | Learner App – Submit Required Forms – Participant student in English – Section title and form list shown as design |
| 18 | [PX-30021](https://app.qase.io/case/PX-30021) | [Web Form] [Event Master] EventMaster assign Form - Learner app - Activity Event - Verify the Form display in "Submit Required Forms" with JP language |
| 19 | [PX-30022](https://app.qase.io/case/PX-30022) | [Web Form] [Event Master] EventMaster assign Form - Learner app - Activity Event - Verify the Form display in "Submit Required Forms" with EN language |
| 20 | [PX-30892](https://app.qase.io/case/PX-30892) | Learner App – Required Form – Never opened – Listed without status tag and opens a new form |
| 21 | [PX-29916](https://app.qase.io/case/PX-29916) | [Web Form] [Event Master] EventMaster assign Form - Learner app (Parent account) - View Form - Verify the system insert FormQueue and FormSubmission on SF |
| 22 | [PX-29918](https://app.qase.io/case/PX-29918) | [Web Form] [Event Master] EventMaster assign Form - Learner app (Parent account) - View Form - Verify the FormBuilder prefill data correctly |
| 23 | [PX-29921](https://app.qase.io/case/PX-29921) | [Web Form] [Event Master] EventMaster assign Form - Learner app (Student account) - View Form - Verify the system insert FormQueue and FormSubmission on SF |
| 24 | [PX-29922](https://app.qase.io/case/PX-29922) | [Web Form] [Event Master] EventMaster assign Form - Learner app (Student account) - View Form - Verify the FormBuilder prefill data correctly |
| 25 | [PX-30897](https://app.qase.io/case/PX-30897) | Learner App – Required Form – Save as Draft in English – Draft message and Draft status shown |
| 26 | [PX-30898](https://app.qase.io/case/PX-30898) | Learner App – Required Form – Save as Draft in Japanese – Japanese draft message shown |
| 27 | [PX-30893](https://app.qase.io/case/PX-30893) | Learner App – Required Form – Draft saved – Continue Form button and Draft tag shown |
| 28 | [PX-29919](https://app.qase.io/case/PX-29919) | [Web Form] [Event Master] EventMaster assign Form - Learner app (Parent account) - View Form with Draft status - Verify the FormBuilder prefill data correctly |
| 29 | [PX-29923](https://app.qase.io/case/PX-29923) | [Web Form] [Event Master] EventMaster assign Form - Learner app (Student account) - View Form with Draft status - Verify the FormBuilder prefill data correctly |
| 30 | [PX-30899](https://app.qase.io/case/PX-30899) | Learner App – Required Form – Submit in English – Submit message and Submitted tag shown |
| 31 | [PX-30900](https://app.qase.io/case/PX-30900) | Learner App – Required Form – Submit in Japanese – Japanese submit message shown |
| 32 | [PX-30905](https://app.qase.io/case/PX-30905) | Learner App – Required Form – Already submitted – Form opens read-only and cannot be submitted again |
| 33 | [PX-29920](https://app.qase.io/case/PX-29920) | [Web Form] [Event Master] EventMaster assign Form - Learner app (Parent account) - View Form with Submit status - Verify the FormBuilder render data with View-Only mode |
| 34 | [PX-29924](https://app.qase.io/case/PX-29924) | [Web Form] [Event Master] EventMaster assign Form - Learner app (Student account) - View Form with Submit status - Verify the FormBuilder render data with View-Only mode |
| 35 | [PX-30902](https://app.qase.io/case/PX-30902) | Learner App – Required Form – Processing completed – Submitted tag still shown |

## 3. Staff xem status trên Participant detail (9)

Dùng lại dữ liệu của đợt 2.

| # | Case | Title |
|---|---|---|
| 36 | [PX-30919](https://app.qase.io/case/PX-30919) | Event Participant Detail – Form Submission – Event Master with two required forms – Section lists every form with name and status in English |
| 37 | [PX-30920](https://app.qase.io/case/PX-30920) | Event Participant Detail – Form Submission – Staff language Japanese – Section labels shown in Japanese |
| 38 | [PX-30921](https://app.qase.io/case/PX-30921) | Event Participant Detail – Form Submission – Form never opened – Status Form Sent |
| 39 | [PX-30922](https://app.qase.io/case/PX-30922) | Event Participant Detail – Form Submission – Form saved as Draft – Status Draft |
| 40 | [PX-30923](https://app.qase.io/case/PX-30923) | Event Participant Detail – Form Submission – Form submitted – Status Submitted |
| 41 | [PX-30924](https://app.qase.io/case/PX-30924) | Event Participant Detail – Form Submission – Processing finished – Status Completed |
| 42 | [PX-30927](https://app.qase.io/case/PX-30927) | Event Participant Detail – Form Submission – Event Master without required forms – Empty message shown |
| 43 | [PX-30928](https://app.qase.io/case/PX-30928) | Event Participant Detail – Form Submission – Student in two Activity Events – Same status on both participant records |
| 44 | [PX-30929](https://app.qase.io/case/PX-30929) | Event Participant Detail – New Form Submission section – Existing sections still shown |

## 4. Phân quyền và vai trò (9)

Ai thấy / không thấy form, switch student, feature flag.

| # | Case | Title |
|---|---|---|
| 45 | [PX-30864](https://app.qase.io/case/PX-30864) | Event Master – Forms Tab – Staff without Event_Forms_Staff permission set – Forms tab not visible |
| 46 | [PX-30882](https://app.qase.io/case/PX-30882) | Learner App – Submit Required Forms – Booked participant student – Same forms listed as assigned participants |
| 47 | [PX-30884](https://app.qase.io/case/PX-30884) | Learner App – Submit Required Forms – Non-participant student browsing the event – No forms shown |
| 48 | [PX-30885](https://app.qase.io/case/PX-30885) | Learner App – Submit Required Forms – Parent of a non-participant student – No forms shown |
| 49 | [PX-30888](https://app.qase.io/case/PX-30888) | Learner App – Submit Required Forms – Parent with one participant and one non-participant child – Forms shown only for the participant child |
| 50 | [PX-30889](https://app.qase.io/case/PX-30889) | Learner App – Submit Required Forms – Event Master without required forms – Section not shown |
| 51 | [PX-30890](https://app.qase.io/case/PX-30890) | Learner App – Submit Required Forms – Feature flag turned off – Section not shown |
| 52 | [PX-30886](https://app.qase.io/case/PX-30886) | Learner App – Submit Required Forms – Parent with two participant children – Each child shows only their own forms and status |
| 53 | [PX-30887](https://app.qase.io/case/PX-30887) | Learner App – Submit Required Forms – Parent submits after switching child – Submission saved for the selected child only |

## 5. Trùng dữ liệu và đồng thời (18)

Mở lại, 2 Activity Event, mở cùng lúc, khoá sau submit, BR-15. PX-29925/29926 chạy theo AC-18; PX-29928/29929/29930 chạy theo PRD BR-15.

| # | Case | Title |
|---|---|---|
| 54 | [PX-30894](https://app.qase.io/case/PX-30894) | Learner App – Required Form – Opened, closed and opened again – Only one form record kept |
| 55 | [PX-30895](https://app.qase.io/case/PX-30895) | Learner App – Required Form – Student in two Activity Events of the same Event Master – Same form and status in both |
| 56 | [PX-30896](https://app.qase.io/case/PX-30896) | Learner App – Required Form – Parent and student open the same form at the same time – Only one form record created |
| 57 | [PX-29927](https://app.qase.io/case/PX-29927) | [Web Form] [Event Master] EventMaster assign Form - Learner app - Two user (Parent/User) SaveAsDraft with the same Form for the same Student - Verify the FormSubmission display last time SaveAsDaft in FormData |
| 58 | [PX-30903](https://app.qase.io/case/PX-30903) | Learner App – Required Form – Second parent submits while first submission is still processing – Submission rejected and first data kept |
| 59 | [PX-30904](https://app.qase.io/case/PX-30904) | Learner App – Required Form – Second parent submit rejected in Japanese – Japanese error shown |
| 60 | [PX-29925](https://app.qase.io/case/PX-29925) | [Web Form] [Event Master] EventMaster assign Form - Learner app - Two Parent submit with the same Form for the same Student - Verify the system display FormSubmission with data of last time submitted |
| 61 | [PX-29926](https://app.qase.io/case/PX-29926) | [Web Form] [Event Master] EventMaster assign Form - Learner app - Parent and student submit with the same Form - Verify the system display FormSubmission with data of last time submitted |
| 62 | [PX-30032](https://app.qase.io/case/PX-30032) | [Web Form] [Event Master] EventMaster assign Form - Learner app - Parent/Student action Submit for Form have FormSubmission process Completed - The system show error message |
| 63 | [PX-30033](https://app.qase.io/case/PX-30033) | [Web Form] [Event Master] EventMaster assign Form - Learner app - Parent/Student action SaveAsDraft for Form have FormSubmission process Completed - The system show error message |
| 64 | [PX-30901](https://app.qase.io/case/PX-30901) | Learner App – Required Form – Save fails while offline – No success message shown |
| 65 | [PX-29880](https://app.qase.io/case/PX-29880) | [Web Form] [EventMaster] Two EventMaster - Forms tab - Assign the same Form as a time - Verify the toast message display message follow EN language |
| 66 | [PX-29881](https://app.qase.io/case/PX-29881) | [Web Form] [EventMaster] EventMaster detail - Forms tab - Assign Form with format number exceed maximum - Verify the Event Master doesn't display Form have FormAlias number exceed maximum |
| 67 | [PX-30906](https://app.qase.io/case/PX-30906) | Learner App – Required Form – Participant removed while the form is open – Submission accepted and processed |
| 68 | [PX-30907](https://app.qase.io/case/PX-30907) | Learner App – Required Form – Form Config set to Draft while the form is open – Submission accepted and processed |
| 69 | [PX-29928](https://app.qase.io/case/PX-29928) | [Web Form] [Event Master] EventMaster assign Form - Learner app - Delete all ActivityParticipant related student - SaveAsDraft for Form -The system show error message |
| 70 | [PX-29929](https://app.qase.io/case/PX-29929) | [Web Form] [Event Master] EventMaster assign Form - Learner app - Delete all ActivityParticipant related student - Submit for Form -The system show error message |
| 71 | [PX-29930](https://app.qase.io/case/PX-29930) | [Web Form] [Event Master] EventMaster assign Form - Learner app - FormConfig change Draft status - Submit for Form - The system show error message |

## 6. Remove / re-attach / FormConfig (phá dữ liệu) (19)

Dùng Event Master riêng cho từng case.

| # | Case | Title |
|---|---|---|
| 72 | [PX-30868](https://app.qase.io/case/PX-30868) | Event Master – Remove Form – No participant data – Simple confirmation shown and form removed |
| 73 | [PX-29877](https://app.qase.io/case/PX-29877) | [Web Form] [EventMaster] EventMaster Detail with EN language - Forms tab - Remove a Form - Verify the FormConfig remove and update correctly |
| 74 | [PX-29878](https://app.qase.io/case/PX-29878) | [Web Form] [EventMaster] EventMaster Detail with EN language - Forms tab - Remove a Form - Verify the toast message display message follow EN language |
| 75 | [PX-30869](https://app.qase.io/case/PX-30869) | Event Master – Remove Form – Participant data exists – Confirmation shows draft-delete message in English |
| 76 | [PX-30870](https://app.qase.io/case/PX-30870) | Event Master – Remove Form – Participant data exists – Confirmation shows draft-delete message in Japanese |
| 77 | [PX-30871](https://app.qase.io/case/PX-30871) | Event Master – Remove Form – Participant data exists – Cancel keeps the form and all form data |
| 78 | [PX-30872](https://app.qase.io/case/PX-30872) | Event Master – Remove Form – Confirmed – Draft form data deleted |
| 79 | [PX-30873](https://app.qase.io/case/PX-30873) | Event Master – Remove Form – Confirmed – Submitted form data kept |
| 80 | [PX-30874](https://app.qase.io/case/PX-30874) | Event Master – Remove Form – Confirmed – Completed form data and processed records kept |
| 81 | [PX-30875](https://app.qase.io/case/PX-30875) | Event Master – Remove Form – Confirmed – Form no longer shown to participants and on Participant detail |
| 82 | [PX-30876](https://app.qase.io/case/PX-30876) | Event Master – Re-attach Form – Participant had a Draft – Form shown as not started |
| 83 | [PX-30877](https://app.qase.io/case/PX-30877) | Event Master – Re-attach Form – Participant had submitted – Previous submission not shown and fresh form opened |
| 84 | [PX-30861](https://app.qase.io/case/PX-30861) | Event Master – Add Form – Form removed from its Event Master – Form offered again to other Event Masters |
| 85 | [PX-30878](https://app.qase.io/case/PX-30878) | Event Master – Remove Form – Form already removed by another Staff – Not-found message shown |
| 86 | [PX-30879](https://app.qase.io/case/PX-30879) | Event Master – Form Config set back to Draft – Form hidden on Learner App and submitted data kept |
| 87 | [PX-30926](https://app.qase.io/case/PX-30926) | Event Participant Detail – Form Submission – Form Config set back to Draft – Form still listed with its status |
| 88 | [PX-29882](https://app.qase.io/case/PX-29882) | [Web Form] [EventMaster] EventMaster detail - Forms tab - a FormConfig change status to Draft - Verify the Event Master doesn't display FormConfig assigned but change to Draft status |
| 89 | [PX-29883](https://app.qase.io/case/PX-29883) | [Web Form] [EventMaster] EventMaster detail - Forms tab - a FormCofig change Form Alias - Verify the Event Master doesn't display Form not follow format {EventMasterID}_{number} |
| 90 | [PX-30880](https://app.qase.io/case/PX-30880) | [Assumption] Event Master – Form Config published again – Form shown again with its kept status |

## 7. Sự kiện đã qua / cutoff (14)

Chuẩn bị sẵn Activity Event đã kết thúc; case biên ±1 phút và JST/UTC cần canh giờ.

| # | Case | Title |
|---|---|---|
| 91 | [PX-30908](https://app.qase.io/case/PX-30908) | Learner App – Past Activity Event – Draft form – Listed and opens read-only with no-longer-editable message |
| 92 | [PX-30909](https://app.qase.io/case/PX-30909) | Learner App – Past Activity Event – Submitted form – Listed read-only with Submitted tag |
| 93 | [PX-30910](https://app.qase.io/case/PX-30910) | Learner App – Past Activity Event – Completed form – Listed read-only with Submitted tag |
| 94 | [PX-30911](https://app.qase.io/case/PX-30911) | Learner App – Past Activity Event – One form opened and one never opened – Only the opened form listed |
| 95 | [PX-30023](https://app.qase.io/case/PX-30023) | [Web Form] [Event Master] EventMaster assign Form - Learner app - Activity Event - Verify the system doesn't display "Submit Required Forms" tab |
| 96 | [PX-30925](https://app.qase.io/case/PX-30925) | Event Participant Detail – Form Submission – Activity Event already ended – Statuses still shown |
| 97 | [PX-30859](https://app.qase.io/case/PX-30859) | Event Master – Forms Tab – Attach Form – All Activity Events already ended – Form attached without date restriction |
| 98 | [PX-30912](https://app.qase.io/case/PX-30912) | Learner App – Activity Event end boundary – One minute before end – Form still editable |
| 99 | [PX-30913](https://app.qase.io/case/PX-30913) | Learner App – Activity Event end boundary – One minute after end – Opened form read-only and unopened form hidden |
| 100 | [PX-30914](https://app.qase.io/case/PX-30914) | Learner App – Student in an ended and an upcoming Activity Event – Form read-only in the ended event and editable in the upcoming event |
| 101 | [PX-30915](https://app.qase.io/case/PX-30915) | Learner App – Student in two Activity Events with different end times – Deadline follows the event being viewed |
| 102 | [PX-30916](https://app.qase.io/case/PX-30916) | Learner App – Cutoff across JST and UTC dates – Device in JST – Editable before and read-only after the end time |
| 103 | [PX-30917](https://app.qase.io/case/PX-30917) | Learner App – Cutoff across JST and UTC dates – Device in UTC – Same cutoff moment as in JST |
| 104 | [PX-30918](https://app.qase.io/case/PX-30918) | [Exploratory] Learner App – Form opened before the end time and submitted after – Result recorded for PM review |

## 8. Xoá participant (phá dữ liệu nặng nhất) + dọn cuối (11)

Cuối cùng: history và xoá Event Master.

| # | Case | Title |
|---|---|---|
| 105 | [PX-30931](https://app.qase.io/case/PX-30931) | Event Participant – Removed from the only Activity Event – Student kept as Master Participant – Draft form data kept |
| 106 | [PX-30932](https://app.qase.io/case/PX-30932) | Event Participant – Removed from the Event Master – Submitted form data unlinked from the required form |
| 107 | [PX-30933](https://app.qase.io/case/PX-30933) | Event Participant – Removed from the Event Master – Completed form data unlinked and processed data kept |
| 108 | [PX-30934](https://app.qase.io/case/PX-30934) | Event Participant – Removed from one of two Activity Events – Form data kept and shown in the remaining event |
| 109 | [PX-30935](https://app.qase.io/case/PX-30935) | Event Participant – Removed from both Activity Events one after another – Student kept as Master Participant – Draft form data kept |
| 110 | [PX-30936](https://app.qase.io/case/PX-30936) | Event Participant – Removed from the Event Master and added back – Fresh form shown |
| 111 | [PX-30937](https://app.qase.io/case/PX-30937) | Event Participant – Moved to another Activity Event by adding first and removing second – Form data kept |
| 112 | [PX-30938](https://app.qase.io/case/PX-30938) | Event Participant – Moved to another Activity Event by removing first and adding second – Student kept as Master Participant – Form data kept |
| 113 | [PX-30939](https://app.qase.io/case/PX-30939) | Event Participant – One student removed from the Event Master – Other participants' form data unchanged |
| 114 | [PX-30865](https://app.qase.io/case/PX-30865) | Event Master – Required Forms – Attach and remove a form – Change history recorded |
| 115 | [PX-30866](https://app.qase.io/case/PX-30866) | Event Master – Delete – Event Master still has required forms – Deletion blocked |
