import assert from "node:assert/strict";
import { runRap003Pipeline } from "./pipeline";

for (const [language, first, second] of [
  ["en", "Ravi", "Sunita"],
  ["hi", "रवि", "सुनीता"],
  ["pa", "ਰਵੀ", "ਸੁਨੀਤਾ"],
] as const) {
  const pkg = runRap003Pipeline("RAP-CP-014", {
    language, questionLanguageId: "RAP-QL-901", seed: "local-0",
  });
  assert.ok(pkg.validation.valid);
  assert.ok(pkg.stem.includes(first));
  assert.ok(pkg.stem.includes(second));
  assert.ok(pkg.explanation.lines.join(" ").includes(second));
  if (language !== "en") {
    assert.doesNotMatch([pkg.stem, ...pkg.explanation.lines].join(" "), /\b(?:Ravi|Sunita|A|B)\b/);
  }
}
