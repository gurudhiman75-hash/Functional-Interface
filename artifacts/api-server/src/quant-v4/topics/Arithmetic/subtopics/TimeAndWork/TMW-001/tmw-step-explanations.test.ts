import assert from "node:assert/strict";
import { runTmw001ChapterPipeline } from "./foundation/chapter-localized-runtime";
import { getTmw001QuestionStudioQlIds, runTmw001QuestionStudioPipeline } from "./question-studio-adapter";
import { buildTmwStepExplanation, TMW_STEP_EXPLANATION_SOLVE_MODES } from "./tmw-step-explanations";

const SEEDS = 60;
const COVERED = ["TMW-CP-001", "TMW-CP-002", "TMW-CP-003", "TMW-CP-004", "TMW-CP-005", "TMW-CP-006", "TMW-CP-007", "TMW-CP-008", "TMW-CP-009", "TMW-CP-010", "TMW-CP-011", "TMW-CP-012"] as const;
const seenModes = new Set<string>();
let checked = 0;

for (const language of ["en", "hi", "pa"] as const) {
  for (const qlId of COVERED.flatMap((cp) => getTmw001QuestionStudioQlIds(cp))) {
    for (let i = 0; i < SEEDS; i += 1) {
      const q: any = runTmw001ChapterPipeline({ questionLanguageId: qlId, language, seed: `step:${i}` } as never);
      const answer = String(q.solution?.answerText ?? q.options[q.correctIndex]);
      const lines = buildTmwStepExplanation(q.solveMode, q.parameters, language, answer);
      assert.ok(lines, `${language}/${qlId}/${q.solveMode}/seed ${i}: no step explanation (builder missing or disagreed with the frozen answer)`);
      seenModes.add(q.solveMode);
      checked += 1;
      assert.ok(lines.length >= 3, `${qlId}: expected at least three lines`);
      assert.equal(new Set(lines).size, lines.length, `${qlId}: repeated line`);
      assert.ok(lines.at(-1)!.includes(answer), `${qlId}: last line lacks the answer`);
      assert.ok(lines.some((line) => /[÷×−:]/u.test(line) && /=/u.test(line)), `${qlId}: no arithmetic shown`);
      for (const line of lines) {
        assert.doesNotMatch(line, /NaN|undefined|Infinity|\[object/u, `${qlId}: broken value in "${line}"`);
      }
      if (language !== "en") {
        const prose = lines.join(" ").replace(/\\\(.*?\\\)/gu, "");
        assert.doesNotMatch(prose, /[A-Za-z]{2,}/u, `${language}/${qlId}: English word in prose: ${prose.match(/[A-Za-z]{2,}/u)?.[0]}`);
      }
    }
  }
}

// The Question Studio package must carry the step lines, not the old generic text.
for (const language of ["en", "hi", "pa"] as const) {
  for (const qlId of COVERED.flatMap((cp) => getTmw001QuestionStudioQlIds(cp))) {
    const pkg: any = runTmw001QuestionStudioPipeline({ questionLanguageId: qlId, language, seed: "wired" });
    const lines: string[] = [...pkg.explanation.lines];
    assert.ok(/^(Answer|उत्तर|ਉੱਤਰ):/u.test(lines.at(-1)!), `${language}/${qlId}: package explanation is not the step explanation`);
    assert.equal(pkg.learnerExplanation.answer, lines.at(-1), `${language}/${qlId}: learner explanation out of sync`);
  }
}

// Other checkpoints keep their existing explanations.
const other: any = runTmw001QuestionStudioPipeline({ canonicalProblemId: "TMW-CP-013", language: "en", seed: "other" });
assert.ok(!/^Answer:/u.test(other.explanation.lines.at(-1)), "CP-013 should be unchanged");

assert.deepEqual([...seenModes].sort(), [...TMW_STEP_EXPLANATION_SOLVE_MODES].sort(), "every builder was exercised");
console.log("tmw-step-explanations ok", seenModes.size, "solve modes,", checked, "questions across en/hi/pa");
