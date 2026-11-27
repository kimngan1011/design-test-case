const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";

async function qase(endpoint) {
  const response = await fetch(`${base}${endpoint}`, { headers: { Token: token } });
  const json = await response.json();
  if (!response.ok) throw new Error(JSON.stringify(json));
  return json.result;
}

async function list(endpoint) {
  const items = [];
  for (let offset = 0; ; offset += 100) {
    const result = await qase(`${endpoint}${endpoint.includes("?") ? "&" : "?"}limit=100&offset=${offset}`);
    const page = result.entities || [];
    items.push(...page);
    if (page.length < 100) return items;
  }
}

async function main() {
  const suites = await list(`/suite/${project}`);
  const candidates = suites.filter((suite) => /calendar|learner|student app/i.test(suite.title));
  const queries = ["calendar", "no lesson", "no event", "empty"];
  const cases = [];
  for (const query of queries) {
    const result = await qase(`/case/${project}?search=${encodeURIComponent(query)}&limit=100&offset=0`);
    cases.push(...(result.entities || []));
  }
  const uniqueCases = [...new Map(cases.map((testCase) => [testCase.id, testCase])).values()];
  console.log(JSON.stringify({
    suites: candidates.map(({ id, title, parent_id }) => ({ id, title, parent_id })),
    cases: uniqueCases.map(({ id, title, suite_id }) => ({ id, title, suite_id })),
  }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
