import { strict as assert } from "node:assert";

import {
  ENV_001_ADDED_TOPIC_SOURCE_ID_V1,
  ENV_001_EDITORIAL_CORRECTIONS_V1,
} from "../../knowledge-v1/environment-ecology/env-001-editorial-corrections-v1";
import { ENV_001_EXAM_ADDITIONS_V1 } from "../../knowledge-v1/environment-ecology/env-001-exam-additions-v1";
import {
  applyEnvHindiWordingV1,
  applyEnvPunjabiVocabularyV1,
} from "../../knowledge-v1/environment-ecology/env-001-punjabi-vocabulary-v1";
import * as localization from "../../knowledge-v1/environment-ecology/localization-v1/env-localization-generator-v1";
import type {
  EnvLocaleV1,
  EnvLocalizedQuestionV1,
} from "../../knowledge-v1/environment-ecology/localization-v1/env-localization-types-v1";
import { ENV_001_QUESTION_STUDIO_CORPUS_V1 as served } from "./knowledge-v1-env001-adapter-v1";

const generators = localization as unknown as Record<string, (locale: EnvLocaleV1) => EnvLocalizedQuestionV1[]>;
const source = Array.from({ length: 20 }, (_, i) =>
  generators[`generateEnvCp${String(i + 1).padStart(3, "0")}LocalizedReviewV1`]!("en"),
).flat();

const ids = new Set(source.map((q) => q.questionId));
for (const id of Object.keys(ENV_001_EDITORIAL_CORRECTIONS_V1)) assert.ok(ids.has(id), `${id}: unknown question`);
assert.equal(served.en.length, source.length + ENV_001_EXAM_ADDITIONS_V1.length);
for (const locale of ["en", "hi", "pa"] as const) {
  for (const q of served[locale].slice(source.length)) {
    assert.equal(new Set(q.options).size, 4, `${q.questionId}: options`);
    assert.equal(q.canonicalAnswer, q.options[q.correctIndex]);
    assert.doesNotMatch(q.stem, /[:：]$/u, `${q.questionId}: stem must not end with a colon`);
  }
}

source.forEach((before, index) => {
  const after = served.en[index]!;
  const correction = ENV_001_EDITORIAL_CORRECTIONS_V1[before.questionId];
  for (const key of ["questionId", "cpId", "qlId", "difficulty", "correctIndex"] as const) {
    assert.equal(after[key], before[key], `${before.questionId}: ${key} must not change`);
  }
  if (!correction) {
    assert.equal(after.stem, before.stem);
    assert.deepEqual(after.options, before.options);
  }
  for (const locale of ["en", "hi", "pa"] as const) {
    const q = served[locale][index]!;
    assert.equal(q.localizationV1.englishQuestionId, before.questionId);
    assert.equal(q.correctIndex, before.correctIndex);
    assert.equal(new Set(q.options).size, 4, `${q.questionId}: options`);
    assert.equal(q.canonicalAnswer, q.options[q.correctIndex]);
    if (!correction) continue;
    assert.deepEqual(q.sourceIds, [ENV_001_ADDED_TOPIC_SOURCE_ID_V1]);
    assert.doesNotMatch(q.stem, /[:：]$/u, `${q.questionId}: stem must not end with a colon`);
  }
});

for (const q of served.hi) {
  assert.doesNotMatch([q.stem, ...q.options, q.explanation].join(" "), /[\u0A00-\u0A7F]/u, `${q.questionId}: Gurmukhi in Hindi`);
}
for (const q of served.pa) {
  const text = [q.stem, ...q.options, q.explanation].join(" ");
  assert.doesNotMatch(text, /[\u0904-\u0939]/u, `${q.questionId}: Devanagari in Punjabi`);
  assert.doesNotMatch(
    text,
    /(?<![\u0A00-\u0A7F])(?:ਤੇ|ਕੇਵਲ|ਕਨੂੰਨ|ਵਾਤਾਵਰਣ|ਮ੍ਰਿਤ|ਕ੍ਰਿਤ੍ਰਿਮ|ਨਿਸ਼ਕ੍ਰਿਆ|ਜਲਭ੍ਰਿਤ|ਅਵਸ਼ੋਸ਼ਣ|ਅਪਰਿਵਰਤਿਤ|ਤਾਪਵਾਧ|ਮੀਠੇ|ਆਨੁਵੰਸ਼ਿਕ|ਅੰਤਰਰਾਸ਼ਟਰੀ|ਇੰਧਨ)(?![\u0A00-\u0A7F])/u,
    q.questionId,
  );
}
assert.equal(applyEnvPunjabiVocabularyV1("ਨਿਗਰਾਨੀ ਤੇ ਤਾਲਮੇਲ"), "ਨਿਗਰਾਨੀ ਅਤੇ ਤਾਲਮੇਲ");
assert.equal(applyEnvHindiWordingV1("ਪ੍ਰੋਜੈਕਟ ਐਲੀਫੈਂਟ में"), "प्रोजेक्ट एलिफैंट में");

console.log(`[ENV-001-EDITORIAL] PASS replaced=${Object.keys(ENV_001_EDITORIAL_CORRECTIONS_V1).length}`);
