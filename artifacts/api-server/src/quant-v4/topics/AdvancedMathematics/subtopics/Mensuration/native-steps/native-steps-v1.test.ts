import assert from "node:assert/strict";
import test from "node:test";
import { generateMensurationDeliveredQuestionV3, MENSURATION_QUESTION_STUDIO_PATTERNS } from "../mensuration-question-studio-delivery-v3";
import { NATIVE_MODES, NATIVE_STEMS } from "./registry";

const LATIN = /[A-Za-z]{3,}/;
// CP-009 patterns share one solve mode, so they are registered by pattern id.
const keyOf = (solveMode: string, patternId: string) => (solveMode === "mensuration" ? patternId : solveMode);
// The frozen answers of these two patterns with pi = 3.14 do not follow from their own stems
// (reported in the audit); the self-check refuses them and the old steps stay.
const FROZEN_ANSWER_MISMATCH = (patternId: string, stem: string) => (patternId === "MEN-002-QL-111" || patternId === "MEN-002-QL-112") && /3\.14/.test(stem);
const stripMath = (text: string) =>
  text
    .replace(/\\text\{(?:cm|m|km|mm)\}/g, "")
    .replace(/\\[A-Za-z]+/g, "")
    .replace(/\\[,;]/g, "");

test("native steps cover every covered mode and keep hi/pa free of English", () => {
  let adopted = 0;
  for (const pattern of MENSURATION_QUESTION_STUDIO_PATTERNS) {
    for (const seed of [1, 2, 3]) {
      for (const language of ["en", "hi", "pa"] as const) {
        const q = generateMensurationDeliveredQuestionV3({ patternId: pattern.patternId, seed: `${pattern.patternId}:${seed}`, language });
        if (!NATIVE_MODES[keyOf(q.solveMode, pattern.patternId)]) continue;
        if (FROZEN_ANSWER_MISMATCH(pattern.patternId, q.stem)) continue;
        const text = q.explanation.steps.join("\n");
        assert.match(text, /\\\(/, `${pattern.patternId}:${seed}:${language} should use native steps`);
        assert.ok(q.explanation.steps.length >= 4);
        if (language !== "en") {
          const leftover = stripMath(text).match(LATIN);
          assert.equal(leftover, null, `${pattern.patternId}:${seed}:${language} has English: ${leftover?.[0]}`);
        }
        adopted += 1;
      }
    }
  }
  assert.ok(adopted > 0);
});

test("native steps never change question, options or answer", () => {
  for (const pattern of MENSURATION_QUESTION_STUDIO_PATTERNS.slice(0, 40)) {
    const q = generateMensurationDeliveredQuestionV3({ patternId: pattern.patternId, seed: `${pattern.patternId}:1`, language: "en" });
    assert.equal(q.options[q.correctIndex], q.answer);
    assert.ok(q.explanation.steps[q.explanation.steps.length - 1]!.includes(q.answer));
  }
});

test("every CP-001..013 solve mode has native steps", () => {
  const missing = new Set<string>();
  for (const pattern of MENSURATION_QUESTION_STUDIO_PATTERNS) {
    if (!/^MEN-CP-(?:0(?:0[1-9]|10)|1[1-3])$/.test(pattern.cpId)) continue;
    const q = generateMensurationDeliveredQuestionV3({ patternId: pattern.patternId, seed: `${pattern.patternId}:1`, language: "en" });
    if (!NATIVE_MODES[keyOf(q.solveMode, pattern.patternId)]) missing.add(keyOf(q.solveMode, pattern.patternId));
  }
  assert.deepEqual([...missing], []);
});

test("every CP-001..013 solve mode has a native hi/pa stem with the same numbers and no English", () => {
  const nums = (s: string) => (s.replace(/(\d),(?=\d{3})/g, "$1").replace(/π\s*=\s*22\/7/g, "").replace(/_\{?\w+\}?/g, "").replace(/\\sqrt\{\d+\}|√\d+|\^\{\d+\}|[²³]/g, "").match(/\d+(?:\.\d+)?/g) ?? []).filter((v, i, a) => a.indexOf(v) === i).sort().join(",");
  const noStemFn = new Set<string>();
  for (const pattern of MENSURATION_QUESTION_STUDIO_PATTERNS) {
    if (!/^MEN-CP-(?:0(?:0[1-9]|10)|1[1-3])$/.test(pattern.cpId)) continue;
    for (const seed of [1, 2]) {
      const en = generateMensurationDeliveredQuestionV3({ patternId: pattern.patternId, seed: `${pattern.patternId}:${seed}`, language: "en" });
      if (!NATIVE_STEMS[keyOf(en.solveMode, pattern.patternId)]) noStemFn.add(keyOf(en.solveMode, pattern.patternId));
      for (const language of ["hi", "pa"] as const) {
        const q = generateMensurationDeliveredQuestionV3({ patternId: pattern.patternId, seed: `${pattern.patternId}:${seed}`, language });
        const text = stripMath(q.stem).replace(/\b(?:cm|m|km|mm)\b/g, "");
        assert.equal(text.match(LATIN), null, `${pattern.patternId}:${seed}:${language} stem has English: ${q.stem}`);
        assert.equal(nums(q.stem), nums(en.stem), `${pattern.patternId}:${seed}:${language} stem numbers differ from English`);
      }
    }
  }
  assert.deepEqual([...noStemFn], []);
});
