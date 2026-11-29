/**
 * Regression sweep for mechanical (non-pedagogical) text defects that reached
 * learners: duplicated words, unresolved placeholders, nested math delimiters,
 * doubled escapes, bare LaTeX and wrong-script letters in Hindi/Punjabi.
 */
import assert from "node:assert/strict";

import { generateQuestionStudioQuestions, listQuestionStudioPackages } from "./engine-registry";

const PACKAGES = [
  "PCT-001", "PCT-002", "PCT-003", "PCT-004", "PCT-005", "PCT-006", "PCT-007",
  "PNL-001", "PNC-001", "RAP-002", "SRI-002",
  "DI-012", "DI-013", "DI-014",
  "COM-003-OFFICE-TABS", "COM-003-WORD-TABS",
];

const stripMath = (text: string) =>
  text
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$]*\$/g, " ")
    .replace(/\\\([\s\S]*?\\\)/g, " ")
    .replace(/\\\[[\s\S]*?\\\]/g, " ");

const DEVANAGARI = /[ऀ-ॣ०-ॿ]/;
const GURMUKHI = /[਀-੿]/;
const OTHER_INDIC = /[ঀ-৿઀-૿଀-௿ఀ-ൿ]/;

function defects(text: string, language: string): string[] {
  const found: string[] = [];
  if (/(टैब){2}|(ਟੈਬ){2}/.test(text)) found.push("duplicated word (टैबटैब)");
  if (/(?<![A-Za-z])(undefined|NaN)(?![A-Za-z])|\[object|\{\{[a-z]/.test(stripMath(text))) found.push("unresolved placeholder");
  if (/\\boxed\{\{[a-z]/.test(text)) found.push("unresolved {placeholder} in boxed answer");
  if (/=\$\$[^$\n]+\$\$\$\$/.test(text)) found.push("nested math delimiters");
  if (/\\\\%/.test(text)) found.push("doubled percent escape");
  if (/\d\\%/.test(stripMath(text))) found.push("escaped percent in plain text");
  if (/\\(frac|sqrt|times|div|cdot|pi|text)\b/.test(stripMath(text))) found.push("bare LaTeX outside delimiters");
  if (OTHER_INDIC.test(text)) found.push("stray non-Hindi/Punjabi script");
  if (language === "pa" && DEVANAGARI.test(text)) found.push("Devanagari inside Punjabi");
  if (language === "hi" && GURMUKHI.test(text)) found.push("Gurmukhi inside Hindi");
  return found;
}

const silent = console.info;
console.info = () => undefined;
const available = new Map(listQuestionStudioPackages().map((pkg) => [pkg.packageId, pkg]));
const failures: string[] = [];
let checked = 0;

for (const packageId of PACKAGES) {
  const pkg = available.get(packageId);
  assert.ok(pkg, `${packageId} must be registered`);
  for (const language of pkg.supportedLanguages) {
    const { questions } = await generateQuestionStudioQuestions({
      packageId, language, count: 20, difficulty: "Mixed", seed: "mechanical-sweep-v1",
    });
    for (const question of questions) {
      const parts = [question.text, ...(question.options ?? []).map(String), question.explanation ?? ""];
      for (const defect of defects(parts.join("\n"), language)) {
        failures.push(`${packageId}/${language}: ${defect}: ${parts.join(" | ").slice(0, 140)}`);
      }
      checked += 1;
    }
  }
}
console.info = silent;

if (process.env.SWEEP_ALL) console.log(failures.join("\n"));
assert.deepEqual(failures.slice(0, 10), [], `${failures.length} mechanical defects in ${checked} questions`);
console.log(`mechanical defect sweep passed: ${checked} questions across ${PACKAGES.length} packages`);
