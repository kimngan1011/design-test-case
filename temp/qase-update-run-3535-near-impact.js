const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";
const runId = 3535;

const cases = [
  // LT-109420 direct and near impact: processing scope, cancelled availability, Rule 1/Rule 2, room occupancy.
  28126,
  25204,
  25207,
  25208,
  25213,
  25215,
  25218,
  25222,
  25228,

  // LT-109754 direct and near impact: DnD enabled/disabled, classroom axis movement, popup/save persistence, clashing.
  27313,
  17576,
  17577,
  17583,
  17589,
  17590,
  17591,
  17600,
  17601,
  17602,
  17604,
  17605,
  17608,
];

async function qase(method, endpoint, payload) {
  const response = await fetch(`${base}${endpoint}`, {
    method,
    headers: { Token: token, "Content-Type": "application/json" },
    body: payload ? JSON.stringify(payload) : undefined,
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(JSON.stringify({ method, endpoint, status: response.status, json }, null, 2));
  }
  return json.result;
}

async function main() {
  const title = "LT-109420 / LT-109754 - LT-98512 near-impact regression";
  await qase("PATCH", `/run/${project}/${runId}`, {
    title,
    description:
      "Near-impact regression run for LT-98512 related fixes. Includes direct cases for LT-109420 and LT-109754 plus adjacent scope, Rule 1/Rule 2, availability, DnD classroom-axis, popup persistence, and classroom clash coverage.",
    cases,
    include_all_cases: false,
  });

  const verified = await qase("GET", `/run/${project}/${runId}`);
  const summary = {
    id: runId,
    title: verified.title,
    url: `https://app.qase.io/run/${project}/dashboard/${runId}`,
    cases,
    caseCount: cases.length,
  };
  fs.writeFileSync("temp/qase-run-lt-109420-lt-109754-summary.json", `${JSON.stringify(summary, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
