import assert from "node:assert/strict";
import { MAL_001_CP007_ENTRIES } from "./mal-cp007-exam-gap-runtime";
import {
  MAL_001_QUESTION_STUDIO_CP_IDS,
  MAL_001_SELECTABLE_CP_IDS,
  runMal001QuestionStudioPipeline,
} from "./question-studio-adapter";
import {
  generateMal001StandardQuestionStudioBatch,
  listMal001StandardQuestionStudioPackages,
} from "./question-studio-standard-integration";

const SEEDS = 60;
const LANGS = ["en", "hi", "pa"] as const;
const ANSWER = { en: "Answer", hi: "उत्तर", pa: "ਉੱਤਰ" } as const;
const prose = (s: string) => s.replace(/\\\(.*?\\\)/gu, " ");
const numbers = (s: string) => (prose(s).match(/\d+/g) ?? []).join(",");

let checked = 0;
const modes = new Set<string>();
const kinds = new Set<string>();

assert.equal(MAL_001_CP007_ENTRIES.length, 18, "18 exam-gap QLs");
assert.deepEqual(
  MAL_001_CP007_ENTRIES.map((e) => e.qlId),
  Array.from({ length: 18 }, (_, i) => `MAL-QL-${String(68 + i).padStart(3, "0")}`),
  "QL ids continue after the frozen 67",
);

for (const entry of MAL_001_CP007_ENTRIES) {
  for (let i = 0; i < SEEDS; i += 1) {
    const seed = `cp007:${i}`;
    const en: any = runMal001QuestionStudioPipeline("MAL-CP-007", { questionLanguageId: entry.qlId, seed, language: "en" });
    modes.add(entry.mode);
    kinds.add(en.answerSemantic);
    for (const language of LANGS) {
      const q: any = language === "en" ? en : runMal001QuestionStudioPipeline("MAL-CP-007", { questionLanguageId: entry.qlId, seed, language });
      const where = `${language}/${entry.qlId}/seed ${i}`;
      assert.equal(q.canonicalProblemId, "MAL-CP-007", where);
      assert.equal(q.questionLanguageId, entry.qlId, where);
      assert.equal(q.difficulty, entry.difficulty, where);
      assert.equal(q.options.length, 4, `${where}: four options`);
      assert.equal(new Set(q.options).size, 4, `${where}: unique options ${q.options.join(" | ")}`);
      assert.equal(q.options[q.correctIndex], q.answer, `${where}: answer at correctIndex`);
      assert.ok(q.validation.valid, `${where}: validation`);
      assert.equal(q.traceability.explicitRequestOnly, true, `${where}: explicit request only`);

      // Same question in every language: same answer key, same numbers.
      assert.equal(q.correctIndex, en.correctIndex, `${where}: correct option moved`);
      q.options.forEach((o: string, k: number) =>
        assert.equal(numbers(o), numbers(en.options[k]), `${where}: option ${k} numbers differ from English`),
      );
      // Same set of numbers ("Vessel 1"/"पहले बर्तन" and "33-33 लीटर" change counts, not values).
      const set = (s: string) => [...new Set(numbers(s).split(","))].sort().join();
      const enSet = new Set(numbers(en.stem.replace(/\b[Vv]essel [12]\b/gu, "")).split(","));
      if (language !== "en") assert.equal(set(q.stem), [...enSet].sort().join(), `${where}: stem numbers differ`);

      // Explanation: method title, steps, slip warning, answer line that matches the option.
      const lines: string[] = q.explanation.lines;
      assert.deepEqual(q.explanation.visibleLines, lines, `${where}: lines/visibleLines`);
      assert.ok(lines.length >= 5 && lines.length <= 8, `${where}: ${lines.length} lines`);
      assert.equal(lines.at(-1), `${ANSWER[language]}: ${q.answer}`, `${where}: answer line`);
      assert.ok(lines.some((l) => /^(Watch out|ध्यान दें|ਧਿਆਨ ਦਿਓ):/u.test(l)), `${where}: slip warning`);

      // Script hygiene: no English words in hi/pa prose, no mixed Indic scripts.
      const text = prose([q.stem, ...q.options, ...lines].join(" "));
      if (language === "en") {
        assert.doesNotMatch(text, /[\u0900-\u097F\u0A00-\u0A7F]/u, `${where}: Indic script in English`);
      } else {
        assert.doesNotMatch(text, /[A-Za-z]/u, `${where}: Latin letters in ${language}: ${text.match(/[A-Za-z]+/u)?.[0]}`);
        assert.doesNotMatch(text, language === "hi" ? /[\u0A00-\u0A7F]/u : /[\u0900-\u0963\u0966-\u097F]/u, `${where}: wrong Indic script`);
        assert.doesNotMatch(text, /(^|[^\d])-\d/u, `${where}: hyphen used as a minus sign`);
      }
      checked += 1;
    }
  }
}
assert.equal(modes.size, 6, "every mode exercised");
for (const k of ["RATIO", "QTY", "MONEY", "FRACTION"]) assert.ok(kinds.has(k), `answer kind ${k} exercised`);

// Served only on request: listed and selectable, never in the chapter mix.
assert.equal(MAL_001_QUESTION_STUDIO_CP_IDS.length, 6, "chapter mix keeps the frozen six checkpoints");
assert.ok((MAL_001_SELECTABLE_CP_IDS as readonly string[]).includes("MAL-CP-007"));
const card: any = listMal001StandardQuestionStudioPackages()[0];
assert.ok(card.cpIds.includes("MAL-CP-007"), "package card lists MAL-CP-007");

const mixed: any = await generateMal001StandardQuestionStudioBatch({ packageId: "MAL-001", count: 60, seed: "cp007:mix", language: "en" });
assert.ok(mixed.questionPackages.every((q: any) => q.canonicalProblemId !== "MAL-CP-007"), "mixed batch must not include MAL-CP-007");

for (const language of LANGS) {
  const byCp: any = await generateMal001StandardQuestionStudioBatch({ packageId: "MAL-001", canonicalProblemId: "MAL-CP-007", count: 6, seed: `cp007:${language}`, language });
  assert.equal(byCp.questionPackages.length, 6);
  assert.ok(byCp.questionPackages.every((q: any) => q.canonicalProblemId === "MAL-CP-007" && q.language === language));
  assert.ok(byCp.questions.every((q: any) => typeof q.explanation === "string" && q.explanation.length > 50));
}
const byQl: any = await generateMal001StandardQuestionStudioBatch({ packageId: "MAL-001", questionLanguageId: "MAL-QL-079", count: 2, seed: "cp007:ql", language: "hi" });
assert.ok(byQl.questionPackages.every((q: any) => q.questionLanguageId === "MAL-QL-079" && q.canonicalProblemId === "MAL-CP-007"));
const byDifficulty: any = await generateMal001StandardQuestionStudioBatch({ packageId: "MAL-001", canonicalProblemId: "MAL-CP-007", difficulty: "hard", count: 12, seed: "cp007:hard", language: "pa" });
assert.ok(byDifficulty.questionPackages.every((q: any) => q.difficulty === "Hard"));
await assert.rejects(
  generateMal001StandardQuestionStudioBatch({ packageId: "MAL-001", canonicalProblemId: "MAL-CP-001", questionLanguageId: "MAL-QL-070" }),
  /belongs to MAL-CP-007/u,
);

console.log("mal-cp007-exam-gap ok:", checked, "questions across en/hi/pa,", modes.size, "modes");
