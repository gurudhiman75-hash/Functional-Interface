import assert from "node:assert/strict";
import test from "node:test";
import { ratioDeck } from "../../../../../question-studio/ratio-coverage";
import { runRap001Pipeline } from "./RAP-001/pipeline";
import { runRap002Pipeline } from "./RAP-002/pipeline";
import { runRap003Pipeline } from "./RAP-003/pipeline";
import { runRap004Pipeline } from "./RAP-004/rap004-runtime";

const languages = ["en", "hi", "pa"] as const;
function generate(slot: typeof ratioDeck[number], language: typeof languages[number], seed: string) {
  const input = { language, seed, questionLanguageId: slot.qlId };
  const cp = slot.cpId;
  switch (slot.packageId) {
    case "RAP-001": return runRap001Pipeline(cp as Parameters<typeof runRap001Pipeline>[0], input);
    case "RAP-002": return runRap002Pipeline(cp as Parameters<typeof runRap002Pipeline>[0], input);
    case "RAP-003": return runRap003Pipeline(cp as Parameters<typeof runRap003Pipeline>[0], input);
    case "RAP-004": return runRap004Pipeline({ ...input, canonicalProblemId: cp });
    default: throw new Error("Unknown Ratio package");
  }
}

const numbers = (value: string) => (value.match(/\d+(?:\.\d+)?/g) ?? []).sort();
for (const seed of ["review:rap-v3:0", "review:rap-v3:7"]) {
  test("Ratio stems are distinct and translations preserve quantities for " + seed, () => {
    const seen = new Map<string, string>();
    for (const slot of ratioDeck) {
      const versions = languages.map(language => {
        const q = generate(slot, language, seed);
        const label = slot.coverageId + "/" + language;
        const key = language + "/" + q.stem;
        assert.ok(q.validation.valid, label);
        assert.ok(!seen.has(key), label + " duplicates " + seen.get(key));
        seen.set(key, label);
        const text = [q.stem, ...q.explanation.lines].join(" ");
        assert.doesNotMatch(text, /undefined|NaN|Infinity|₹1 coin are/, label);
        if (language === "pa") assert.doesNotMatch(text, /[ऀ-ॣ०-ॿ]/u, label);
        if (language === "hi") assert.doesNotMatch(text, /[਀-੿]/u, label);
        return [numbers(q.stem), numbers(String(q.answer))];
      });
      for (const version of versions.slice(1)) assert.deepEqual(version, versions[0], slot.coverageId);
    }
  });
}
