import json, re, csv, io, urllib.request, urllib.parse, sys
SP="/private/tmp/claude-501/-Users-chaut-Documents-Manabie/c1ee924c-fb5c-413d-82d2-9b872e943a30/scratchpad/gen_lt108376.py"
ns={}; src=open(SP).read().split("# ---- write MD")[0]; exec(src,ns); T=ns["T"]; SUITE=ns["SUITE"]
cfg=json.load(open(".vscode/mcp.json"))["servers"]["qase"]["env"]; TOKEN=cfg["QASE_API_TOKEN"]; BASE=cfg.get("QASE_BASE_URL") or "https://api.qase.io/v1"; P="PX"
PARENT=483
CSV="epics/calendar/LT-108376-not-started-default-student-filter/test-cases/student-course-status-default.csv"
def q(m,ep,body=None):
    r=urllib.request.Request(BASE+ep,data=json.dumps(body).encode() if body is not None else None,method=m,headers={"Token":TOKEN,"Content-Type":"application/json"})
    d=json.loads(urllib.request.urlopen(r).read()); 
    if not d.get("status"): raise SystemExit(d)
    return d["result"]
strip=lambda s:(s or "").replace("**","")
PRI={"high":1,"medium":2,"low":3}; SEVN={"major":3,"minor":5,"trivial":6}
# suite
suites=[]; off=0
while True:
    e=q("GET",f"/suite/{P}?limit=100&offset={off}")["entities"]; suites+=e
    if len(e)<100: break
    off+=100
ex=[s for s in suites if s["title"]==SUITE and s.get("parent_id")==PARENT]
if ex: sid=ex[0]["id"]; created_suite=False
else: sid=q("POST",f"/suite/{P}",{"title":SUITE,"parent_id":PARENT,"description":"LT-108376 — Student Course Status default (Active + Not Started) on Lesson Calendar Student list."})["id"]; created_suite=True
print("suite",sid,"created" if created_suite else "existed")
ids={}; created=[]; skipped=[]
for t in T:
    sev,pri=ns["SEV"][t["risk"]]
    title=t["title"]
    dup=[c for c in q("GET",f"/case/{P}?suite_id={sid}&search={urllib.parse.quote(title[:100])}&limit=100")["entities"] if c["title"]==title]
    if dup: ids[title]=dup[0]["id"]; skipped.append(dup[0]["id"]); continue
    body={"title":title,"description":strip(f"LT-108376 {t['ac']} — {t['tech']} — {t['summary']} (Coverage: {t['cs']})"),
      "preconditions":"\n".join("- "+strip(p) for p in t["pre"]),"suite_id":sid,"priority":PRI[pri],"severity":SEVN[sev],
      "type":2,"behavior":1,"automation":0,"status":1,"is_flaky":0,"layer":1,
      "tags":["LT-108376","Lesson Calendar","Student List","Student Course Status"],
      "steps":[{"action":strip(a),"expected_result":strip(e),"data":strip(d)} for a,e,d in t["steps"]]}
    cid=q("POST",f"/case/{P}",body)["id"]; ids[title]=cid; created.append(cid); print("created PX-%d"%cid)
# csv update
rows=list(csv.reader(open(CSV))); h=rows[0]
for r in rows[1:]:
    r[h.index("v2.id")]=str(ids.get(r[h.index("title")],"")); r[h.index("suite_id")]=str(sid); r[h.index("suite_parent_id")]=str(PARENT)
buf=io.StringIO(); csv.writer(buf).writerows(rows); open(CSV,"w").write(buf.getvalue())
# verify
bad=[]
for t in T:
    c=q("GET",f"/case/{P}/{ids[t['title']]}")
    if c["title"]!=t["title"] or len(c["steps"])!=len(t["steps"]) or any(s["action"]!=strip(a) or s["expected_result"]!=strip(e) for s,(a,e,d) in zip(c["steps"],t["steps"])) or "\\n" in (c["preconditions"] or ""): bad.append(c["id"])
print("verify mismatches:",bad)
# run
new=[ids[t["title"]] for t in T]; extra=[1774,1775,4639,13084]
run=q("POST",f"/run/{P}",{"title":"LT-108376 - Not Started default in Lesson Calendar student filter",
 "description":"Manual QA run for LT-108376: Student Course Status default = Active + Not Started on Lesson Calendar Student list (17 new cases), plus impact cases PX-1774, PX-1775 (Change/Add Associated Course with future effective date) and updated cases PX-4639, PX-13084.",
 "cases":new+extra,"include_all_cases":False})
summ={"project":P,"parentSuiteId":PARENT,"suite":{"id":sid,"title":SUITE,"created":created_suite,"url":f"https://app.qase.io/project/{P}?suite={sid}"},
 "created":created,"skippedDuplicates":skipped,"caseIds":new,"extraCases":extra,"verifyMismatches":bad,
 "run":{"id":run["id"],"url":f"https://app.qase.io/run/{P}/dashboard/{run['id']}","caseCount":len(new)+len(extra)}}
json.dump(summ,open("temp/qase-upload-lt-108376-summary.json","w"),indent=2); print(json.dumps(summ["run"]),json.dumps(summ["suite"]))
