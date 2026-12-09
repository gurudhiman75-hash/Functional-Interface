import assert from "node:assert/strict";
import {
  MAL_001_DISTRACTOR_V1_QLS,
  isMalCopiedNumberOption,
  malPrintedNumbers,
} from "./mal-001-distractors-v1";
import {
  MAL_001_QUESTION_STUDIO_CP_IDS,
  runMal001QuestionStudioPipeline,
} from "./question-studio-adapter";

const SEEDS = 40;
const cpOf = (n: number) =>
  MAL_001_QUESTION_STUDIO_CP_IDS[n <= 11 ? 0 : n <= 28 ? 1 : n <= 37 ? 2 : n <= 47 ? 3 : n <= 60 ? 4 : 5]!;
const copied = (q: any) =>
  q.options.filter((o: string, i: number) => i !== q.correctIndex && isMalCopiedNumberOption(o, q.stem)).length;

let checked = 0;
let replaced = 0;
let copiedBefore = 0;
let copiedAfter = 0;
const repaired = new Set(MAL_001_DISTRACTOR_V1_QLS);

for (let n = 1; n <= 67; n += 1) {
  const ql = `MAL-QL-${String(n).padStart(3, "0")}`;
  const cp = cpOf(n);
  for (let i = 0; i < SEEDS; i += 1) {
    const seed = `distractor:${i}`;
    const where = `${ql}/seed ${i}`;
    const before: any = runMal001QuestionStudioPipeline(cp, { questionLanguageId: ql, seed, language: "en", skipDistractorRepair: true });
    const en: any = runMal001QuestionStudioPipeline(cp, { questionLanguageId: ql, seed, language: "en" });
    copiedBefore += copied(before);
    copiedAfter += copied(en);
    checked += 1;

    // The question and its answer never change.
    assert.equal(en.stem, before.stem, `${where}: stem changed`);
    assert.equal(en.correctIndex, before.correctIndex, `${where}: correct option moved`);
    assert.equal(en.options[en.correctIndex], before.options[before.correctIndex], `${where}: answer text changed`);
    assert.equal(en.options.length, before.options.length, `${where}: option count changed`);
    assert.equal(new Set(en.options).size, en.options.length, `${where}: duplicate options`);

    if (!repaired.has(ql)) {
      assert.deepEqual(en.options, before.options, `${where}: options changed outside the repaired questions`);
      continue;
    }

    // Repaired questions: at most one wrong option may copy a number from the question.
    assert.ok(copied(en) <= 1, `${where}: ${copied(en)} options still copy numbers: ${en.options.join(" ; ")}`);
    assert.ok(copied(en) <= copied(before), `${where}: repair added a copied-number option`);

    const changed = en.options.filter((o: string, k: number) => o !== before.options[k]).length;
    replaced += changed;
    if (changed) {
      assert.equal(en.traceability?.distractorRevision, "MAL-001-DISTRACTORS-V1", `${where}: revision not recorded`);
      if (Array.isArray(en.optionAudit)) {
        en.optionAudit.forEach((a: any, k: number) =>
          assert.equal(a.text, en.options[k], `${where}: optionAudit[${k}] text out of step`),
        );
      }
      // Replacement keeps the answer's form: same unit words, one number.
      const shape = (s: string) => s.replace(/\d+(?:\s\d+\/\d+)?|\d+\/\d+/g, "#").replace(/litre\b/g, "litres");
      en.options.forEach((o: string, k: number) => {
        if (o !== before.options[k]) {
          assert.equal(shape(o), shape(en.options[en.correctIndex]), `${where}: replacement '${o}' has a different form`);
          assert.equal(malPrintedNumbers(o).length, 1, `${where}: replacement '${o}' must hold one number`);
        }
      });
    }

    // hi/pa show the same numbers in the same places.
    for (const language of ["hi", "pa"] as const) {
      const loc: any = runMal001QuestionStudioPipeline(cp, { questionLanguageId: ql, seed, language });
      assert.equal(loc.correctIndex, en.correctIndex, `${language}/${where}: correct option moved`);
      loc.options.forEach((o: string, k: number) => {
        assert.deepEqual(malPrintedNumbers(o), malPrintedNumbers(en.options[k]), `${language}/${where}: option ${k} numbers differ from English`);
        assert.doesNotMatch(o, /\b(kg|litres?|per)\b/u, `${language}/${where}: English unit left in '${o}'`);
      });
    }
  }
}

assert.ok(replaced > 600, `expected the repair to replace many options, got ${replaced}`);
// Remaining copied numbers are single kept traps or small ratio options (1 : 2) in unrepaired parts.
assert.ok(copiedBefore - copiedAfter >= 750, `copied-number options ${copiedBefore} -> ${copiedAfter}: not enough`);
console.log(
  "mal-001-distractors-v1 ok:",
  checked, "questions,", replaced, "wrong options replaced,",
  "copied-number wrong options", copiedBefore, "->", copiedAfter,
);
