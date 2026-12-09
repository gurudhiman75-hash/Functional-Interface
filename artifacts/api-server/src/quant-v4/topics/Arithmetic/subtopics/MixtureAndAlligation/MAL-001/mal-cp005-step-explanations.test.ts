import assert from "node:assert/strict";
import { MAL_CP005_STEP_EXPLANATION_MODES } from "./mal-cp005-step-explanations";
import { runMal001QuestionStudioPipeline } from "./question-studio-adapter";

const SEEDS = 60;
const QLS = Array.from({ length: 13 }, (_, i) => `MAL-QL-0${48 + i}`);
const DUAL = new Set(["MAL-QL-055", "MAL-QL-058"]);
const seenModes = new Set<string>();
let checked = 0;

const stripMath = (s: string) => s.replace(/\\\(.*?\\\)/gu, "").replace(/\[\[EXAMTREE[^\]]*\]\]/gu, "");

for (const language of ["en", "hi", "pa"] as const) {
  for (const qlId of QLS) {
    for (let i = 0; i < SEEDS; i += 1) {
      const seed = `step:${i}`;
      const english: any = runMal001QuestionStudioPipeline("MAL-CP-005", { questionLanguageId: qlId, language: "en", seed });
      const q: any = language === "en" ? english : runMal001QuestionStudioPipeline("MAL-CP-005", { questionLanguageId: qlId, language, seed });
      const where = `${language}/${qlId}/seed ${i}`;
      const lines: string[] = [...q.explanation.visibleLines];
      const answerLine = String(q.explanation.answerLine);
      assert.ok(/^(Answer|उत्तर|ਉੱਤਰ):/u.test(answerLine), `${where}: answer line missing`);
      assert.equal(answerLine.replace(/^[^:]+:\s*/u, ""), String(q.options[q.correctIndex]), `${where}: answer line differs from the correct option`);
      assert.equal(q.correctIndex, english.correctIndex, `${where}: correct option moved`);
      const all = lines.join("\n");
      // The step builder ran (not the old template) for every question.
      assert.doesNotMatch(
        all,
        /Because the mixture is sold at the pure ingredient's cost price|Solving this equation gives|in the order asked|Work with one complete batch|मिश्रण को शुद्ध घटक की प्रति इकाई लागत|समीकरण हल करने पर|ਸਮੀਕਰਨ ਹੱਲ ਕਰਨ ਉੱਤੇ|पूछे गए क्रम में|ਪੁੱਛੇ ਕ੍ਰਮ ਵਿੱਚ/u,
        `${where}: old generic step left (builder fell back)`,
      );
      seenModes.add(String(english.parameters.mode ?? (english.parameters.sellingPriceIncreasePercent ? "PRICE_INCREASE_AFTER_FREE_ADULTERATION" : "")));
      checked += 1;

      if (DUAL.has(qlId)) {
        assert.match(lines[0], /^(Method 1|विधि 1|ਤਰੀਕਾ 1) — /u, `${where}: dual method must open with Method 1`);
        const m2 = lines.findIndex((l) => /^(Method 2|विधि 2|ਤਰੀਕਾ 2) — /u.test(l));
        assert.ok(m2 >= 3 && lines.length - m2 >= 2 && lines.length <= 12, `${where}: dual-method layout`);
        assert.ok(lines[m2 + 1].startsWith("[[EXAMTREE_ALLIGATION_SVG_V1:"), `${where}: alligation diagram missing`);
        // Full working: the equation is expanded and solved, not just stated.
        assert.ok(lines.some((l) => /x=.*y\\\)/u.test(l) && /\\\(.*x\+.*y=.*x\+.*y\\\)/u.test(l)), `${where}: expansion step missing`);
      } else {
        assert.match(lines[0], /^(Simple Method|सरल विधि|ਸੌਖਾ ਤਰੀਕਾ)$/u, `${where}: single method title`);
        assert.ok(lines.length >= 3 && lines.length <= 6, `${where}: ${lines.length} lines`);
      }
      assert.equal(new Set(lines).size, lines.length, `${where}: repeated line`);
      assert.ok(lines.some((l) => /\\times|\\div|\\frac/u.test(l) && /=/u.test(l)) || /^MAL-QL-049$/u.test(qlId), `${where}: no arithmetic shown`);
      for (const line of lines) assert.doesNotMatch(line, /NaN|undefined|Infinity|\[object|\b1 litres\b/u, `${where}: broken value in "${line}"`);

      if (language !== "en") {
        const prose = stripMath(all + "\n" + answerLine);
        assert.doesNotMatch(prose, /[A-Za-z]{2,}/u, `${where}: English word in prose: ${prose.match(/[A-Za-z]{2,}/u)?.[0]}`);
        assert.doesNotMatch(prose, /[ऀ-ॿ਀-੿]\.(\s|$)/u, `${where}: Latin full stop after ${language} text`);
        assert.doesNotMatch(prose, / का (तेल|रस) (की|का|के|को|से)| ਦਾ (ਤੇਲ|ਰਸ) (ਦੀ|ਦਾ|ਦੇ|ਨੂੰ|ਨਾਲ)|ਸੁਧਾਰਿਆ ਤੇਲ (ਦੀ|ਦਾ|ਦੇ|ਨੂੰ)|ਹੇਠਲਾ-ਗ੍ਰੇਡ \S+ (ਦੀ|ਦਾ|ਦੇ|ਨੂੰ)/u, `${where}: postposition after direct case`);
      }
    }
  }
}

// Other CPs keep their own explanations.
const other: any = runMal001QuestionStudioPipeline("MAL-CP-003", { language: "en", seed: "other" });
assert.doesNotMatch(JSON.stringify(other.explanation), /Water costs nothing but is sold/u, "CP-003 should be unchanged");

assert.deepEqual([...seenModes].sort(), [...MAL_CP005_STEP_EXPLANATION_MODES].sort(), "every builder was exercised");
console.log("mal-cp005-step-explanations ok", seenModes.size, "modes,", checked, "questions across en/hi/pa");
