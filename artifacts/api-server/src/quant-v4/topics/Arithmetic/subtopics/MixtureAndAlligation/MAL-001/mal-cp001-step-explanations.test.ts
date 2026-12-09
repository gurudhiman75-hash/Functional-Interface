import assert from "node:assert/strict";
import { MAL_CP001_PERMANENT_ALLOCATION } from "./foundation/cp001-permanent-allocation";
import { MAL_CP001_STEP_EXPLANATION_MODES } from "./mal-cp001-step-explanations";
import { runMal001QuestionStudioPipeline } from "./question-studio-adapter";

const SEEDS = 60;
const seenModes = new Set<string>();
let checked = 0;

const stripMath = (s: string) => s.replace(/\\\(.*?\\\)/gu, "").replace(/\[\[EXAMTREE[^\]]*\]\]/gu, "");

for (const language of ["en", "hi", "pa"] as const) {
  for (const { qlId } of MAL_CP001_PERMANENT_ALLOCATION) {
    for (let i = 0; i < SEEDS; i += 1) {
      const seed = `step:${i}`;
      const english: any = runMal001QuestionStudioPipeline("MAL-CP-001", { questionLanguageId: qlId, language: "en", seed });
      const q: any = language === "en" ? english : runMal001QuestionStudioPipeline("MAL-CP-001", { questionLanguageId: qlId, language, seed });
      const lines: string[] = [...q.explanation.lines];
      const where = `${language}/${qlId}/seed ${i}`;
      assert.ok(/^(Answer|उत्तर|ਉੱਤਰ):/u.test(lines.at(-1)!), `${where}: step explanation missing (builder absent or disagreed with the frozen answer)`);
      seenModes.add(String(english.parameters.request.mode));
      checked += 1;

      // Same question, only the explanation changed.
      assert.equal(q.correctIndex, english.correctIndex, `${where}: correct option moved`);
      const frozen = String(english.options[english.correctIndex]).replace(/,/gu, "");
      for (const n of frozen.match(/\d+/gu) ?? []) {
        assert.ok(lines.at(-1)!.replace(/,/gu, "").includes(n), `${where}: answer line lacks ${n} from "${frozen}"`);
      }

      assert.ok(lines.length >= 4, `${where}: expected at least four lines`);
      assert.equal(new Set(lines).size, lines.length, `${where}: repeated line`);
      assert.ok(lines.some((l) => /[÷×−]/u.test(l) && /=/u.test(l)), `${where}: no arithmetic shown`);
      for (const line of lines) {
        assert.doesNotMatch(line, /NaN|undefined|Infinity|\[object/u, `${where}: broken value in "${line}"`);
        assert.doesNotMatch(line, /(\d+) : (\d+) = \1 : \2(?!\d)/u, `${where}: no-op simplification in "${line}"`);
      }
      // The generic lines this pack replaces must be gone.
      const all = lines.join("\n");
      assert.doesNotMatch(all, /Place the opposite differences|solve the single unknown price|Solve the equation to get/u, `${where}: generic step left`);
      // The diagram is kept wherever the old explanation had it.
      if (english.explanation && JSON.stringify(english).includes("EXAMTREE_ALLIGATION_SVG_V1") && /Method 2/u.test(lines.join(" ")) && language === "en") {
        assert.ok(lines.some((l) => l.startsWith("[[EXAMTREE_ALLIGATION_SVG_V1:")), `${where}: alligation diagram dropped`);
      }

      if (language !== "en") {
        const prose = stripMath(all);
        assert.doesNotMatch(prose, /[A-Za-z]{2,}/u, `${where}: English word in prose: ${prose.match(/[A-Za-z]{2,}/u)?.[0]}`);
        assert.doesNotMatch(prose, /[ऀ-ॿ਀-੿]\.(\s|$)/u, `${where}: Latin full stop after ${language} text`);
        assert.doesNotMatch(prose, /(^|[।.]\s*)(का|की|ਦਾ|ਦੀ) (मूल्य|ਮੁੱਲ)/mu, `${where}: broken word order`);
      }
    }
  }
}

// Other CPs keep their existing explanations.
const other: any = runMal001QuestionStudioPipeline("MAL-CP-002", { language: "en", seed: "other" });
assert.ok(!/^Answer:/u.test(String(other.explanation.lines.at(-1))), "CP-002 should be unchanged");

assert.deepEqual([...seenModes].sort(), [...MAL_CP001_STEP_EXPLANATION_MODES].sort(), "every builder was exercised");
console.log("mal-cp001-step-explanations ok", seenModes.size, "solve modes,", checked, "questions across en/hi/pa");
