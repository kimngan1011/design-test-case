const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";
const cases = [26958, 26959, 26960, 26961];

async function qase(method, endpoint, payload) {
  const response = await fetch(`${base}${endpoint}`, {
    method,
    headers: { Token: token, "Content-Type": "application/json" },
    body: payload ? JSON.stringify(payload) : undefined,
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(JSON.stringify({ method, endpoint, status: response.status, json }, null, 2));
  return json.result;
}

async function main() {
  const title = "LT-109758 - Daily Timetable Print - Timeslot sequence pagination";
  const run = await qase("POST", `/run/${project}`, {
    title,
    description:
      "Manual QA run for LT-109758 under LT-92536. Covers existing Daily Timetable Print cases updated from AM/PM grouping to ascending Timeslot Master sequence pagination.",
    cases,
    include_all_cases: false,
  });

  const verified = await qase("GET", `/run/${project}/${run.id}`);
  console.log(JSON.stringify({
    id: run.id,
    title: verified.title,
    url: `https://app.qase.io/run/${project}/dashboard/${run.id}`,
    cases,
  }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
