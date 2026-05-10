import { loadApprovalEvents } from "./fixtures.mjs";

export async function listApprovals(clientId) {
  const approvals = await loadApprovalEvents();
  return approvals.filter((approval) => approval.clientId === clientId);
}

export async function summarizeApprovals(clientId) {
  const approvals = await listApprovals(clientId);
  return approvals.reduce(
    (summary, approval) => {
      summary[approval.state] += 1;
      return summary;
    },
    { clientId, generated: 0, approved: 0, blocked: 0 },
  );
}
