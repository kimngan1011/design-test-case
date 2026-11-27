const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";

const caseIds = [19018, 19148, 19154, 19044, 19004, 19045, 18998, 19000, 19001, 19002];
const summaryPath = "temp/qase-run-event-automation-top10-summary.json";

async function qase(method, endpoint, payload) {
  const response = await fetch(`${base}${endpoint}`, {
    method,
    headers: {
      Token: token,
      "Content-Type": "application/json",
    },
    body: payload ? JSON.stringify(payload) : undefined,
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(JSON.stringify({ method, endpoint, status: response.status, response: json }, null, 2));
  }
  return json.result;
}

async function main() {
  const cases = [];
  for (const id of caseIds) {
    const testCase = await qase("GET", `/case/${project}/${id}`);
    cases.push({ id, title: testCase.title, url: `https://app.qase.io/case/${project}-${id}` });
  }

  const run = await qase("POST", `/run/${project}`, {
    title: "Event Automation Priority - Top 10 Critical Booking & Eligibility",
    description:
      "Priority automation run for the 10 most important Event cases: booking capacity race conditions, duplicate prevention, target-segment eligibility, direct booking link behavior, and Who Can Reserve visibility.",
    cases: caseIds,
    include_all_cases: false,
  });

  const summary = {
    project,
    title: "Event Automation Priority - Top 10 Critical Booking & Eligibility",
    caseIds,
    cases,
    run: {
      id: run.id,
      url: `https://app.qase.io/run/${project}/dashboard/${run.id}`,
      caseCount: caseIds.length,
    },
  };

  fs.writeFileSync(summaryPath, `${JSON.stringify(summary, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
