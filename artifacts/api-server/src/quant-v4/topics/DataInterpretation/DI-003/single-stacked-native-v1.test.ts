import assert from "node:assert/strict";
import { generateDi003SingleBarSet } from "./single-bar-v1";
import { generateDi003StackedBarSet } from "./stacked-bar-v1";

// Hindi and Punjabi are written on their own, so check each language directly:
// same numbers and answers as English, no English words, natural question stems,
// approximation never claimed, and the answer always stated in the last step.
const numbers = (text: string) => (text.match(/\d+/gu) ?? []).map(Number).sort((a, b) => a - b).join(",");
const latin = /[A-Za-z]{2,}/u;
let checked = 0;
for (let index = 0; index < 240; index++) {
  const seed = `DI-003-NATIVE-${index}`, examProfile = index % 2 ? "BANKING_PRELIMS" as const : "SSC_CGL_TIER_I" as const;
  const sets = [
    (language: "en" | "hi" | "pa") => generateDi003SingleBarSet({ seed, examProfile, language }),
    (language: "en" | "hi" | "pa") => generateDi003StackedBarSet({ seed, language }),
  ];
  for (const make of sets) {
    const en = make("en");
    for (const language of ["hi", "pa"] as const) {
      const native = make(language);
      assert.deepEqual(native, make(language), `${seed}: ${language} not deterministic`);
      const script = language === "hi" ? /[ऀ-ॿ]/u : /[਀-੿]/u;
      assert(script.test(native.stimulus.title));
      native.questions.forEach((q, i) => {
        const source = en.questions[i]!;
        checked++;
        assert.equal(q.kind, source.kind);
        assert.equal(q.correctIndex, source.correctIndex, `${seed}: ${q.kind} answer position drift`);
        assert.equal(numbers(q.answer), numbers(source.answer));
        const text = [q.stem, ...q.options, q.explanation.keyIdea, ...q.explanation.steps].join(" ");
        assert(!latin.test(text), `${seed}: English left in ${language}: ${text}`);
        assert(script.test(q.stem) && /\?$/u.test(q.stem), `${seed}: ${language} stem is not a question: ${q.stem}`);
        assert(!/≈|लगभग|ਲਗਭਗ/u.test(text));
        assert(q.explanation.steps.at(-1)!.includes(q.answer), `${seed}: ${language} last step misses ${q.answer}`);
      });
    }
    for (const q of en.questions) {
      assert(/\?$/u.test(q.stem) && !/^(Find|Read|Calculate)\b/u.test(q.stem), `${seed}: stem ${q.stem}`);
      assert(!/\b(?:Branch|Plant|Course|Centre|Product) [A-E]\b/u.test(q.stem), `${seed}: letter label in ${q.stem}`);
      assert(q.explanation.steps.at(-1)!.includes(q.answer), `${seed}: last step misses ${q.answer}`);
      assert(!/^Read the\b/u.test(q.explanation.keyIdea));
    }
  }
}
console.log("DI003_SINGLE_STACKED_NATIVE_V1", JSON.stringify({ checked }));
