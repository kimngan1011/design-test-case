const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";
const sourceCaseId = 27314;
const parentSuiteId = 2717;
const targetSuiteTitle = "Learner App Calendar - Lesson Note";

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

async function findTargetSuite() {
  for (let offset = 0; ; offset += 100) {
    const result = await qase("GET", `/suite/${project}?limit=100&offset=${offset}`);
    const suites = result.entities || [];
    const found = suites.find((suite) => suite.title === targetSuiteTitle && suite.parent_id === parentSuiteId);
    if (found || suites.length < 100) return found;
  }
}

function toUpdatePayload(testCase, suiteId) {
  return {
    suite_id: suiteId,
    title: testCase.title,
    description: testCase.description || "",
    preconditions: testCase.preconditions || "",
    postconditions: testCase.postconditions || "",
    priority: testCase.priority,
    severity: testCase.severity,
    type: testCase.type,
    behavior: testCase.behavior,
    automation: testCase.automation,
    status: testCase.status,
    is_flaky: testCase.is_flaky ? 1 : 0,
    layer: testCase.layer,
    tags: (testCase.tags || []).map((tag) => tag.title),
    steps_type: testCase.steps_type,
    steps: (testCase.steps || []).map((step) => ({
      action: step.action,
      expected_result: step.expected_result || "",
      data: step.data || "",
    })),
  };
}

async function main() {
  const source = await qase("GET", `/case/${project}/${sourceCaseId}`);
  let targetSuite = await findTargetSuite();
  if (!targetSuite) targetSuite = await qase("POST", `/suite/${project}`, { title: targetSuiteTitle, parent_id: parentSuiteId });
  const updated = await qase("PATCH", `/case/${project}/${sourceCaseId}`, toUpdatePayload(source, targetSuite.id));
  console.log(JSON.stringify({
    case: { id: updated.id, title: updated.title, previousSuiteId: source.suite_id, targetSuiteId: targetSuite.id },
    suite: { id: targetSuite.id, title: targetSuiteTitle, parentId: parentSuiteId },
  }, null, 2));
}

main().catch((error) => { console.error(error.message); process.exit(1); });
