import assert from "node:assert/strict";
import test from "node:test";

import {
  buildClientReport,
  listAuditEvents,
  summarizeApprovals,
  summarizeAuditEvents,
  summarizeUsage,
} from "../src/index.mjs";

test("usage summary keeps client records scoped", async () => {
  const usage = await summarizeUsage("orbit-studio");

  assert.equal(usage.projects, 2);
  assert.equal(usage.briefs, 2);
  assert.equal(usage.modelUnitsRemaining, 816);
  assert.equal(usage.activeSeats, 5);
});

test("approval summary covers generated approved and blocked states", async () => {
  const orbit = await summarizeApprovals("orbit-studio");
  const northstar = await summarizeApprovals("northstar-brand");

  assert.equal(orbit.generated, 1);
  assert.equal(orbit.approved, 1);
  assert.equal(northstar.blocked, 1);
});

test("client report includes each client without mixing project counts", async () => {
  const report = await buildClientReport();
  const byClient = Object.fromEntries(
    report.clients.map((client) => [client.clientId, client]),
  );

  assert.equal(byClient["orbit-studio"].projects, 2);
  assert.equal(byClient["northstar-brand"].projects, 1);
});

test("audit events are readable by client", async () => {
  const events = await listAuditEvents("northstar-brand");
  const summary = await summarizeAuditEvents("northstar-brand");

  assert.equal(events.length, 1);
  assert.equal(events[0].target, "brief-2001");
  assert.equal(summary.blocked, 1);
});
