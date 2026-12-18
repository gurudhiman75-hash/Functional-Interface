import { studentSteps } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/student-steps";
import {reviewTsd} from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/editorial";
import {application,applicationOwners} from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/exam-applications";
import { previewTsdCp010StudioCandidate } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp010/question-studio-candidate-adapter-exam-real";
import { previewTsdCp011StudioCandidate } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp011/question-studio-candidate";
import { previewTsdCp012StudioCandidate } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp012/question-studio-candidate";
import {
  TSD_001_QUESTION_STUDIO_CP_IDS,
  replayTsdCoreRows,
  TSD_001_QUESTION_STUDIO_LANGUAGES,
  generateTsd001QuestionStudioBatch,
} from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-001/question-studio-adapter";
import {
  TSD_CP007_QUESTION_STUDIO_COMPATIBLE_COMBINATIONS_PER_LOCALE,
  previewTsdCp007QuestionStudioReview,
} from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp007/question-studio-review-adapter";
import {
  TSD_CP008_QUESTION_STUDIO_COMPATIBLE_COMBINATIONS_PER_LOCALE,
  previewTsdCp008QuestionStudioReview,
} from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp008/question-studio-review-adapter";
import {
  TSD_CP009_QUESTION_STUDIO_COMPATIBLE_COMBINATIONS_PER_LOCALE,
  TSD_CP009_QUESTION_STUDIO_DETERMINISTIC_REVIEW_COMBINATIONS,
  previewTsdCp009QuestionStudioReview,
} from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp009/question-studio-review-adapter";
import { tsd002WorkedExplanation } from "./tsd-002-worked-explanations";
import { tsd002LateWorkedExplanation } from "./tsd-002-late-worked-explanations";
import { tsdCp010WorkedLines } from "./tsd-cp010-worked-explanations";
import { tsdCp012WorkedLines } from "./tsd-cp012-worked-explanations";
import { buildTsdStepExplanation } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-001/tsd-step-explanations";
import { polishTsdExplanationLines } from "./tsd-explanation-polish";
import { TSD_CANONICAL_LIFECYCLE } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/canonical-lifecycle";
import {
  QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1,
} from "./standard-lifecycle";
import type {
  QuestionStudioDifficulty,
  QuestionStudioGeneratedQuestion,
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioLanguage,
  QuestionStudioPackageDefinition,
} from "./engine-types";

const TSD_002_REGISTERED_CP_IDS = [
  "TSD-CP-007",
  "TSD-CP-008",
  "TSD-CP-009",
  "TSD-CP-010",
  "TSD-CP-011",
  "TSD-CP-012",
] as const;

const TSD_STUDIO_LOCKED_CP_IDS: readonly string[] = [];

type Tsd002RegisteredCpId = (typeof TSD_002_REGISTERED_CP_IDS)[number];

function normalizeSelector(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function normalizeLanguage(value: unknown): QuestionStudioLanguage {
  const language = String(value ?? "en").trim().toLowerCase();
  if (language === "en" || language === "hi" || language === "pa") return language;
  throw new Error(`TSD Question Studio does not support language '${language}'.`);
}

function normalizeDifficulty(value: unknown): QuestionStudioDifficulty | undefined {
  const text = String(value ?? "").trim().toLowerCase();
  if (!text || text === "mixed") return undefined;
  if (text === "easy") return "Easy";
  if (text === "medium" || text === "moderate") return "Medium";
  if (text === "hard") return "Hard";
  return undefined;
}

function legacyDifficulty(value: unknown): "EASY" | "MEDIUM" | undefined {
  const difficulty = normalizeDifficulty(value);
  if (!difficulty) return undefined;
  if (difficulty === "Hard") {
    throw new Error("TSD-002 CP007-CP012 review surfaces support Easy and Medium only.");
  }
  return difficulty.toUpperCase() as "EASY" | "MEDIUM";
}

function inferCheckpointFromQl(value: unknown): string | undefined {
  const match = String(value ?? "").trim().toUpperCase().match(/^TSD-QL-(\d{3})$/u);
  if (!match) return undefined;
  const ordinal = Number(match[1]);
  if(ordinal===143)return "TSD-CP-003";
  if(applicationOwners[match[0]])return applicationOwners[match[0]];
  if ([8, 23, 24, 26, 27, 29, 34, 36].includes(ordinal) || (ordinal >= 38 && ordinal <= 47)) return "TSD-CP-003";
  if (ordinal >= 1 && ordinal <= 23) return "TSD-CP-001";
  if (ordinal >= 24 && ordinal <= 37) return "TSD-CP-002";
  if (ordinal >= 48 && ordinal <= 57) return "TSD-CP-004";
  if (ordinal >= 58 && ordinal <= 70) return "TSD-CP-005";
  if (ordinal >= 71 && ordinal <= 83) return "TSD-CP-006";
  if (ordinal >= 84 && ordinal <= 94) return "TSD-CP-007";
  if (ordinal >= 95 && ordinal <= 103) return "TSD-CP-008";
  if (ordinal >= 104 && ordinal <= 114) return "TSD-CP-009";
  if (ordinal >= 115 && ordinal <= 124) return "TSD-CP-010";
  if (ordinal >= 125 && ordinal <= 131) return "TSD-CP-011";
  if (ordinal >= 132 && ordinal <= 142) return "TSD-CP-012";
  return undefined;
}

function requestedCheckpoint(request: QuestionStudioGenerationRequest): string | undefined {
  const explicit = String(request.canonicalProblemId ?? "").trim().toUpperCase();
  const inferred = inferCheckpointFromQl(request.questionLanguageId);
  if (explicit && inferred && explicit !== inferred) {
    throw new Error(
      `${String(request.questionLanguageId)} is owned by ${inferred}, not ${explicit}.`,
    );
  }
  return explicit || inferred;
}

export function isTsdEngineRequest(request: QuestionStudioGenerationRequest): boolean {
  const packageId = normalizeSelector(request.packageId);
  if (packageId) return packageId === "tsd 001" || packageId === "tsd 002";

  const checkpoint = String(request.canonicalProblemId ?? "").trim().toUpperCase();
  if (/^TSD-CP-\d{3}$/u.test(checkpoint)) return true;
  if (inferCheckpointFromQl(request.questionLanguageId)) return true;

  const topic = normalizeSelector(request.topic);
  const subtopic = normalizeSelector(request.subtopic);
  const selectors = new Set([
    "time speed distance",
    "time speed and distance",
    "time speed distance tsd",
    "tsd",
  ]);
  return selectors.has(topic) || (topic === "arithmetic" && selectors.has(subtopic));
}

function lifecycleFields() {
  const lifecycle = QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1;
  return {
    lifecycleId: lifecycle.lifecycleId,
    lifecycleStage: lifecycle.stage,
    reviewSurfaceRequired: lifecycle.reviewSurfaceRequired,
    manualApprovalRequired: lifecycle.manualApprovalRequired,
    questionBankStatus: lifecycle.questionBankStatus,
    questionBankWritable: lifecycle.questionBankWritable,
    testEligibility: lifecycle.testEligibility,
    testEligible: lifecycle.testEligible,
    mockTestEligible: lifecycle.mockTestEligible,
    publiclyPublishable: lifecycle.publiclyPublishable,
    automaticStudentPublication: lifecycle.automaticStudentPublication,
    productionReleaseAuthorized: lifecycle.productionReleaseAuthorized,
  } as const;
}

export function tsd001EnginePackage(): QuestionStudioPackageDefinition {
  return {
    engineId: "quant-v4",
    packageId: "TSD-001",
    subject: "Quantitative Aptitude",
    topic: "Arithmetic",
    subtopic: "Time, Speed & Distance",
    label: "Time, Speed & Distance · Core review",
    enabled: true,
    cpIds: [...TSD_001_QUESTION_STUDIO_CP_IDS],
    supportedLanguages: [...TSD_001_QUESTION_STUDIO_LANGUAGES],
    supportedDifficulties: ["Easy", "Medium", "Hard"],
    runtimeMode: "QUESTION_STUDIO_REVIEW_ACTIVE",
    supportedRuntimeModes: ["QUESTION_STUDIO_REVIEW_ACTIVE"],
    ...lifecycleFields(),
    metadata: {
      canonicalLifecycle: "FROZEN",
      studioCheckpointIds: [...TSD_001_QUESTION_STUDIO_CP_IDS],
      frozenButNotStudioCheckpointIds: [],
      permanentQlRange: "TSD-QL-001..TSD-QL-083, TSD-QL-143..TSD-QL-148",
      sourceAuthority: "TSD-001 CP001-CP006 multilingual review and exam applications",
    },
  };
}

export function tsd002EnginePackage(): QuestionStudioPackageDefinition {
  return {
    engineId: "quant-v4",
    packageId: "TSD-002",
    subject: "Quantitative Aptitude",
    topic: "Arithmetic",
    subtopic: "Time, Speed & Distance",
    label: "Time, Speed & Distance · Applied motion review",
    enabled: true,
    cpIds: [...TSD_002_REGISTERED_CP_IDS],
    supportedLanguages: ["en", "hi", "pa"],
    supportedDifficulties: ["Easy", "Medium"],
    difficultyFilterSupported: true,
    runtimeMode: "TSD-002-FROZEN-REGISTERED-REVIEW",
    supportedRuntimeModes: ["TSD-002-FROZEN-REGISTERED-REVIEW"],
    ...lifecycleFields(),
    metadata: {
      canonicalLifecycle: "FROZEN",
      studioCheckpointIds: [...TSD_002_REGISTERED_CP_IDS],
      frozenStudioLockedCheckpointIds: [...TSD_STUDIO_LOCKED_CP_IDS],
      cp007CompatibleCombinationsPerLocale:
        TSD_CP007_QUESTION_STUDIO_COMPATIBLE_COMBINATIONS_PER_LOCALE,
      reviewExtensions: ["TSD-QL-149"],
      cp008CompatibleCombinationsPerLocale:
        TSD_CP008_QUESTION_STUDIO_COMPATIBLE_COMBINATIONS_PER_LOCALE,
      cp009CompatibleCombinationsPerLocale:
        TSD_CP009_QUESTION_STUDIO_COMPATIBLE_COMBINATIONS_PER_LOCALE,
      cp009DeterministicMultilingualCombinations:
        TSD_CP009_QUESTION_STUDIO_DETERMINISTIC_REVIEW_COMBINATIONS,
      sourceAuthority: "TSD-002 CP007-CP009 frozen authorities and explicitly integrated CP010-CP012 review candidates",
      integrationAuthority: "USER_REQUEST_FINISH_REMAINING_WORK_20261010",
      candidateCheckpointIds: ["TSD-CP-010", "TSD-CP-011", "TSD-CP-012"],
    },
  };
}

function flattenExplanation(value: unknown): string {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  const record = value as Record<string, unknown>;
  const parts: string[] = [];
  for (const key of ["whatAsked", "method", "formula"]) {
    if (typeof record[key] === "string" && String(record[key]).trim()) {
      parts.push(String(record[key]).trim());
    }
  }
  for (const key of ["givens", "steps", "solution"]) {
    if (Array.isArray(record[key])) {
      parts.push(...(record[key] as unknown[]).map(String).map((item) => item.trim()).filter(Boolean));
    }
  }
  for (const key of ["shortcut", "conclusion", "finalAnswer"]) {
    const item = record[key];
    if (typeof item === "string" && item.trim()) parts.push(item.trim());
    else if (item && typeof item === "object") {
      const nested = item as Record<string, unknown>;
      if (Array.isArray(nested.steps)) {
        parts.push(...nested.steps.map(String).map((line) => line.trim()).filter(Boolean));
      }
    }
  }
  return parts.join("\n\n");
}

function transportSafe(value: unknown): unknown {
  if (typeof value === "bigint") return String(value);
  if (Array.isArray(value)) return value.map(transportSafe);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, transportSafe(item)]));
  return value;
}

function withReviewLifecycle(
  source: Readonly<Record<string, unknown>>,
  checkpointId: string,
  packageId: "TSD-001" | "TSD-002",
  previousEdition = false,
): QuestionStudioGeneratedQuestion {
  const options = Array.isArray(source.options) ? [...source.options] : [];
  const correctIndex = Number(source.correctIndex ?? source.correct ?? -1);
  const answer = source.answer ?? (correctIndex >= 0 ? options[correctIndex] : undefined);
  const qlId = String(source.qlId ?? source.questionLanguageId ?? "").trim();
  const language = normalizeLanguage(source.language);
  const difficulty = normalizeDifficulty(source.difficultyBand ?? source.difficulty) ?? "Medium";
  const stepLines = buildTsdStepExplanation(
    String(source.taskKind ?? ""),
    source.proceduralLogic ?? source.logic,
    language,
    String(answer ?? ""),
  );
  const workedLines = stepLines ?? tsd002WorkedExplanation({
    checkpointId,
    qlId,
    language,
    answer: String(answer ?? ""),
    stem: String(source.stem ?? source.text ?? ""),
    flatExplanation: flattenExplanation(source.explanation),
    parameters: source.parameters as Record<string, unknown> | undefined,
    familyId: typeof source.familyId === "string" ? source.familyId : undefined,
  }) ?? (checkpointId === "TSD-CP-010" ? tsdCp010WorkedLines({
    language,
    input: source.input,
    answer: String(answer ?? ""),
    flatExplanation: flattenExplanation(source.explanation),
  }) : null) ?? (checkpointId === "TSD-CP-012" ? tsdCp012WorkedLines({
    language,
    input: source.input,
    answer: String(answer ?? ""),
    flatExplanation: flattenExplanation(source.explanation),
  }) : null) ?? tsd002LateWorkedExplanation({
    language,
    input: source.input,
    answer: String(answer ?? ""),
    flatExplanation: flattenExplanation(source.explanation),
  });
  const reviewed=reviewTsd(Number(qlId.slice(-3)),language,String(source.stem??source.text??""),[...(workedLines??flattenExplanation(source.explanation).split(/\n\n/u))],source.input??source.proceduralLogic);
  const priorLines = polishTsdExplanationLines(
    reviewed.lines,
    language,
    String(answer ?? ""),
  );
  const polishedLines = previousEdition ? priorLines : studentSteps(
    Number(qlId.slice(-3)), language, priorLines,
    source.proceduralLogic ?? source.logic ?? source.input ?? source.parameters, String(answer ?? ""),
  );
  const explanation = polishedLines.join("\n\n");
  const rawPackageExplanation = source.packageExplanation
    ?? (source.explanation && typeof source.explanation === "object" ? source.explanation : undefined);
  const packageExplanation = rawPackageExplanation && typeof rawPackageExplanation === "object"
    && Array.isArray((rawPackageExplanation as { lines?: unknown }).lines)
    ? { ...(rawPackageExplanation as Record<string, unknown>), lines: polishedLines }
    : rawPackageExplanation;
  const validationSource =
    source.validation && typeof source.validation === "object"
      ? source.validation as Record<string, unknown>
      : {};

  return {
    ...(transportSafe(source) as Readonly<Record<string, unknown>>),
    explanationSource: workedLines ? "WORKED_STEPS" : "FROZEN_TEXT",
    questionStudioRegistrationStatus: "REGISTERED_REVIEW_ONLY",
    routeMounted: true,
    productionSelectorVisible: true,
    persistenceAllowed: false,
    text: reviewed.stem,
    stem: reviewed.stem,
    options,
    correct: correctIndex,
    correctIndex,
    answer,
    canonicalAnswer: source.canonicalAnswer ?? {
      kind: "symbolic",
      value: answer,
      display: answer,
      rendered: answer,
      rounding: "exact",
    },
    explanation,
    packageExplanation,
    difficulty,
    difficultyLabel: difficulty,
    patternId: packageId,
    packageId,
    section: "Quant",
    topic: "Arithmetic",
    subtopic: "Time, Speed & Distance",
    generationBackend: "quant-v4",
    canonicalProblemId: checkpointId,
    qlId: qlId || undefined,
    questionLanguageId: qlId || String(source.questionLanguageId ?? "") || undefined,
    language,
    validation: {
      ...(transportSafe(validationSource) as Record<string, unknown>),
      valid: validationSource.valid !== false,
    },
    ...lifecycleFields(),
    reviewOnly: true,
    publicReleaseAuthorized: false,
    metadata: {
      ...(source.metadata && typeof source.metadata === "object"
        ? transportSafe(source.metadata) as Record<string, unknown>
        : {}),
      packageId,
      canonicalProblemId: checkpointId,
      qlId: qlId || undefined,
      lifecycleStage: "REVIEW_ONLY",
      questionBankStatus: "NOT_STORED",
      testEligibility: "INELIGIBLE",
      publiclyPublishable: false,
    },
  };
}

function enrichResult(
  source: Readonly<Record<string, unknown>>,
  packageId: "TSD-001" | "TSD-002",
  fallbackCheckpoint: string,
): QuestionStudioGenerationResult {
  const rawQuestions = Array.isArray(source.questions)
    ? source.questions as Readonly<Record<string, unknown>>[]
    : [];
  const questions = rawQuestions.map((question) => withReviewLifecycle(
    question,
    String(question.canonicalProblemId ?? fallbackCheckpoint),
    packageId,
  ));
  return {
    ...source,
    generationContext: {
      ...(source.generationContext && typeof source.generationContext === "object"
        ? source.generationContext as Record<string, unknown>
        : {}),
      engineId: "quant-v4",
      generationDomain: "quant-v4",
      packageId,
      ...lifecycleFields(),
      reviewOnly: true,
      publicReleaseAuthorized: false,
    },
    questions,
  };
}

function previewTsd002Checkpoint(
  checkpointId: Tsd002RegisteredCpId,
  request: QuestionStudioGenerationRequest,
  seed: string,
): Readonly<Record<string, unknown>> {
  const language = normalizeLanguage(request.language);
  const difficulty = legacyDifficulty(request.difficulty);
  const qlId = String(request.questionLanguageId ?? "").trim() || undefined;
  const common = {
    language,
    difficulty,
    qlId: qlId as never,
    seed,
    count: 1,
  };

  if(checkpointId==="TSD-CP-008" && qlId==="TSD-QL-149"){
    if(difficulty==="EASY")throw new Error("TSD-QL-149 requires Medium difficulty.");
    const index=Array.from(seed).reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,0)%6;
    const r=application(149,index,language);
    return {questions:[{...r,canonicalItemId:r.seed,questionId:r.seed+"-"+language,answer:r.answerText,
      explanation:r.explanationLines.join("\n\n"),canonicalProblemId:checkpointId,validation:{valid:true}}]};
  }
  if (checkpointId === "TSD-CP-007") {
    return previewTsdCp007QuestionStudioReview(common as never) as unknown as Readonly<Record<string, unknown>>;
  }
  if (checkpointId === "TSD-CP-008") {
    return previewTsdCp008QuestionStudioReview(common as never) as unknown as Readonly<Record<string, unknown>>;
  }
  if (checkpointId === "TSD-CP-010") return previewTsdCp010StudioCandidate(common as never) as unknown as Readonly<Record<string, unknown>>;
  if (checkpointId === "TSD-CP-011") return previewTsdCp011StudioCandidate(common as never) as unknown as Readonly<Record<string, unknown>>;
  if (checkpointId === "TSD-CP-012") return previewTsdCp012StudioCandidate(common as never) as unknown as Readonly<Record<string, unknown>>;
  return previewTsdCp009QuestionStudioReview(common as never) as unknown as Readonly<Record<string, unknown>>;
}

function checkpointForTsd002(
  request: QuestionStudioGenerationRequest,
): Tsd002RegisteredCpId | undefined {
  const checkpoint = requestedCheckpoint(request);
  if (!checkpoint) return undefined;
  if ((TSD_STUDIO_LOCKED_CP_IDS as readonly string[]).includes(checkpoint)) {
    throw new Error(
      `${checkpoint} content is frozen but remains Question Studio locked by its canonical lifecycle authority.`,
    );
  }
  if (!(TSD_002_REGISTERED_CP_IDS as readonly string[]).includes(checkpoint)) {
    throw new Error(`${checkpoint} is not registered under the TSD-002 review package.`);
  }
  return checkpoint as Tsd002RegisteredCpId;
}

export function replayTsd002Question(
  payload: Record<string, unknown>, language: QuestionStudioLanguage,
): QuestionStudioGeneratedQuestion {
  const cp = TSD_002_REGISTERED_CP_IDS.find(id => id === payload.canonicalProblemId);
  const context = payload.generationContext as Record<string, unknown> | undefined;
  const parameters = payload.parameters as Record<string, unknown> | undefined;
  const ql = payload.questionLanguageId ?? payload.qlId;
  if (!cp || typeof ql !== "string" || typeof payload.questionId !== "string" ||
      typeof payload.canonicalItemId !== "string") {
    throw new Error("TSD-002 review source is missing an exact item identity");
  }
  const difficulty = normalizeDifficulty(payload.difficulty);
  let previousEdition = false;
  const preview = (seed: string, locale: QuestionStudioLanguage, pinned=true, band:typeof difficulty|null=difficulty) => {
    const batch = cp === "TSD-CP-009" && locale !== "en"
      ? previewTsdCp009QuestionStudioReview({
          language: locale, seed, count: 1, canonicalItemId: String(payload.canonicalItemId),
        })
      : previewTsd002Checkpoint(cp, { language: locale, difficulty:band??undefined,questionLanguageId:pinned?ql:undefined }, seed);
    const raw = Array.isArray(batch.questions) ? batch.questions[0] as Record<string, unknown> : undefined;
    return raw ? withReviewLifecycle(raw, cp, "TSD-002", previousEdition) : undefined;
  };
  const exactSeed = typeof payload.seed === "string" ? payload.seed
    : cp === "TSD-CP-007" && typeof parameters?.seed === "string" ? parameters.seed
    : undefined;
  const assignmentSeed = context?.assignmentSeed;
  const matchesSource = (item: QuestionStudioGeneratedQuestion | undefined) =>
    item?.questionId === payload.questionId && item?.canonicalItemId === payload.canonicalItemId && item?.qlId === ql &&
    item?.text === (payload.text ?? payload.stem) && item?.explanation === payload.explanation &&
    item?.correctIndex === (payload.correctIndex ?? payload.correct) &&
    JSON.stringify(item?.options) === JSON.stringify(payload.options);

  // Saved batches can have either a fixed type or a randomly selected one.
  // Use precisely the filters that reconstruct the stored English item.
  let pinned=true, band:typeof difficulty|null=difficulty;
  const reconstruct=(seed:string)=>{
    for(const fixed of [true,false])for(const filter of [difficulty,null]){
      try {
        previousEdition = false;
        let candidate=preview(seed,"en",fixed,filter);
        if(candidate && candidate.questionId === payload.questionId && candidate.explanation !== payload.explanation) {
          previousEdition = true;
          candidate=preview(seed,"en",fixed,filter);
        }
        if(matchesSource(candidate)){pinned=fixed;band=filter;return candidate;}
      } catch { /* A saved row can have no candidates under a different filter. */ }
    }
    return undefined;
  };
  let sourceSeed = exactSeed;
  let english = sourceSeed ? reconstruct(sourceSeed) : undefined;
  if (!sourceSeed && typeof assignmentSeed === "string") {
    const checkpointScope = context?.checkpointId;
    const start = checkpointScope === "MIXED" ? TSD_002_REGISTERED_CP_IDS.indexOf(cp) : 0;
    const stride = checkpointScope === "MIXED" ? TSD_002_REGISTERED_CP_IDS.length : 1;
    if (checkpointScope !== "MIXED" && checkpointScope !== cp) {
      throw new Error("TSD-002 saved generation scope does not identify this checkpoint");
    }
    // Historical payloads saved the assignment seed rather than the item seed.
    // Match the original attempt within the generator's original search bound.
    for (let attempt = start; attempt < 50 * 24; attempt += stride) {
      const candidateSeed = `${assignmentSeed}:${cp}:${attempt}`;
      const candidate = reconstruct(candidateSeed);
      if (!matchesSource(candidate)) continue;
      english = candidate;
      sourceSeed = candidateSeed;
      break;
    }
  }
  if (!sourceSeed || !english || !matchesSource(english)) {
    throw new Error("TSD-002 saved English source could not be replayed exactly");
  }
  if (language === "en") return english;
  const variant = preview(sourceSeed, language,pinned,band);
  if (!variant || variant.canonicalItemId !== english.canonicalItemId ||
      variant.qlId !== english.qlId || variant.correctIndex !== english.correctIndex) {
    throw new Error("TSD-002 localized item or answer position differs from its English source");
  }
  return variant;
}

async function generateTsd002Batch(
  request: QuestionStudioGenerationRequest,
): Promise<QuestionStudioGenerationResult> {
  const count = Math.min(50, Math.max(1, Math.floor(Number(request.count ?? 1) || 1)));
  const fixedCheckpoint = checkpointForTsd002(request);
  const checkpoints = fixedCheckpoint
    ? [fixedCheckpoint]
    : [...TSD_002_REGISTERED_CP_IDS];
  const batchSeed = request.seed
    ?? `question-studio:TSD-002:${normalizeLanguage(request.language)}:${Date.now()}`;

  const questions: QuestionStudioGeneratedQuestion[] = [];
  const fingerprints = new Set<string>();
  const maxAttempts = Math.max(60, count * 24);

  for (let attempt = 0; attempt < maxAttempts && questions.length < count; attempt += 1) {
    const checkpointId = checkpoints[attempt % checkpoints.length]!;
    const itemSeed = `${batchSeed}:${checkpointId}:${attempt}`;
    const includeWalkers=checkpointId==="TSD-CP-008" && !request.questionLanguageId && normalizeDifficulty(request.difficulty)!=="Easy" &&
      (Array.from(batchSeed).reduce((n,c)=>n+c.charCodeAt(0),0)+Math.floor(attempt/checkpoints.length))%10===0;
    const preview = previewTsd002Checkpoint(checkpointId, includeWalkers?{...request,questionLanguageId:"TSD-QL-149"}:request, itemSeed);
    const raw = Array.isArray(preview.questions)
      ? preview.questions[0] as Readonly<Record<string, unknown>> | undefined
      : undefined;
    if (!raw) continue;

    const normalized = withReviewLifecycle(raw, checkpointId, "TSD-002");
    const fingerprint = [
      checkpointId,
      String(normalized.qlId ?? normalized.questionLanguageId ?? ""),
      String(normalized.stem ?? normalized.text ?? ""),

    ].join("|");
    if (fingerprints.has(fingerprint)) continue;
    fingerprints.add(fingerprint);
    questions.push({ ...normalized, seed: itemSeed });
  }

  if (questions.length !== count) {
    throw new Error(
      `TSD-002 could generate only ${questions.length} unique review questions for the requested filters; requested ${count}.`,
    );
  }

  return {
    generationContext: {
      generationDomain: "quant-v4",
      engineId: "quant-v4",
      packageId: "TSD-002",
      seed: batchSeed,
      timestamp: Date.now(),
      checkpointId: fixedCheckpoint ?? "MIXED",
      registeredCheckpointIds: [...TSD_002_REGISTERED_CP_IDS],
      frozenStudioLockedCheckpointIds: [...TSD_STUDIO_LOCKED_CP_IDS],
      runtimeMode: "TSD-002-FROZEN-REGISTERED-REVIEW",
      ...lifecycleFields(),
      reviewOnly: true,
      publicReleaseAuthorized: false,
    },
    questions,
  };
}

export async function generateTsdEngineBatch(
  request: QuestionStudioGenerationRequest,
): Promise<QuestionStudioGenerationResult | null> {
  if (!isTsdEngineRequest(request)) return null;

  const packageId = normalizeSelector(request.packageId);
  const checkpoint = requestedCheckpoint(request);
  const inferredPackage = checkpoint && (
    checkpoint === "TSD-CP-001" || checkpoint === "TSD-CP-002" || checkpoint === "TSD-CP-003" || checkpoint === "TSD-CP-004" || checkpoint === "TSD-CP-005" || checkpoint === "TSD-CP-006"
  )
    ? "TSD-001"
    : checkpoint?.startsWith("TSD-CP-")
      ? "TSD-002"
      : undefined;
  const selectedPackage = packageId === "tsd 001"
    ? "TSD-001"
    : packageId === "tsd 002"
      ? "TSD-002"
      : inferredPackage ?? "TSD-001";

  if (selectedPackage === "TSD-001") {
    if (checkpoint && !TSD_001_QUESTION_STUDIO_CP_IDS.includes(checkpoint as never)) {
      throw new Error(`${checkpoint} is not registered under TSD-001 Question Studio review.`);
    }
    const source = generateTsd001QuestionStudioBatch({
      packageId: "TSD-001",
      canonicalProblemId: checkpoint,
      questionLanguageId: request.questionLanguageId,
      difficulty: request.difficulty,
      language: normalizeLanguage(request.language),
      seed: request.seed,
      count: request.count,
    });
    return enrichResult(
      source as unknown as Readonly<Record<string, unknown>>,
      "TSD-001",
      checkpoint ?? "MIXED",
    );
  }

  return generateTsd002Batch(request);
}

export const TSD_CURRENT_STUDIO_AUTHORITY = Object.freeze({
  registeredPackages: Object.freeze(["TSD-001", "TSD-002"] as const),
  registeredCheckpointIds: Object.freeze([
    ...TSD_001_QUESTION_STUDIO_CP_IDS,
    ...TSD_002_REGISTERED_CP_IDS,
  ]),
  frozenStudioLockedCheckpointIds: Object.freeze([...TSD_STUDIO_LOCKED_CP_IDS]),
  canonicalLifecycle: TSD_CANONICAL_LIFECYCLE,
  reviewOnlyLifecycleId:
    QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.lifecycleId,
});

export function replayTsd001Question(payload:Record<string,unknown>,language:QuestionStudioLanguage) {
 const cp=String(payload.canonicalProblemId??payload.cpId),ql=String(payload.questionLanguageId??payload.qlId);
 const variants=replayTsdCoreRows(cp,ql,String(payload.seed),language);
 for(const {english,localized} of variants){
   if(payload.questionId && payload.questionId!==english.questionId)continue;
   let original=withReviewLifecycle(english,cp,"TSD-001");
   const previousEdition = original.explanation !== payload.explanation;
   if(previousEdition) original=withReviewLifecycle(english,cp,"TSD-001",true);
   if(original.stem!==(payload.stem??payload.text)||original.explanation!==payload.explanation||
      JSON.stringify(original.options)!==JSON.stringify(payload.options)||original.correctIndex!==(payload.correctIndex??payload.correct))continue;
   const result=withReviewLifecycle(localized,cp,"TSD-001",previousEdition);
   if(result.correctIndex!==original.correctIndex)throw Error("TSD-001 answer position mismatch");
   return result;
 }
 throw Error("TSD-001 source could not be replayed exactly");
}
