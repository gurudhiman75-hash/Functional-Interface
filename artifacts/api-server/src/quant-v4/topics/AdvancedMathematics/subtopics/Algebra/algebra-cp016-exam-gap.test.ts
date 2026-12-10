import {
  ALGEBRA_CP016_ENTRIES,
  generateAlgebraCp016Batch,
  generateAlgebraCp016Question,
} from "./algebra-cp016-exam-gap-runtime";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const MATH_TOKEN = /^(?:[A-Za-z]{1,2}|abc|xyz|I{1,3})$/;
const englishWords = (text: string) => (text.match(/[A-Za-z]{2,}/g) ?? []).filter((word) => !MATH_TOKEN.test(word));
const SEEDS = 60;
let cases = 0;

assert(ALGEBRA_CP016_ENTRIES.length === 12, "twelve exam-gap types");
assert(ALGEBRA_CP016_ENTRIES[0]!.qlId === "ALG-QL-044" && ALGEBRA_CP016_ENTRIES[11]!.qlId === "ALG-QL-055", "QL-044..055");

for (const entry of ALGEBRA_CP016_ENTRIES) {
  const stems = new Set<string>();
  for (let index = 0; index < SEEDS; index += 1) {
    const seed = `alg-cp016-test:${index}`;
    const byLanguage = (["en", "hi", "pa"] as const).map((language) => generateAlgebraCp016Question({ qlId: entry.qlId, language, seed }));
    const [en, hi, pa] = byLanguage;
    stems.add(en!.stem);
    for (const question of byLanguage) {
      const tag = `${entry.qlId}/${question.language}/${index}`;
      cases += 1;
      assert(question.options[question.correctIndex] === question.answer, `${tag}: answer parity`);
      assert(new Set(question.options).size === question.options.length, `${tag}: duplicate options ${question.options.join(" | ")}`);
      assert(question.options.length === 4 || question.options.length === 5, `${tag}: option count`);
      assert(question.steps.length >= 4, `${tag}: too few steps`);
      assert(question.steps.some((step) => /(?:Answer|उत्तर|ਉੱਤਰ):/.test(step)), `${tag}: no answer line`);
      assert(question.steps.every((step) => step.length <= 320), `${tag}: paragraph wall`);
      assert(!/NaN|undefined|Infinity/.test([question.stem, ...question.steps, ...question.options].join(" ")), `${tag}: broken value`);
      if (question.language !== "en") {
        const text = [question.stem, ...question.steps, ...question.options].join("\n");
        const english = englishWords(text);
        assert(english.length === 0, `${tag}: English words ${english.slice(0, 6).join(", ")}`);
        assert(!/[ऀ-੿]\.(\s|$)/.test(text), `${tag}: Latin full stop after an Indic word`);
        if (question.language === "pa") assert(!/[ऀ-ॣ०-ॿ]/.test(text), `${tag}: Devanagari in Punjabi`);
      }
    }
    // One answer key across languages: same position, same value for numeric types.
    assert(en!.correctIndex === hi!.correctIndex && hi!.correctIndex === pa!.correctIndex, `${entry.qlId}/${index}: answer position differs by language`);
    if (!/Comparison$/.test(entry.mode)) assert(en!.answer === hi!.answer && hi!.answer === pa!.answer, `${entry.qlId}/${index}: answer differs by language`);
    const banking = generateAlgebraCp016Question({ qlId: entry.qlId, seed, optionCount: 5 });
    assert(banking.options.length === 5, `${entry.qlId}/${index}: banking needs five options`);
  }
  assert(stems.size >= 6, `${entry.qlId}: only ${stems.size} distinct stems over ${SEEDS} seeds`);
}

const batch = generateAlgebraCp016Batch({ seed: "alg-cp016-batch", count: 24 });
assert(new Set(batch.map((question) => question.qlId)).size === 12, "batch covers all twelve types");
console.log(`ALG-CP-016 exam-gap checkpoint passed: ${cases} questions over 12 types in en/hi/pa, one answer key per seed, banking five-option form.`);
