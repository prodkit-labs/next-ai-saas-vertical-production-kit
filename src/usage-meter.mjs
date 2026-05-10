import {
  loadBriefs,
  loadClients,
  loadProjects,
  loadUsageEvents,
} from "./fixtures.mjs";

export async function summarizeUsage(clientId) {
  const [clients, projects, briefs, events] = await Promise.all([
    loadClients(),
    loadProjects(),
    loadBriefs(),
    loadUsageEvents(),
  ]);
  const client = clients.find((item) => item.clientId === clientId);
  if (!client) {
    throw new Error("client_not_found");
  }
  const counts = Object.create(null);
  for (const event of events.filter((item) => item.clientId === clientId)) {
    counts[event.kind] = (counts[event.kind] ?? 0) + event.count;
  }
  return {
    clientId,
    projects: projects.filter((item) => item.clientId === clientId).length,
    briefs: briefs.filter((item) => item.clientId === clientId).length,
    modelUnitsUsed: counts.model_units ?? 0,
    modelUnitsRemaining: Math.max(
      client.monthlyUnitLimit - (counts.model_units ?? 0),
      0,
    ),
    approvalsRequested: counts.approval_requested ?? 0,
    activeSeats: counts.seat_active ?? 0,
    monthlyUnitLimit: client.monthlyUnitLimit,
  };
}

export async function buildClientReport() {
  const clients = await loadClients();
  const summaries = [];
  for (const client of clients) {
    summaries.push(await summarizeUsage(client.clientId));
  }
  return {
    generatedBy: "scripts/generate-report.mjs",
    clients: summaries.map((summary) => ({
      clientId: summary.clientId,
      projects: summary.projects,
      briefs: summary.briefs,
      modelUnitsUsed: summary.modelUnitsUsed,
      modelUnitsRemaining: summary.modelUnitsRemaining,
    })),
  };
}
