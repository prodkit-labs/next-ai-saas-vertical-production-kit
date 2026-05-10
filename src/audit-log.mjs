import { loadAuditEvents } from "./fixtures.mjs";

export async function listAuditEvents(clientId) {
  const events = await loadAuditEvents();
  return events.filter((event) => event.clientId === clientId);
}

export async function summarizeAuditEvents(clientId) {
  const events = await listAuditEvents(clientId);
  return events.reduce(
    (summary, event) => {
      summary[event.outcome] += 1;
      return summary;
    },
    { clientId, allowed: 0, blocked: 0, recorded: 0 },
  );
}
