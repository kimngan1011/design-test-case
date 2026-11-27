const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";
const suiteId = Number(process.argv[2] || 2183);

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

async function main() {
  const cases = [];
  for (let offset = 0; ; offset += 100) {
    const result = await qase(`/case/${project}?suite_id=${suiteId}&limit=100&offset=${offset}`);
    const entities = result.entities || [];
    cases.push(...entities);
    if (entities.length < 100) break;
  }

  const slim = cases.map((item) => ({
    id: item.id,
    title: item.title,
    suite_id: item.suite_id,
    severity: item.severity,
    priority: item.priority,
    tags: item.tags || [],
  }));

  const out = {
    project,
    suite_id: suiteId,
    total: slim.length,
    cases: slim,
  };

  fs.writeFileSync(
    `temp/qase-incident-prevention-suite-${suiteId}-inventory.json`,
    JSON.stringify(out, null, 2) + "\n",
  );
  console.log(JSON.stringify(out, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
