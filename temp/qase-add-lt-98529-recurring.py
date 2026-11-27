import json, csv, io, urllib.request, urllib.parse
SP="/private/tmp/claude-501/-Users-chaut-Documents-Manabie/c1ee924c-fb5c-413d-82d2-9b872e943a30/scratchpad/"
ns={}; exec(open(SP+"gen_lt98529.py").read().split("\nmd=[")[0],ns); T=ns["T"]; PRI=ns["PRI"]
TOKEN=json.load(open(".vscode/mcp.json"))["servers"]["qase"]["env"]["QASE_API_TOKEN"]; SID=3709
CSV="epics/OOP/riso/LT-98529-lesson-note-timeslot-app/test-cases/lesson-note-timeslot-app.csv"
def q(m,ep,b=None):
    r=urllib.request.Request("https://api.qase.io/v1"+ep,data=json.dumps(b).encode() if b is not None else None,method=m,headers={"Token":TOKEN,"Content-Type":"application/json"})
    d=json.loads(urllib.request.urlopen(r,timeout=60).read())
    if not d.get("status"): raise SystemExit(d)
    return d.get("result")
existing={c["title"]:c["id"] for c in q("GET",f"/case/PX?suite_id={SID}&limit=100")["entities"]}
SEV={"critical":2,"major":3,"minor":5,"trivial":6}; PN={"high":1,"medium":2,"low":3}
new=[]
for t in T:
    if t["title"] in existing: continue
    body={"title":t["title"],"description":"LT-98529 "+t["desc"],"preconditions":"\n".join("- "+p for p in t["pre"]),"suite_id":SID,
      "severity":SEV[t["sev"]],"priority":PN[PRI[t["sev"]]],"type":2,"behavior":1,"automation":0,"status":1,"is_flaky":0,"layer":1,
      "tags":["LT-98529","Riso","Lesson Note","Recurring Lesson","Learner App"],"steps":[{"action":a,"expected_result":e,"data":d} for a,e,d in t["steps"]]}
    cid=q("POST","/case/PX",body)["id"]; existing[t["title"]]=cid; new.append(cid); print("created PX-%d"%cid)
q("POST","/case/PX/external-issue/attach",{"type":"jira-cloud","links":[{"case_id":i,"external_issues":["LT-106142"]} for i in new]})
bad=[]
for t in T:
    c=q("GET",f"/case/PX/{existing[t['title']]}?include=external_issues")
    if not (c["suite_id"]==SID and len(c["steps"])==len(t["steps"]) and all(s["action"]==a and s["expected_result"]==e for s,(a,e,d) in zip(c["steps"],t["steps"])) and any(i["id"]=="LT-106142" for x in (c.get("external_issues") or []) for i in x["issues"])): bad.append(c["id"])
print("verify 27 local cases vs Qase, mismatches:",bad)
rows=list(csv.reader(open(CSV))); h=rows[0]; miss=[]
for r in rows[1:]:
    i=existing.get(r[h.index("title")]); r[h.index("v2.id")]=str(i or ""); r[h.index("suite_id")]="3709"; r[h.index("suite_parent_id")]="2458"
    if not i: miss.append(r[h.index("title")][:50])
b=io.StringIO(); csv.writer(b).writerows(rows); open(CSV,"w").write(b.getvalue())
print("csv rows without id:",miss,"| suite total:",q("GET",f"/suite/PX/{SID}")["cases_count"])
s=json.load(open("temp/qase-upload-lt-98529-summary.json")); s["recurring_added"]=new; json.dump(s,open("temp/qase-upload-lt-98529-summary.json","w"),indent=2)
