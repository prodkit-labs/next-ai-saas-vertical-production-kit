import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const fixturesDir = join(root, "examples", "fixtures");

export async function loadFixture(name) {
  const text = await readFile(join(fixturesDir, name), "utf8");
  return JSON.parse(text);
}

export const loadClients = () => loadFixture("clients.json");
export const loadProjects = () => loadFixture("projects.json");
export const loadBriefs = () => loadFixture("briefs.json");
export const loadAdapters = () => loadFixture("model-adapters.json");
export const loadUsageEvents = () => loadFixture("usage-events.json");
export const loadApprovalEvents = () => loadFixture("approval-events.json");
export const loadAuditEvents = () => loadFixture("audit-events.json");
