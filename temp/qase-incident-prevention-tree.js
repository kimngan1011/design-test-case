const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";
const rootSuiteId = Number(process.argv[2] || 2183);

async function qase(endpoint) {
  const response = await fetch(`${base}${endpoint}`, {
    headers: { Token: token, "Content-Type": "application/json" },
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(JSON.stringify({ endpoint, status: response.status, response: json }, null, 2));
  }
  return json.result;
}

async function listSuites() {
  const suites = [];
  for (let offset = 0; ; offset += 100) {
    const result = await qase(`/suite/${project}?limit=100&offset=${offset}`);
    const entities = result.entities || [];
    suites.push(...entities);
    if (entities.length < 100) break;
  }
  return suites;
}

async function listCases(suiteId) {
  const cases = [];
  for (let offset = 0; ; offset += 100) {
    const result = await qase(`/case/${project}?suite_id=${suiteId}&limit=100&offset=${offset}`);
    const entities = result.entities || [];
    cases.push(...entities);
    if (entities.length < 100) break;
  }
  return cases;
}

function collectDescendants(suites, parentId) {
  const result = [];
  const children = suites.filter((suite) => suite.parent_id === parentId);
  for (const child of children) {
    result.push(child);
    result.push(...collectDescendants(suites, child.id));
  }
  return result;
}

async function main() {
  const suites = await listSuites();
  const root = suites.find((suite) => suite.id === rootSuiteId);
  const descendants = collectDescendants(suites, rootSuiteId);
  const suiteList = [root, ...descendants].filter(Boolean);
  const allCases = [];

  for (const suite of suiteList) {
    const cases = await listCases(suite.id);
    allCases.push(
      ...cases.map((item) => ({
        id: item.id,
        title: item.title,
        suite_id: item.suite_id,
        suite_title: suite.title,
        suite_parent_id: suite.parent_id,
        severity: item.severity,
        priority: item.priority,
        tags: item.tags || [],
      })),
    );
  }

  const out = {
    project,
    root_suite_id: rootSuiteId,
    root_suite_title: root && root.title,
    suite_count: suiteList.length,
    case_count: allCases.length,
    suites: suiteList.map((suite) => ({ id: suite.id, parent_id: suite.parent_id, title: suite.title })),
    cases: allCases,
  };

  fs.writeFileSync(
    `temp/qase-incident-prevention-tree-${rootSuiteId}.json`,
    JSON.stringify(out, null, 2) + "\n",
  );
  console.log(JSON.stringify(out, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
