const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";

async function qase(method, endpoint) {
  const response = await fetch(`${base}${endpoint}`, {
    method,
    headers: { Token: token, "Content-Type": "application/json" },
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(JSON.stringify({ method, endpoint, status: response.status, json }, null, 2));
  }
  return json.result;
}

async function main() {
  const all = [];
  for (let offset = 0; ; offset += 100) {
    const result = await qase("GET", `/case/${project}?suite_id=2262&limit=100&offset=${offset}`);
    all.push(...(result.entities || []));
    if (!result.entities || result.entities.length < 100) break;
  }

  const related = all
    .filter((item) => /dnd|drag|classroom|time|clash/i.test(item.title))
    .map((item) => ({ id: item.id, title: item.title, suite_id: item.suite_id }));

  console.log(JSON.stringify({ total: all.length, related }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
