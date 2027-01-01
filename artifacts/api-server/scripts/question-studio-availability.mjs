#!/usr/bin/env node
/**
 * Re-measures src/question-studio/availability.json, which Question Studio uses to hide empty
 * checkpoint + difficulty choices. Run it after adding questions to a chapter:
 *   node scripts/question-studio-availability.mjs GEO-001,TMW-001   (only these chapters)
 *   node scripts/question-studio-availability.mjs                   (everything, slow)
 */
import { spawn } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = path.join(root, "src/question-studio/availability.json");
const only = process.argv[2];
const rows = process.env.AVAILABILITY_ROWS ?? path.join(mkdtempSync(path.join(tmpdir(), "availability-")), "rows.jsonl");
const bundle = path.join(root, "dist/_availability-worker.mjs");

await build({
  entryPoints: [path.join(root, "src/question-studio/availability-worker.ts")], outfile: bundle,
  bundle: true, platform: "node", format: "esm", logLevel: "error",
  external: ["*.node", "sharp", "postgres", "canvas"],
  banner: { js: "import { createRequire as __r } from 'node:module'; globalThis.require = __r(import.meta.url);" },
});
await new Promise((resolve, reject) => {
  const child = spawn(process.execPath, ["--max-old-space-size=6000", bundle, rows, ...(only ? [only] : [])], { stdio: ["ignore", "ignore", "inherit"] });
  child.on("exit", (code) => code === 0 ? resolve() : reject(new Error(`Measurement stopped with exit code ${code}`)));
});
rmSync(bundle, { force: true });

const data = existsSync(target) ? JSON.parse(readFileSync(target, "utf8")) : { packages: {} };
const fresh = {};
for (const row of readFileSync(rows, "utf8").trim().split("\n").map((line) => JSON.parse(line))) {
  if (row.finished) { if (fresh[row.finished]) data.packages[row.finished] = fresh[row.finished]; continue; }
  const entry = fresh[row.packageId] ??= { counts: {} };
  // null means the count did not finish in time: leave it out, so nothing is limited by it.
  if (row.count !== null) (entry.counts[row.cpId] ??= {})[row.difficulty] = row.count;
  if (row.banking !== null && row.count !== null && row.banking !== row.count) ((entry.banking ??= {})[row.cpId] ??= {})[row.difficulty] = row.banking;
}
data.measuredOn = new Date().toISOString().slice(0, 10);
data.packages = Object.fromEntries(Object.entries(data.packages).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(target, `${JSON.stringify({ measuredOn: data.measuredOn, packages: data.packages }).replaceAll('},"', '},\n"')}\n`);
console.log(`Measured ${Object.keys(fresh).length} chapter package(s).`);
