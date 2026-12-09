import assert from "node:assert/strict";
import { getAvg001QuestionEntries } from "./foundation/library";
import { runAvg001EditorialV2Pipeline } from "./foundation/editorial-v2-release";
import { runAvg001LocalizedRelease } from "./foundation/localized-release";
import { runAvg001Cp006V2Pipeline } from "./foundation/cp006-v2-runtime";
import { applyAvg001StemPresentation } from "./foundation/localized-stem-polish";
import { applyAvg001CompleteLearnerExplanation } from "./foundation/complete-learner-explanation";
import { runAvg001QuestionStudioPipeline } from "./question-studio-adapter";
import type { Avg001QuestionPackage } from "./foundation/types";

const entries = getAvg001QuestionEntries();
const languages = ["en", "hi", "pa"] as const;
const seeds = ["avg-explanation-review-20261101", "avg-explanation-boundary-a", "avg-explanation-boundary-b"];
const modes = new Set<string>();
let checked = 0;

// Learner delivery (2026-12-09) re-renders option strings (units in the learner's
// language, one en/hi/pa answer key, duplicates replaced). Everything else, and the
// answer's value, must match the frozen source.
function mathematicalSurface(pkg: Avg001QuestionPackage) {
  const { explanation: _explanation, validation: _validation, traceability: _traceability, options: _options, answer: _answer, correctIndex: _correctIndex, ...surface } = pkg;
  return surface;
}
const optionValue = (option: string) => option.includes(":") ? option.replace(/\s/g, "") : Number((/-?₹?-?[\d,]+(?:\.\d+)?/.exec(option)?.[0] ?? "NaN").replace(/[₹,]/g, ""));

const cp005EnglishNumbers = new Map<string, string[]>();
for (const entry of entries) for (const language of languages) for (const seed of seeds) {
  const original = entry.cpId === "AVG-CP-006"
    ? runAvg001Cp006V2Pipeline({ questionLanguageId: entry.qlId, language, seed })
    : language === "en"
    ? runAvg001EditorialV2Pipeline({ questionLanguageId: entry.qlId, language, seed })
    : runAvg001LocalizedRelease({ questionLanguageId: entry.qlId, language, seed });
  // CP-005 stems are re-rendered natively; the rewrite must keep every number of the original stem.
  const source = applyAvg001StemPresentation(original);
  if (entry.cpId === "AVG-CP-005") {
    const numbers = (text: string) => (text.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map(n => n.replace(/,/g, "")).sort();
    assert.equal(source.traceability.cp005NativeStem, true, `${entry.qlId}:${language}: CP-005 native stem missing`);
    // English is the number authority: en keeps its own numbers, hi/pa show exactly the English numbers.
    if (language === "en") {
      assert.deepEqual(numbers(source.stem), numbers(original.stem), `${entry.qlId}:en: CP-005 stem numbers changed`);
      cp005EnglishNumbers.set(`${entry.qlId}:${seed}`, numbers(source.stem));
    } else {
      assert.deepEqual(numbers(source.stem), cp005EnglishNumbers.get(`${entry.qlId}:${seed}`), `${entry.qlId}:${language}: CP-005 stem numbers differ from English`);
    }
  }
  const revised = runAvg001QuestionStudioPipeline(entry.cpId, { questionLanguageId: entry.qlId, language, seed });
  assert.deepEqual(mathematicalSurface(revised), mathematicalSurface(source), `${entry.qlId}:${language}: changed mathematical or question authority`);
  assert(revised.validation.valid, `${entry.qlId}:${language}: invalid package`);
  assert.deepEqual(optionValue(revised.answer), optionValue(source.answer), `${entry.qlId}:${language}: answer value changed`);
  assert.equal(revised.options[revised.correctIndex], revised.answer);
  assert.equal(new Set(revised.options).size, 4, `${entry.qlId}:${language}: duplicate options`);
  if (language !== "en") assert(revised.options.every(option => !/[A-Za-z]/.test(option)), `${entry.qlId}:${language}: English in options`);
  assert.equal(revised.explanation.lines.length, 4);
  assert(revised.explanation.lines.every(line => line.trim().length > 0));
  const text = revised.explanation.lines.join("\n\n");
  assert(!/undefined|NaN|Infinity|MISCONCEPTION|ARITHMETIC_|Common traps|Exam speed shortcut|ਸਰਲ ਕਰਨ ਉੱਤੇ ਸਰਲ/.test(text));
  assert.equal((text.match(/\$\$/g) ?? []).length % 2, 0, `${entry.qlId}: unbalanced math`);
  assert(revised.explanation.lines[2].includes("$$"), `${entry.qlId}: missing final working`);
  assert(!revised.validation.checks.some(check => /four-tier|analyses every wrong option|shortcut and trap/.test(check.message)));
  if (language !== "en") {
    const prose = text.replace(/\$\$[\s\S]*?\$\$/g, "").replace(/\bn\b/g, "");
    assert(!/[A-Za-z]/.test(prose), `${entry.qlId}:${language}: English leaked into prose`);
  }
  if (seed === seeds[0]) {
    assert.deepEqual(applyAvg001CompleteLearnerExplanation(revised).explanation, revised.explanation, `${entry.qlId}: not idempotent`);
  }
  modes.add(entry.solveMode);
  checked++;
}

const sample = (id: string, language: "en" | "hi" | "pa" = "en") => {
  const entry = entries.find(entry => entry.qlId === id)!;
  return runAvg001QuestionStudioPipeline(entry.cpId, { questionLanguageId: id, language, seed: seeds[0] });
};
const added = sample("AVG-QL-123").explanation.lines.join("\n");
assert(added.includes("300 + 52 = 352") && added.includes("352 \\div 11 = 32"));
assert(!added.includes("years"), "Unitless numbers were described as ages");
const child = sample("AVG-QL-133", "pa").explanation.lines.join("\n");
assert(child.includes("30 + 4 = 34") && child.includes("170 + 10 = 180"));
assert(!/ਨਵਜਾਤ|ਨਵਜੰਮੇ/.test(child), "A ten-year-old was called a newborn");
{
  // CP-006 v2: the explanation adds the group totals the package itself carries.
  const pkg = sample("AVG-QL-330");
  const hierarchy = pkg.explanation.lines.join("\n");
  const v = pkg.parameters.values;
  const totals = v.subgroupCounts!.map((c, i) => c * Number(v.subgroupAverages![i]!.numerator) / v.subgroupAverages![i]!.denominator);
  const total = totals.reduce((a, b) => a + b, 0), count = v.subgroupCounts!.reduce((a, b) => a + b, 0);
  assert(hierarchy.includes(`${totals.join(" + ")} = ${total}`), "CP-006 sum of group totals");
  assert(hierarchy.includes(`${total} \\div ${count} = ${total / count}`), "CP-006 overall average");
  assert(!v.subgroupAverages!.some((a) => a.numerator / a.denominator === total / count), "CP-006 answer is not a given average");
}
{
  // CP-006 v2 missing-count: known groups are all but the last; the equation uses the package's own numbers.
  const pkg = sample("AVG-QL-355");
  const missing = pkg.explanation.lines.join("\n");
  const v = pkg.parameters.values;
  const counts = v.subgroupCounts!, avgs = v.subgroupAverages!.map((a) => a.numerator / a.denominator);
  const last = counts.length - 1, overall = v.overallAverage!.numerator / v.overallAverage!.denominator;
  const knownTotal = counts.slice(0, last).reduce((sum, c, i) => sum + c * avgs[i]!, 0);
  const knownCount = counts.slice(0, last).reduce((a, b) => a + b, 0);
  assert(missing.includes(`${knownTotal} + ${avgs[last]}n = ${overall}(${knownCount} + n)`), "CP-006 missing-count equation");
  assert(missing.includes(`= ${counts[last]}`), "CP-006 missing count result");
}
const cricket = sample("AVG-QL-197").explanation.lines.join("\n");
assert(cricket.includes("252 - 200 = 52") && cricket.includes("52 runs") && !cricket.includes("marks"));
const mismatch = sample("AVG-QL-123");
assert.throws(() => applyAvg001CompleteLearnerExplanation({ ...mismatch, solver: { ...mismatch.solver, exactAnswer: { numerator: 999, denominator: 1 } } }), /disagrees/);
assert.throws(() => applyAvg001CompleteLearnerExplanation({ ...mismatch, independentVerification: { ...mismatch.independentVerification, exactAnswer: { numerator: 999, denominator: 1 } } }), /disagrees/);

console.log(JSON.stringify({ status: "PASS", questionLanguages: entries.length, languages, seeds: seeds.length, solveModes: modes.size, checked }));
