const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";
const csvPath =
  "epics/OOP/riso/LT-98511-adjust-lesson-duration-by-course/test-cases/adjust-lesson-duration-by-course.csv";
const suiteId = 3570;
const parentSuiteId = 3231;
const suiteName = "Adjust Lesson Duration by Course (LT-98511)";
const runId = 3579;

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
  const text = String(value || "").replace(/\\n|\/n/g, "\n").trim();
  if (!text) return [];
  const matches = [...text.matchAll(/(?:^|\n|\s)(\d+)\.\s+/g)];
  if (!matches.length) return [text];
  return matches
    .map((match, index) => {
      const start = match.index + match[0].length;
      const end = index + 1 < matches.length ? matches[index + 1].index : text.length;
      return text.slice(start, end).trim();
    })
    .filter(Boolean);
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
  if (normalized === "trivial") return 6;
  return 5;
}

function priorityValue(value) {
  const normalized = String(value || "").toLowerCase();
  if (normalized === "high" || normalized === "medium") return 3;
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
  if (!response.ok) {
    throw new Error(JSON.stringify({ method, endpoint, status: response.status, response: json }, null, 2));
  }
  return json.result;
}

async function findDuplicate(title) {
  const result = await qase(
    "GET",
    `/case/${project}?suite_id=${suiteId}&search=${encodeURIComponent(title)}&limit=100&offset=0`,
  );
  return (result.entities || []).find((item) => item.suite_id === suiteId && item.title === title);
}

function readCases() {
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const headers = rows[0];
  return {
    headers,
    rows,
    cases: rows
      .slice(1)
      .map((row) => Object.fromEntries(headers.map((header, index) => [header, row[index] || ""])))
      .filter((row) => row.title)
      .map((row) => {
        const actions = splitNumberedSteps(row.steps_actions);
        const results = splitNumberedSteps(row.steps_result);
        const data = splitNumberedSteps(row.steps_data);
        return {
          id: row["v2.id"] ? Number(row["v2.id"]) : null,
          csvTitle: row.title,
          payload: {
            title: cleanText(row.title),
            description: cleanText(row.description),
            preconditions: cleanText(row.preconditions),
            postconditions: cleanText(row.postconditions),
            priority: priorityValue(row.priority),
            severity: severityValue(row.severity),
            type: 2,
            behavior: 1,
            automation: 0,
            status: 1,
            is_flaky: 0,
            layer: 1,
            tags: cleanText(row.tags)
              .split(/[;,]/)
              .map((tag) => tag.trim())
              .filter(Boolean),
            steps_type: "classic",
            steps: actions.map((action, index) => ({
              action,
              expected_result: results[index] || "",
              data: data[index] || "",
            })),
          },
        };
      }),
  };
}

function writeCsv(rows, headers, idsByTitle) {
  const titleIndex = headers.indexOf("title");
  const idIndex = headers.indexOf("v2.id");
  const suiteIdIndex = headers.indexOf("suite_id");
  const parentIndex = headers.indexOf("suite_parent_id");
  const suiteIndex = headers.indexOf("suite");
  for (const row of rows.slice(1)) {
    if (idsByTitle.has(row[titleIndex])) row[idIndex] = String(idsByTitle.get(row[titleIndex]));
    row[suiteIdIndex] = String(suiteId);
    row[parentIndex] = String(parentSuiteId);
    row[suiteIndex] = suiteName;
  }
  function cell(value) {
    const text = String(value || "");
    return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }
  fs.writeFileSync(
    csvPath,
    rows.map((row) => headers.map((_, index) => cell(row[index] || "")).join(",")).join("\n") + "\n",
  );
}

async function main() {
  const { headers, rows, cases } = readCases();
  const idsByTitle = new Map(cases.filter((item) => item.id).map((item) => [item.csvTitle, item.id]));
  const created = [];
  const existing = [];

  for (const testCase of cases.filter((item) => !item.id)) {
    const duplicate = await findDuplicate(testCase.payload.title);
    if (duplicate) {
      idsByTitle.set(testCase.csvTitle, duplicate.id);
      existing.push({ id: duplicate.id, title: duplicate.title });
      continue;
    }
    const result = await qase("POST", `/case/${project}`, { ...testCase.payload, suite_id: suiteId });
    idsByTitle.set(testCase.csvTitle, result.id);
    created.push({ id: result.id, title: testCase.payload.title });
  }

  const caseIds = [...idsByTitle.values()].sort((a, b) => a - b);
  writeCsv(rows, headers, idsByTitle);

  await qase("PATCH", `/run/${project}/${runId}`, {
    title: "LT-98511 - Riso Adjust Lesson Duration by Course",
    description:
      "Manual QA run for LT-98511. Covers Location Course duration config, priority over timeslot, fallback behavior, tenant without Timeslot feature, manual overrides, recalculation, and config OFF guard.",
    cases: caseIds,
    include_all_cases: false,
  });
  const verified = await qase("GET", `/run/${project}/${runId}`);

  const summary = {
    suite: { id: suiteId, title: suiteName, url: `https://app.qase.io/project/${project}?suite=${suiteId}` },
    created,
    existing,
    caseIds,
    run: {
      id: runId,
      title: verified.title,
      url: `https://app.qase.io/run/${project}/dashboard/${runId}`,
      caseCount: caseIds.length,
    },
  };
  fs.writeFileSync("temp/qase-upload-lt-98511-summary.json", `${JSON.stringify(summary, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
