import { loadAdapters, loadBriefs, loadClients } from "./fixtures.mjs";

export function classifyBrief(brief) {
  const text = `${brief.title} ${brief.body}`.toLowerCase();
  if (text.includes("technical") || text.includes("analytics")) {
    return { category: "technical", urgency: "medium", estimatedUnits: 72 };
  }
  if (text.includes("creative") || text.includes("visual")) {
    return { category: "creative", urgency: "medium", estimatedUnits: 88 };
  }
  return { category: "strategy", urgency: "high", estimatedUnits: 64 };
}

export function selectAdapter(adapters, category, estimatedUnits, client) {
  const eligible = adapters.filter((adapter) => adapter.supports.includes(category));
  const preferred = eligible.find((adapter) => adapter.mode === "primary");
  if (preferred && estimatedUnits <= client.approvalUnitThreshold * 2) {
    return preferred;
  }
  return eligible.find((adapter) => adapter.mode === "fallback") ?? eligible[0];
}

export async function intakeBrief(clientId, briefId) {
  const [clients, briefs, adapters] = await Promise.all([
    loadClients(),
    loadBriefs(),
    loadAdapters(),
  ]);
  const client = clients.find((item) => item.clientId === clientId);
  const brief = briefs.find(
    (item) => item.clientId === clientId && item.briefId === briefId,
  );
  if (!client || !brief) {
    throw new Error("brief_not_found");
  }
  const classification = classifyBrief(brief);
  const adapter = selectAdapter(
    adapters,
    classification.category,
    classification.estimatedUnits,
    client,
  );
  return {
    briefId,
    clientId,
    category: classification.category,
    urgency: classification.urgency,
    adapterId: adapter.adapterId,
    estimatedUnits: classification.estimatedUnits,
    approvalRequired:
      classification.estimatedUnits >= client.approvalUnitThreshold,
  };
}
