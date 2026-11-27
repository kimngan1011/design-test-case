const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";

const csvPaths = [
  "epics/OOP/riso/LT-98512-classroom-reassignment-student/test-cases/scope-and-config.csv",
  "epics/OOP/riso/LT-98512-classroom-reassignment-student/test-cases/manual-follow-up.csv",
  "epics/OOP/riso/LT-98512-classroom-reassignment-student/test-cases/action-and-summary.csv",
  "epics/OOP/riso/LT-98512-classroom-reassignment-student/test-cases/clash-and-failure-handling.csv",
  "epics/OOP/riso/LT-98512-classroom-reassignment-student/test-cases/assignment-rules.csv",
  "epics/OOP/riso/LT-98512-classroom-reassignment-student/test-cases/concurrency-and-performance.csv",
];

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];
    if (quoted) {
      if (char === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') quoted = true;
    else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") field += char;
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function splitNumberedSteps(value) {
  const items = [];
  for (const line of String(value || "").split("\n")) {
    const match = line.match(/^\s*\d+\.\s*(.*)$/);
    if (match) items.push(match[1].trim());
    else if (line.trim() && items.length) items[items.length - 1] += `\n${line.trim()}`;
  }
  return items;
}

function cleanText(value) {
  return String(value || "")
    .replace(/\\n|\/n/g, "\n")
    .replace(/\*\*/g, "")
    .trim();
}

function severityValue(value) {
  const normalized = String(value || "").toLowerCase();
  if (normalized === "critical") return 2;
  if (normalized === "major") return 3;
  if (normalized === "minor") return 5;
  return 5;
}

function priorityValue(value) {
  const normalized = String(value || "").toLowerCase();
  if (normalized === "high") return 3;
  if (normalized === "medium") return 3;
  if (normalized === "low") return 4;
  return 3;
}

async function qase(method, endpoint, payload) {
  const response = await fetch(`${base}${endpoint}`, {
    method,
    headers: {
      Token: token,
      "Content-Type": "application/json",
    },
    body: payload ? JSON.stringify(payload) : undefined,
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      JSON.stringify({ method, endpoint, status: response.status, response: json }, null, 2),
    );
  }
  return json.result;
}

function readCases() {
  const cases = [];
  for (const csvPath of csvPaths) {
    const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
    const headers = rows[0];
    for (const row of rows.slice(1)) {
      const data = Object.fromEntries(headers.map((header, index) => [header, row[index] || ""]));
      if (!data.title) continue;
      if (!data["v2.id"]) throw new Error(`Missing v2.id for ${data.title}`);
      const actions = splitNumberedSteps(data.steps_actions);
      const results = splitNumberedSteps(data.steps_result);
      const stepData = splitNumberedSteps(data.steps_data);
      cases.push({
        id: Number(data["v2.id"]),
        title: cleanText(data.title),
        payload: {
          title: cleanText(data.title),
          description: cleanText(data.description),
          preconditions: cleanText(data.preconditions),
          postconditions: cleanText(data.postconditions),
          suite_id: Number(data.suite_id),
          priority: priorityValue(data.priority),
          severity: severityValue(data.severity),
          type: 2,
          behavior: 1,
          automation: 0,
          status: 1,
          is_flaky: 0,
          layer: 1,
          tags: cleanText(data.tags)
            .split(/[;,]/)
            .map((tag) => tag.trim())
            .filter(Boolean),
          steps_type: "classic",
          steps: actions.map((action, index) => ({
            action,
            expected_result: results[index] || "",
            data: stepData[index] || "",
          })),
        },
      });
    }
  }
  return cases;
}

async function main() {
  const cases = readCases();
  const updated = [];
  for (const testCase of cases) {
    await qase("PATCH", `/case/${project}/${testCase.id}`, testCase.payload);
    updated.push({ id: testCase.id, title: testCase.title, steps: testCase.payload.steps.length });
    console.log(`updated PX-${testCase.id}: ${testCase.title}`);
  }
  console.log(JSON.stringify({ project, updatedCount: updated.length, updated }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
