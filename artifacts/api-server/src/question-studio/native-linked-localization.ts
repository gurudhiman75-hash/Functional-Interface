import { runPrt001Pipeline } from "../quant-v4/topics/Arithmetic/subtopics/Partnership/PRT-001/foundation/pipeline";
import { presentSapPackage } from "../quant-v4/topics/Arithmetic/subtopics/SimplificationAndApproximation/exam-presentation";
import { replaySapQuestionStudioSource } from "../quant-v4/topics/Arithmetic/subtopics/SimplificationAndApproximation/question-studio-adapter";
import { localizeSapQuestionPackage } from "../quant-v4/topics/Arithmetic/subtopics/SimplificationAndApproximation/localization/runtime";
import { toQuestionStudioPreview } from "../quant-v4/generation-engine";
import { generateQuestionStudioQuestions, listQuestionStudioPackages } from "./engine-registry";
import type { QuestionStudioGenerationRequest } from "./engine-types";
import { runAvg001QuestionStudioPipeline, type Avg001QuestionStudioCpId } from "../quant-v4/topics/Arithmetic/subtopics/Average/AVG-001/question-studio-adapter";
import { generateInt001ExistingLocalizedQuestion } from "../quant-v4/topics/Arithmetic/subtopics/Interest/INT-001/int-001-chapter-question-studio-admin-adapter-v1";
import { runTmw001QuestionStudioPipeline } from "../quant-v4/topics/Arithmetic/subtopics/TimeAndWork/TMW-001/question-studio-adapter";
import { runMal001QuestionStudioPipeline, MAL_001_SELECTABLE_CP_IDS, type Mal001SelectableCpId } from "../quant-v4/topics/Arithmetic/subtopics/MixtureAndAlligation/MAL-001/question-studio-adapter";

import { generateApprovedTrg001QuestionStudioQuestion } from "../quant-v4/topics/AdvancedMathematics/subtopics/Trigonometry/TRG-001/question-studio-runtime";
import { replayCal001Question } from "../reasoning-v1/topics/Calendar/CAL-001/question-studio-runtime";
import { isCal001ExamQuestionId, replayCal001ExamQuestion } from "../reasoning-v1/topics/Calendar/CAL-001/exam-v2/index.ts";
import { replayDir001Question } from "../reasoning-v1/topics/Direction-Sense/DIR-001/dir-001-question-studio-integration";
import { replayCae001Question } from "../reasoning-v1/topics/Cause-and-Effect/CAE-001/question-studio-integration";
import { replayOps001Question } from "./engines/reasoning-v1-adapter";
import { nativeSourceQuestion } from "./persisted-native-review-format";
import { isVerbalExamV2ItemId, replayVerbalExamV2Question } from "./verbal-exam-v2-native-replay";

export type NativeLocale = "en" | "hi" | "pa";
export type NativeLocalizedQuestion = {
  stem: string;
  explanation: string;
  options: string[];
  correctIndex: number;
};

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}
function string(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}
function asOptions(value: unknown): string[] {
  return Array.isArray(value) ? value.map((option) => String(option ?? "").trim()) : [];
}

/** Preserve authored localized explanation order for ordinary and structured
 * chapter outputs, without inventing or machine translating any wording. */
export function nativeExplanationText(value: unknown): string {
  if (typeof value==="string") return value.trim();
  if (Array.isArray(value)) return value.map(string).filter(Boolean).join("\n");
  const structured=record(value);
  if (Array.isArray(structured.lines)) {
    return structured.lines.map(string).filter(Boolean).join("\n");
  }
  if (Array.isArray(structured.visibleLines)) {
    return [...structured.visibleLines.map(string),string(structured.answerLine)].filter(Boolean).join("\n");
  }
  return [string(structured.method),
    ...(Array.isArray(structured.steps)?structured.steps.map(string):[]),
    string(structured.conclusion||structured.finalAnswer)].filter(Boolean).join("\n");
}

/**
 * Rebuild only an already-authored, approved engine localization from a
 * persisted exact QL + question seed. No LLM and no guessed translation.
 *
 * Only explicitly verified engines are allowed. All other packages fail
 * closed until their saved-seed parity is covered by contract tests.
 */
export async function nativeLocalizedQuestion(
  payloadValue: unknown,
  language: NativeLocale,
): Promise<NativeLocalizedQuestion> {
  const payload = record(payloadValue);
  const packageId = string(payload.packageId);
  const seed = string(payload.seed);
  const cpId = string(payload.canonicalProblemId || payload.selectedCpId || payload.cpId);
  const qlId = string(payload.questionLanguageId || record(payload.metadata).questionLanguageId || payload.qlId);
  if (!cpId || !qlId || payload.provenance === "CONTROLLED_NOVEL") {
    throw new Error("NATIVE_LOCALIZATION_SOURCE_IDENTITY_MISSING");
  }

  if (packageId === "PGK-001") {
    const { replayPgk001Question } = await import("./engines/knowledge-v1-pgk001-adapter-v1");
    return replayPgk001Question(payload, language);
  }

  // Statement & Inference, Statement & Arguments, Cause & Effect, Statement &
  // Conclusion and Statement & Assumption (exam-v2):
  // the question id fixes the whole question in every language.
  const itemId = string(payload.canonicalItemId);
  if (isVerbalExamV2ItemId(itemId)) return replayVerbalExamV2Question(itemId, cpId, language);

  // Replay the item the English renderer actually selected. These adapters
  // persist either its exact seed or its numeric generator identity.
  if (packageId === "DIR-001" || packageId === "OPS-001" || packageId === "CAE-001") {
    const numericSeed = payload.numericSeed;
    if (typeof numericSeed !== "number" || !Number.isInteger(numericSeed) || numericSeed < 0 || numericSeed > 0xffffffff) {
      throw new Error("NATIVE_LOCALIZATION_SOURCE_IDENTITY_MISSING");
    }
    if (packageId === "DIR-001") return replayDir001Question(cpId, qlId, numericSeed, language);
    if (packageId === "OPS-001") {
      return replayOps001Question(cpId, qlId, string(payload.generationSeed), numericSeed, language, payload.requestedExam);
    }
    const optionCount = Array.isArray(payload.options) ? payload.options.length : 0;
    return nativeSourceQuestion(replayCae001Question(cpId, qlId, numericSeed, language, optionCount));
  }
  if (packageId === "CAL-001" && cpId === qlId && string(payload.questionId)) {
    const questionId = string(payload.questionId);
    // exam-v2 ids ("CALX2:<type>:<level>:<options>:<seed>") fix the whole question in every language.
    if (isCal001ExamQuestionId(questionId)) {
      if (questionId.split(":")[1] !== qlId) throw new Error("CAL-001 native replay identity mismatch");
      return replayCal001ExamQuestion(questionId, language);
    }
    return replayCal001Question(qlId, questionId, language);
  }
  if (packageId === "TSD-AUDIT-REVIEW") {
    const { replayTsdAuditReviewQuestion } = await import("./quant-tsd-audit-review");
    return nativeSourceQuestion(replayTsdAuditReviewQuestion(string(payload.questionId), cpId, qlId, language, string(payload.explanation) || undefined));
  }
  if (packageId === "TSD-001") {
    const {replayTsd001Question}=await import("./quant-time-speed-distance");
    return nativeSourceQuestion(replayTsd001Question(payload, language));
  }
  if (packageId === "TSD-002") {
    const { replayTsd002Question } = await import("./quant-time-speed-distance");
    return nativeSourceQuestion(replayTsd002Question(payload, language));
  }
  if (!seed) throw new Error("NATIVE_LOCALIZATION_SOURCE_IDENTITY_MISSING");
  if (packageId === "NUM-001" || packageId === "NUM-002") {
    const { replayNumberSystemQuestion } = await import("./quant-number-system");
    const profile = string(payload.requestedExamProfile) || string(payload.deliveryExamProfile) || undefined;
    return nativeSourceQuestion(await replayNumberSystemQuestion(packageId, cpId, qlId, seed, language, profile));
  }
  if (packageId === "TRG-001") {
    const question = generateApprovedTrg001QuestionStudioQuestion(qlId, seed, language);
    if (question.cpId !== cpId) throw new Error("NATIVE_LOCALIZATION_REGENERATED_IDENTITY_DRIFT");
    return nativeSourceQuestion(question);
  }

  if (packageId === "SAP") {
    const sourceSeed = record(payload.traceability).sourceSeed ?? record(payload.semanticMetadata).sourceSeed;
    if (typeof sourceSeed !== "number") throw new Error("NATIVE_LOCALIZATION_SAP_SOURCE_SEED_MISSING");
    const english = replaySapQuestionStudioSource(cpId, qlId, seed, sourceSeed);
    const localized = presentSapPackage(language === "en" ? english : localizeSapQuestionPackage(english, language), english);
    return {
      stem: localized.stem.trim(),
      explanation: localized.explanation.lines.join("\n\n").trim(),
      options: asOptions(localized.options),
      correctIndex: localized.correctIndex,
    };
  }

  if (packageId === "AVG-001") {
    if (!/^AVG-CP-00[1-7]$/.test(cpId) || !/^AVG-QL-\d{3}$/.test(qlId)) {
      throw new Error("NATIVE_LOCALIZATION_AVERAGE_SELECTOR_INVALID");
    }
    const pkg = runAvg001QuestionStudioPipeline(cpId as Avg001QuestionStudioCpId, {
      questionLanguageId: qlId, seed, language,
    });
    if (!pkg.validation.valid || pkg.validation.checks.some(check => !check.passed)) {
      throw new Error("NATIVE_LOCALIZATION_AVERAGE_NOT_VALIDATED");
    }
    const preview = toQuestionStudioPreview(pkg, { seed }) as Record<string, unknown>;
    const localized = {
      stem: string(preview.text),
      explanation: string(preview.explanation),
      options: asOptions(preview.options),
      correctIndex: Number(preview.correctIndex),
    };
    if (language === "en") return localized;
    // Hindi/Punjabi releases can carry older distractors than the approved
    // English v2 (AVG-CP-005). When every option is a bare number/currency
    // value, numbers are language-independent: reuse the English options so
    // the three languages share one answer key and one distractor set.
    const english = runAvg001QuestionStudioPipeline(cpId as Avg001QuestionStudioCpId, {
      questionLanguageId: qlId, seed, language: "en",
    });
    const englishPreview = toQuestionStudioPreview(english, { seed }) as Record<string, unknown>;
    const englishOptions = asOptions(englishPreview.options);
    const englishCorrect = Number(englishPreview.correctIndex);
    if (englishOptions.length === localized.options.length && englishOptions.length > 0 &&
        englishOptions.every(option => !/\p{L}/u.test(option)) &&
        englishCorrect >= 0 && englishCorrect < englishOptions.length) {
      return { ...localized, options: englishOptions, correctIndex: englishCorrect };
    }
    return localized;
  }
  if (packageId === "INT-001") {
    const match = /^(INT-QL-\d{3})(?::(?:en|hi|pa))?$/i.exec(qlId);
    if (!/^INT-CP-\d{3}$/.test(cpId) || !match) {
      throw new Error("NATIVE_LOCALIZATION_INTEREST_SELECTOR_INVALID");
    }
    const pkg = await generateInt001ExistingLocalizedQuestion(match[1]!, seed, language);
    if (pkg.canonicalProblemId !== cpId || pkg.qlId !== match[1]) {
      throw new Error("NATIVE_LOCALIZATION_INTEREST_IDENTITY_MISMATCH");
    }
    return {
      stem: pkg.stem,
      explanation: pkg.explanationLines.join("\n"),
      options: [...pkg.options],
      correctIndex: pkg.correctIndex,
    };
  }
  // A saved Partnership seed already identifies one draw. Rebuilding a batch
  // would replay every earlier slot and could attach a different CP or seed.
  if (packageId === "PRT-001") {
    if (!/^PRT-CP-00[1-8]$/.test(cpId) || !/^PRT-QL-\d{3}$/.test(qlId)) {
      throw new Error("NATIVE_LOCALIZATION_PRT_SELECTOR_INVALID");
    }
    const pkg = runPrt001Pipeline(cpId as Parameters<typeof runPrt001Pipeline>[0], {
      legacy: !seed.endsWith(":prt2"),
      questionLanguageId: qlId, seed, language,
    });
    if (!pkg.validation.valid || pkg.canonicalProblemId !== cpId || pkg.questionLanguageId !== qlId || pkg.seed !== seed) {
      throw new Error("NATIVE_LOCALIZATION_REGENERATED_IDENTITY_DRIFT");
    }
    return nativeSourceQuestion(toQuestionStudioPreview(pkg, { seed }));
  }
  // MAL-001 persists a *per-question* seed from its standard batch adapter.
  // Calling the batch API here would append another :CP:index suffix and
  // silently regenerate a different question. Replay its released single-
  // question pipeline with the exact saved CP, QL, difficulty and seed.
  if (packageId === "MAL-001") {
    if (!MAL_001_SELECTABLE_CP_IDS.includes(cpId as Mal001SelectableCpId) ||
        !/^MAL-QL-\d{3}$/.test(qlId)) {
      throw new Error("NATIVE_LOCALIZATION_MAL_SELECTOR_INVALID");
    }
    const difficulty=string(payload.difficulty);
    if (difficulty && !["Easy","Medium","Hard"].includes(difficulty)) {
      throw new Error("NATIVE_LOCALIZATION_MAL_DIFFICULTY_INVALID");
    }
    const pkg=runMal001QuestionStudioPipeline(cpId as Mal001SelectableCpId, {
      seed, questionLanguageId:qlId, language,
      ...(difficulty ? {difficulty:difficulty as "Easy"|"Medium"|"Hard"} : {}),
    });
    const lines=Array.isArray(pkg.explanation?.lines) ? pkg.explanation.lines.map(line=>String(line ?? "")) :
      Array.isArray((pkg.explanation as {visibleLines?:string[]})?.visibleLines)
        ? [...((pkg.explanation as {visibleLines:string[]}).visibleLines),
          String((pkg.explanation as {answerLine?:string})?.answerLine ?? "")].filter(Boolean) : [];
    return {
      stem:string(pkg.stem),
      explanation:lines.join("\n\n"),
      options:[...pkg.options].map(option=>String(option).trim()),
      correctIndex:Number(pkg.correctIndex),
    };
  }
  // TMW-001 persists the final per-question seed ("<batch>:mixed:<n>"). The
  // generic batch path appends ":<CP>:0" again and regenerates a different
  // question, so every Hindi/Punjabi snapshot was dropped. Replay the released
  // single-question pipeline with the exact saved seed instead.
  if (packageId === "TMW-001") {
    const difficulty=string(payload.difficulty);
    const pkg:any=runTmw001QuestionStudioPipeline({
      seed, language:language as never,
      ...(difficulty ? {difficulty:difficulty as never} : {}),
    } as never);
    if (pkg.canonicalProblemId!==cpId || pkg.questionLanguageId!==qlId) {
      throw new Error("NATIVE_LOCALIZATION_REGENERATED_IDENTITY_DRIFT");
    }
    const lines:string[]=Array.isArray(pkg.explanation?.lines) ? pkg.explanation.lines.map((l:unknown)=>String(l ?? "")) : [];
    return {
      stem:string(pkg.stem),
      explanation:lines.join("\n\n"),
      options:[...pkg.options].map((o:unknown)=>String(o).trim()),
      correctIndex:Number(pkg.correctIndex),
    };
  }
  // Native chapter engines already accept a canonical CP, permanent QL and
  // deterministic seed through the central registry. Reuse that contract for
  // every registered chapter with an authored locale; never invent a fallback.
  const pkg=listQuestionStudioPackages().find(entry=>entry.packageId===packageId && entry.enabled);
  if (!pkg || !pkg.supportedLanguages.includes("en") || !pkg.supportedLanguages.includes(language)) {
    throw new Error("NATIVE_LOCALIZATION_UNSUPPORTED_LANGUAGE_OR_PACKAGE");
  }
  if (!pkg.cpIds.includes(cpId) && !(pkg.dynamicCandidateCpIds ?? []).includes(cpId)) {
    throw new Error("NATIVE_LOCALIZATION_CP_NOT_REGISTERED");
  }
  // Saved seeds are the final per-question seed "<batch>:<cp|ql|mixed>:<index>".
  // Engines append that suffix themselves, so replaying the saved seed as-is
  // builds a different question. Strip the suffix and re-run the batch up to
  // that index, then take the question at the index.
  const suffix=seed.match(/^(.*):([^:]+):(\d+)$/);
  const batchSeed=suffix?suffix[1]!:seed;
  const itemIndex=suffix?Math.min(Number(suffix[3]),999):0;
  const request: QuestionStudioGenerationRequest = {
    engineId:pkg.engineId, packageId, canonicalProblemId:cpId,
    questionLanguageId:qlId, seed:batchSeed, language, count:itemIndex+1,
    ...(string(payload.exam)?{exam:string(payload.exam)}:{}),
    ...(string(payload.runtimeMode)?{runtimeMode:string(payload.runtimeMode)}:{}),
    ...(string(payload.difficulty)?{difficulty:string(payload.difficulty)}:{}),
  };
  const result=await generateQuestionStudioQuestions(request);
  if (result.questions.length!==itemIndex+1) throw new Error("NATIVE_LOCALIZATION_NOT_SINGLE_QUESTION");
  const question=record(result.questions[itemIndex]);
  const generatedCp=string(question.canonicalProblemId||question.selectedCpId||question.cpId);
  const generatedQl=string(question.questionLanguageId||question.qlId);
  const generatedSeed=string(question.seed);
  if ((generatedCp && generatedCp!==cpId) ||
      (generatedQl && generatedQl!==qlId) ||
      (generatedSeed && generatedSeed!==seed)) {
    throw new Error("NATIVE_LOCALIZATION_REGENERATED_IDENTITY_DRIFT");
  }
  const explanation=nativeExplanationText(question.explanation);
  const options=Array.isArray(question.options)?question.options.map(value=>
    typeof value==="string"?value.trim():string(record(value).text)): [];
  const generatedIndex=Number(question.correctIndex??question.correct);
  if (!string(question.stem||question.text)||!explanation||
      options.length<2||options.some(option=>!option)||
      !Number.isInteger(generatedIndex)||generatedIndex<0||generatedIndex>=options.length) {
    throw new Error("NATIVE_LOCALIZATION_INCOMPLETE_GENERATED_CONTENT");
  }
  return {
    stem:string(question.stem||question.text),
    explanation,options,correctIndex:generatedIndex,
  };
}

/** Fail-closed comparison to a canonical approved version, including the
 * original option ordering and explanation, before offering a locale draft. */
export function assertNativeEnglishSourceParity(
  source: NativeLocalizedQuestion,
  regenerated: NativeLocalizedQuestion,
): void {
  if (source.stem !== regenerated.stem ||
      source.explanation !== regenerated.explanation ||
      JSON.stringify(source.options) !== JSON.stringify(regenerated.options) ||
      source.correctIndex !== regenerated.correctIndex) {
    throw new Error("NATIVE_LOCALIZATION_SOURCE_PARITY_FAILED");
  }
}

/** Locale variants must retain the canonical answer position and number of
 * options. Any engine reordering requires a separately audited mapping. */
export function assertNativeLocalizedAnswerParity(
  source: NativeLocalizedQuestion,
  localized: NativeLocalizedQuestion,
): void {
  if (!localized.stem || !localized.explanation ||
      localized.options.length !== source.options.length ||
      localized.options.some(option => !option) ||
      new Set(localized.options).size !== localized.options.length ||
      localized.correctIndex !== source.correctIndex ||
      localized.correctIndex < 0 ||
      localized.correctIndex >= localized.options.length) {
    throw new Error("NATIVE_LOCALIZATION_ANSWER_PARITY_FAILED");
  }
}
