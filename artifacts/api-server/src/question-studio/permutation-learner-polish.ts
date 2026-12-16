import {generatePncPractice} from "./pnc-practice";
import { reviewStem } from "../quant-v4/topics/Arithmetic/subtopics/PermutationAndCombination/PNC-001/foundation/pnc-stem-review";
import {variedReview} from "./pnc-varied-review";
import {advancedReview} from "./advanced-review";
import {wordReview} from "./word-review";
import {reviewCardPositions} from "../quant-v4/topics/Arithmetic/subtopics/PermutationAndCombination/PNC-002/foundation/card-positions-review";
// Learner-facing polish for the Permutation & Combination chapter plus the on-request exam-gap checkpoint PNC-CP-013.
// The hash-frozen review modules (quant-pnc-review.ts, PNC-001 localization-review.ts, ...) are NOT edited: this layer
// wraps their output, so the frozen content hashes and the REVIEW_ONLY lifecycle stay exactly as audited.
import {generatePncReviewBatch} from "./quant-pnc-review";
import {QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 as standardLifecycle} from "./standard-lifecycle";
import type {QuestionStudioGenerationRequest, QuestionStudioGenerationResult, QuestionStudioPackageDefinition, QuestionStudioGeneratedQuestion} from "./engine-types";
import {runPnc001Pipeline} from "../quant-v4/topics/Arithmetic/subtopics/PermutationAndCombination/PNC-001/foundation/pipeline";
import {buildPnc001NativeReview} from "../quant-v4/topics/Arithmetic/subtopics/PermutationAndCombination/PNC-001/foundation/localization-review";
import {countingReview, alignCountingStem} from "../quant-v4/topics/Arithmetic/subtopics/PermutationAndCombination/PNC-001/foundation/counting-review";
import {buildPnc001NativeSteps} from "../quant-v4/topics/Arithmetic/subtopics/PermutationAndCombination/PNC-001/foundation/native-steps-v1";
import {pncStemToLatex, pncPolishStem} from "../quant-v4/topics/Arithmetic/subtopics/PermutationAndCombination/PNC-001/foundation/stem-latex-v1";
import {polishPnc002Explanation} from "../quant-v4/topics/Arithmetic/subtopics/PermutationAndCombination/PNC-002/foundation/explanation-polish-v1";
import {generatePncCp013Question, pncCp013QuestionLanguageIds, pncCp013Spec, PNC_CP013_ID, PNC_CP013_PACKAGE_ID} from "../quant-v4/topics/Arithmetic/subtopics/PermutationAndCombination/exam-gap/pnc-cp013-exam-gap-v1";

const {questionBankAcceptanceMode: _mode, questionBankAcceptanceAuthority: _authority, ...lifecycle} = standardLifecycle;
type Lang = "en" | "hi" | "pa";

function hash(s: string): number { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

export function permutationExamGapPackages(): QuestionStudioPackageDefinition[] {
  return [{
    engineId: "quant-v4", packageId: PNC_CP013_PACKAGE_ID, topic: "Arithmetic", subtopic: "Permutation & Combination",
    label: "Permutation & Combination — exam-gap checkpoint (on request)", enabled: true, cpIds: [PNC_CP013_ID],
    supportedLanguages: ["en", "hi", "pa"], supportedDifficulties: ["Easy", "Medium", "Hard"], difficultyFilterSupported: true,
    runtimeMode: "PNC-EXAM-GAP-REVIEW", ...lifecycle, lifecycleStage: "REVIEW_ONLY",
    metadata: {qlCount: pncCp013QuestionLanguageIds().length, explicitRequestOnly: true, firstQuestionLanguageId: pncCp013QuestionLanguageIds()[0]},
  } as QuestionStudioPackageDefinition];
}

function examGapBatch(request: QuestionStudioGenerationRequest): QuestionStudioGenerationResult {
  const language = (request.language ?? "en") as Lang, count = request.count ?? 1, seed = String(request.seed ?? "PNC-EXAM-GAP");
  const band = String(request.difficulty ?? "mixed").toLowerCase().replace("moderate", "medium");
  if (!["en", "hi", "pa"].includes(language)) throw Error("Unsupported PNC exam-gap language");
  if (!Number.isInteger(count) || count < 1 || count > 50) throw Error("PNC exam-gap count must be 1..50");
  if (!["mixed", "easy", "medium", "hard"].includes(band)) throw Error("Unsupported PNC exam-gap difficulty");
  if (request.canonicalProblemId && request.canonicalProblemId !== PNC_CP013_ID) throw Error("PNC-003 only serves PNC-CP-013");
  const pool = pncCp013QuestionLanguageIds()
    .filter((ql) => (!request.questionLanguageId || request.questionLanguageId === ql) && (band === "mixed" || pncCp013Spec(ql)!.difficulty.toLowerCase() === band))
    .sort((a, b) => hash(`${seed}:${a}`) - hash(`${seed}:${b}`) || a.localeCompare(b));
  if (!pool.length) throw Error("No PNC exam-gap questions match these filters");
  const questions: QuestionStudioGeneratedQuestion[] = [], seen = new Set<string>();
  for (let attempt = 0; attempt < Math.max(100, count * 20) && questions.length < count; attempt++) {
    const ql = pool[attempt % pool.length];
    const q = generatePncCp013Question(ql, `${seed}:${attempt}`, language);
    const key = q.stem;
    if (seen.has(key)) continue;
    seen.add(key);
    questions.push({
      questionId: `${PNC_CP013_PACKAGE_ID}:${ql}:${hash(`${seed}:${attempt}`)}:${language}`, text: q.stem, stem: q.stem, options: [...q.options], correct: q.correctIndex, correctIndex: q.correctIndex,
      answer: q.answer, answerText: q.answer, explanation: q.explanation.join("\n\n"), difficulty: q.difficulty, difficultyLabel: q.difficulty, language,
      packageId: PNC_CP013_PACKAGE_ID, patternId: PNC_CP013_PACKAGE_ID, canonicalProblemId: PNC_CP013_ID, qlId: ql, questionLanguageId: ql, solveMode: q.solveMode,
      section: "Quant", topic: "Arithmetic", subtopic: "Permutation & Combination", generationBackend: "quant-v4", ...lifecycle, lifecycleStage: "REVIEW_ONLY", reviewOnly: true,
      questionStudioRegistrationStatus: "REGISTERED_REVIEW_ONLY", routeMounted: true, productionSelectorVisible: true, persistenceAllowed: false, publicReleaseAuthorized: false,
      metadata: {chapterAuditClosed: false, explicitRequestOnly: true, selfChecked: "BRUTE_FORCE_IN_TESTS"},
    } as unknown as QuestionStudioGeneratedQuestion);
  }
  if (questions.length !== count) throw Error(`PNC exam-gap could generate only ${questions.length} unique questions for these filters`);
  return {questions, generationContext: {engineId: "quant-v4", generationDomain: "quant-v4", packageId: PNC_CP013_PACKAGE_ID, seed, ...lifecycle, lifecycleStage: "REVIEW_ONLY", reviewOnly: true, publicReleaseAuthorized: false}} as unknown as QuestionStudioGenerationResult;
}

export function generatePermutationEngineBatch(request: QuestionStudioGenerationRequest): QuestionStudioGenerationResult | null {
  const packageId = String(request.packageId ?? request.patternId ?? "").toUpperCase();
  if (packageId === "PNC-004") return generatePncPractice(request);
  if (packageId === PNC_CP013_PACKAGE_ID) return examGapBatch(request);
  if (!["PNC-001", "PNC-002"].includes(packageId)) return null;
  const base = generatePncReviewBatch(request);
  if (!base) return null;
  const seed = String(request.seed ?? "PNC-REVIEW");
  const occurrences = new Map<string, number>();
  const questions = base.questions.map((q): QuestionStudioGeneratedQuestion => {
    const language = q.language as Lang;
    if (packageId === "PNC-002") {
      const key = String(q.questionLanguageId);
      const offset = occurrences.get(key) ?? 0;
      const varied = variedReview(Number(key.slice(-3)), language, hash(seed + key) + offset, Number(q.correctIndex), offset);
      if (varied) {
        occurrences.set(key, offset + 1);
        return {...q, ...varied};
      }
      const cards = reviewCardPositions(String(q.questionLanguageId), language, String(q.stem), String(q.answer));
      if (cards) return {...q, ...cards};
      const revised = advancedReview(Number(String(q.questionLanguageId).slice(-3)),language,String(q.stem),String(q.explanation),String(q.answer));
      if (revised) return {...q, ...revised};
      return {...q, explanation: polishPnc002Explanation(String(q.explanation), language, String(q.answer))};
    }
    const ql = String(q.questionLanguageId);
    const ordinal = occurrences.get(ql) ?? 0;
    const word = wordReview(Number(ql.slice(-3)), language, hash(seed + ql) + ordinal, Number(q.correctIndex));
    if (word) {
      occurrences.set(ql, ordinal + 1);
      return {...q, ...word};
    }
    let attempt = -1;
    for (let a = 0; a < Math.max(100, (request.count ?? 1) * 20); a++) if (String(q.questionId).includes(`:${ql}:${hash(`${seed}:${a}`)}:`)) { attempt = a; break; }
    if (attempt < 0) return q;
    const source = runPnc001Pipeline({questionLanguageId: ql, seed: `${seed}:${attempt}`} as never) as unknown as Parameters<typeof buildPnc001NativeReview>[0];
    const raw = language === "en" ? String(q.stem) : buildPnc001NativeReview(source, language).stem;
    const aligned = alignCountingStem(ql, language, pncPolishStem(raw, language));
    const v = source.parameters.values;
    const stem = reviewStem(Number(ql.slice(-3)), language, [Number(v.totalObjects), Number(v.selectedObjects), Number(v.roleCount)], language === "en" ? aligned : pncStemToLatex(aligned));
    if (source.canonicalProblemId === "PNC-CP-001") {
      const revised = countingReview(source, language, stem);
      if (revised) return {...q, ...revised};
    }
    const native = buildPnc001NativeSteps(source, language);
    return {...q, stem, text: stem, explanation: native ? native.join("\n\n") : q.explanation};
  });
  if(new Set(questions.map(q=>q.stem)).size !== questions.length) throw Error("The selected PNC pool has too few distinct questions for this batch.");
  return {...base, questions};
}
