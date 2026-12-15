/**
 * PRT-001 exam-readiness proof (explanations, hi/pa text, options, PRT-CP-008).
 *
 * - every frozen QL (001..112) gets the question-specific step explanation in
 *   en/hi/pa (self-checked against the frozen answer inside the renderer)
 * - hi/pa stems, steps and options carry no English words; partner names are
 *   in Devanagari / Gurmukhi
 * - a whole-number answer never sits among fractional options, and no stem
 *   shows a fractional rupee amount
 * - QL-071 no longer states the asked share as the known share
 * - PRT-CP-008 (QL-113..124) builds for many seeds with a cross-checked key,
 *   the same numbers in every language, and is eligible for Chapter Mix
 */
import assert from "node:assert/strict";

import { localizePrt001Names } from "./foundation/localized-names-v1";
import { examWording } from "./foundation/exam-wording";
import { renderPrt001Template, getPrt001TaskEntries } from "./foundation/library";
import { getPrt001ActiveCanonicalProblemIds, runPrt001PilotPipeline, runPrt001Pipeline } from "./foundation/pipeline";
import { PRT_CP008_ID, PRT_CP008_QLS, runPrtCp008Pipeline } from "./exam-gap/prt-cp008-exam-gap-v1";

const SEEDS = Number(process.env.PRT_EXAM_READINESS_SEEDS ?? 12);
const CP008_SEEDS = Number(process.env.PRT_CP008_SEEDS ?? 120);
const LANGUAGES = ["en", "hi", "pa"] as const;
const failures: string[] = [];
const fail = (message: string) => {
  if (failures.length < 40) failures.push(message);
  else if (failures.length === 40) failures.push("…more failures cut");
};
const latin = (text: string) => /[A-Za-z]{2,}/.test(text.replace(/\bx\b/g, ""));
const fractional = (option: string) => /\d\/\d/.test(option) && !/:/.test(option);

let frozenRuns = 0;
let native = 0;
for (const { questionLanguageId } of getPrt001TaskEntries()) {
  for (let i = 0; i < SEEDS; i += 1) {
    let englishNumbers: string[] | undefined;
    for (const language of LANGUAGES) {
      const seed = `PRT-001-EXAM-READINESS-V1:${questionLanguageId}:${i}`;
      const pkg = runPrt001PilotPipeline({ questionLanguageId, seed, language });
      frozenRuns += 1;
      const numbers = Array.from(pkg.stem.matchAll(/\d+/g), (m) => m[0]).sort();
      if (language === "en") englishNumbers = numbers;
      else assert.deepEqual(numbers, englishNumbers, seed + " numeric givens differ in " + language);
      const reason = renderPrt001Template(examWording(questionLanguageId, language).reason, pkg.parameters);
      assert.ok(pkg.explanation.lines.join(" ").includes(localizePrt001Names(reason, language)), seed + " missing teaching step in " + language);
      const where = `${questionLanguageId} seed ${i} ${language}`;
      if (pkg.traceability.explanationSource === "NATIVE_STEPS_V1") native += 1;
      else fail(`${where}: old generic explanation served`);
      if (language !== "en") {
        if (latin(pkg.stem)) fail(`${where}: English in stem: ${pkg.stem}`);
        for (const line of pkg.explanation.lines) if (latin(line)) fail(`${where}: English in explanation: ${line}`);
        for (const option of pkg.options) if (latin(option)) fail(`${where}: English in option: ${option}`);
      }
      if (/₹\d+\/\d+/.test(pkg.stem)) fail(`${where}: fractional money in stem: ${pkg.stem}`);
      if (!fractional(pkg.answer) && pkg.options.some(fractional)) fail(`${where}: fractional option ${pkg.options.join(" | ")}`);
      if (questionLanguageId === "PRT-QL-071" && pkg.stem.includes(pkg.answer)) fail(`${where}: stem states the answer: ${pkg.stem}`);
    }
  }
}

let cp008Runs = 0;
for (const entry of PRT_CP008_QLS) {
  for (let i = 0; i < CP008_SEEDS; i += 1) {
    const seed = `PRT-CP008-PROOF:${i}`;
    const byLanguage = LANGUAGES.map((language) => runPrtCp008Pipeline({ questionLanguageId: entry.qlId, seed, language }));
    for (const pkg of byLanguage) {
      cp008Runs += 1;
      const where = `${entry.qlId} seed ${i} ${pkg.language}`;
      assert.equal(pkg.canonicalProblemId, PRT_CP008_ID);
      if (!pkg.validation.valid || pkg.validation.checks.some((check) => !check.passed)) fail(`${where}: validation failed`);
      // Recompute from the givens without using the worked ratio or the stored key.
      const v = pkg.parameters as Record<string, number>;
      const correct = (candidate: number) => {
        switch (pkg.solveMode) {
          case "MANAGEMENT_PERCENT":
            return (candidate - v.salary!) * (v.x! + v.y! + v.z!) === (100 - v.salary!) * v.x!;
          case "LINKED_PERCENT": {
            const first = v.p! * v.q!;
            return candidate * (first + 100 * v.q! + 10000) === v.profit! * first;
          }
          case "JOIN_INCREASE": {
            let capital = 0;
            let third = 0;
            for (let month = 1; month <= 12; month++) {
              capital += v.x! + (month <= v.m! ? v.y! : v.z!);
              if (month > v.n!) third += v.w!;
            }
            return candidate * (capital + third) === third * v.profit!;
          }
          case "TWO_EXITS": {
            // Start with 100, 120 and 150. One partner leaves after six months.
            const first = 100 * 6;
            const second = 120 * 6 + 60 * v.extra!;
            const third = 150 * 6 + 200 * 6;
            return candidate * (third - first - second) === v.difference! * second;
          }
          default:
            return undefined;
        }
      };
      if (correct(0) !== undefined) {
        const matches = pkg.options.filter(option => correct(Number(option.replace(/[₹,%]/g, ""))));
        assert.deepEqual(matches, [pkg.answer], where);
      }
      if (new Set(pkg.options).size !== 4 || pkg.options[pkg.correctIndex] !== pkg.answer) fail(`${where}: options broken`);
      if (!pkg.explanation.lines.at(-1)!.includes(pkg.answer)) fail(`${where}: last line misses the answer`);
      if (pkg.language !== "en" && [pkg.stem, ...pkg.explanation.lines, ...pkg.options].some(latin)) fail(`${where}: English in hi/pa text`);
    }
    // same seed → same numbers in every language
    const digits = (text: string) => (text.match(/\d+(?:,\d+)*/g) ?? []).sort().join(" ");
    const [en, hi, pa] = byLanguage;
    if (digits(en!.stem) !== digits(hi!.stem) || digits(en!.stem) !== digits(pa!.stem)) fail(`${entry.qlId} seed ${i}: languages carry different numbers`);
    if (en!.correctIndex !== hi!.correctIndex || en!.correctIndex !== pa!.correctIndex) fail(`${entry.qlId} seed ${i}: key moves between languages`);
  }
}

// The legacy pilot registry contains seven CPs. The engine adds CP008.
assert.deepEqual([...getPrt001ActiveCanonicalProblemIds()], [
  "PRT-CP-001", "PRT-CP-002", "PRT-CP-003", "PRT-CP-004", "PRT-CP-005", "PRT-CP-006", "PRT-CP-007",
]);
assert.equal(runPrt001Pipeline(PRT_CP008_ID, { seed: "explicit", language: "hi" }).canonicalProblemId, PRT_CP008_ID);
assert.equal(runPrt001Pipeline("PRT-CP-001", { seed: "named-ql", questionLanguageId: "PRT-QL-118" }).questionLanguageId, "PRT-QL-118");
assert.throws(() => runPrt001Pipeline(PRT_CP008_ID, { questionLanguageId: "PRT-QL-001" }), /not active for PRT-CP-008/);
for (const difficulty of ["Easy", "Medium", "Hard"] as const) {
  const pkg = runPrt001Pipeline(PRT_CP008_ID, { seed: `band:${difficulty}`, difficultyBand: difficulty });
  assert.equal(pkg.difficulty, difficulty);
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(JSON.stringify({
  status: "PASS",
  frozenRuns,
  nativeExplanations: native,
  cp008Runs,
  cp008Types: PRT_CP008_QLS.length,
}, null, 2));
console.log("PASS_PRT_001_EXAM_READINESS_V1");
