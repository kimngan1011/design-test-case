import json, csv, io, urllib.request, urllib.parse
TOKEN=json.load(open(".vscode/mcp.json"))["servers"]["qase"]["env"]["QASE_API_TOKEN"]; SID=2719
OUT="epics/OOP/riso/LT-96158-timeslot-master/test-cases/inactive-timeslot-edit-form"
SUITE="[Riso] Timeslot Master - Active/Inactive"
PRE=["Partner config \"Show Timeslot In Lesson\" is ON",
 "HQ or CM Staff is logged in to Salesforce with Lesson edit permission",
 "Timeslot Master \"Morning\" (09:00 ~ 10:00) was Active when Lesson P1 was created",
 "Lesson P1 at Location A is dated 2026-10-21 09:00 - 10:00 and has Timeslot \"Morning\"",
 "Timeslot Master \"Morning\" has since been set to Active = false (Inactive)"]
NOTE=" Found 2026-10-08: the Edit form currently shows the Timeslot field blank because the dropdown only loads Active Timeslots — this case is expected to fail until fixed."
T=[
 {"title":"[Riso] Timeslot - Inactive Timeslot - Edit lesson already assigned to it - Timeslot still shown as selected in Edit form",
  "desc":"AC US02.4 - Regression + Negative: A lesson keeps showing its existing Timeslot in the Edit form after that Timeslot is deactivated; only new selection of an inactive Timeslot is blocked."+NOTE,
  "sev":"critical","pre":PRE,
  "steps":[("HQ or CM Staff opens Lesson P1 detail in Salesforce","Lesson P1 detail shows Timeslot \"Morning\"","today = 2026-10-20; lesson_date = 2026-10-21; Morning = Inactive"),
           ("HQ or CM Staff clicks Edit on Lesson P1","The Edit form opens; the Timeslot field shows \"Morning (09:00 ~ 10:00)\" as the selected value (not blank)","expected selected = Morning"),
           ("HQ or CM Staff looks at Start Time and End Time in the Edit form","Start Time = 09:00 and End Time = 10:00","unchanged times")]},
 {"title":"[Riso] Timeslot - Inactive Timeslot - Edit lesson and save without touching Timeslot - Timeslot value retained on the lesson",
  "desc":"AC US02.4 - CRUD (update) + Regression: Saving the Edit form of a lesson whose Timeslot is inactive must not clear or replace the Timeslot."+NOTE,
  "sev":"critical","pre":PRE+["Lesson P1 has Lesson Name \"Math P1\""],
  "steps":[("HQ or CM Staff opens Lesson P1 in Salesforce and clicks Edit","The Edit form opens","today = 2026-10-20; Morning = Inactive"),
           ("HQ or CM Staff changes Lesson Name to \"Math P1 updated\", does not touch the Timeslot field and clicks Save","The lesson is saved without error","only Lesson Name changed"),
           ("HQ or CM Staff reopens Lesson P1 detail","Lesson Name = \"Math P1 updated\"; Timeslot still shows \"Morning\"; time is still 09:00 - 10:00","expected Timeslot = Morning (retained)"),
           ("HQ or CM Staff clicks Edit on Lesson P1 again and clicks Save without any change, then reopens Lesson P1 detail","Timeslot still shows \"Morning\"","second save, no change")]}]
def q(m,ep,b=None):
    r=urllib.request.Request("https://api.qase.io/v1"+ep,data=json.dumps(b).encode() if b is not None else None,method=m,headers={"Token":TOKEN,"Content-Type":"application/json"})
    d=json.loads(urllib.request.urlopen(r,timeout=60).read())
    if not d.get("status"): raise SystemExit(d)
    return d.get("result")
existing={c["title"]:c["id"] for c in q("GET",f"/case/PX?suite_id={SID}&limit=100")["entities"]}
ids={}
for t in T:
    if t["title"] in existing: ids[t["title"]]=existing[t["title"]]; continue
    ids[t["title"]]=q("POST","/case/PX",{"title":t["title"],"description":t["desc"],"preconditions":"\n".join(t["pre"]),"suite_id":SID,
      "severity":2,"priority":1,"type":2,"behavior":1,"automation":0,"status":1,"is_flaky":0,"layer":1,"tags":["LT-96158","Riso","Timeslot","Inactive Timeslot"],
      "steps":[{"action":a,"expected_result":e,"data":d} for a,e,d in t["steps"]]})["id"]
    print("created PX-%d"%ids[t["title"]])
for t in T:
    c=q("GET",f"/case/PX/{ids[t['title']]}"); assert c["suite_id"]==SID and len(c["steps"])==len(t["steps"]) and all(s["action"]==a for s,(a,e,d) in zip(c["steps"],t["steps"]))
print("verified; suite",SID,"cases:",q("GET",f"/suite/PX/{SID}")["cases_count"])
md=["# Test Cases: LT-96158 — [Riso] Core | Timeslot Master — Inactive Timeslot on Edit Lesson form","",
    "> Added 2026-10-08 from a QA-reported gap: existing PX-20328 checks the lesson detail only, not the Edit form. Qase suite 2719.","",f"## Suite: {SUITE}",""]
for t in T:
    md+=[f"### {t['title']}","",f"**Qase:** PX-{ids[t['title']]}","",f"**Description:** {t['desc']}","","**Preconditions:**"]+[f"- {p}" for p in t["pre"]]
    md+=["","| # | Action | Expected Result | Test Data |","|---|--------|-----------------|-----------|"]+[f"| {i} | {a} | {e} | {d} |" for i,(a,e,d) in enumerate(t["steps"],1)]
    md+=["","**Severity:** critical","**Priority:** high","","---",""]
open(OUT+".md","w").write("\n".join(md))
hdr="v2.id,title,description,preconditions,postconditions,tags,priority,severity,type,behavior,automation,status,is_flaky,layer,steps_type,steps_actions,steps_result,steps_data,milestone_id,milestone,suite_id,suite_parent_id,suite,suite_without_cases,parameters,is_muted".split(",")
b=io.StringIO(); w=csv.writer(b); w.writerow(hdr)
for t in T:
    st=t["steps"]; r={"v2.id":ids[t["title"]],"title":t["title"],"description":t["desc"],"preconditions":"\n".join("- "+p for p in t["pre"]),"tags":"LT-96158,Riso,Timeslot,Inactive Timeslot",
      "priority":"high","severity":"critical","type":"functional","behavior":"undefined","automation":"is-not-automated","status":"draft","is_flaky":"no","layer":"unknown","steps_type":"classic",
      "steps_actions":"\n".join(f"{i}. {a}" for i,(a,e,d) in enumerate(st,1)),"steps_result":"\n".join(f"{i}. {e}" for i,(a,e,d) in enumerate(st,1)),"steps_data":"\n".join(f"{i}. {d}" for i,(a,e,d) in enumerate(st,1)),
      "suite_id":SID,"suite_parent_id":2717,"suite":SUITE,"suite_without_cases":"no"}
    w.writerow([r.get(h,"") for h in hdr])
open(OUT+".csv","w").write(b.getvalue())
