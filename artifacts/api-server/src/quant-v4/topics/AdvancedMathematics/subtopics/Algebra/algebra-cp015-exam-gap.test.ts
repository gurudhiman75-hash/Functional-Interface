import {
  ALGEBRA_CP015_ENTRIES,
  generateAlgebraCp015Batch,
  generateAlgebraCp015Question,
} from "./algebra-cp015-exam-gap-runtime";
import { ALGEBRA_CP016_ENTRIES } from "./algebra-cp016-exam-gap-runtime";
import { ALG_PERMANENT_ALLOCATION } from "./permanent/allocation";
import { ALG_CP015_DISCOVERY_CANDIDATES } from "./ALG-002/ALG-CP-015/registry";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const MATH_TOKEN = /^(?:[A-Za-z]{1,2}|abc|xyz|I{1,3})$/;
const englishWords = (text: string) => (text.match(/[A-Za-z]{2,}/g) ?? []).filter((word) => !MATH_TOKEN.test(word));
const SEEDS = 80;
let cases = 0;

// Identity: five types, QL-056..060, no clash with the frozen 43 QLs or CP-016.
assert(ALGEBRA_CP015_ENTRIES.length === 5, "five exam-gap types");
assert(ALGEBRA_CP015_ENTRIES[0]!.qlId === "ALG-QL-056" && ALGEBRA_CP015_ENTRIES[4]!.qlId === "ALG-QL-060", "QL-056..060");
const taken = new Set([...ALG_PERMANENT_ALLOCATION.map((row) => row.qlId), ...ALGEBRA_CP016_ENTRIES.map((row) => row.qlId)]);
assert(ALGEBRA_CP015_ENTRIES.every((entry) => !taken.has(entry.qlId)), "QL ids must not clash with frozen QLs or CP-016");
assert(ALG_PERMANENT_ALLOCATION.filter((row) => row.cpId === "ALG-CP-015").length === 0, "frozen authority keeps zero CP-015 QLs");
// Each type comes from a CP-015 discovery draft; the bounded cubic-root draft is skipped.
const drafts = new Set(ALG_CP015_DISCOVERY_CANDIDATES.map((candidate) => candidate.solveMode as string));
assert(ALGEBRA_CP015_ENTRIES.every((entry) => drafts.has(entry.draftSolveMode)), "every type maps to a CP-015 draft");
assert(!ALGEBRA_CP015_ENTRIES.some((entry) => entry.draftSolveMode === "boundedPositiveIntegerCubicRoot"), "cubic-root draft stays out");
assert(new Set(ALGEBRA_CP015_ENTRIES.map((entry) => entry.difficulty)).size === 3, "Easy, Medium and Hard all present");

for (const entry of ALGEBRA_CP015_ENTRIES) {
  const stems = new Set<string>();
  for (let index = 0; index < SEEDS; index += 1) {
    const seed = `alg-cp015-test:${index}`;
    const byLanguage = (["en", "hi", "pa"] as const).map((language) => generateAlgebraCp015Question({ qlId: entry.qlId, language, seed }));
    const [en, hi, pa] = byLanguage;
    stems.add(en!.stem);
    for (const question of byLanguage) {
      const tag = `${entry.qlId}/${question.language}/${index}`;
      cases += 1;
      assert(question.options[question.correctIndex] === question.answer, `${tag}: answer parity`);
      assert(new Set(question.options).size === question.options.length, `${tag}: duplicate options ${question.options.join(" | ")}`);
      assert(question.options.length === 4 || question.options.length === 5, `${tag}: option count`);
      assert(question.steps.length >= 5, `${tag}: too few steps`);
      const answerLine = question.steps.find((step) => /(?:Answer|उत्तर|ਉੱਤਰ):/.test(step));
      assert(answerLine, `${tag}: no answer line`);
      assert(answerLine.includes(question.answer), `${tag}: answer line ${answerLine} does not show ${question.answer}`);
      assert(question.steps.every((step) => step.length <= 320), `${tag}: paragraph wall`);
      assert(!/NaN|undefined|Infinity|\+ -|- -|(?<![\d./])1[xy]\b|(?<![\d./])0[xy]\b/.test([question.stem, ...question.steps, ...question.options].join(" ")), `${tag}: broken value ${[question.stem, ...question.steps].join(" / ")}`);
      if (question.language !== "en") {
        const text = [question.stem, ...question.steps, ...question.options].join("\n");
        const english = englishWords(text);
        assert(english.length === 0, `${tag}: English words ${english.slice(0, 6).join(", ")}`);
        assert(!/[ऀ-੿]\.(\s|$)/.test(text), `${tag}: Latin full stop after an Indic word`);
        if (question.language === "pa") assert(!/[ऀ-ॣ०-ॿ]/.test(text), `${tag}: Devanagari in Punjabi`);
      }
    }
    assert(en!.correctIndex === hi!.correctIndex && hi!.correctIndex === pa!.correctIndex, `${entry.qlId}/${index}: answer position differs by language`);
    if (!/Comparison$/.test(entry.mode)) assert(en!.answer === hi!.answer && hi!.answer === pa!.answer, `${entry.qlId}/${index}: answer differs by language`);
    // Numbers in the steps must be the same in every language.
    const numbers = (lines: readonly string[]) => [...(lines.join(" ").match(/-?\d+(?:\/\d+)?/g) ?? [])].sort().join(",");
    assert(numbers(en!.steps) === numbers(hi!.steps) && numbers(hi!.steps) === numbers(pa!.steps), `${entry.qlId}/${index}: step numbers differ by language`);
    const banking = generateAlgebraCp015Question({ qlId: entry.qlId, seed, optionCount: 5 });
    assert(banking.options.length === 5, `${entry.qlId}/${index}: banking needs five options`);
  }
  assert(stems.size >= 10, `${entry.qlId}: only ${stems.size} distinct stems over ${SEEDS} seeds`);
}

const batch = generateAlgebraCp015Batch({ seed: "alg-cp015-batch", count: 10 });
assert(new Set(batch.map((question) => question.qlId)).size === 5, "batch covers all five types");
console.log(`ALG-CP-015 exam-gap checkpoint passed: ${cases} questions over 5 types in en/hi/pa, one answer key per seed, banking five-option form.`);
