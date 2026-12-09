import { ALGEBRA_QUESTION_STUDIO_PATTERNS } from "./algebra-question-studio-runtime-v1";
import { generateAlgebraStudioQuestionV4 } from "./algebra-question-studio-runtime-v4";
import {
  generateAlgPermanentEnglishV4ChapterReview,
  generateAlgPermanentMultilingualV3ChapterReview,
} from "./permanent";
import {
  ALGEBRA_NATIVE_EXPLANATION_PROTOTYPES,
  buildNativeAlgebraExplanation,
} from "./algebra-native-explanations-v1";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const LANGUAGES = ["en", "hi", "pa"] as const;
// Short Latin tokens that are mathematics, not English prose: variables and
// products of variables (x, kx, ab, AB, Ax …) and statement labels (I, II).
const MATH_TOKEN = /^(?:[A-Za-z]{1,2}|abc|xyz|I{1,3}|E\d)$/;

function englishWords(text: string): string[] {
  return (text.match(/[A-Za-z]{2,}/g) ?? []).filter((word) => !MATH_TOKEN.test(word));
}

let nativeCases = 0;
let checkedLocalized = 0;
const nativeSet = new Set<string>(ALGEBRA_NATIVE_EXPLANATION_PROTOTYPES);

for (const pattern of ALGEBRA_QUESTION_STUDIO_PATTERNS) {
  for (const language of LANGUAGES) {
    for (let index = 0; index < 12; index += 1) {
      const seed = `alg-native-explanations-v1:${index}`;
      const question = generateAlgebraStudioQuestionV4({ pattern, language, seed });
      const tag = `${pattern.prototypeId}/${language}/${index}`;
      assert(question.validation.valid, `${tag}: delivery validation failed`);

      if (nativeSet.has(pattern.prototypeId)) {
        const source: any = language === "en"
          ? generateAlgPermanentEnglishV4ChapterReview(pattern.qlId, question.sourceStateSeed, pattern.variantIndex)
          : generateAlgPermanentMultilingualV3ChapterReview(pattern.qlId, question.sourceStateSeed, language === "hi" ? "hi-IN" : "pa-IN", pattern.variantIndex);
        const built = buildNativeAlgebraExplanation({
          prototypeId: pattern.prototypeId,
          language,
          stem: String(source.question),
          canonicalAnswer: source.canonicalAnswer,
          renderedAnswer: String(source.canonicalAnswer?.text ?? ""),
        });
        assert(built, `${tag}: native explanation did not reproduce the frozen answer (fell back to source text)`);
        assert(built.steps.length === question.explanation.steps.length, `${tag}: delivered steps are not the native steps`);
        assert(question.explanation.steps.every((step) => step.length <= 320), `${tag}: a step is a paragraph wall`);
        nativeCases += 1;
      }

      if (language !== "en") {
        const text = [question.stem, ...question.explanation.steps, ...question.options].join("\n");
        const english = englishWords(text);
        assert(english.length === 0, `${tag}: English words in ${language}: ${english.slice(0, 6).join(", ")}`);
        assert(!/[ऀ-੿]\.(\s|$)/.test(text), `${tag}: Latin full stop after an Indic word`);
        if (language === "pa") {
          assert(!/[ऀ-ॣ०-ॿ]/.test(text), `${tag}: Devanagari letters in Punjabi`);
        }
        checkedLocalized += 1;
      }
    }
  }
}

assert(nativeCases === ALGEBRA_NATIVE_EXPLANATION_PROTOTYPES.length * LANGUAGES.length * 12, `native coverage ${nativeCases}`);
console.log(`Algebra native explanations V1 passed: ${nativeCases} native self-checked cases over ${ALGEBRA_NATIVE_EXPLANATION_PROTOTYPES.length} types; ${checkedLocalized} hi/pa questions free of English and stray script.`);
