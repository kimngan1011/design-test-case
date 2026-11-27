const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";
const csvPath = "epics/calendar/LT-XXXX-drag-drop-edit-lesson-time/Drag and drop to edit Lesson time on Calendar.csv";
const suiteId = 2262;
const targetTitles = [
  "Calendar – DnD – Custom setting ON – Lesson cards draggable on Weekly and Daily view",
  "Calendar – DnD – Custom setting OFF – Lesson cards not draggable",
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
      } else if (char === '"') quoted = false;
      else field += char;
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
    const match = line.match(/^\s*\d+\.\s*"?(.+?)"?\s*$/);
    if (match) items.push(match[1].trim());
    else if (line.trim() && items.length) items[items.length - 1] += `\n${line.trim()}`;
  }
  return items.map((item) => item.replace(/^"+|"+$/g, ""));
}

function cleanText(value) {
  return String(value || "").replace(/\\n|\/n/g, "\n").replace(/\*\*/g, "").trim();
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
    headers: { Token: token, "Content-Type": "application/json" },
    body: payload ? JSON.stringify(payload) : undefined,
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(JSON.stringify({ method, endpoint, status: response.status, json }, null, 2));
  return json.result;
}

async function findCase(title) {
  const result = await qase("GET", `/case/${project}?suite_id=${suiteId}&search=${encodeURIComponent(title)}&limit=100&offset=0`);
  const entities = result.entities || [];
  return entities.find((item) => item.suite_id === suiteId && item.title === title);
}

function readTargetCases() {
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const headers = rows[0];
  return rows
    .slice(1)
    .map((row) => Object.fromEntries(headers.map((header, index) => [header, row[index] || ""])))
    .filter((row) => targetTitles.includes(row.title))
    .map((row) => {
      const actions = splitNumberedSteps(row.steps_actions);
      const results = splitNumberedSteps(row.steps_result);
      const data = splitNumberedSteps(row.steps_data);
      return {
        title: cleanText(row.title),
        payload: {
          title: cleanText(row.title),
          description: cleanText(row.description),
          preconditions: cleanText(row.preconditions),
          postconditions: cleanText(row.postconditions),
          suite_id: suiteId,
          priority: priorityValue(row.priority),
          severity: severityValue(row.severity),
          type: 2,
          behavior: 1,
          automation: 0,
          status: 1,
          is_flaky: 0,
          layer: 1,
          tags: cleanText(row.tags).split(";").map((tag) => tag.trim()).filter(Boolean),
          steps_type: "classic",
          steps: actions.map((action, index) => ({
            action,
            expected_result: results[index] || "",
            data: data[index] || "",
          })),
        },
      };
    });
}

async function main() {
  const targetCases = readTargetCases();
  const updated = [];
  for (const targetCase of targetCases) {
    const existing = await findCase(targetCase.title);
    if (!existing) throw new Error(`Existing Qase case not found: ${targetCase.title}`);
    await qase("PATCH", `/case/${project}/${existing.id}`, targetCase.payload);
    const verified = await qase("GET", `/case/${project}/${existing.id}`);
    updated.push({
      id: verified.id,
      title: verified.title,
      suiteId: verified.suite_id,
      steps: (verified.steps || []).length,
      tags: (verified.tags || []).map((tag) => tag.title),
      url: `https://app.qase.io/case/${project}-${verified.id}`,
    });
  }
  console.log(JSON.stringify({ updated }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
