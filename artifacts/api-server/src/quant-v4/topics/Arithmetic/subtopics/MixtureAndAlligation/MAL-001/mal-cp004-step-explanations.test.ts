import assert from "node:assert/strict";
import { MAL_CP004_PERMANENT_ALLOCATION } from "./foundation/cp004-permanent-runtime";
import { MAL_CP004_STEP_EXPLANATION_CONTRACTS } from "./mal-cp004-step-explanations";
import { runMal001QuestionStudioPipeline } from "./question-studio-adapter";

const SEEDS = 60;
const DUAL = new Set(["MAL-QL-041", "MAL-QL-042"]);
const seenContracts = new Set<string>();
const seenVariants = new Set<string>();
let checked = 0;

const stripMath = (s: string) => s.replace(/\\\(.*?\\\)/gu, "").replace(/\[\[EXAMTREE[^\]]*\]\]/gu, "");

for (const language of ["en", "hi", "pa"] as const) {
  for (const { qlId } of MAL_CP004_PERMANENT_ALLOCATION) {
    for (let i = 0; i < SEEDS; i += 1) {
      const seed = `step:${i}`;
      const english: any = runMal001QuestionStudioPipeline("MAL-CP-004", { questionLanguageId: qlId, language: "en", seed });
      const q: any = language === "en" ? english : runMal001QuestionStudioPipeline("MAL-CP-004", { questionLanguageId: qlId, language, seed });
      const lines: string[] = [...q.explanation.lines];
      const where = `${language}/${qlId}/seed ${i}`;
      assert.ok(/^(Answer|उत्तर|ਉੱਤਰ):/u.test(lines.at(-1)!), `${where}: step explanation missing (builder absent or disagreed with the frozen answer)`);
      assert.deepEqual(q.explanation.visibleLines, lines, `${where}: lines and visibleLines differ`);
      seenContracts.add(String(english.parameters.contractId));
      seenVariants.add(String(english.parameters.representationVariant));
      checked += 1;

      // Same question, only the explanation changed.
      assert.equal(q.correctIndex, english.correctIndex, `${where}: correct option moved`);
      assert.equal(lines.at(-1)!.replace(/^[^:]+:\s*/u, ""), String(q.options[q.correctIndex]), `${where}: answer line differs from the correct option`);

      // Layout contract (see mal-001-compact-explanation-audit.ts).
      if (DUAL.has(qlId)) {
        assert.match(lines[0], /^(Method 1|विधि 1|ਤਰੀਕਾ 1) — /u, `${where}: dual method must open with Method 1`);
        const m2 = lines.findIndex((l) => /^(Method 2|विधि 2|ਤਰੀਕਾ 2) — /u.test(l));
        assert.ok(m2 >= 3 && lines.length - m2 >= 3 && lines.length <= 12, `${where}: dual-method layout`);
        assert.ok(lines[m2 + 1].startsWith("[[EXAMTREE_ALLIGATION_SVG_V1:"), `${where}: alligation diagram missing`);
      } else {
        assert.match(lines[0], /^(Simple Method|सरल विधि|ਸੌਖਾ ਤਰੀਕਾ)$/u, `${where}: single method title`);
        assert.ok(lines.length >= 3 && lines.length <= 7, `${where}: ${lines.length} lines`);
      }

      assert.equal(new Set(lines).size, lines.length, `${where}: repeated line`);
      assert.ok(lines.some((l) => /\\times|\\div|\\frac|[+−-]/u.test(l) && /=/u.test(l)), `${where}: no arithmetic shown`);
      for (const line of lines) {
        assert.doesNotMatch(line, /NaN|undefined|Infinity|\[object/u, `${where}: broken value in "${line}"`);
      }
      // Every explanation says what stays fixed, in the question's own terms.
      const all = lines.join("\n");
      assert.match(
        all,
        /stays the same|does not change|is the same before|नहीं बदलती|बराबर रहता|उतना ही रहता|ਨਹੀਂ ਬਦਲਦੀ|ਬਰਾਬਰ ਰਹਿੰਦਾ|ਓਨਾ ਹੀ ਰਹਿੰਦਾ|part|whole|the rest|भाग|हिस्सा|बाकी|ਹਿੱਸਾ|ਬਾਕੀ/u,
        `${where}: no "what stays fixed" / part-whole lead`,
      );
      // The generic one-size-fits-all lines this pack replaces must be gone.
      assert.doesNotMatch(
        all,
        /First identify the required component|Use the percentage of the component that is actually given|Work backward using unchanged dry matter|Find the original dry matter, use the final/u,
        `${where}: generic step left`,
      );
      assert.doesNotMatch(all, /पहले पूछे गए घटक|ਪਹਿਲਾਂ ਪੁੱਛੇ ਘਟਕ|विलेय|ਵਿੱਲੇਯ/u, `${where}: generic or jargon step left`);

      if (language !== "en") {
        const prose = stripMath(all);
        assert.doesNotMatch(prose, /[A-Za-z]{2,}/u, `${where}: English word in prose: ${prose.match(/[A-Za-z]{2,}/u)?.[0]}`);
        assert.doesNotMatch(prose, /[ऀ-ॿ਀-੿]\.(\s|$)/u, `${where}: Latin full stop after ${language} text`);
        // Item names before a postposition use the oblique form.
        assert.doesNotMatch(prose, /फलों का रस (की|का|के|से|में)|ਫਲਾਂ ਦਾ ਰਸ (ਦੀ|ਦਾ|ਦੇ|ਨਾਲ)|ਸੰਘਣਾ (ਸ਼ਰਬਤ|ਤਰਲ) (ਦੀ|ਦਾ|ਦੇ)/u, `${where}: postposition after direct case`);
      }
    }
  }
}

// Other CPs keep their existing explanations.
const other: any = runMal001QuestionStudioPipeline("MAL-CP-003", { language: "en", seed: "other" });
assert.ok(!/^Answer:/u.test(String(other.explanation?.lines?.at(-1))), "CP-003 should be unchanged");

assert.deepEqual([...seenContracts].sort(), [...MAL_CP004_STEP_EXPLANATION_CONTRACTS].sort(), "every builder was exercised");
for (const v of ["TRACKED_COMPONENT_AMOUNT", "OTHER_COMPONENT_AMOUNT", "TOTAL_FROM_TRACKED_COMPONENT", "TOTAL_FROM_OTHER_COMPONENT", "EVAPORATED_AMOUNT", "FINAL_TOTAL_AFTER_EVAPORATION", "FINAL_CONCENTRATION_AFTER_SOLVENT_ADDITION", "FINAL_CONCENTRATION_AFTER_SOLVENT_EVAPORATION", "FINAL_MASS", "MOISTURE_LOST"]) {
  assert.ok(seenVariants.has(v), `variant ${v} not exercised`);
}
console.log("mal-cp004-step-explanations ok", seenContracts.size, "contracts,", seenVariants.size, "variants,", checked, "questions across en/hi/pa");
