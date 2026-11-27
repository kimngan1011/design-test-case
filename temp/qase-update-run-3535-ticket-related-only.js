const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";
const runId = 3535;

const cases = [
  28126, // LT-109420 direct: cancelled lesson does not block classroom availability.
  25213, // Rule 1: previous room available for later lesson.
  25218, // Availability: occupied room is excluded.
  25228, // Availability fallback: Rule 1 candidate occupied then Rule 2.
  27313, // LT-109754 direct: DnD target classroom only in Edit Lesson popup.
  17589, // Classroom View DnD: classroom reassigned.
  17608, // API: DnD classroom change persists only new classroom.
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
  const title = "LT-109420 / LT-109754 - related regression only";
  await qase("PATCH", `/run/${project}/${runId}`, {
    title,
    description:
      "Focused regression run containing only cases directly related to LT-109420 cancelled lesson classroom availability and LT-109754 classroom DnD/Edit Lesson classroom persistence.",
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
