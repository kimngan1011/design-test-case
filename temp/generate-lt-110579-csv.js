const fs = require("fs");
const path = require("path");

const root = "/Users/chaut/Documents/Manabie/design-test-case";
const mdPath = path.join(root, "epics/calendar/LT-110579-bulk-publish-timezone/test-cases/bulk-publish-timezone-boundary.md");
const csvPath = mdPath.replace(/\.md$/, ".csv");
const suiteName = "Bulk Publish Lesson - Salesforce Timezone Boundary";
const suiteParentId = "2717";

const md = fs.readFileSync(mdPath, "utf8");

function csvEscape(value) {
  const text = value == null ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function parseTable(block) {
  const rows = block
    .split("\n")
    .filter((line) => /^\|\s*\d+\s*\|/.test(line))
    .map((line) => {
      const cells = line
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((cell) => cell.trim());
      return {
        action: cells[1] || "",
        result: cells[2] || "",
        data: cells[3] || ""
      };
    });
  return rows;
}

const sections = md.split(/\n---\n/).filter((section) => section.includes("\n### "));
const cases = sections.map((section) => {
  const title = section.match(/^### (.+)$/m)?.[1].trim();
  const description = section.match(/\*\*Description:\*\* ([\s\S]*?)\n\n\*\*Preconditions:\*\*/)?.[1].trim();
  const preconditionsBlock = section.match(/\*\*Preconditions:\*\*\n\n([\s\S]*?)\n\n\| # \|/)?.[1].trim();
  const severity = section.match(/\*\*Severity:\*\* (.+)$/m)?.[1].trim();
  const priority = section.match(/\*\*Priority:\*\* (.+)$/m)?.[1].trim();
  const steps = parseTable(section);

  if (!title || !description || !preconditionsBlock || !severity || !priority || !steps.length) {
    throw new Error(`Unable to parse case section:\n${section.slice(0, 300)}`);
  }

  return {
    title,
    description,
    preconditions: preconditionsBlock,
    priority,
    severity,
    steps_actions: steps.map((step, index) => `${index + 1}. "${step.action}"`).join("\n"),
    steps_result: steps.map((step, index) => `${index + 1}. "${step.result}"`).join("\n"),
    steps_data: steps.map((step, index) => `${index + 1}. "${step.data}"`).join("\n")
  };
});

const headers = [
  "v2.id",
  "title",
  "description",
  "preconditions",
  "postconditions",
  "tags",
  "priority",
  "severity",
  "type",
  "behavior",
  "automation",
  "status",
  "is_flaky",
  "layer",
  "steps_type",
  "steps_actions",
  "steps_result",
  "steps_data",
  "milestone_id",
  "milestone",
  "suite_id",
  "suite_parent_id",
  "suite",
  "suite_without_cases",
  "parameters",
  "is_muted"
];

const lines = [headers.join(",")];
lines.push(headers.map((header) => {
  const suiteRow = {
    title: suiteName,
    suite_parent_id: suiteParentId,
    suite: suiteName
  };
  return csvEscape(suiteRow[header] || "");
}).join(","));

for (const testCase of cases) {
  const row = {
    ...testCase,
    type: "functional",
    behavior: "undefined",
    automation: "is-not-automated",
    status: "draft",
    is_flaky: "no",
    layer: "unknown",
    steps_type: "classic",
    suite_parent_id: suiteParentId,
    suite: suiteName
  };
  lines.push(headers.map((header) => csvEscape(row[header] || "")).join(","));
}

fs.writeFileSync(csvPath, `${lines.join("\n")}\n`);
console.log(`Generated ${cases.length} cases -> ${csvPath}`);
