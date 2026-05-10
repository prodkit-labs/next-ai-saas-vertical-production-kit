import {
  intakeBrief,
  summarizeApprovals,
  summarizeAuditEvents,
  summarizeUsage,
} from "../../src/index.mjs";

const clientId = "orbit-studio";
const briefId = "brief-1001";

const intake = await intakeBrief(clientId, briefId);
const usage = await summarizeUsage(clientId);
const approvals = await summarizeApprovals(clientId);
const audits = await summarizeAuditEvents(clientId);

console.log(`client=${clientId}`);
console.log(`brief=${briefId} category=${intake.category} adapter=${intake.adapterId}`);
console.log(`units_remaining=${usage.modelUnitsRemaining}`);
console.log(`approvals_generated=${approvals.generated}`);
console.log(`audit_recorded=${audits.recorded}`);
