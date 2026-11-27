const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";
const parentSuiteId = 2717;
const suiteTitle = "Learner App Calendar - Empty State Messages";
const csvPath = "epics/calendar/LT-107665-learner-calendar-empty-state/test-cases/learner-calendar-empty-state.csv";

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') { field += '"'; index += 1; }
      else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(field); field = ""; }
    else if (char === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (char !== "\r") field += char;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function csvCell(value) {
  const text = String(value || "");
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function numbered(value) {
  return String(value || "").split("\n").map((line) => line.replace(/^\s*\d+\.\s*/, "").trim()).filter(Boolean);
}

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

async function findSuite() {
  for (let offset = 0; ; offset += 100) {
    const result = await qase("GET", `/suite/${project}?limit=100&offset=${offset}`);
    const entities = result.entities || [];
    const found = entities.find((suite) => suite.title === suiteTitle && suite.parent_id === parentSuiteId);
    if (found || entities.length < 100) return found;
  }
}

async function main() {
  let suite = await findSuite();
  if (!suite) suite = await qase("POST", `/suite/${project}`, { title: suiteTitle, parent_id: parentSuiteId });

  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const headers = rows[0];
  const indexOf = (header) => headers.indexOf(header);
  const titleIndex = indexOf("title");
  const idIndex = indexOf("v2.id");
  const suiteIdIndex = indexOf("suite_id");
  const parentIdIndex = indexOf("suite_parent_id");
  const created = [];

  for (const row of rows.slice(1)) {
    if (!row[titleIndex]) continue;
    const title = row[titleIndex];
    const duplicateSearch = await qase("GET", `/case/${project}?suite_id=${suite.id}&search=${encodeURIComponent(title)}&limit=100&offset=0`);
    let testCase = (duplicateSearch.entities || []).find((item) => item.suite_id === suite.id && item.title === title);
    if (!testCase) {
      const actions = numbered(row[indexOf("steps_actions")]);
      const results = numbered(row[indexOf("steps_result")]);
      const data = numbered(row[indexOf("steps_data")]);
      testCase = await qase("POST", `/case/${project}`, {
        suite_id: suite.id,
        title,
        description: row[indexOf("description")],
        preconditions: row[indexOf("preconditions")],
        priority: 3,
        severity: row[indexOf("severity")] === "critical" ? 2 : 3,
        type: 2,
        behavior: 1,
        automation: 0,
        status: 1,
        is_flaky: 0,
        layer: 1,
        tags: ["LT-107665", "learner-app", "calendar", "empty-state", "i18n"],
        steps_type: "classic",
        steps: actions.map((action, index) => ({ action, expected_result: results[index] || "", data: data[index] || "" })),
      });
    }
    row[idIndex] = String(testCase.id);
    row[suiteIdIndex] = String(suite.id);
    row[parentIdIndex] = String(parentSuiteId);
    created.push({ id: testCase.id, title });
  }

  fs.writeFileSync(csvPath, `${rows.map((row) => row.map(csvCell).join(",")).join("\n")}\n`);
  const run = await qase("POST", `/run/${project}`, {
    title: "LT-107665 - Learner App Calendar empty-state messages",
    description: "Manual QA run for the tab-specific English and Japanese empty-state messages in Learner App Calendar.",
    cases: created.map((testCase) => testCase.id),
    include_all_cases: false,
  });
  const summary = {
    suite: { id: suite.id, title: suiteTitle, url: `https://app.qase.io/project/${project}?suite=${suite.id}` },
    cases: created.map((testCase) => ({ ...testCase, url: `https://app.qase.io/case/${project}-${testCase.id}` })),
    run: { id: run.id, url: `https://app.qase.io/run/${project}/dashboard/${run.id}` },
  };
  fs.writeFileSync("temp/qase-upload-lt-107665-summary.json", `${JSON.stringify(summary, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => { console.error(error.message); process.exit(1); });
