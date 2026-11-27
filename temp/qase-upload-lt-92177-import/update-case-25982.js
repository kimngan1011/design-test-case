const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(".vscode/mcp.json", "utf8"));
const token = cfg.servers.qase.env.QASE_API_TOKEN;
const base = cfg.servers.qase.env.QASE_BASE_URL || "https://api.qase.io/v1";

const steps = [
  {
    action: "Open Event Master 'Koyu Outdoor Experience' and click New Activity Event.",
    expected_result: "New Activity Event form opens.",
    data: "today = 2026-09-01; timezone = Asia/Tokyo",
  },
  {
    action: "Verify inherited/default fields from Event Master.",
    expected_result:
      "Event Master lookup is preselected and disabled; Activity Event Name and Description are prefilled from Event Master; Send To = Parent & Student; Allow Response = Student only; Reminder Days is inherited when Event Master has Reminders; Event Status defaults to Published if the draft-status setting is enabled.",
    data: "Event Master = Koyu Outdoor Experience; Who Can Reserve = Student Only",
  },
  {
    action:
      "Fill required/general Activity Event fields: Activity Event Name 'Koyu Camp 3D2N', Location 'Tokyo Center', Event Medium 'Offline', Event Capacity 30; leave Classrooms empty unless automation needs a classroom fixture.",
    expected_result:
      "Required general fields are valid; selecting Location clears any previously selected Classroom; Event Capacity accepts value greater than 0.",
    data: "capacity = 30; classroomIds = []",
  },
  {
    action:
      "Confirm conditional fields: Product Offering and Order Location are not shown because Event Type = Free; Allow Submit Proposal = unchecked; Allow Extra Participants = unchecked and Extra Participants remains blank; fill every visible required Additional Field with a valid value.",
    expected_result:
      "Free Activity Event has no paid-event required fields; extra-participant validation is not triggered; all dynamic additional fields pass validation.",
    data: "eventType = Free; allowExtraParticipants = false",
  },
  {
    action: "Enter Start Date 2026-12-12, Start Time 10:00, End Date 2026-12-14, End Time 17:00.",
    expected_result: "Duration Days shows '3 days'; Start Date Time is before End Date Time.",
    data: "start = 2026-12-12 10:00 JST; end = 2026-12-14 17:00 JST",
  },
  {
    action: "Click Save.",
    expected_result: "Activity Event is created successfully as one record and success toast is shown.",
    data: "status = Published",
  },
  {
    action: "Open the created Activity Event detail page.",
    expected_result:
      "Date Range shows 2026/12/12 - 2026/12/14; Start Time shows 10:00; End Time shows 17:00; Event Master, Location, Event Medium, Send To, Allow Response, Capacity, and Status match the values saved from the form.",
    data: "",
  },
];

async function main() {
  const getResponse = await fetch(`${base}/case/PX/25982`, {
    headers: { Token: token },
  });
  const current = await getResponse.json();
  if (!getResponse.ok) {
    throw new Error(JSON.stringify(current, null, 2));
  }

  const c = current.result;
  const payload = {
    title: c.title,
    description: c.description,
    preconditions: c.preconditions,
    postconditions: c.postconditions || "",
    suite_id: c.suite_id,
    priority: c.priority,
    severity: c.severity,
    type: c.type,
    behavior: c.behavior,
    automation: c.automation,
    status: c.status,
    is_flaky: c.is_flaky,
    layer: c.layer,
    tags: (c.tags || ["LT-92177", "Koyu2", "Multiple Days Event"]).map((tag) =>
      typeof tag === "string" ? tag : tag.title || tag.name,
    ).filter(Boolean),
    steps_type: "classic",
    steps,
  };

  const updateResponse = await fetch(`${base}/case/PX/25982`, {
    method: "PATCH",
    headers: {
      Token: token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const updated = await updateResponse.json().catch(() => ({}));
  if (!updateResponse.ok) {
    throw new Error(JSON.stringify({ status: updateResponse.status, updated }, null, 2));
  }
  console.log(JSON.stringify({ id: 25982, title: payload.title, steps: steps.length }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
