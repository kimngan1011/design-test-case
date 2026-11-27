const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";
const project = cfg.servers.qase.env.QASE_PROJECT_CODE || "PX";

const commonPreconditions = [
  "- Logged in as HQ or CM Staff to Koyu2 Salesforce org.",
  "- Multiple event days is enabled.",
  "- Event Master 'Koyu Outdoor Experience' exists.",
].join("\n");

const cases = [
  {
    title: "[Koyu2] SF Bulk Import – Activity Event multi-day row imports successfully",
    description:
      "AC 15 — Import Happy Path — Bulk import creates one Activity Event record with Start Date Time and End Date Time spanning multiple days.",
    preconditions:
      commonPreconditions +
      "\n- A valid Activity Event import CSV is prepared with Start Date Time = 2026-12-12 10:00 and End Date Time = 2026-12-14 17:00.",
    severity: 2,
    steps: [
      [
        "Open the Salesforce bulk import flow for Activity Event.",
        "Import page opens.",
        "object = Activity Event",
      ],
      [
        "Upload the prepared CSV file.",
        "File is accepted and preview shows the multi-day row without validation errors.",
        "start = 2026-12-12 10:00; end = 2026-12-14 17:00",
      ],
      ["Execute the import.", "Import completes successfully.", ""],
      [
        "Open the imported Activity Event detail page.",
        "One Activity Event exists under the Event Master and Date Range shows 2026/12/12 - 2026/12/14 with Start Time 10:00 and End Time 17:00.",
        "",
      ],
    ],
  },
  {
    title:
      "[Koyu2] SF Bulk Import – Single-day Activity Event row still imports after multi-day change",
    description:
      "AC 15 — Import Regression — Existing one-day Activity Event import remains valid when Start Date Time and End Date Time are on the same calendar date.",
    preconditions:
      commonPreconditions +
      "\n- A valid Activity Event import CSV is prepared with Start Date Time = 2026-10-10 10:00 and End Date Time = 2026-10-10 12:00.",
    severity: 3,
    steps: [
      ["Open the Salesforce bulk import flow for Activity Event.", "Import page opens.", ""],
      [
        "Upload the single-day Activity Event CSV.",
        "File is accepted and row preview is valid.",
        "start date = end date",
      ],
      ["Execute the import.", "Import completes successfully.", ""],
      [
        "Open the imported Activity Event detail page.",
        "Detail shows Date 2026/10/10, Start Time 10:00, End Time 12:00; no duplicate per-day records are created.",
        "",
      ],
    ],
  },
  {
    title:
      "[Koyu2] SF Bulk Import – Invalid multi-day row with End Date before Start Date is rejected",
    description:
      "AC 15 — Import Negative — Bulk import enforces Activity Event date range validation and rejects rows where End Date Time is before Start Date Time.",
    preconditions:
      commonPreconditions +
      "\n- An Activity Event import CSV is prepared with Start Date Time = 2026-12-14 10:00 and End Date Time = 2026-12-12 17:00.",
    severity: 2,
    steps: [
      ["Open the Salesforce bulk import flow for Activity Event.", "Import page opens.", ""],
      [
        "Upload the invalid CSV file.",
        "Import preview or validation result marks the row invalid.",
        "start > end",
      ],
      [
        "Execute import if the UI allows continuing.",
        "Invalid row is rejected and no Activity Event is created for that row.",
        "",
      ],
      ["Search Activity Events by the row name.", "No record exists for the rejected row.", ""],
    ],
  },
  {
    title: "[Koyu2] SF Bulk Import – Mixed valid and invalid rows only create valid Activity Events",
    description:
      "AC 15 — Import Data Integrity — A mixed import file creates valid multi-day rows and rejects invalid rows without corrupting Event Master or Activity Event data.",
    preconditions:
      commonPreconditions +
      "\n- A mixed Activity Event import CSV is prepared with two valid rows and one invalid row where End Date Time is before Start Date Time.",
    severity: 2,
    steps: [
      ["Open the Salesforce bulk import flow for Activity Event.", "Import page opens.", ""],
      [
        "Upload the mixed CSV file.",
        "Valid rows are accepted; invalid row is flagged with date range validation.",
        "row A valid multi-day; row B invalid; row C valid one-day",
      ],
      [
        "Execute the import.",
        "Only valid rows are imported; invalid row is skipped or rejected with an error result.",
        "",
      ],
      [
        "Open Event Master related Activity Events list.",
        "Exactly the valid imported Activity Events are listed; the invalid row name is absent.",
        "expected created rows = A and C only",
      ],
    ],
  },
];

async function main() {
  const created = [];

  for (const qaseCase of cases) {
    const payload = {
      title: qaseCase.title,
      description: qaseCase.description,
      preconditions: qaseCase.preconditions,
      suite_id: 3296,
      priority: 3,
      severity: qaseCase.severity,
      type: 2,
      behavior: 1,
      automation: 0,
      status: 1,
      is_flaky: 0,
      layer: 1,
      tags: ["LT-92177", "Koyu2", "Multiple Days Event", "Import"],
      steps_type: "classic",
      steps: qaseCase.steps.map(([action, expected_result, data]) => ({
        action,
        expected_result,
        data,
      })),
    };

    const response = await fetch(`${base}/case/${project}`, {
      method: "POST",
      headers: {
        Token: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const json = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        JSON.stringify(
          { status: response.status, title: qaseCase.title, response: json },
          null,
          2,
        ),
      );
    }

    created.push({ id: json.result.id, title: qaseCase.title });
  }

  fs.writeFileSync(
    "temp/qase-upload-lt-92177-import/created-import-cases.json",
    JSON.stringify(created, null, 2) + "\n",
  );
  console.log(JSON.stringify(created, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
