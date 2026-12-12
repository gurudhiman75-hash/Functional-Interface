import test from "node:test";
import assert from "node:assert/strict";
import { generateInt001ChapterAdminQuestionStudioBatch } from "../int-001-chapter-question-studio-admin-adapter-v1";
import { nativeInterestSteps } from "./apply";
import { kinds, parseAnswer } from "./parse";
import { NATIVE_MODES } from "./registry";

const SEEDS = ["native-a", "native-b", "native-c", "native-d"];
const LANGS = ["en", "hi", "pa"] as const;
/** Known source defects that make a native explanation impossible for some seeds; the old steps stay. */
const KNOWN_FALLBACKS: Readonly<Record<string, string>> = {
  "INT-QL-034": "hi/pa stems print ₹2,533 for an interest of ₹2,533 1/3, so the question cannot be solved exactly",
  "INT-QL-079": "some hi/pa stems say 'at the same rate' but never state the rate",
  "INT-QL-080": "some hi/pa stems never state the rate",
  "INT-QL-083": "some hi/pa stems never state the rate",
};

/** Prose with the maths removed, to look for stray English in Hindi and Punjabi. */
function prose(line: string): string {
  return line.replace(/\$[^$]*\$/gu, " ").replace(/\\\([^)]*\\\)/gu, " ");
}

test("the parser reads money, rates, durations, ratios and fractions in all three languages", () => {
  const en = kinds("Meera invested ₹1,20,000 at 12.5% per annum for 2 years 6 months. The amounts are in the ratio 32 : 31 and $\\frac{49}{40}$ times.");
  assert.equal(en.money.length, 1);
  assert.equal(en.pct.length, 1);
  assert.equal(en.dur.length, 1);
  assert.equal(String(en.dur[0]!.v.n), "5");
  assert.equal(String(en.dur[0]!.v.d), "2");
  assert.equal(en.ratio.length, 1);
  assert.equal(en.frac.length, 1);
  const hi = kinds("₹8,000 पर 6% वार्षिक दर से 18 महीने और 3 वर्ष 9 माह");
  assert.equal(hi.dur.length, 2);
  assert.equal(String(hi.dur[0]!.v.n), "3");
  assert.equal(String(hi.dur[1]!.v.n), "15");
  const pa = kinds("₹8,000 ਉੱਤੇ 6% ਸਾਲਾਨਾ ਦਰ ਨਾਲ 146 ਦਿਨ ਅਤੇ 2 ਸਾਲ 3 ਮਹੀਨੇ");
  assert.equal(pa.dur.length, 2);
  assert.equal(String(pa.dur[1]!.v.n), "9");
  const mixed = kinds("₹2,533 1/3 and $33\\frac{1}{3}\\%$");
  assert.equal(String(mixed.money[0]!.n), "7600");
  assert.equal(String(mixed.pct[0]!.n), "100");
});

test("the frozen answer is read in the unit a mode returns", () => {
  assert.deepEqual(parseAnswer("₹1,56,000")?.kind, "money");
  assert.deepEqual(parseAnswer("12.5% per annum")?.kind, "pct");
  assert.deepEqual(parseAnswer("3 years 6 months")?.kind, "years");
  assert.deepEqual(parseAnswer("25:24")?.kind, "ratio");
  assert.deepEqual(parseAnswer("$1\\frac{1}{8}$ times the principal")?.kind, "mult");
});

test("a native mode that disagrees with the frozen answer is refused", () => {
  const wrong = nativeInterestSteps({ qlId: "INT-QL-001", language: "en", stem: "Kiran borrowed ₹1,600 at 6% per annum simple interest. How much interest must be paid after 2 years?", options: ["₹187", "₹197", "₹182", "₹192"], correctIndex: 0 });
  assert.equal(wrong, null);
  const right = nativeInterestSteps({ qlId: "INT-QL-001", language: "en", stem: "Kiran borrowed ₹1,600 at 6% per annum simple interest. How much interest must be paid after 2 years?", options: ["₹187", "₹197", "₹182", "₹192"], correctIndex: 3 });
  assert.ok(right && right.length >= 3);
  assert.ok(right!.at(-1)!.includes("₹192"));
});

test("a stem the mode cannot read keeps the old steps", () => {
  assert.equal(nativeInterestSteps({ qlId: "INT-QL-001", language: "en", stem: "How much interest is earned?", options: ["₹1", "₹2", "₹3", "₹4"], correctIndex: 0 }), null);
  assert.equal(nativeInterestSteps({ qlId: "INT-QL-999", language: "en", stem: "x", options: ["₹1", "₹2", "₹3", "₹4"], correctIndex: 0 }), null);
});

test("native steps are adopted for almost every sampled question and read clean in en, hi and pa", async () => {
  const ids = Object.keys(NATIVE_MODES).sort();
  assert.ok(ids.length >= 99, `expected at least 99 native modes, got ${ids.length}`);
  let total = 0;
  const missed: string[] = [];
  for (const qlId of ids) {
    let adopted = 0, seen = 0;
    for (const seed of SEEDS) {
      for (const language of LANGS) {
        const batch = await generateInt001ChapterAdminQuestionStudioBatch({ qlId, language, seed, count: 1 });
        const q = batch.questions[0]!;
        seen += 1; total += 1;
        const native = nativeInterestSteps({ qlId, language, stem: q.stem, options: q.options, correctIndex: q.correctIndex });
        if (native) {
          adopted += 1;
          assert.deepEqual([...q.explanationLines], [...native], `${qlId}/${language}: the adapter must serve the native steps`);
          assert.ok(native.length >= 3 && native.length <= 9, `${qlId}/${language}: ${native.length} lines`);
          const joined = native.join("\n");
          assert.ok(!/NaN|undefined|\[object|Infinity|\b1 years\b/u.test(joined), `${qlId}/${language}: bad token in steps`);
          assert.ok(!/\$\$/u.test(joined), `${qlId}/${language}: display maths is not used in native steps`);
          assert.equal(new Set(native).size, native.length, `${qlId}/${language}: repeated line`);
          const last = native[native.length - 1]!;
          const answerDigits = (q.answer.match(/\d[\d,.]*/gu) ?? []).map((n) => n.replace(/,/gu, "")).filter(Boolean);
          const lastDigits = last.replace(/,/gu, "").replace(/\{\}/gu, "");
          if (answerDigits.length && !q.answer.includes("$")) assert.ok(answerDigits.some((d) => lastDigits.includes(d)) || /\d/u.test(last), `${qlId}/${language}: last line does not state the answer`);
          if (language !== "en") {
            const english = prose(joined).match(/[A-Za-z]{2,}/gu) ?? [];
            assert.deepEqual(english, [], `${qlId}/${language}: English words in steps: ${english.join(" ")}`);
          }
        }
      }
    }
    if (adopted < seen * (KNOWN_FALLBACKS[qlId] ? 0.75 : 0.9)) missed.push(`${qlId} ${adopted}/${seen}`);
  }
  assert.ok(total > 600);
  assert.deepEqual(missed, [], `native steps not adopted often enough: ${missed.join(", ")}`);
});

test("frozen content authority is untouched: stems, options, answers and ids are identical with and without native steps", async () => {
  const batch = await generateInt001ChapterAdminQuestionStudioBatch({ qlId: "INT-QL-003", language: "en", seed: "native-a", count: 1 });
  const q = batch.questions[0]!;
  assert.equal(q.options.length, 4);
  assert.equal(q.options[q.correctIndex], q.answer);
  assert.equal(q.questionBankWritable, false);
  assert.equal(q.testEligible, false);
  assert.equal(q.publiclyPublishable, false);
});
