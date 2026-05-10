import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const skipDirs = new Set([".git", "node_modules", "coverage"]);
const blockedParts = [
  ["aff" + "iliate"],
  ["opportunity", "pool"],
  ["rev" + "enue"],
  ["private", "pricing"],
  ["sales", "script"],
  ["customer", "data"],
];

async function* walk(dir) {
  for (const entry of await readdir(dir)) {
    if (skipDirs.has(entry)) {
      continue;
    }
    const path = join(dir, entry);
    const info = await stat(path);
    if (info.isDirectory()) {
      yield* walk(path);
    } else {
      yield path;
    }
  }
}

const findings = [];
for await (const path of walk(root)) {
  const text = (await readFile(path, "utf8")).toLowerCase();
  for (const parts of blockedParts) {
    if (text.includes(parts.join(" "))) {
      findings.push(`${relative(root, path)}: blocked phrase`);
    }
  }
}

if (findings.length > 0) {
  throw new Error(`Public boundary scan failed:\n${findings.join("\n")}`);
}

console.log("Boundary scan passed.");
