import assert from "node:assert/strict";
import { MAL_001_QUESTION_STUDIO_CP_IDS, runMal001QuestionStudioPipeline } from "./question-studio-adapter";
import { tidyMal001ExplanationLines } from "./mal-001-display-tidy";

// Unit cases taken from the chapter audit.
const [a, b, c, d, e] = tidyMal001ExplanationLines([
  "Form and simplify the original ratio: \\[51:35=51:35\\]",
  "Final retained fraction after 2 operations: \\[F=\\frac{67 1/2}{120}=9/16\\]",
  "\\(\\text{Concentration}=\\frac{30}{80}\\times100=\\frac{75}{2}\\%\\).",
  "One-stage retained fraction: r=1-\\frac{14}{120}=53/60",
  "Take the exact 3th root: \\[r=F^{1/3}=4/5\\]",
], "en") as string[];
assert.equal(a, "Form the original ratio (it is already in lowest terms): \\[51:35\\]");
assert.equal(b, "Final retained fraction after 2 operations: \\[F=\\frac{67\\frac{1}{2}}{120}=\\frac{9}{16}\\]");
assert.equal(c, "\\(\\text{Concentration}=\\frac{30}{80}\\times100=37\\frac{1}{2}\\%\\).");
assert.equal(d, "One-stage retained fraction: \\(r=1-\\frac{14}{120}=\\frac{53}{60}\\)");
assert.equal(e, "Take the exact cube root: \\[r=F^{1/3}=\\frac{4}{5}\\]");
const [h1, h2] = tidyMal001ExplanationLines([
  "A में अंत में दूध की मात्रा = 30% का (20 − x) + 80% का x।",
  "कुल मात्रा = 18 + 30 = 48 किग्रा.",
], "hi") as string[];
assert.equal(h1, "A में अंत में दूध की मात्रा = (20 − x) का 30% + x का 80%।");
assert.equal(h2, "कुल मात्रा = 18 + 30 = 48 किग्रा।");
// The diagram directive is never touched.
const svg = "[[EXAMTREE_ALLIGATION_SVG_V1:abc]]";
assert.equal(tidyMal001ExplanationLines([svg], "hi")[0], svg);

// Whole chapter: the defects are gone in every CP, language and seed.
const SEEDS = 20;
let checked = 0;
const cpFor = (n: number) => MAL_001_QUESTION_STUDIO_CP_IDS[n <= 11 ? 0 : n <= 28 ? 1 : n <= 37 ? 2 : n <= 47 ? 3 : n <= 60 ? 4 : 5]!;
for (let n = 1; n <= 67; n += 1) {
  const qlId = `MAL-QL-${String(n).padStart(3, "0")}`;
  for (const language of ["en", "hi", "pa"] as const) {
    for (let i = 0; i < SEEDS; i += 1) {
      const q: any = runMal001QuestionStudioPipeline(cpFor(n), { questionLanguageId: qlId, language, seed: `tidy:${i}` });
      const ex = q.explanation;
      const lines: string[] = (ex.lines ?? [...(ex.visibleLines ?? []), ex.answerLine]).filter((l: unknown) => typeof l === "string");
      const where = `${language}/${qlId}/seed ${i}`;
      for (const line of lines) {
        if (line.startsWith("[[EXAMTREE_")) continue;
        assert.doesNotMatch(line, /(\d+)\s*:\s*(\d+)\s*=\s*\1\s*:\s*\2(?!\d)/u, `${where}: repeated ratio in "${line}"`);
        assert.doesNotMatch(line, /\b[123]th root\b/u, `${where}: ordinal in "${line}"`);
        assert.doesNotMatch(line, /\\frac\{(\d+)\}\{(\d+)\}=\\frac\{\1\}\{\2\}/u, `${where}: repeated fraction in "${line}"`);
        const outsideMath = line.replace(/\\\(.*?\\\)|\\\[.*?\\\]/gsu, "");
        assert.doesNotMatch(outsideMath, /\\(?:frac|left|times|dfrac)\b/u, `${where}: TeX outside math in "${line}"`);
        for (const m of line.match(/\\\(.*?\\\)|\\\[.*?\\\]/gsu) ?? []) {
          assert.doesNotMatch(m, /(^|[=(:\s])\d+\/\d+(?![\d}])|\d \d+\/\d+/u, `${where}: slash fraction in math "${m}"`);
          for (const [, x, y] of m.matchAll(/\\frac\{(\d+)\}\{(\d+)\}\\%/gu)) {
            assert.ok(Number(x) <= Number(y), `${where}: improper percent "${m}"`);
          }
        }
        if (language !== "en") {
          assert.doesNotMatch(outsideMath, /[\u0900-\u097F\u0A00-\u0A7F]\.(\s|$)/u, `${where}: Latin full stop in "${line}"`);
          assert.doesNotMatch(outsideMath, /\d+% (का|ਦਾ) \(/u, `${where}: percent-of word order in "${line}"`);
        }
      }
      checked += 1;
    }
  }
}
console.log("mal-001-display-tidy ok", checked, "questions across 67 question types in en/hi/pa");
