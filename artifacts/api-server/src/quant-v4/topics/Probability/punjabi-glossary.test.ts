import assert from "node:assert/strict";
import { listPrb001QuestionEntries, runPrb001Pipeline } from "./PRB-001";
import { listPrb002QuestionEntries, runPrb002Pipeline } from "./PRB-002";
import { renderProbabilityNativePreview } from "./multilingual-runtime";
import { localizeProbabilityPrimitiveToken, getProbabilityNativeTerm } from "./native-language-primitives";
import type { ProbabilityQuestion } from "./shared/types";

const deck = "52 ਪੱਤਿਆਂ ਦੀ ਚੰਗੀ ਤਰ੍ਹਾਂ ਫੈਂਟੀ ਹੋਈ ਤਾਸ਼ ਦੀ ਗੁੱਟੀ";
const terms = {
  probability: "ਸੰਭਾਵਨਾ",
  "at random": "ਬੇਤਰਤੀਬ ਢੰਗ ਨਾਲ",
  "favourable outcomes": "ਅਨੁਕੂਲ ਪਰਿਣਾਮ",
  "total possible outcomes": "ਕੁੱਲ ਸੰਭਵ ਪਰਿਣਾਮ",
  coin: "ਸਿੱਕਾ",
  head: "ਚਿੱਤ",
  tail: "ਪੱਟ",
  die: "ਪਾਸਾ",
  dice: "ਪਾਸੇ",
  "well-shuffled deck of 52 cards": deck,
  suit: "ਕਿਸਮ",
  suits: "ਕਿਸਮਾਂ",
  spade: "ਹੁਕਮ",
  club: "ਚਿੜੀ",
  heart: "ਪਾਨ",
  diamond: "ਇੱਟ",
  ace: "ਯੱਕਾ",
  king: "ਬਾਦਸ਼ਾਹ",
  queen: "ਬੇਗਮ",
  jack: "ਗੁਲਾਮ",
  "face card": "ਤਸਵੀਰ ਵਾਲਾ ਪੱਤਾ",
  "with replacement": "ਵਾਪਸ ਰੱਖ ਕੇ",
  "without replacement": "ਬਿਨਾਂ ਵਾਪਸ ਰੱਖੇ",
  "at least": "ਘੱਟੋ-ਘੱਟ",
  "at most": "ਵੱਧ ਤੋਂ ਵੱਧ",
  odd: "ਟਾਂਕ",
  even: "ਜਿਸਤ",
  prime: "ਅਭਾਜ",
};
for (const [word, expected] of Object.entries(terms)) {
  assert.equal(localizeProbabilityPrimitiveToken(word, "pa"), expected);
}
assert.equal(getProbabilityNativeTerm("DRAW_BLIND", "pa"), "ਬਿਨਾਂ ਦੇਖੇ");
const outdated =
  /ਸੂਟ|ਹਾਰਟ|ਡਾਇਮੰਡ|ਕਲੱਬ|ਸਪੇਡ|ਇੱਕਾ|ਇੱਕੇ|ਫੇਸ ਕਾਰਡ|(?<!ਰੇਲ)ਗੱਡੀ|ਬੇਤਰਤੀਬੀ ਨਾਲ|ਨਤੀਜ|ਵਾਪਸ ਨਾ ਰੱਖ ਕੇ|ਬੇਜੋੜ|ਸਮ-ਵਿਸਮ|ਜੋੜੀ ਸੰਖਿਆ|ਜੋੜੇ ਅੰਕ/u;
function check(q: ProbabilityQuestion) {
  const p = renderProbabilityNativePreview(q, "pa").presentation;
  assert(p.validation.valid);
  assert.deepEqual(p.options, q.options);
  assert.equal(p.answer, q.answer);
  const text = [
    p.stem,
    p.eventWording,
    ...p.explanation.lines,
    ...p.explanation.visuals.flatMap((v) => [v.title, v.altText]),
  ].join(" ");
  assert.doesNotMatch(text, outdated, q.questionLanguageId);
  if (q.canonicalProblemId === "PRB-CP-004") {
    assert(p.stem.startsWith(deck) && p.stem.includes("ਬਿਨਾਂ ਦੇਖੇ"));
    if (q.questionLanguageId === "PRB-QL-305" && q.parameters.rank === "ace") {
      assert(text.includes(localizeProbabilityPrimitiveToken(String(q.parameters.suit), "pa") + " ਦਾ ਯੱਕਾ"));
    }
  }
}
for (const seed of ["review", "glossary", "exam"]) {
  for (const { cpId, qlId } of listPrb001QuestionEntries()) {
    check(runPrb001Pipeline(cpId as Parameters<typeof runPrb001Pipeline>[0], { questionLanguageId: qlId, seed }));
  }
  for (const { cpId, qlId } of listPrb002QuestionEntries()) {
    check(runPrb002Pipeline(cpId as Parameters<typeof runPrb002Pipeline>[0], { questionLanguageId: qlId, seed }));
  }
}
console.log("Punjabi glossary passed across both probability packages.");
