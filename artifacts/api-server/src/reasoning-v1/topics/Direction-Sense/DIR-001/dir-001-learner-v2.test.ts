import assert from "node:assert/strict";

import { DIR_001_QLS, generateDirectionQuestion } from "./chapter-registry";
import { generateDirectionQuestionHindi, generateDirectionQuestionPunjabi } from "./localization";
import { DIR001_LEARNER_V2_AUTHORITY, applyDir001LearnerV2, hasDir001LearnerV2 } from "./learner-v2";
import { replayDir001Question } from "./dir-001-question-studio-integration";

type Lang = "en" | "hi" | "pa";
const LANGS: readonly Lang[] = ["en", "hi", "pa"];
const SEEDS_PER_QL = Number(process.env.DIR001_LEARNER_SEEDS ?? 40);

function hash(value: string): number {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function localized(qlId: string, seed: number, lang: Lang): Record<string, any> {
  if (lang === "hi") return generateDirectionQuestionHindi(qlId, seed) as Record<string, any>;
  if (lang === "pa") return generateDirectionQuestionPunjabi(qlId, seed) as Record<string, any>;
  return generateDirectionQuestion(qlId, seed) as Record<string, any>;
}

// 1. Every QL has a learner builder.
for (const ql of DIR_001_QLS) {
  assert.ok(hasDir001LearnerV2(ql.qlId), `${ql.qlId} has no learner builder`);
}

let checked = 0;
for (const ql of DIR_001_QLS) {
  for (let index = 0; index < SEEDS_PER_QL; index += 1) {
    const seed = hash(`learner-v2:${ql.qlId}:${index}`);
    const english = generateDirectionQuestion(ql.qlId, seed) as Record<string, any>;
    for (const lang of LANGS) {
      const frozen = lang === "en" ? english : localized(ql.qlId, seed, lang);
      const result = applyDir001LearnerV2(english, frozen, lang);
      const where = `${ql.qlId} seed ${seed} [${lang}]`;

      // 2. The learner layer verifies its own answer and never falls back.
      assert.equal(result.applied, true, `${where} fell back: ${result.reason}`);
      const question = result.question;
      assert.equal(question.metadata?.learnerLayer, DIR001_LEARNER_V2_AUTHORITY, `${where} not marked`);

      // 3. Options and answer are untouched.
      assert.deepEqual(question.options, frozen.options, `${where} options changed`);
      assert.equal(question.correctIndex, frozen.correctIndex, `${where} answer changed`);

      const steps: string[] = question.explanation.steps;
      assert.ok(steps.length >= 2, `${where} explanation too short`);
      const answerLabel = String(frozen.options[frozen.correctIndex].label).trim();
      assert.ok(steps[steps.length - 1].includes(answerLabel), `${where} last step does not name the answer`);
      const text = `${question.stem}\n${steps.join("\n")}`;

      // 4. No LaTeX or markup left in learner text.
      assert.ok(!/\\(?:frac|sqrt|times|text|left|right)|\$|\\\(|\\\[/.test(text), `${where} has LaTeX: ${text}`);
      assert.ok(!/undefined|NaN|\[object/.test(text), `${where} has a broken value: ${text}`);

      // 5. Natural numbers and units.
      if (lang === "en") {
        assert.ok(!/\b1 metres\b/.test(text), `${where} says "1 metres"`);
        assert.ok(!/\b-\d+ metres?\b/.test(text), `${where} has a negative distance`);
      }
      const times = String(question.stem).match(/\d+:\d+/g) ?? [];
      for (const time of times) {
        const [hours, minutes] = time.split(":").map(Number);
        assert.ok(hours >= 1 && hours <= 12 && minutes >= 0 && minutes <= 59, `${where} has a bad clock time ${time}`);
      }

      // 6. Hindi and Punjabi carry no English words (single letters, symbols and codes are fine).
      if (lang !== "en") {
        const latin = text.replace(/\b[A-Z]\b/g, "").match(/[A-Za-z]{2,}/g);
        assert.equal(latin, null, `${where} has English words ${latin?.join(", ")}: ${text}`);
      }

      // 7. Coded-direction questions state the distance each symbol stands for, so the answer is unique.
      if (/^DIR-QL-0(23|25|27|28)$/.test(ql.qlId) && lang === "en") {
        assert.ok(/\d+ metres?/.test(String(question.stem)), `${where} coded stem gives no distance: ${question.stem}`);
      }
      checked += 1;
    }
  }
}

// 8. The Question Studio path serves the learner text.
for (const ql of DIR_001_QLS) {
  for (const lang of LANGS) {
    const seed = hash(`studio:${ql.qlId}`);
    const english = generateDirectionQuestion(ql.qlId, seed) as Record<string, any>;
    const expected = applyDir001LearnerV2(english, localized(ql.qlId, seed, lang), lang).question;
    const replay = replayDir001Question(english.checkpointId, ql.qlId, seed, lang);
    assert.equal(replay.stem, String(expected.stem).trim(), `${ql.qlId} [${lang}] studio stem differs`);
    assert.equal(replay.explanation, expected.explanation.steps.join("\n\n"), `${ql.qlId} [${lang}] studio explanation differs`);
  }
}

console.log(`DIR-001 learner v2: ${DIR_001_QLS.length} question types, ${checked} instances checked, all verified.`);
