import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { buildClientReport } from "../src/index.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const reportPath = join(root, "examples", "fixtures", "client-portal-report.json");

const report = await buildClientReport();
await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
console.log("Wrote examples/fixtures/client-portal-report.json");
