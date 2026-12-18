import { TSD_CP005_APPROVED_ENGLISH_FROZEN_78Q, TSD_CP005_ENGLISH_FREEZE_ID } from "./cp005/english-approved-freeze-v13";
import {
  TSD_CP005_APPROVED_NATIVE_FROZEN_V5_156Q,
  TSD_CP005_HI_PA_FREEZE_ID,
  TSD_CP005_HI_PA_APPROVED_SOURCE_HEAD,
} from "./cp005/localization/native-approved-freeze-v5";
import { TSD_CP006_APPROVED_ENGLISH_FROZEN_78Q, TSD_CP006_ENGLISH_FREEZE_ID } from "./cp006/english-approved-freeze-v5";
import {
  TSD_CP006_APPROVED_NATIVE_FROZEN_V7_156Q,
  TSD_CP006_HI_PA_FREEZE_ID,
  TSD_CP006_HI_PA_APPROVED_SOURCE_HEAD,
} from "./cp006/localization/native-approved-freeze-v7";

import { tsd001BasicQlIds, tsd001BasicRowsFor, type Tsd001BasicRow } from "./question-studio-adapter-cp003-cp004";

export const TSD_001_QUESTION_STUDIO_PACKAGE_ID = "TSD-001" as const;
export const TSD_001_QUESTION_STUDIO_CP_IDS = ["TSD-CP-001", "TSD-CP-002", "TSD-CP-003", "TSD-CP-004", "TSD-CP-005", "TSD-CP-006"] as const;
export const TSD_001_QUESTION_STUDIO_LANGUAGES = ["en", "hi", "pa"] as const;
export const TSD_001_QUESTION_STUDIO_RUNTIME_MODE = "QUESTION_STUDIO_REVIEW_ACTIVE" as const;
export const TSD_001_QUESTION_STUDIO_REVIEW_STATUS = "FROZEN_MULTILINGUAL_REVIEW_SURFACE" as const;

export type Tsd001QuestionStudioLanguage = typeof TSD_001_QUESTION_STUDIO_LANGUAGES[number];
export type Tsd001QuestionStudioCheckpointId = typeof TSD_001_QUESTION_STUDIO_CP_IDS[number];
export type Tsd001QuestionStudioDifficulty = "Easy" | "Medium" | "Hard";
export type Tsd001QuestionStudioQlId = `TSD-QL-${string}`;

export interface Tsd001QuestionStudioRequest {
  packageId?: string;
  archetypeId?: string;
  patternId?: string;
  topic?: string;
  subtopic?: string;
  canonicalProblemId?: string;
  cpId?: string;
  questionLanguageId?: string;
  difficulty?: string | number;
  language?: Tsd001QuestionStudioLanguage;
  seed?: string;
  count?: number;
}

function difficultyOf(value: string): Tsd001QuestionStudioDifficulty {
  if (value === "EASY") return "Easy";
  if (value === "HARD") return "Hard";
  return "Medium";
}

function normalizeDifficulty(value: unknown): Tsd001QuestionStudioDifficulty | undefined {
  const text = String(value ?? "").trim().toLowerCase();
  if (text === "easy") return "Easy";
  if (text === "medium" || text === "moderate") return "Medium";
  if (text === "hard") return "Hard";
  if (typeof value === "number" && Number.isFinite(value)) {
    if (value >= 6) return "Hard";
    if (value >= 3) return "Medium";
    return "Easy";
  }
  return undefined;
}

function normalizeSelector(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function hash(value: string): number {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function toJsonSafe(value: unknown): unknown {
  if (typeof value === "bigint") return value.toString();
  if (Array.isArray(value)) return value.map(toJsonSafe);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, toJsonSafe(item)]),
    );
  }
  return value;
}

function jsonSafeObject(value: unknown): Readonly<Record<string, unknown>> {
  const safe = toJsonSafe(value);
  return Object.freeze(safe && typeof safe === "object" && !Array.isArray(safe)
    ? safe as Record<string, unknown>
    : {});
}

export function isTsd001QuestionStudioRequest(request: Tsd001QuestionStudioRequest): boolean {
  const packageId = normalizeSelector(request.packageId ?? request.archetypeId);
  const patternId = normalizeSelector(request.patternId);
  const topic = normalizeSelector(request.topic);
  const subtopic = normalizeSelector(request.subtopic);
  const selectors = new Set([
    "time speed distance",
    "time speed and distance",
    "time speed distance tsd",
    "tsd",
  ]);
  return packageId === "tsd 001"
    || patternId.includes("tsd 001")
    || selectors.has(topic)
    || selectors.has(subtopic)
    || (topic === "arithmetic" && selectors.has(subtopic));
}

type EnglishRow = (typeof TSD_CP005_APPROVED_ENGLISH_FROZEN_78Q)[number] | (typeof TSD_CP006_APPROVED_ENGLISH_FROZEN_78Q)[number];

const ENGLISH_BY_CP = new Map<Tsd001QuestionStudioCheckpointId, readonly EnglishRow[]>([
  ["TSD-CP-005", TSD_CP005_APPROVED_ENGLISH_FROZEN_78Q],
  ["TSD-CP-006", TSD_CP006_APPROVED_ENGLISH_FROZEN_78Q],
]);

const QL_IDS_BY_CP = new Map<Tsd001QuestionStudioCheckpointId, readonly Tsd001QuestionStudioQlId[]>();
QL_IDS_BY_CP.set("TSD-CP-001", tsd001BasicQlIds("TSD-CP-001") as readonly Tsd001QuestionStudioQlId[]);
QL_IDS_BY_CP.set("TSD-CP-002", tsd001BasicQlIds("TSD-CP-002") as readonly Tsd001QuestionStudioQlId[]);
QL_IDS_BY_CP.set("TSD-CP-003", tsd001BasicQlIds("TSD-CP-003") as readonly Tsd001QuestionStudioQlId[]);
QL_IDS_BY_CP.set("TSD-CP-004", tsd001BasicQlIds("TSD-CP-004") as readonly Tsd001QuestionStudioQlId[]);
for (const cpId of ["TSD-CP-005", "TSD-CP-006"] as const) {
  const rows = ENGLISH_BY_CP.get(cpId) ?? [];
  QL_IDS_BY_CP.set(cpId, Object.freeze([...new Set(rows.map((row: any) => row.permanentQlId))].sort()) as readonly Tsd001QuestionStudioQlId[]);
}

const CP005_QL_IDS = QL_IDS_BY_CP.get("TSD-CP-005")!;
const CP006_QL_IDS = QL_IDS_BY_CP.get("TSD-CP-006")!;
if (CP005_QL_IDS.length !== 13 || CP005_QL_IDS[0] !== "TSD-QL-058" || CP005_QL_IDS[12] !== "TSD-QL-070") {
  throw new Error("TSD-001 Question Studio adapter lost frozen CP005 QL coverage.");
}
if (CP006_QL_IDS.length !== 13 || CP006_QL_IDS[0] !== "TSD-QL-071" || CP006_QL_IDS[12] !== "TSD-QL-083") {
  throw new Error("TSD-001 Question Studio adapter lost frozen CP006 QL coverage.");
}

const CP003_QL_IDS = QL_IDS_BY_CP.get("TSD-CP-003")!;
const CP004_QL_IDS = QL_IDS_BY_CP.get("TSD-CP-004")!;
// CP003 includes usual time, stoppages per hour and delayed slowdown.
if (CP003_QL_IDS.length !== 21 || !CP003_QL_IDS.includes("TSD-QL-143") || CP004_QL_IDS.length !== 12) {
  throw new Error("TSD-001 Question Studio adapter lost frozen CP003/CP004 QL coverage.");
}

const CP001_QL_IDS = QL_IDS_BY_CP.get("TSD-CP-001")!;
const CP002_QL_IDS = QL_IDS_BY_CP.get("TSD-CP-002")!;
if (CP001_QL_IDS.length !== 21 || CP002_QL_IDS.length !== 9) {
  throw new Error("TSD-001 Question Studio adapter lost frozen CP001/CP002 QL coverage.");
}

const ALL_QL_IDS = Object.freeze([...CP001_QL_IDS, ...CP002_QL_IDS, ...CP003_QL_IDS, ...CP004_QL_IDS, ...CP005_QL_IDS, ...CP006_QL_IDS]) as readonly Tsd001QuestionStudioQlId[];

export const TSD_001_QUESTION_STUDIO_PACKAGE = Object.freeze({
  id: TSD_001_QUESTION_STUDIO_PACKAGE_ID,
  packageId: TSD_001_QUESTION_STUDIO_PACKAGE_ID,
  type: "quant-v4",
  section: "Quant",
  domain: "quant",
  topic: "Arithmetic",
  subtopic: "Time, Speed & Distance",
  name: "TSD-001 Time, Speed & Distance",
  label: "Time, Speed & Distance",
  generationDomain: "quant-v4",
  cpIds: [...TSD_001_QUESTION_STUDIO_CP_IDS],
  canonicalProblems: TSD_001_QUESTION_STUDIO_CP_IDS.map((id) => ({ id, label: id })),
  supportedDifficulties: ["easy", "medium", "hard"],
  supportedLanguages: [...TSD_001_QUESTION_STUDIO_LANGUAGES],
  enabled: true,
  runtimeMode: TSD_001_QUESTION_STUDIO_RUNTIME_MODE,
  supportedRuntimeModes: [TSD_001_QUESTION_STUDIO_RUNTIME_MODE],
  reviewStatus: TSD_001_QUESTION_STUDIO_REVIEW_STATUS,
  questionBankStatus: "NOT_STORED",
  testEligibility: "INELIGIBLE",
  publiclyPublishable: false,
  questionStudioReviewOnly: true,
  frozenQlRange: "TSD-QL-001..TSD-QL-083",
  reviewExtensions: ["TSD-QL-143","TSD-QL-144","TSD-QL-145","TSD-QL-146","TSD-QL-147","TSD-QL-148"],
  frozenQlRangesByCheckpoint: Object.freeze({
    "TSD-CP-001": "TSD-QL-001..TSD-QL-023 except carried QL-008, 023",
    "TSD-CP-002": "TSD-QL-024..TSD-QL-037 except carried QL-024, 026, 027, 029, 034, 036",
    "TSD-CP-003": "TSD-QL-038..TSD-QL-047 plus carried QL-008, 023, 024, 026, 027, 029, 034, 036",
    "TSD-CP-004": "TSD-QL-048..TSD-QL-057",
    "TSD-CP-005": "TSD-QL-058..TSD-QL-070",
    "TSD-CP-006": "TSD-QL-071..TSD-QL-083",
  }),
  uniqueFrozenQuestionsPerLanguage: 279,
  uniqueFrozenQuestionsPerCheckpointPerLanguage: 78,
});

function cpForQl(qlId: string): Tsd001QuestionStudioCheckpointId | undefined {
  if (CP001_QL_IDS.includes(qlId as Tsd001QuestionStudioQlId)) return "TSD-CP-001";
  if (CP002_QL_IDS.includes(qlId as Tsd001QuestionStudioQlId)) return "TSD-CP-002";
  if (CP003_QL_IDS.includes(qlId as Tsd001QuestionStudioQlId)) return "TSD-CP-003";
  if (CP004_QL_IDS.includes(qlId as Tsd001QuestionStudioQlId)) return "TSD-CP-004";
  if (CP005_QL_IDS.includes(qlId as Tsd001QuestionStudioQlId)) return "TSD-CP-005";
  if (CP006_QL_IDS.includes(qlId as Tsd001QuestionStudioQlId)) return "TSD-CP-006";
  return undefined;
}

const EMOJI_LABEL = /^(?:📌|⚡|✅|⚠️)\s*(?:Main Rule|Exam Speed Trick)?:?\s*/u;

function basicRowAsFrozen(row: Tsd001BasicRow) {
  const lines = row.explanationLines.map((line) => line.replace(EMOJI_LABEL, "").trim()).filter(Boolean);
  const source = {
    permanentQlId: row.qlId,
    solveMode: row.solveMode,
    seed: row.seed,
    difficulty: row.difficulty.toUpperCase(),
    input: row.input,
    representation: undefined,
    validation: { valid: true, errors: [] },
    mathematicalFingerprint: row.fingerprint,
  };
  const presentation = {
    language: row.language,
    stem: row.stem,
    options: row.options,
    correctIndex: row.correctIndex,
    answerText: row.answerText,
    explanation: {
      method: lines[0],
      steps: lines.slice(1, -1),
      finalAnswer: lines.length > 1 ? lines[lines.length - 1] : undefined,
    },
  };
  return { source, presentation, basic: true as const };
}

function rowsFor(cpId: Tsd001QuestionStudioCheckpointId, language: Tsd001QuestionStudioLanguage, qlId: string): readonly any[] {
  if (cpId === "TSD-CP-001" || cpId === "TSD-CP-002" || cpId === "TSD-CP-003" || cpId === "TSD-CP-004") {
    return tsd001BasicRowsFor(cpId, language, qlId).map(basicRowAsFrozen);
  }
  if (language === "en") {
    return (ENGLISH_BY_CP.get(cpId) ?? []).filter((row: any) => row.permanentQlId === qlId);
  }
  const nativeRows = cpId === "TSD-CP-005"
    ? TSD_CP005_APPROVED_NATIVE_FROZEN_V5_156Q
    : TSD_CP006_APPROVED_NATIVE_FROZEN_V7_156Q;
  return nativeRows.filter((row: any) => row.source.permanentQlId === qlId && row.presentation.language === language);
}

function freezeTrace(cpId: Tsd001QuestionStudioCheckpointId) {
  if (cpId === "TSD-CP-001" || cpId === "TSD-CP-002") {
    return Object.freeze({
      releaseId: `${cpId.replace("-CP-", "-CP")}-ENGLISH-FROZEN-STUDIO-REVIEW-V1`,
      englishFreezeId: "TSD-001-ENGLISH-FROZEN",
      nativeFreezeId: "TSD-CP-001-002-HI-PA-DRAFT-PENDING-NATIVE-PROOFREAD",
      nativeApprovedSourceHead: "TSD-CP-001-002-structured-native-templates",
    });
  }
  if (cpId === "TSD-CP-003") {
    return Object.freeze({
      releaseId: "TSD-CP003-MULTILINGUAL-FROZEN-STUDIO-REVIEW-V1",
      englishFreezeId: "TSD-CP-003-EN-frozen",
      nativeFreezeId: "TSD-CP-003-HI-PA-v1-frozen",
      nativeApprovedSourceHead: "TSD-CP-003-native-approved-freeze",
    });
  }
  if (cpId === "TSD-CP-004") {
    return Object.freeze({
      releaseId: "TSD-CP004-MULTILINGUAL-FROZEN-STUDIO-REVIEW-V1",
      englishFreezeId: "TSD-CP-004-EN-v1-frozen",
      nativeFreezeId: "TSD-CP-004-HI-PA-review-v2",
      nativeApprovedSourceHead: "TSD-CP-004-native-review-v2",
    });
  }
  return cpId === "TSD-CP-005"
    ? Object.freeze({
        releaseId: "TSD-CP005-MULTILINGUAL-FROZEN-STUDIO-REVIEW-V1",
        englishFreezeId: TSD_CP005_ENGLISH_FREEZE_ID,
        nativeFreezeId: TSD_CP005_HI_PA_FREEZE_ID,
        nativeApprovedSourceHead: TSD_CP005_HI_PA_APPROVED_SOURCE_HEAD,
      })
    : Object.freeze({
        releaseId: "TSD-CP006-MULTILINGUAL-FROZEN-STUDIO-REVIEW-V1",
        englishFreezeId: TSD_CP006_ENGLISH_FREEZE_ID,
        nativeFreezeId: TSD_CP006_HI_PA_FREEZE_ID,
        nativeApprovedSourceHead: TSD_CP006_HI_PA_APPROVED_SOURCE_HEAD,
      });
}

function normalizeRow(row: any, language: Tsd001QuestionStudioLanguage, cpId: Tsd001QuestionStudioCheckpointId, itemSeed: string) {
  const source = language === "en" && !row.basic ? row : row.source;
  const presentation = language === "en" && !row.basic ? row : row.presentation;
  const difficultyBand = difficultyOf(String(source.difficulty));
  const explanation = presentation.explanation ?? {};
  const explanationLines = Object.freeze([
    explanation.method,
    ...(Array.isArray(explanation.steps) ? explanation.steps : []),
    explanation.shortcut,
    explanation.finalAnswer,
  ].filter((line): line is string => typeof line === "string" && line.trim().length > 0));
  const identity = hash([
    cpId,
    source.permanentQlId,
    language,
    source.seed,
    itemSeed,
    presentation.stem,
  ].join("|")).toString(16).padStart(8, "0");
  const questionId = `TSD-${source.permanentQlId.slice(-3)}-${language.toUpperCase()}-${identity}`;
  const locale = language === "en" ? "en-IN" : language === "hi" ? "hi-IN" : "pa-IN";
  const answer = String(presentation.answerText);
  const validationErrors = Array.isArray(source.validation?.errors)
    ? source.validation.errors.map(String)
    : [];
  const validationOk = source.validation?.valid !== false && validationErrors.length === 0;
  const safeSourceInput = jsonSafeObject(source.input);
  const safeSourceValidation = jsonSafeObject(source.validation);
  const safeRepresentation = toJsonSafe(source.representation);
  const frozenTrace = freezeTrace(cpId);
  const traceability = Object.freeze({
    ...frozenTrace,
    permanentQlId: source.permanentQlId,
    checkpointId: cpId,
    solveMode: source.solveMode,
    mathematicalFingerprint: source.mathematicalFingerprint ?? source.seed,
    frozenSourceSeed: source.seed,
    sourceQuestionStudioEnabled: false,
    adapterQuestionStudioAccess: true,
    questionStudioReviewOnly: true,
    questionBankWritable: false,
    testEligible: false,
    publiclyPublishable: false,
  });

  const questionPackage = Object.freeze({
    packageId: TSD_001_QUESTION_STUDIO_PACKAGE_ID,
    canonicalProblemId: cpId,
    questionLanguageId: source.permanentQlId,
    explanationId: `${source.permanentQlId}-EXP-${language.toUpperCase()}`,
    questionId,
    stem: String(presentation.stem),
    options: Object.freeze([...presentation.options].map(String)),
    correctIndex: Number(presentation.correctIndex),
    answer,
    difficultyBand,
    language,
    locale,
    runtimeMode: TSD_001_QUESTION_STUDIO_RUNTIME_MODE,
    reviewStatus: TSD_001_QUESTION_STUDIO_REVIEW_STATUS,
    questionBankStatus: "NOT_STORED" as const,
    testEligibility: "INELIGIBLE" as const,
    publiclyPublishable: false as const,
    questionStudioReviewOnly: true as const,
    explanation: Object.freeze({ lines: explanationLines }),
    solveMode: source.solveMode,
    representation: safeRepresentation,
    validation: Object.freeze({ ok: validationOk, valid: validationOk, errors: Object.freeze(validationErrors), source: safeSourceValidation }),
    traceability,
  });

  const canonicalAnswer = Object.freeze({
    kind: "symbolic",
    value: answer,
    display: answer,
    rendered: answer,
    rounding: "exact",
  });

  const question = Object.freeze({
    text: questionPackage.stem,
    stem: questionPackage.stem,
    options: [...questionPackage.options],
    correct: questionPackage.correctIndex,
    correctIndex: questionPackage.correctIndex,
    explanation: explanationLines.join("\n\n"),
    packageExplanation: questionPackage.explanation,
    difficulty: difficultyBand,
    difficultyLabel: difficultyBand,
    patternId: TSD_001_QUESTION_STUDIO_PACKAGE_ID,
    section: "Quant",
    topic: "Arithmetic",
    subtopic: "Time, Speed & Distance",
    generationBackend: "quant-v4",
    debugSource: `${cpId.toLowerCase()}-frozen-review-adapter`,
    semanticMetadata: traceability,
    traceability,
    validation: questionPackage.validation,
    questionId,
    seed: itemSeed,
    answer,
    canonicalAnswer,
    runtimeMode: questionPackage.runtimeMode,
    reviewStatus: questionPackage.reviewStatus,
    questionBankStatus: questionPackage.questionBankStatus,
    testEligibility: questionPackage.testEligibility,
    publiclyPublishable: questionPackage.publiclyPublishable,
    packageSource: "frozen-multilingual-review-authority",
    packageId: TSD_001_QUESTION_STUDIO_PACKAGE_ID,
    taskKind: source.solveMode,
    language,
    metadata: Object.freeze({
      language,
      locale,
      packageId: TSD_001_QUESTION_STUDIO_PACKAGE_ID,
      canonicalProblemId: cpId,
      questionLanguageId: source.permanentQlId,
      explanationId: questionPackage.explanationId,
      runtimeMode: questionPackage.runtimeMode,
      reviewStatus: questionPackage.reviewStatus,
      questionBankStatus: questionPackage.questionBankStatus,
      testEligibility: questionPackage.testEligibility,
      publiclyPublishable: false,
      releaseId: traceability.releaseId,
    }),
    canonicalProblemId: cpId,
    questionLanguageId: source.permanentQlId,
    explanationId: questionPackage.explanationId,
    proceduralLogic: safeSourceInput,
    logic: safeSourceInput,
  });

  return Object.freeze({ questionPackage, question });
}

export function generateTsd001QuestionStudioBatch(request: Tsd001QuestionStudioRequest = {}) {
  const language = request.language ?? "en";
  if (!TSD_001_QUESTION_STUDIO_LANGUAGES.includes(language)) {
    throw new Error(`TSD-001 does not support Question Studio language '${String(language)}'.`);
  }

  const requestedCp = request.canonicalProblemId ?? request.cpId;
  if (requestedCp && !TSD_001_QUESTION_STUDIO_CP_IDS.includes(requestedCp as Tsd001QuestionStudioCheckpointId)) {
    throw new Error(`TSD-001 Question Studio exposes frozen TSD-CP-001 to TSD-CP-006 only, not '${requestedCp}'.`);
  }

  const explicitQl = request.questionLanguageId as Tsd001QuestionStudioQlId | undefined;
  const qlCp = explicitQl ? cpForQl(explicitQl) : undefined;
  if (explicitQl && !qlCp) throw new Error(`Unknown frozen TSD-001 Question Language '${explicitQl}'.`);
  if (requestedCp && qlCp && requestedCp !== qlCp) {
    throw new Error(`${explicitQl} belongs to ${qlCp}, not ${requestedCp}.`);
  }

  const eligibleCpIds = requestedCp
    ? [requestedCp as Tsd001QuestionStudioCheckpointId]
    : qlCp
      ? [qlCp]
      : [...TSD_001_QUESTION_STUDIO_CP_IDS];
  const difficulty = normalizeDifficulty(request.difficulty);
  const candidates: Array<{ cpId: Tsd001QuestionStudioCheckpointId; qlId: Tsd001QuestionStudioQlId }> = [];
  for (const cpId of eligibleCpIds) {
    for (const qlId of QL_IDS_BY_CP.get(cpId) ?? []) {
      if (explicitQl && qlId !== explicitQl) continue;
      const rows = rowsFor(cpId, "en", qlId);
      if (language !== "en" && !rowsFor(cpId, language, qlId).length) continue;
      if (!difficulty || rows.some((row: any) => difficultyOf(String((row.source ?? row).difficulty)) === difficulty)) {
        candidates.push({ cpId, qlId });
      }
    }
  }
  if (!candidates.length) {
    throw new Error("No frozen TSD-001 Question Studio rows match the requested filters.");
  }

  const count = Math.min(1000, Math.max(1, Math.floor(Number(request.count ?? 1) || 1)));
  const batchSeed = request.seed ?? `tsd-001-studio:${Date.now()}`;
  const results: Array<{ questionPackage: any; question: any }> = [];
  // Visit each eligible checkpoint before repeating one. Within a checkpoint
  // vary the question type before selecting a second variant of a type.
  const pools = eligibleCpIds.map(cp=>candidates.filter(c=>c.cpId===cp)).filter(pool=>pool.length);
  const offset=hash(batchSeed)%pools.length;
  const seen = new Set<string>();
  for (let index = 0; index < count; index++) {
    const pool=pools[(index+offset)%pools.length]!;
    const candidate=pool[(hash(batchSeed+pool[0]!.cpId)+Math.floor(index/pools.length))%pool.length]!;
    const allVariants = rowsFor(candidate.cpId, language, candidate.qlId);
    const expectedVariants = candidate.cpId === "TSD-CP-001" || candidate.cpId === "TSD-CP-002"
      ? rowsFor(candidate.cpId, "en", candidate.qlId).length
      : candidate.qlId === "TSD-QL-143" ? 16
      : candidate.cpId === "TSD-CP-003" ? (allVariants.length === 6 ? 6 : 3) : 6;
    if (allVariants.length !== expectedVariants) {
      throw new Error(`${candidate.qlId}/${language}: expected ${expectedVariants} frozen review variants, found ${allVariants.length}.`);
    }
    const variants = difficulty
      ? allVariants.filter((row: any) => difficultyOf(String((language === "en" && !row.basic ? row : row.source).difficulty)) === difficulty)
      : allVariants;
    if (!variants.length) throw new Error(`${candidate.qlId}/${language}: no frozen ${difficulty} variants available.`);
    const itemSeed = `${batchSeed}:${candidate.cpId}:${candidate.qlId}:${index}`;
    const start=hash(`${itemSeed}:variant`) % variants.length;
    let row=variants[start]!;
    for(let j=0;j<variants.length;j++){
      const alternative=variants[(start+j)%variants.length]!;
      const key=candidate.qlId+":"+(alternative.source??alternative).mathematicalFingerprint;
      if(!seen.has(key)){row=alternative;seen.add(key);break;}
    }
    results.push(normalizeRow(row, language, candidate.cpId, itemSeed));
  }

  const checkpointsUsed = Object.freeze([...new Set(results.map((item) => item.questionPackage.canonicalProblemId))]);
  return Object.freeze({
    generationContext: Object.freeze({
      generationDomain: "quant-v4",
      packageId: TSD_001_QUESTION_STUDIO_PACKAGE_ID,
      checkpointId: checkpointsUsed.length === 1 ? checkpointsUsed[0] : "TSD-CP-001+TSD-CP-002+TSD-CP-003+TSD-CP-004+TSD-CP-005+TSD-CP-006",
      checkpointIds: checkpointsUsed,
      seed: batchSeed,
      timestamp: Date.now(),
      runtimeMode: TSD_001_QUESTION_STUDIO_RUNTIME_MODE,
      reviewStatus: TSD_001_QUESTION_STUDIO_REVIEW_STATUS,
      questionBankStatus: "NOT_STORED",
      testEligibility: "INELIGIBLE",
      publiclyPublishable: false,
      questionStudioReviewOnly: true,
      uniqueFrozenSurfacePerLanguage: 279,
      frozenQlRange: "TSD-QL-001..TSD-QL-083",
    }),
    questionPackages: Object.freeze(results.map((item) => item.questionPackage)),
    questions: Object.freeze(results.map((item) => item.question)),
  });
}

// Saved item seeds include the CP, type and slot. Reuse them verbatim instead
// of selecting again from a deck whose order or size may have changed.
export function replayTsdCoreRows(cp:string,ql:string,itemSeed:string,language:Tsd001QuestionStudioLanguage){
 const checkpoint=TSD_001_QUESTION_STUDIO_CP_IDS.find(c=>c===cp);
 const match=/:(TSD-CP-\d{3}):(TSD-QL-\d{3}):\d+$/.exec(itemSeed);
 if(!checkpoint||match?.[1]!==cp||match[2]!==ql)throw Error("TSD-001 invalid item identity");
 const en=rowsFor(checkpoint,"en",ql),native=rowsFor(checkpoint,language,ql);
 if(!en.length||en.length!==native.length)throw Error("TSD-001 unmatched locale");
 return en.map((row,i)=>({
  english:normalizeRow(row,"en",checkpoint,itemSeed).question,
  localized:normalizeRow(native[i],language,checkpoint,itemSeed).question,
 }));
}
