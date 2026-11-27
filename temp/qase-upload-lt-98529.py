import json, csv, io, urllib.request, urllib.parse
SP="/private/tmp/claude-501/-Users-chaut-Documents-Manabie/c1ee924c-fb5c-413d-82d2-9b872e943a30/scratchpad/"
ns={}; exec(open(SP+"gen_lt98529.py").read().split("md=[")[0],ns); T=ns["T"]; SUITE=ns["SUITE"]; PRI=ns["PRI"]
cfg=json.load(open(".vscode/mcp.json"))["servers"]["qase"]["env"]; TOKEN=cfg["QASE_API_TOKEN"]; P="PX"; PARENT=2458
CSV="epics/OOP/riso/LT-98529-lesson-note-timeslot-app/test-cases/lesson-note-timeslot-app.csv"
def q(m,ep,b=None):
    r=urllib.request.Request("https://api.qase.io/v1"+ep,data=json.dumps(b).encode() if b is not None else None,method=m,headers={"Token":TOKEN,"Content-Type":"application/json"})
    d=json.loads(urllib.request.urlopen(r,timeout=60).read())
    if not d.get("status"): raise SystemExit(d)
    return d.get("result")
# backup
bk={"case_27314":q("GET","/case/PX/27314"),"suite_3515":q("GET","/suite/PX/3515")}
json.dump(bk,open(SP+"qase-backup/LT-98529-before.json","w"),ensure_ascii=False,indent=2)
# suite
S=[];off=0
while True:
    e=q("GET",f"/suite/{P}?limit=100&offset={off}")["entities"]; S+=e
    if len(e)<100: break
    off+=100
ex=[s for s in S if s["title"]==SUITE and s.get("parent_id")==PARENT]
sid=ex[0]["id"] if ex else q("POST",f"/suite/{P}",{"title":SUITE,"parent_id":PARENT,"description":"LT-98529 — Lesson Note (SF/BO/App) and Timeslot display on Learner App. QA ticket LT-106142."})["id"]
print("suite",sid,"existed" if ex else "created")
SEV={"critical":2,"major":3,"minor":5,"trivial":6}; PN={"high":1,"medium":2,"low":3}
ids={}
for t in T:
    dup=[c for c in q("GET",f"/case/{P}?suite_id={sid}&limit=100&search="+urllib.parse.quote(t["title"][:90]))["entities"] if c["title"]==t["title"]]
    if dup: ids[t["title"]]=dup[0]["id"]; print("skip dup",dup[0]["id"]); continue
    body={"title":t["title"],"description":"LT-98529 "+t["desc"],"preconditions":"\n".join("- "+p for p in t["pre"]),"suite_id":sid,
      "severity":SEV[t["sev"]],"priority":PN[PRI[t["sev"]]],"type":2,"behavior":1,"automation":0,"status":1,"is_flaky":0,"layer":1,
      "tags":["LT-98529","Riso","Lesson Note","Timeslot","Learner App"],
      "steps":[{"action":a,"expected_result":e,"data":d} for a,e,d in t["steps"]]}
    ids[t["title"]]=q("POST",f"/case/{P}",body)["id"]
print("cases",sorted(ids.values()))
# move PX-27314
q("PATCH","/case/PX/27314",{"suite_id":sid}); print("moved 27314 ->",q("GET","/case/PX/27314")["suite_id"])
# delete 3515 only if empty and no children
s=q("GET","/suite/PX/3515"); kids=[x["id"] for x in S if x.get("parent_id")==3515]
left=q("GET","/case/PX?suite_id=3515&limit=10")["total"]
print("3515 cases left:",left,"children:",kids)
if left==0 and not kids: q("DELETE","/suite/PX/3515"); print("deleted suite 3515")
else: print("NOT deleted 3515")
# link LT-106142
new=sorted(ids.values())
print("link:",q("POST","/case/PX/external-issue/attach",{"type":"jira-cloud","links":[{"case_id":i,"external_issues":["LT-106142"]} for i in new]}))
# verify
bad=[]
for t in T:
    c=q("GET",f"/case/PX/{ids[t['title']]}?include=external_issues")
    ok=c["title"]==t["title"] and c["suite_id"]==sid and len(c["steps"])==len(t["steps"]) and all(s["action"]==a and s["expected_result"]==e for s,(a,e,d) in zip(c["steps"],t["steps"])) and any(i["id"]=="LT-106142" for x in (c.get("external_issues") or []) for i in x["issues"])
    if not ok: bad.append(c["id"])
print("verify mismatches:",bad)
rows=list(csv.reader(open(CSV))); h=rows[0]
for r in rows[1:]:
    r[h.index("v2.id")]=str(ids.get(r[h.index("title")],"")); r[h.index("suite_id")]=str(sid); r[h.index("suite_parent_id")]=str(PARENT)
b=io.StringIO(); csv.writer(b).writerows(rows); open(CSV,"w").write(b.getvalue())
json.dump({"suite":sid,"parent":PARENT,"cases":new,"moved":[27314],"deleted_suite":3515,"linked":"LT-106142","verify_mismatches":bad},open("temp/qase-upload-lt-98529-summary.json","w"),indent=2)
