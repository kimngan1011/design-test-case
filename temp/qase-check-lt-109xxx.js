const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";

const queriesByTicket = {
  "LT-109754": [
    "LT-109754",
    "LT-109241",
    "duplicate classroom assignment",
    "duplicate classroom",
    "pre-populates both old and new classroom",
    "DnD to new classroom",
    "Timeslot view Classroom axis",
    "Classroom axis",
  ],
  "LT-109576": [
    "LT-109576",
    "Lesson Note Available",
    "Lesson Note not showing",
    "Lesson Note tag",
    "教室からのお知らせあり",
  ],
  "LT-109520": [
    "LT-109520",
    "LT-101769",
    "New lesson UI form",
    "Lesson UI not match new UI layout",
    "Improve Lesson Popup UI",
    "Lesson Popup UI",
    "cancellation reason recurring settings",
  ],
  "LT-109424": [
    "LT-109424",
    "Completed lesson date can be edited",
    "Calendar DnD Completed lesson Not draggable",
    "Completed lesson Not draggable",
    "Completed lesson",
    "Completed lesson drag",
    "Drag Completed Lesson",
    "Completed lessons should NOT be editable",
  ],
};

async function qase(method, endpoint) {
  const response = await fetch(`${base}${endpoint}`, {
    method,
    headers: {
      Token: token,
      "Content-Type": "application/json",
    },
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(JSON.stringify({ endpoint, status: response.status, response: json }, null, 2));
  }
  return json.result;
}

function normalize(text) {
  return String(text || "").trim().replace(/\s+/g, " ");
}

async function searchCases(query) {
  const result = await qase(
    "GET",
    `/case/${project}?search=${encodeURIComponent(query)}&limit=100&offset=0`,
  );
  return (result.entities || []).map((item) => ({
    id: item.id,
    title: normalize(item.title),
    suite_id: item.suite_id,
    status: item.status,
    severity: item.severity,
    priority: item.priority,
  }));
}

async function main() {
  const report = {};
  for (const [ticket, queries] of Object.entries(queriesByTicket)) {
    const byId = new Map();
    const queryResults = [];
    for (const query of queries) {
      const found = await searchCases(query);
      queryResults.push({ query, count: found.length, cases: found });
      for (const item of found) byId.set(item.id, item);
    }
    report[ticket] = {
      uniqueCount: byId.size,
      uniqueCases: [...byId.values()].sort((a, b) => a.id - b.id),
      queryResults,
    };
  }
  console.log(JSON.stringify(report, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
