const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";

const cases = [
  { id: 27855, title: "Bulk Publish Lesson - Single Local Date GMT+9 - All Lessons Within Salesforce Date Are Published" },
  { id: 27856, title: "Bulk Publish Lesson - Single Local Date GMT+9 - Lessons On Next Salesforce Date Remain Draft" },
  { id: 27857, title: "Bulk Publish Lesson - Exact GMT+9 Boundaries - Lower Inclusive And Upper Exclusive Rule Applied" },
  { id: 27858, title: "Bulk Publish Lesson - Selected Students GMT+9 Range - Student And Timezone Scope Both Applied" },
];

async function qase(method, endpoint, payload) {
  const response = await fetch(`${base}${endpoint}`, {
    method,
    headers: { Token: token, "Content-Type": "application/json" },
    body: payload ? JSON.stringify(payload) : undefined,
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(JSON.stringify({ status: response.status, json }, null, 2));
  return json.result;
}

async function main() {
  const title = "LT-110579 - Bulk Publish Lesson Salesforce timezone boundary";
  const run = await qase("POST", `/run/${project}`, {
    title,
    description: "Manual QA run for LT-110579. Covers GMT+9 local-date boundaries, lower/upper UTC limits, and selected-student scope.",
    cases: cases.map((testCase) => testCase.id),
    include_all_cases: false,
  });
  const summary = {
    project,
    title,
    run: { id: run.id, url: `https://app.qase.io/run/${project}/dashboard/${run.id}`, caseCount: cases.length },
    cases,
  };
  fs.writeFileSync("temp/qase-run-lt-110579-summary.json", `${JSON.stringify(summary, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
