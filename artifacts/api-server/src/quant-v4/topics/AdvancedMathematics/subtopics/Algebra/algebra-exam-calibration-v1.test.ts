import { ALGEBRA_QUESTION_STUDIO_PATTERNS } from "./algebra-question-studio-runtime-v1";
import { generateAlgebraStudioQuestionV4 } from "./algebra-question-studio-runtime-v4";
import { generateAlgebraStudioQuestionV5 } from "./algebra-question-studio-runtime-v5";
import { generateAlgPermanentEnglishV4ChapterReview } from "./permanent";
import {
  ALGEBRA_EXAM_SIZED_PROTOTYPES,
  algebraDifficultyOverrideV1,
  isExamSizedAlgebraSource,
} from "./algebra-exam-calibration-v1";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const LANGUAGES = ["en", "hi", "pa"] as const;
const SEEDS = 40;
let sized = 0;
let sizedTotal = 0;
const bands = new Set<string>();

for (const pattern of ALGEBRA_QUESTION_STUDIO_PATTERNS) {
  const override = algebraDifficultyOverrideV1(pattern.prototypeId);
  const examSized = ALGEBRA_EXAM_SIZED_PROTOTYPES.includes(pattern.prototypeId);
  const seeds = examSized ? SEEDS : 2;
  for (let index = 0; index < seeds; index += 1) {
    const seed = `alg-exam-calibration-v1:${index}`;
    const english = generateAlgebraStudioQuestionV4({ pattern, language: "en", seed });
    bands.add(english.difficultyBand);
    if (override) assert(english.difficultyBand === override, `${pattern.prototypeId}: difficulty ${english.difficultyBand}, expected ${override}`);
    for (const language of LANGUAGES) {
      const question = generateAlgebraStudioQuestionV4({ pattern, language, seed });
      const tag = `${pattern.prototypeId}/${language}/${index}`;
      assert(question.validation.valid, `${tag}: delivery validation failed`);
      // All three languages must serve the same source state.
      assert(question.sourceStateSeed === english.sourceStateSeed, `${tag}: languages drew different source states`);
      assert(question.difficultyBand === english.difficultyBand, `${tag}: difficulty differs by language`);
    }
    for (const examProfile of ["SSC_CORE", "BANKING_PRELIMS"] as const) {
      const v5 = generateAlgebraStudioQuestionV5({ pattern, language: "en", examProfile, seed });
      assert(v5.difficultyBand === english.difficultyBand, `${pattern.prototypeId}/${examProfile}: V5 difficulty differs from V4`);
    }
    if (examSized) {
      sizedTotal += 1;
      const source = generateAlgPermanentEnglishV4ChapterReview(pattern.qlId, english.sourceStateSeed, pattern.variantIndex);
      if (isExamSizedAlgebraSource(pattern.prototypeId, source)) sized += 1;
    }
  }
}

// Every exam-sized type must serve exam-sized numbers on every sampled seed.
assert(sized === sizedTotal, `exam-sized numbers on ${sized}/${sizedTotal} seeds`);
assert(bands.has("Easy") && bands.has("Medium") && bands.has("Hard"), `difficulty bands ${[...bands].join(",")}`);
console.log(`Algebra exam calibration V1 passed: ${sized}/${sizedTotal} exam-sized states over ${ALGEBRA_EXAM_SIZED_PROTOTYPES.length} types; difficulty overrides match in V4 and V5.`);
