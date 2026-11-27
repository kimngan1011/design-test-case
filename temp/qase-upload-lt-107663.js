const fs = require("fs");
const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = "https://api.qase.io/v1";
const P = "PX";
const md = fs.readFileSync("epics/event/LT-107663-event-staff-without-sf-user/test-cases/01-event-staff-without-sf-user.md", "utf8");
const commonData = md.split("\n---\n")[0].split("\n").slice(2).join("\n").trim();

const suitePlan = {
  1: { parent: 2616, title: "Add master staff – Staff without Salesforce user (LT-107663)" },
  2: { parent: 2607, title: "Assign staff – Staff without Salesforce user (LT-107663)" },
  3: { parent: 2607, title: "Unassign staff – Staff without Salesforce user (LT-107663)" },
  4: { parent: 2601, title: "Event Staff without Salesforce user – Side effects (LT-107663)" },
};
const sev = { critical: 2, major: 3, normal: 5, minor: 5 };
const pri = { high: 1, medium: 2, low: 3 };

async function q(method, ep, body) {
  const r = await fetch(base + ep, { method, headers: { Token: token, "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.status === false) throw new Error(method + " " + ep + " " + JSON.stringify(j));
  return j.result;
}

function parse() {
  const cases = [];
  let suite = 0;
  for (const block of md.split(/\n(?=## Suite |### TC-)/)) {
    const s = block.match(/^## Suite (\d+)/);
    if (s) { suite = +s[1]; continue; }
    const t = block.match(/^### TC-\d+ (.+)/);
    if (!t) continue;
    const desc = block.match(/\*\*Description:\*\* (.+)/)[1].trim();
    const pre = (block.match(/\*\*Preconditions:\*\*\n([\s\S]*?)\n\n/) || [, ""])[1].trim();
    const steps = block.split("\n").filter((l) => /^\| \d+ \|/.test(l)).map((l) => {
      const c = l.split("|").slice(2, -1).map((x) => x.trim());
      return { action: c[0], expected_result: c[1], data: c[2] || "" };
    });
    const sp = block.match(/\*\*Severity:\*\* (\w+) · \*\*Priority:\*\* (\w+)/);
    cases.push({ suite, title: t[1].trim(), description: desc, preconditions: pre + "\n\nCommon test data:\n" + commonData, steps, severity: sev[sp[1]], priority: pri[sp[2]] });
  }
  return cases;
}

async function findSuite(title, parent) {
  for (let o = 0; ; o += 100) {
    const r = await q("GET", `/suite/${P}?limit=100&offset=${o}&search=${encodeURIComponent("LT-107663")}`);
    const f = r.entities.find((s) => s.title === title && s.parent_id === parent);
    if (f || r.entities.length < 100) return f;
  }
}

(async () => {
  const cases = parse();
  if (cases.length !== 25) throw new Error("parsed " + cases.length);
  const suiteIds = {};
  for (const [k, v] of Object.entries(suitePlan)) {
    let s = await findSuite(v.title, v.parent);
    if (!s) s = { id: (await q("POST", `/suite/${P}`, { title: v.title, parent_id: v.parent })).id };
    suiteIds[k] = s.id;
  }
  const out = [];
  for (const c of cases) {
    const sid = suiteIds[c.suite];
    const ex = await q("GET", `/case/${P}?suite_id=${sid}&search=${encodeURIComponent(c.title)}&limit=100`);
    let id = (ex.entities || []).find((e) => e.title === c.title)?.id;
    const skipped = !!id;
    if (!id) {
      id = (await q("POST", `/case/${P}`, {
        suite_id: sid, title: c.title, description: c.description, preconditions: c.preconditions,
        severity: c.severity, priority: c.priority, type: 2, behavior: 2, automation: 0, status: 1, layer: 1,
        tags: ["LT-107663", "event", "event-staff"], steps_type: "classic", steps: c.steps,
      })).id;
    }
    const got = await q("GET", `/case/${P}/${id}`);
    const ok = got.title === c.title && got.steps.length === c.steps.length && got.steps.every((s, i) => s.action === c.steps[i].action && s.expected_result === c.steps[i].expected_result);
    out.push({ id: `PX-${id}`, suite: sid, skipped, verified: ok, title: c.title });
  }
  const summary = { suites: Object.fromEntries(Object.entries(suiteIds).map(([k, v]) => [suitePlan[k].title, `https://app.qase.io/project/PX?suite=${v}`])), cases: out };
  fs.writeFileSync("temp/qase-upload-lt-107663-summary.json", JSON.stringify(summary, null, 2));
  console.log(JSON.stringify(summary, null, 1));
})().catch((e) => { console.error(e.message); process.exit(1); });
