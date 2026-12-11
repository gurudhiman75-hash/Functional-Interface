import { strict as assert } from "node:assert";
import { getPnc001QuestionEntries } from "./foundation/library";
import { runPnc001Pipeline } from "./foundation/pipeline";
import { buildPnc001NativeSteps } from "./foundation/native-steps-v1";
import { buildPnc001NativeReview } from "./foundation/localization-review";
import { pncStemToLatex, pncPolishStem } from "./foundation/stem-latex-v1";

const stripMath = (t: string) => t.replace(/\\\(.*?\\\)/gu, "");
let checked = 0;
for (const entry of getPnc001QuestionEntries()) {
  for (let seed = 0; seed < 40; seed++) {
    const q = runPnc001Pipeline({ questionLanguageId: entry.qlId, seed: `native-${seed}` } as never) as never as Parameters<typeof buildPnc001NativeReview>[0];
    for (const lang of ["en", "hi", "pa"] as const) {
      const steps = buildPnc001NativeSteps(q, lang) as string[];
      assert.ok(steps, `${entry.qlId} ${lang} seed ${seed}: native steps missing (self-check failed)`);
      assert.ok(steps.length >= 3 && steps.length <= 8, `${entry.qlId} ${lang}: line count ${steps.length}`);
      assert.ok(steps.join(" ").includes(q.answer), `${entry.qlId} ${lang}: answer missing`);
      assert.ok(!/\{[A-Za-z0-9_]+\}(?![\^_{}])/.test(stripMath(steps.join(" "))), `${entry.qlId} ${lang}: unresolved placeholder`);
      if (lang !== "en") {
        const prose = stripMath(steps.join(" ")).replace(/\b[A-Z]{3,}\b/gu, "");
        assert.ok(!/[A-Za-z]{2,}/.test(prose), `${entry.qlId} ${lang}: English words in ${prose}`);
        const review = buildPnc001NativeReview(q, lang);
        assert.ok(!/[A-Za-z]{2,}/.test(stripMath(review.explanation).replace(/\b[A-Z]{3,}\b/gu, "")), `${entry.qlId} ${lang} review explanation English`);
      }
      checked++;
    }
  }
}
// LaTeX in hi/pa stems
assert.equal(pncStemToLatex("6!/4! को सरल कीजिए।"), "\\(\\frac{6!}{4!}\\) को सरल कीजिए।");
assert.equal(pncStemToLatex("C(n,4)=210 हो तो n ज्ञात कीजिए।"), "\\(\\binom{n}{4}=210\\) हो तो n ज्ञात कीजिए।");
assert.equal(pncStemToLatex("ਜੇ n!/(n−2)!=56 ਹੋਵੇ ਤਾਂ n ਲੱਭੋ।"), "ਜੇ \\(\\frac{n!}{(n-2)!}=56\\) ਹੋਵੇ ਤਾਂ n ਲੱਭੋ।");
assert.equal(pncStemToLatex("1 से 5 तक के अंकों से 3000 से बड़ी"), "1 से 5 तक के अंकों से 3000 से बड़ी");
assert.equal(pncPolishStem("but 1 pairs are unavailable.", "en"), "but 1 pair is unavailable.");
console.log(JSON.stringify({ status: "PASS", nativeExplanationsChecked: checked }));
