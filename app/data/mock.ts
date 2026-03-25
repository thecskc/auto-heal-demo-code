export type RunResult = "pass" | "fail";
export type Severity = "high" | "medium" | "low";

export interface Scenario {
  id: string;
  name: string;
  lastRun: string;
  result: RunResult;
}

export interface ScenarioRun {
  id: string;
  scenarioId: string;
  scenarioName: string;
  runAt: string;
  result: RunResult;
  bug?: string;
  rca?: string;
  fixPr?: string;
  fixPrTitle?: string;
}

export interface GeneratedScenario {
  name: string;
  result: RunResult;
  bugIndex?: number;
}

export interface PRBug {
  bug: string;
  rca: string;
  fixPr: string;
  fixPrTitle: string;
}

export interface PRAnalysis {
  number: string;
  title: string;
  author: string;
  branch: string;
  openedAt: string;
  scenariosGenerated: number;
  passCount: number;
  failCount: number;
  scenarios: GeneratedScenario[];
  bugs: PRBug[];
}

export interface AlertEvent {
  time: string;
  msg: string;
}

export interface AlertGroup {
  id: string;
  severity: Severity;
  name: string;
  count: number;
  sources: string[];
  firstSeen: string;
  affected: string;
  triageStatus: string;
  timeline: AlertEvent[];
  rca: string;
  fixPr: string;
  fixPrTitle: string;
}

export const scenarios: Scenario[] = [
  { id: "S-001", name: "New contact creation with all required fields", lastRun: "2 min ago", result: "pass" },
  { id: "S-002", name: "Lead qualification and pipeline stage progression", lastRun: "5 min ago", result: "pass" },
  { id: "S-003", name: "Email campaign scheduling and delivery to segment", lastRun: "14 min ago", result: "fail" },
  { id: "S-004", name: "Deal value calculation when line items are modified", lastRun: "8 min ago", result: "pass" },
  { id: "S-005", name: "User role-based access control enforcement", lastRun: "15 min ago", result: "pass" },
  { id: "S-006", name: "Contact deduplication and merge history preservation", lastRun: "22 min ago", result: "fail" },
  { id: "S-007", name: "Call logging and association with a deal record", lastRun: "3 min ago", result: "pass" },
  { id: "S-008", name: "CSV contact import with field validation and mapping", lastRun: "31 min ago", result: "pass" },
];

export const recentRuns: ScenarioRun[] = [
  {
    id: "R-024",
    scenarioId: "S-003",
    scenarioName: "Email campaign scheduling and delivery to segment",
    runAt: "Today at 14:32",
    result: "fail",
    bug: "Campaigns scheduled for UTC+0 contact segments send immediately instead of at the configured local time.",
    rca: "Timezone offset calculation uses the deprecated moment.utc() without locale conversion. The scheduler compares raw UTC timestamps against user-set local times, causing zero-offset timezones to be treated as 'now'. Regression introduced in commit a3f91c2 (PR #839 — refactor: migrate date utils to moment.js).",
    fixPr: "#848",
    fixPrTitle: "fix: correct timezone handling in campaign scheduler",
  },
  {
    id: "R-023",
    scenarioId: "S-006",
    scenarioName: "Contact deduplication and merge history preservation",
    runAt: "Today at 13:45",
    result: "fail",
    bug: "After merging two contacts, the secondary record's activity notes are absent from the merged contact.",
    rca: "ContactMergeService.merge() copies call_logs and emails relations but omits activity_notes. The activity_notes table was added in PR #835 and was never included in the merge relation list. No error is thrown — the data is silently dropped.",
    fixPr: "#849",
    fixPrTitle: "fix: include activity_notes in contact merge operation",
  },
  {
    id: "R-022",
    scenarioId: "S-001",
    scenarioName: "New contact creation with all required fields",
    runAt: "Today at 13:10",
    result: "pass",
  },
  {
    id: "R-021",
    scenarioId: "S-004",
    scenarioName: "Deal value calculation when line items are modified",
    runAt: "Today at 12:55",
    result: "pass",
  },
  {
    id: "R-020",
    scenarioId: "S-007",
    scenarioName: "Call logging and association with a deal record",
    runAt: "Today at 12:30",
    result: "pass",
  },
];

export const prAnalysis: PRAnalysis[] = [
  {
    number: "#851",
    title: "feat: custom field types for contact records",
    author: "Marcus R.",
    branch: "feature/custom-fields",
    openedAt: "2h ago",
    scenariosGenerated: 4,
    passCount: 2,
    failCount: 2,
    scenarios: [
      { name: "Custom dropdown field renders correctly and saves selected value", result: "pass" },
      { name: "Required custom field blocks contact save when empty", result: "fail", bugIndex: 0 },
      { name: "Custom field values appear in CSV contact export", result: "pass" },
      { name: "Custom field values are preserved after contact merge", result: "fail", bugIndex: 1 },
    ],
    bugs: [
      {
        bug: "Required custom fields are not enforced during bulk import — contacts missing required fields are saved without error.",
        rca: "validateContactFields() enforces custom field rules on single-record saves, but BulkImportController calls saveMany() which bypasses the validation middleware entirely. The bulk path was never updated when custom field validation was introduced.",
        fixPr: "#853",
        fixPrTitle: "fix: apply custom field validation in bulk import path",
      },
      {
        bug: "Custom field values are silently lost after a contact merge operation.",
        rca: "Same root cause as S-006: ContactMergeService.merge() does not include custom_field_values in its relation copy list. This bug extends the blast radius of fix PR #849.",
        fixPr: "#849",
        fixPrTitle: "fix: include activity_notes in contact merge operation",
      },
    ],
  },
  {
    number: "#847",
    title: "feat: bulk email unsubscribe handling",
    author: "Priya K.",
    branch: "feature/bulk-unsubscribe",
    openedAt: "5h ago",
    scenariosGenerated: 3,
    passCount: 2,
    failCount: 1,
    scenarios: [
      { name: "Unsubscribe link in email correctly flags contact as opted out", result: "pass" },
      { name: "Bulk unsubscribe via CSV correctly updates all matching contacts", result: "pass" },
      { name: "Unsubscribed contacts are excluded from all future campaign sends", result: "fail", bugIndex: 0 },
    ],
    bugs: [
      {
        bug: "Contacts with uppercase email domains (e.g. user@COMPANY.COM) still receive campaigns after unsubscribing.",
        rca: "Campaign exclusion filter compares emails with a case-sensitive === operator. The unsubscribe list stores emails as-entered; contact records normalize to lowercase. Contacts with mixed-case domains at sign-up time slip through the exclusion check.",
        fixPr: "#850",
        fixPrTitle: "fix: normalize email case in campaign exclusion filter",
      },
    ],
  },
  {
    number: "#843",
    title: "fix: pipeline stage drag-and-drop reorder",
    author: "James L.",
    branch: "fix/pipeline-dnd",
    openedAt: "1d ago",
    scenariosGenerated: 2,
    passCount: 2,
    failCount: 0,
    scenarios: [
      { name: "Dragging a deal to a new stage updates its stage and triggers the stage-change webhook", result: "pass" },
      { name: "Reordering pipeline stages persists the new order after a full page refresh", result: "pass" },
    ],
    bugs: [],
  },
];

export const alertGroups: AlertGroup[] = [
  {
    id: "ag-1",
    severity: "high",
    name: "Email Delivery Failures — SMTP Pool Exhaustion",
    count: 8,
    sources: ["Datadog", "Sentry"],
    firstSeen: "47 min ago",
    affected: "Outbound campaign emails",
    triageStatus: "Root cause confirmed · Auto-fix PR opened",
    timeline: [
      { time: "14:47", msg: "Error rate on smtp_send exceeded 50% threshold (Datadog)" },
      { time: "14:48", msg: "Sentry: SMTPConnectionError spike — 127 occurrences in 1 min" },
      { time: "14:50", msg: "Agent correlated with scheduled job at 14:00 triggering 10 concurrent campaign sends" },
      { time: "14:52", msg: "Root cause confirmed: pool_size=10 saturated by load introduced in PR #844" },
      { time: "14:53", msg: "Fix PR #852 opened and assigned for review" },
    ],
    rca: "SMTP connection pool (smtp_pool_size: 10) is saturated when the campaign scheduler dispatches concurrent sends. PR #844 raised max_concurrent_campaign_sends from 2 to 10 without a matching increase to the pool size or send backpressure logic. Queued emails timeout after 30 s, triggering delivery failures at scale.",
    fixPr: "#852",
    fixPrTitle: "fix: increase SMTP pool size and add send concurrency backpressure",
  },
  {
    id: "ag-2",
    severity: "medium",
    name: "Contact List API — p99 Latency Regression (>2 s)",
    count: 5,
    sources: ["Datadog"],
    firstSeen: "2h ago",
    affected: "GET /api/v1/contacts — all orgs",
    triageStatus: "Root cause confirmed · Auto-fix PR opened",
    timeline: [
      { time: "12:14", msg: "p99 latency for /api/v1/contacts crossed 2 s threshold (Datadog)" },
      { time: "12:18", msg: "Correlated with deploy of PR #846 at 12:05" },
      { time: "12:22", msg: "Agent identified N+1 query pattern in ContactListController" },
      { time: "12:25", msg: "Confirmed: 10 k-contact org generates 10,001 queries per page load" },
      { time: "12:27", msg: "Fix PR #854 opened with eager-load optimization" },
    ],
    rca: "PR #846 (feat: show last activity date on contact list) added a last_activity_date field per contact row. The implementation issues a separate SELECT on activity_logs for every contact in the list. For large orgs (10 k+ contacts) this generates thousands of sequential queries per request, causing severe latency degradation.",
    fixPr: "#854",
    fixPrTitle: "perf: eager-load last activity date in contact list query",
  },
  {
    id: "ag-3",
    severity: "low",
    name: "Webhook Signature Verification Failures",
    count: 3,
    sources: ["Sentry"],
    firstSeen: "6h ago",
    affected: "Outbound webhooks — 3 third-party integrations",
    triageStatus: "Root cause confirmed · Auto-fix PR opened",
    timeline: [
      { time: "08:31", msg: "Sentry: WebhookSignatureError in Zapier, HubSpot, and Pipedream integrations" },
      { time: "08:45", msg: "Agent identified PR #840 rotated signing algorithm to SHA-256" },
      { time: "08:47", msg: "Verification endpoint still validates using SHA-1 — intermittent failures during partial rollout" },
      { time: "08:50", msg: "Fix PR #855 opened to align verification with SHA-256" },
    ],
    rca: "Webhook HMAC signing was updated to SHA-256 in PR #840, but the verification endpoint (/api/webhooks/verify) still validates signatures using SHA-1. During the partial rollout, some requests are signed with SHA-256 but verified with SHA-1, causing intermittent failures depending on which server instance handles the request.",
    fixPr: "#855",
    fixPrTitle: "fix: update webhook verification endpoint to use SHA-256",
  },
];
