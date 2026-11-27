const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";

const csvPath =
  "epics/OOP/aver/LT-105354-aver-lesson-report-improvements/test-cases/aver-lesson-report-improvements.csv";
const summaryPath = "temp/qase-run-lt-105354-summary.json";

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
      if (row.some(Boolean)) rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") field += char;
  }

  if (field.length || row.length) {
    row.push(field);
    if (row.some(Boolean)) rows.push(row);
  }

  return rows;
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
    throw new Error(JSON.stringify({ method, endpoint, status: response.status, response: json }, null, 2));
  }
  return json.result;
}

async function main() {
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const headers = rows[0];
  const idIndex = headers.indexOf("v2.id");
  const titleIndex = headers.indexOf("title");
  const suiteIndex = headers.indexOf("suite");

  const cases = rows
    .slice(1)
    .filter((row) => row[titleIndex])
    .map((row) => ({
      id: Number(row[idIndex]),
      title: row[titleIndex],
      suite: row[suiteIndex],
    }))
    .filter((item) => Number.isFinite(item.id) && item.id > 0);

  if (cases.length !== 27) {
    throw new Error(`Expected 27 cases from CSV, got ${cases.length}`);
  }

  const runTitle = "LT-105354 - Aver lesson report improvement items";
  const run = await qase("POST", `/run/${project}`, {
    title: runTitle,
    description:
      "Manual QA run for LT-105354. Contains the 27 Aver lesson report improvement cases covering PDF layout, BO copy-forward, Student App PDF monthly count, Lesson List Next Lesson, and same Lesson Schedule regression.",
    cases: cases.map((item) => item.id),
    include_all_cases: false,
  });

  const summary = {
    project,
    csvPath,
    title: runTitle,
    run: {
      id: run.id,
      url: `https://app.qase.io/run/${project}/dashboard/${run.id}`,
      caseCount: cases.length,
    },
    cases,
  };

  fs.writeFileSync(summaryPath, `${JSON.stringify(summary, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
