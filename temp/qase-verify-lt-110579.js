const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";

async function qase(endpoint) {
  const response = await fetch(`${base}${endpoint}`, {
    headers: { Token: token, "Content-Type": "application/json" },
  });
  const json = await response.json();
  if (!response.ok) throw new Error(JSON.stringify(json, null, 2));
  return json.result;
}

(async () => {
  const testCase = await qase(`/case/${project}/27855`);
  console.log(JSON.stringify({
    id: testCase.id,
    title: testCase.title,
    suite_id: testCase.suite_id,
    preconditions_lines: String(testCase.preconditions || "").split("\n").length,
    steps_count: testCase.steps?.length || 0,
    first_step: testCase.steps?.[0],
  }, null, 2));
})();
