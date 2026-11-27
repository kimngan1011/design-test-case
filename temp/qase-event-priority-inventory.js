const fs = require("fs");
const path = require("path");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";

const outPath = "temp/qase-event-priority-inventory.json";

async function qase(endpoint) {
  const response = await fetch(`${base}${endpoint}`, {
    headers: { Token: token, "Content-Type": "application/json" },
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(JSON.stringify({ endpoint, status: response.status, response: json }, null, 2));
  return json.result;
}

async function fetchAll(endpoint) {
  const all = [];
  for (let offset = 0; ; offset += 100) {
    const result = await qase(`${endpoint}${endpoint.includes("?") ? "&" : "?"}limit=100&offset=${offset}`);
    const entities = result.entities || [];
    all.push(...entities);
    if (entities.length < 100) break;
  }
  return all;
}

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

function walk(dir, files = []) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function normalize(text) {
  return String(text || "").toLowerCase();
}

const eventTerms = [
  "event",
  "activity event",
  "event master",
  "booking",
  "reserve",
  "reservation",
  "participant",
  "target segment",
  "master participant",
  "attendance",
  "collect attendance",
  "calendar",
  "multi-day",
  "cancel booked",
  "application",
];

const excludeTerms = [
  "lesson report",
  "lesson allocation",
  "class member",
  "teacher list",
  "lesson only",
];

const scoreRules = [
  [/target segment|master participant|eligible|who can reserve/i, 35],
  [/reserve|reservation|booking system|booking link|booked/i, 35],
  [/concurrent|race|last slot|capacity|duplicate/i, 34],
  [/event participant/i, 33],
  [/collect attendance|attendance response|attendance status|mark all/i, 32],
  [/cancel|cancellation|deadline/i, 30],
  [/event master|activity event/i, 28],
  [/multi-day|multiple days|overnight/i, 27],
  [/auto create application|create application/i, 27],
  [/validation|negative|error|reject|blocked|cannot|fail/i, 24],
  [/permission|role|student|parent|hq|cm|teacher/i, 18],
  [/sync|copy|prefill|status|list|detail|calendar/i, 14],
  [/api|payload|backend|rest/i, 12],
  [/tooltip|label|empty state|format|display/i, 4],
];

function eventScore(item) {
  const text = normalize([item.title, item.description, item.tags, item.suite, item.sourcePath].join(" "));
  if (!eventTerms.some((term) => text.includes(term))) return -999;
  let score = 0;
  for (const [regex, points] of scoreRules) {
    if (regex.test(text)) score += points;
  }
  if (/critical/.test(text)) score += 12;
  if (/major|high/.test(text)) score += 8;
  if (/core/.test(text)) score += 6;
  if (/koyu|renseikai|riso|aver|nichibei/.test(text)) score -= 4;
  if (/tooltip|empty state|label|style|scrollbar|translation/.test(text)) score -= 15;
  if (excludeTerms.some((term) => text.includes(term))) score -= 20;
  return score;
}

function readLocalCases() {
  const files = walk("epics").filter((file) => file.endsWith(".csv") || file.endsWith(".md"));
  const cases = [];

  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    if (!eventTerms.some((term) => normalize(`${file}\n${text}`).includes(term))) continue;

    if (file.endsWith(".csv")) {
      const rows = parseCsv(text);
      const headers = rows[0] || [];
      const titleIndex = headers.indexOf("title");
      const idIndex = headers.indexOf("v2.id");
      const descIndex = headers.indexOf("description");
      const tagsIndex = headers.indexOf("tags");
      const suiteIndex = headers.indexOf("suite");
      if (titleIndex === -1) continue;
      for (const row of rows.slice(1)) {
        const title = row[titleIndex];
        if (!title) continue;
        cases.push({
          source: "repo",
          id: row[idIndex] || "",
          title,
          description: row[descIndex] || "",
          tags: row[tagsIndex] || "",
          suite: row[suiteIndex] || "",
          sourcePath: file,
        });
      }
    } else {
      const matches = [...text.matchAll(/^#{2,4}\s+(.+)$/gm)];
      for (const match of matches) {
        const title = match[1].trim();
        cases.push({ source: "repo", id: "", title, description: "", tags: "", suite: "", sourcePath: file });
      }
    }
  }

  return cases;
}

async function main() {
  const suites = await fetchAll(`/suite/${project}`);
  const queryTerms = [
    "event",
    "activity event",
    "event master",
    "booking",
    "reserve",
    "reservation",
    "participant",
    "attendance",
    "collect attendance",
    "target segment",
    "master participant",
    "multi-day",
    "multiple days",
    "cancel booked",
    "create application",
    "auto create application",
  ];
  const qaseById = new Map();
  for (const term of queryTerms) {
    const found = await fetchAll(`/case/${project}?search=${encodeURIComponent(term)}`);
    for (const testCase of found) qaseById.set(testCase.id, testCase);
    console.log(`query "${term}" -> ${found.length}, unique=${qaseById.size}`);
  }
  const qaseCases = [...qaseById.values()];
  const suiteById = new Map(suites.map((suite) => [suite.id, suite]));
  const qaseItems = qaseCases.map((testCase) => {
    const suite = suiteById.get(testCase.suite_id);
    return {
      source: "qase",
      id: testCase.id,
      title: testCase.title,
      description: testCase.description || "",
      tags: (testCase.tags || []).join(","),
      suite: suite ? suite.title : "",
      suite_id: testCase.suite_id,
      url: `https://app.qase.io/case/${project}-${testCase.id}`,
    };
  });
  const localItems = readLocalCases();

  const byKey = new Map();
  for (const item of [...qaseItems, ...localItems]) {
    const score = eventScore(item);
    if (score < 20) continue;
    const key = normalize(item.title).replace(/\s+/g, " ").trim();
    const current = byKey.get(key);
    const enriched = { ...item, score };
    if (!current || (item.source === "qase" && current.source !== "qase") || score > current.score) {
      byKey.set(key, enriched);
    }
  }

  const candidates = [...byKey.values()].sort((a, b) => b.score - a.score || String(a.title).localeCompare(String(b.title)));
  const summary = {
    fetchedAt: new Date().toISOString(),
    qaseCaseCount: qaseCases.length,
    qaseSuiteCount: suites.length,
    localCandidateCount: localItems.length,
    eventCandidateCount: candidates.length,
    top100: candidates.slice(0, 100),
  };
  fs.writeFileSync(outPath, `${JSON.stringify(summary, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
