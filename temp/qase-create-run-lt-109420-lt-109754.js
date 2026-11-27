const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";
const cases = [28126, 27313];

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
  const title = "LT-109420 / LT-109754 - LT-98512 classroom reassignment regression";
  const run = await qase("POST", `/run/${project}`, {
    title,
    description:
      "Manual QA run for LT-98512 related regressions. Covers LT-109420 cancelled lesson classroom availability and LT-109754 Timeslot classroom-axis DnD target classroom prefill.",
    cases,
    include_all_cases: false,
  });

  const verified = await qase("GET", `/run/${project}/${run.id}`);
  const summary = {
    id: run.id,
    title: verified.title,
    url: `https://app.qase.io/run/${project}/dashboard/${run.id}`,
    cases,
  };
  fs.writeFileSync("temp/qase-run-lt-109420-lt-109754-summary.json", `${JSON.stringify(summary, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
