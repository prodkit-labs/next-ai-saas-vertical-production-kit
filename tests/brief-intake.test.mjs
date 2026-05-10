import assert from "node:assert/strict";
import test from "node:test";

import { intakeBrief } from "../src/index.mjs";

test("classifies creative brief and selects local adapter", async () => {
  const intake = await intakeBrief("orbit-studio", "brief-1001");

  assert.equal(intake.category, "creative");
  assert.equal(intake.adapterId, "local-fast");
  assert.equal(intake.approvalRequired, true);
});

test("classifies technical brief", async () => {
  const intake = await intakeBrief("orbit-studio", "brief-1002");

  assert.equal(intake.category, "technical");
  assert.equal(intake.estimatedUnits, 72);
});

test("classifies strategy brief", async () => {
  const intake = await intakeBrief("northstar-brand", "brief-2001");

  assert.equal(intake.category, "strategy");
  assert.equal(intake.approvalRequired, true);
});
