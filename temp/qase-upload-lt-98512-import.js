const fs = require("fs");
const path = require("path");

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
const summaryPath = "temp/qase-upload-lt-98512-summary.json";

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

    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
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
    if (match) {
      items.push(match[1].trim());
    } else if (line.trim() && items.length) {
      items[items.length - 1] += `\n${line.trim()}`;
    }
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

async function findDuplicate(suiteId, title) {
  const result = await qase(
    "GET",
    `/case/${project}?suite_id=${suiteId}&search=${encodeURIComponent(title)}&limit=100&offset=0`,
  );
  return (result.entities || []).find((item) => item.suite_id === suiteId && item.title === title);
}

function readCasesFromCsv(csvPath) {
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const headers = rows[0];
  return rows
    .slice(1)
    .map((row, rowIndex) => ({
      rowIndex: rowIndex + 1,
      csvPath,
      row,
      data: Object.fromEntries(headers.map((header, index) => [header, row[index] || ""])),
    }))
    .filter(({ data }) => data.title)
    .map(({ csvPath, rowIndex, data }) => {
      const actions = splitNumberedSteps(data.steps_actions);
      const results = splitNumberedSteps(data.steps_result);
      const stepData = splitNumberedSteps(data.steps_data);
      return {
        csvPath,
        rowIndex,
        csvTitle: data.title,
        suiteName: data.suite,
        suiteId: Number(data.suite_id),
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
      };
    });
}

function writeCsvWithIds(csvPath, idsByTitle) {
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const headers = rows[0];
  const titleIndex = headers.indexOf("title");
  const idIndex = headers.indexOf("v2.id");

  for (const row of rows.slice(1)) {
    const id = idsByTitle.get(row[titleIndex]);
    if (id) {
      row[idIndex] = String(id);
    }
  }

  function cell(value) {
    const text = String(value || "");
    return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }

  fs.writeFileSync(
    csvPath,
    rows.map((row) => headers.map((_, index) => cell(row[index] || "")).join(",")).join("\n") +
      "\n",
  );
}

async function main() {
  const cases = csvPaths.flatMap(readCasesFromCsv);
  const created = [];
  const skippedDuplicates = [];
  const idsByCsvPath = new Map(csvPaths.map((csvPath) => [csvPath, new Map()]));

  for (const testCase of cases) {
    const duplicate = await findDuplicate(testCase.suiteId, testCase.payload.title);
    if (duplicate) {
      skippedDuplicates.push({
        id: duplicate.id,
        suiteId: testCase.suiteId,
        suiteName: testCase.suiteName,
        title: testCase.payload.title,
      });
      idsByCsvPath.get(testCase.csvPath).set(testCase.csvTitle, duplicate.id);
      console.log(`duplicate PX-${duplicate.id}: ${testCase.payload.title}`);
      continue;
    }

    const result = await qase("POST", `/case/${project}`, testCase.payload);
    created.push({
      id: result.id,
      suiteId: testCase.suiteId,
      suiteName: testCase.suiteName,
      title: testCase.payload.title,
    });
    idsByCsvPath.get(testCase.csvPath).set(testCase.csvTitle, result.id);
    console.log(`created PX-${result.id}: ${testCase.payload.title}`);
  }

  for (const csvPath of csvPaths) {
    writeCsvWithIds(csvPath, idsByCsvPath.get(csvPath));
  }

  const summary = {
    project,
    parentSuiteId: 3231,
    parentSuiteUrl: `https://app.qase.io/project/${project}?suite=3231`,
    csvPaths,
    totalCases: cases.length,
    created,
    skippedDuplicates,
    caseIds: [...created, ...skippedDuplicates].map((item) => item.id).sort((a, b) => a - b),
  };

  fs.mkdirSync(path.dirname(summaryPath), { recursive: true });
  fs.writeFileSync(summaryPath, `${JSON.stringify(summary, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
