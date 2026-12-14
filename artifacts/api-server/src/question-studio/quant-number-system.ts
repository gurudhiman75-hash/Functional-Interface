import { translateOption as translateDigitOption } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-001/NUM-CP-003/localization/runtime";
import { editNumberSystemQuestion } from "./quant-number-system-paper";
import { createHash } from "node:crypto";
import type { QuestionStudioGenerationRequest, QuestionStudioGenerationResult } from "./engine-types";
import { composeNumberSystemExplanation } from "./quant-number-system-explain";
import { generateNum001EngineBatch } from "./quant-number-system-num001";
import { NUMBER_SYSTEM_FINAL_CHECKPOINT_ALLOCATIONS as allocations, formatNumberSystemQlId } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/design/number-system-final-allocation-authority";
import { runNumCp002PermanentPipeline } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-001/NUM-CP-002/permanent/runtime";
import { runNumCp002LocalizedFinalPipeline } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-001/NUM-CP-002/localization/runtime-final";
import { runNumCp005PermanentPipeline } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-001/NUM-CP-005/permanent/runtime";
import { generateNumCp005LocalizedQuestion } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-001/NUM-CP-005/localization/runtime";
import { runNumCp006PermanentPipeline } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-001/NUM-CP-006/permanent/runtime";
import { generateNumCp006LocalizedQuestion } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-001/NUM-CP-006/localization/runtime";
import { runNumCp007PermanentPipeline } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-002/NUM-CP-007/permanent/runtime";
import { generateNumCp007LocalizedQuestion } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-002/NUM-CP-007/localization/runtime";
import { runNumCp003LocalizedFinalV2ForQl } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-001/NUM-CP-003/localization/runtime-final-v2";
import { runNumCp004LocalizedReviewFinalForQl } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-001/NUM-CP-004/localization/runtime-review-human-final";
import { generateNumCp008QuestionStudioBatch } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-002/NUM-CP-008/question-studio-integration";
import { generateNumCp009QuestionStudioBatch } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-002/NUM-CP-009/question-studio-integration";
import { generateNumCp010QuestionStudioBatch } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-002/NUM-CP-010/question-studio-integration";
import { generateNumCp011QuestionStudioBatch } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-002/NUM-CP-011/question-studio-integration";
import { generateNumCp012QuestionStudioBatch } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-002/NUM-CP-012/question-studio-integration";
import { generateNumCp013QuestionStudioBatch } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-002/NUM-CP-013/question-studio-integration";
import { generateNumCp015QuestionStudioBatch } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-002/NUM-CP-015/question-studio-integration";
import { generateNumCp014QuestionStudioBatch } from "../quant-v4/topics/Arithmetic/subtopics/NumberSystem/NUM-002/NUM-CP-014/question-studio-integration";

const locks = { lifecycleStage: "REVIEW_ONLY", reviewSurfaceRequired: true, manualApprovalRequired: true,
  questionBankStatus: "NOT_STORED", questionBankWritable: false, testEligibility: "INELIGIBLE",
  testEligible: false, mockTestEligible: false, publiclyPublishable: false,
  automaticStudentPublication: false, productionReleaseAuthorized: false } as const;
const qls = (entry: typeof allocations[number]) => Array.from({length: entry.permanentQlCount}, (_, i) => formatNumberSystemQlId(entry.firstQlNumber + i));
export function numberSystemEnginePackages() {
  return ["NUM-001", "NUM-002"].map(packageId => {
    const owned = allocations.filter(entry => entry.packageId === packageId);
    const permanentQlIds = owned.flatMap(qls);
    return { packageId, topic: "Arithmetic", subtopic: "Number System", label: `${packageId} · Number System · ${permanentQlIds.length} QLs`,
      enabled: true, cpIds: owned.map(entry => entry.cpId), canonicalProblems: owned.map(entry => ({id: entry.cpId, label: entry.title})),
      supportedLanguages: ["en", "hi", "pa"], supportedDifficulties: ["Easy", "Medium", "Hard"], difficultyFilterSupported: false,
      runtimeMode: "QUESTION_STUDIO_ACTIVE", supportedRuntimeModes: ["QUESTION_STUDIO_ACTIVE"], ...locks,
      metadata: { permanentQlIds, permanentQlCount: permanentQlIds.length, allocationAuthority: "NUMBER_SYSTEM_FINAL_CHECKPOINT_ALLOCATIONS",
        cpLanguagePolicy: Object.fromEntries(owned.map(entry => [entry.cpId, ["en", "hi", "pa"]])),
        controlledReviewCpIds: owned.filter(entry => ["NUM-CP-003", "NUM-CP-004"].includes(entry.cpId)).map(entry => entry.cpId),
        sourceStatusPreserved: true, sourceFacade: "number-system-final-allocation/direct-checkpoint-runtimes" } };
  });
}
function normalizeQuestion(source: any, packageId: string, cpId: string, language: string, seed: string) {
  const options = source.options.map((option: any) => typeof option === "string" ? option : option.value ?? option.text);
  const answer = source.canonicalAnswer ?? source.answer;
  if (options[source.correctIndex] !== answer || (source.verifierAnswer !== undefined && source.verifierAnswer !== answer && source.verifierAnswer !== source.localization?.canonicalAnswer)) throw new Error(`${source.permanentQlId}: answer binding drift`);
  const localizeOption = (text: string) => {
    const m = /^The claim is (correct|incorrect); the actual value is (.+)\.$/.exec(String(text));
    if (!m || language === "en") return text;
    const ok = m[1] === "correct";
    return language === "hi" ? `दावा ${ok ? "सही" : "गलत"} है; वास्तविक मान ${m[2]} है।` : `ਦਾਅਵਾ ${ok ? "ਸਹੀ" : "ਗਲਤ"} ਹੈ; ਅਸਲ ਮੁੱਲ ${m[2]} ਹੈ।`;
  };
  const shownOptions = options.map(localizeOption); const shownAnswer = localizeOption(answer);
  const explanation = source.explanation;
  const lines = [explanation.coreConcept ?? explanation.concept, explanation.strategy ?? explanation.givenDataAndStrategy,
    ...(explanation.solution ?? explanation.steps ?? explanation.stepByStep ?? []), explanation.examSpeedMethod,
    ...(Array.isArray(explanation.commonTraps) ? explanation.commonTraps : []), explanation.finalAnswer].filter(Boolean);
  const composed = composeNumberSystemExplanation({ qlId: String(source.permanentQlId), language: language as "en" | "hi" | "pa", answer: String(shownAnswer), state: source.hiddenState, stem: String(source.stem ?? "") });
  const deliveredLines = composed ? [composed.concept, ...composed.steps, composed.shortcut, composed.trap, composed.answerLine].filter(Boolean) as string[] : lines;
  const deliveredRich = composed ? { coreConcept: composed.concept, stepByStep: composed.steps, examSpeedMethod: composed.shortcut, commonTraps: composed.trap ? [composed.trap] : [], finalAnswer: composed.answerLine } : explanation;
  const reviewIdentity = createHash("sha256").update(JSON.stringify({sourceQuestionId: source.questionId, language, seed, policy: "NUMBER-SYSTEM-UNIFIED-REVIEW-V1"})).digest("hex").slice(0, 20);
  return { ...source, ...locks, questionId: `NUM-QS-${source.permanentQlId}-${language}-${reviewIdentity}`, canonicalQuestionId: source.questionId, packageId, canonicalProblemId: cpId, checkpointId: cpId,
    qlId: source.permanentQlId, questionLanguageId: source.permanentQlId,
    language, seed, sourceSeed: source.seed, topic: "Arithmetic", subtopic: "Number System", subject: "Quantitative Aptitude",
    text: source.stem, options: shownOptions, optionMetadata: source.options, correct: source.correctIndex, answer: shownAnswer,
    canonicalAnswer: shownAnswer, richExplanation: deliveredRich, explanation: deliveredLines.join("\n"),
    difficulty: String(source.difficulty).toLowerCase().replace(/^./, (s: string) => s.toUpperCase()),
    difficultyLabel: String(source.difficulty).toLowerCase().replace(/^./, (s: string) => s.toUpperCase()),
    sourceMathematicalState: source.hiddenState, sourceLifecycle: source.lifecycle, sourceVerifierAnswer: source.verifierAnswer, sourceReviewStatus: source.reviewStatus,
    runtimeMode: "QUESTION_STUDIO_ACTIVE", questionStudioDiscoverable: true,
    traceability: { ...source.traceability, sourceRuntimeLifecycle: source.lifecycle, sourceReviewStatus: source.reviewStatus } };
}

// Internal answer-class labels must never reach learners; show readable text in the learner's language.
const ENUM_LABELS: Record<string, [string, string, string]> = {
  NO_INTEGER_ROOT: ["No integer root", "कोई पूर्णांक मूल नहीं", "ਕੋਈ ਪੂਰਨ ਅੰਕ ਮੂਲ ਨਹੀਂ"],
  NO_SOLUTION: ["No solution", "कोई हल नहीं", "ਕੋਈ ਹੱਲ ਨਹੀਂ"],
  ONE_SOLUTION: ["Exactly one solution", "ठीक एक हल", "ਠੀਕ ਇੱਕ ਹੱਲ"],
  MULTIPLE_SOLUTIONS: ["More than one solution", "एक से अधिक हल", "ਇੱਕ ਤੋਂ ਵੱਧ ਹੱਲ"],
  INDETERMINATE: ["Cannot be determined", "निर्धारित नहीं किया जा सकता", "ਤੈਅ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ"],
  CANNOT_BE_DETERMINED: ["Cannot be determined", "निर्धारित नहीं किया जा सकता", "ਤੈਅ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ"],
  CANNOT_DETERMINE: ["Cannot be determined", "निर्धारित नहीं किया जा सकता", "ਤੈਅ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ"],
  ALL_VALUES: ["Every value in the range", "सीमा का प्रत्येक मान", "ਹੱਦ ਦਾ ਹਰ ਮੁੱਲ"],
  PRIME: ["Prime", "अभाज्य", "ਅਭਾਜ"],
  COMPOSITE: ["Composite", "संयोज्य", "ਸੰਯੁਕਤ"],
  NEITHER: ["Neither prime nor composite", "न अभाज्य, न संयोज्य", "ਨਾ ਅਭਾਜ, ਨਾ ਸੰਯੁਕਤ"],
  UNIT: ["Unit", "इकाई", "ਇਕਾਈ"],
  EQUAL: ["Equal", "बराबर", "ਬਰਾਬਰ"],
};
export function humanizeNumberSystemLabels(text: unknown, language: string): any {
  if (typeof text !== "string") return text;
  const idx = language === "hi" ? 1 : language === "pa" ? 2 : 0;
  return text.replace(/\bin decimal\b/g, idx === 1 ? "दशमलव में" : idx === 2 ? "ਦਸ਼ਮਲਵ ਵਿੱਚ" : "in decimal").replace(/\b(NO_INTEGER_ROOT|NO_SOLUTION|ONE_SOLUTION|MULTIPLE_SOLUTIONS|INDETERMINATE|CANNOT_BE_DETERMINED|CANNOT_DETERMINE|ALL_VALUES|PRIME|COMPOSITE|NEITHER|UNIT|EQUAL)\b/g, (m) => ENUM_LABELS[m]![idx]);
}
/** Delivery-layer finish for questions that arrive straight from a checkpoint provider. */
function finalizeDelivered(question: Record<string, any>, language: string) {
  const composed = composeNumberSystemExplanation({ qlId: String(question.qlId), language: language as "en" | "hi" | "pa", answer: String(question.answer), state: question.sourceMathematicalState, stem: String(question.stem ?? question.text ?? "") });
  const h = (v: unknown) => humanizeNumberSystemLabels(v, language);
  const out: Record<string, any> = { ...question, text: h(question.text), stem: h(question.stem), answer: h(question.answer), canonicalAnswer: h(question.canonicalAnswer ?? question.answer), options: Array.isArray(question.options) ? question.options.map(h) : question.options };
  if (composed) {
    const lines = [composed.concept, ...composed.steps, composed.shortcut, composed.trap, h(composed.answerLine)].filter(Boolean) as string[];
    out.explanation = lines.join("\n");
    out.richExplanation = { coreConcept: composed.concept, stepByStep: composed.steps, examSpeedMethod: composed.shortcut, commonTraps: composed.trap ? [composed.trap] : [], finalAnswer: h(composed.answerLine) };
  }
  return out;
}
export async function generateNumberSystemEngineBatch(request: QuestionStudioGenerationRequest): Promise<QuestionStudioGenerationResult | null> {
  return generateBatch(request);
}

// The unified draw has its own index and optional retry. Some checkpoint
// providers then append an inner, single-item batch suffix. Remove only that
// suffix and replay the chosen draw, without running selection or retries.
export async function replayNumberSystemQuestion(
  packageId: string, cp: string, ql: string, saved: string,
  language: "en" | "hi" | "pa", examProfile?: string,
) {
  const n = Number(cp.slice(-3));
  const suffix = n === 1 ? ":" + cp + ":" + ql + ":0"
    : n === 3 || n === 4 ? ":" + cp + ":0" : n >= 8 ? ":" + ql + ":0" : "";
  if (!saved.endsWith(suffix)) throw new Error("NUM_REPLAY_SUFFIX_MISMATCH");
  const drawSeed = saved.slice(0, saved.length - suffix.length);
  if (!/:\d+(?::retry:[1-9])?$/.test(drawSeed)) throw new Error("NUM_REPLAY_INVALID_DRAW");
  const batch = await generateBatch({
    packageId, canonicalProblemId: cp, questionLanguageId: ql,
    language, count: 1, seed: drawSeed, examProfile,
  }, drawSeed);
  const question = batch?.questions[0];
  if (!question || question.packageId !== packageId || question.canonicalProblemId !== cp ||
      question.questionLanguageId !== ql || (language === "en" && question.seed !== saved)) {
    throw new Error("NUM_REPLAY_IDENTITY_DRIFT");
  }
  return question;
}

async function generateBatch(request: QuestionStudioGenerationRequest, replaySeed?: string): Promise<QuestionStudioGenerationResult | null> {
  const matches = /^NUM-/i.test(request.packageId ?? "") || /^NUM-/i.test(request.canonicalProblemId ?? "") || /^NUM-/i.test(request.questionLanguageId ?? "")
    || /^num[ -]/i.test(request.patternId ?? "") || /^(number system|numbers|number theory)$/i.test(request.subtopic ?? request.topic ?? "");
  if (!matches) return null;
  try {
    const count = request.count ?? 5;
    if (!Number.isInteger(count) || count < 1 || count > 50) throw new Error("Question count must be an integer between 1 and 50");
    if (request.runtimeMode && request.runtimeMode !== "QUESTION_STUDIO_ACTIVE") throw new Error("Unsupported Number System runtime mode");
    const language = request.language ?? "en";
    if (!["en", "hi", "pa"].includes(language)) throw new Error("Unsupported Number System language");
    if (request.difficulty && request.difficulty !== "Mixed") throw new Error("Number System chapter does not support a chapter-wide difficulty filter");
    if (request.patternId && !/^NUM-(?:QL|CP)-\d{3}$/i.test(request.patternId) && !/^NUM-00[12]$/i.test(request.patternId)) throw new Error("Unsupported Number System pattern selector");
    const explicitQl = request.questionLanguageId?.toUpperCase() ?? (/^NUM-QL-/i.test(request.patternId ?? "") ? request.patternId!.toUpperCase() : undefined);
    const explicitCp = request.canonicalProblemId?.toUpperCase() ?? (/^NUM-CP-/i.test(request.patternId ?? "") ? request.patternId!.toUpperCase() : undefined);
    const owner = explicitQl ? allocations.find(entry => qls(entry).includes(explicitQl as any)) : undefined;
    if (explicitQl && !owner) throw new Error(`Unknown Number System QL ${explicitQl}`);
    if (explicitCp && !allocations.some(entry => entry.cpId === explicitCp)) throw new Error(`Unknown Number System CP ${explicitCp}`);
    if (owner && explicitCp && owner.cpId !== explicitCp) throw new Error("Number System CP/QL ownership mismatch");
    const packageId = request.packageId?.toUpperCase() ?? (/^NUM-00[12]$/i.test(request.patternId ?? "") ? request.patternId!.toUpperCase() : undefined) ?? owner?.packageId ?? allocations.find(entry => entry.cpId === explicitCp)?.packageId ?? "NUM-001";
    if (!["NUM-001", "NUM-002"].includes(packageId)) throw new Error(`Unknown Number System package ${packageId}`);
    const selected = allocations.filter(entry => entry.packageId === packageId && (!explicitCp || entry.cpId === explicitCp));
    if (owner && owner.packageId !== packageId || !selected.length) throw new Error("Number System package/CP/QL ownership mismatch");
    const batchSeed = request.seed ?? "number-system-unified-review-v1";
    // Direct package requests also visit every CP before repeating one. Rotate
    // the starting QL so profiled single-CP requests do not always get QL #1.
    const offset = (id: string, size: number) =>
      createHash("sha256").update(batchSeed + ":" + id).digest().readUInt32BE(0) % size;
    const start = offset(packageId, selected.length);
    const questions: Record<string, any>[] = [];
    // Spread neighbouring skills out while visiting every QL once per cycle.
    const decks = new Map(selected.map(entry => {
      const cp = entry.cpId;
      const deck = Array.from({length: entry.permanentQlCount}, (_, i) => formatNumberSystemQlId(entry.firstQlNumber + i));
      for (let i = deck.length - 1; i > 0; i--) {
        const j = offset(cp + ":" + i, i + 1);
        [deck[i], deck[j]] = [deck[j]!, deck[i]!];
      }
      return [cp, deck] as const;
    }));
    const visits = new Map<string, number>();
    for (let index = 0; index < count; index++) {
      const entry = owner ?? selected[(start + index) % selected.length]!;
      const cp = entry.cpId;
      const deck = decks.get(cp)!;
      const qlId = explicitQl ?? deck[Math.floor(index / selected.length) % deck.length]!;
      const cpNumber = Number(cp.slice(-3));
      const draw = async (seed: string): Promise<Record<string, any>> => {
        const numericSeed = createHash("sha256").update(seed).digest().readUInt32BE(0) % 240 + 1;
        const input = {questionLanguageId: qlId, seed: numericSeed, locale: language === "hi" ? "hi-IN" : "pa-IN"} as any;
        if (cpNumber === 1 || language === "en" && [3,4].includes(cpNumber)) {
          const result = await generateNum001EngineBatch({...request, packageId: "NUM-001", canonicalProblemId: cp, questionLanguageId: qlId, seed, count: 1, difficulty: undefined});
          return finalizeDelivered({...result!.questions[0], sourceMathematicalState: (result!.questionPackages as any[])[0].hiddenState, qlId, permanentQlId: qlId, questionLanguageId: qlId, canonicalProblemId: cp, checkpointId: cp, stem: result!.questions[0].stem ?? result!.questions[0].text}, language);
        } else if (cpNumber >= 8) {
          const provider = checkpointProviders[cpNumber]!;
          const result = await provider({...request, packageId: "NUM-002", canonicalProblemId: cp, questionLanguageId: qlId, seed, count: 1, difficulty: undefined});
          return finalizeDelivered({...result.questions[0], sourceMathematicalState: result.questions[0].proceduralLogic ?? result.questionPackages[0].hiddenState, qlId, permanentQlId: qlId, questionLanguageId: qlId, canonicalProblemId: cp, checkpointId: cp, stem: result.questions[0].stem ?? result.questions[0].text}, language);
        } else {
          let source: any;
          if (cpNumber === 2) source = language === "en" ? runNumCp002PermanentPipeline(input) : runNumCp002LocalizedFinalPipeline(input);
          if (cpNumber === 3 || cpNumber === 4) {
            // Native review must use the exact source state selected by approved English delivery.
            const english = await generateNum001EngineBatch({...request, packageId: "NUM-001", canonicalProblemId: cp,
              questionLanguageId: qlId, language: "en", seed, count: 1, difficulty: undefined});
            const authority = (english!.questionPackages as any[])[0];
            source = cpNumber === 3
              ? runNumCp003LocalizedFinalV2ForQl(qlId as any, authority.seed, language as any)
              : runNumCp004LocalizedReviewFinalForQl(qlId as any, authority.seed, language as any);
            if (qlId === "NUM-QL-016") {
              // The source has five sufficiency labels. A four-option exam drops one
              // distractor. Use the same labels and positions in every language.
              const base = english!.questions[0]!;
              const options = (base.options as string[]).map(value => translateDigitOption(value, language as "hi" | "pa"));
              if (options[Number(base.correctIndex)] !== source.canonicalAnswer) throw new Error("NUM-QL-016 answer drift");
              source = { ...source, options, correctIndex: base.correctIndex };
            }
          }
          if (cpNumber === 5) source = language === "en" ? runNumCp005PermanentPipeline(input) : generateNumCp005LocalizedQuestion(input);
          if (cpNumber === 6) source = language === "en" ? runNumCp006PermanentPipeline(input) : generateNumCp006LocalizedQuestion(input);
          if (cpNumber === 7) source = language === "en" ? runNumCp007PermanentPipeline(input) : generateNumCp007LocalizedQuestion(input);
          return normalizeQuestion(source, packageId, cp, language, seed);
        }
      };
      if (replaySeed !== undefined) {
        questions.push(await draw(replaySeed));
        continue;
      }
      // Use the mathematical state, since different wording or shuffled choices
      // can conceal a repeat. Bound retries for small or fixed problem pools.
      let chosen: Record<string, any> | undefined;
      let key = "";
      let leastSeen = Infinity;
      for (let attempt = 0; attempt < 10; attempt++) {
        const seed = batchSeed + ":" + index + (attempt ? ":retry:" + attempt : "");
        const candidate = await draw(seed);
        const stateKey = qlId + ":" + JSON.stringify(candidate.sourceMathematicalState,
          (_, value) => typeof value === "bigint" ? String(value) : value);
        const seen = visits.get(stateKey) ?? 0;
        if (seen < leastSeen) {
          chosen = candidate;
          key = stateKey;
          leastSeen = seen;
          if (!seen) break;
        }
      }
      visits.set(key, leastSeen + 1);
      questions.push(chosen!);
    }
    return {questions: questions.map(q => editNumberSystemQuestion(q, language as "en" | "hi" | "pa")), generationContext: {engineId: "quant-v4", packageId, count, language, seed: batchSeed, difficultyFilterApplied: false, ...locks}};
  } catch (error) { throw Object.assign(error instanceof Error ? error : new Error(String(error)), {statusCode: 400, code: "NUMBER_SYSTEM_REQUEST_INVALID"}); }
}

const checkpointProviders: Record<number, (request: any) => Promise<any>> = {
  8: generateNumCp008QuestionStudioBatch,
  9: generateNumCp009QuestionStudioBatch,
  10: generateNumCp010QuestionStudioBatch,
  11: generateNumCp011QuestionStudioBatch,
  12: generateNumCp012QuestionStudioBatch,
  13: generateNumCp013QuestionStudioBatch,
  14: generateNumCp014QuestionStudioBatch,
  15: generateNumCp015QuestionStudioBatch as any,
};
