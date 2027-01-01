import { generateListedReasoningBatch, isListedReasoningRequest, listedReasoningPackages } from "./reasoning-v1-listed-chapters-v1";
import { matchesGames, generateGames, gamesPackage } from "../../reasoning-v1/topics/Games-and-Tournament/GAM-001/studio";
import { matchesMatrix, generateMatrix, matrixPackage } from "../../reasoning-v1/topics/Matrix/MAT-001/studio";
import {
  generateVen001ExamBatch,
  isVen001ExamRequest,
} from "../../reasoning-v1/topics/Venn-Diagrams/VEN-001/exam-v2/index.ts";
import {
  OPS_QL_ENTRIES,
  OPS_QL_FREEZE_VERSION,
  type OpsCheckpointId,
  type OpsQlId,
} from "../../reasoning-v1/topics/Mathematical-Operations/OPS-001/registry";
import {
  generateAuditedOpsQuestion,
  type OpsAuditedLanguage,
} from "../../reasoning-v1/topics/Mathematical-Operations/OPS-001/runtime/audited-generator";
import { generateOpsPairedCompoundPresentation } from "../../reasoning-v1/topics/Mathematical-Operations/OPS-001/runtime/paired-compound-presentation";
import { enrichQuestionStudioPackageCpTitles } from "../package-metadata";
import type { OpsInstanceDifficulty } from "../../reasoning-v1/topics/Mathematical-Operations/OPS-001/runtime/final-audit-remediation";
import type {
  QuestionStudioEngineAdapter,
  QuestionStudioGenerationRequest,
  QuestionStudioGenerationResult,
  QuestionStudioLanguage,
  QuestionStudioPackageDefinition,
} from "../engine-types";
import {
  COA_CP012_APPROVED_QUESTION_STUDIO_PACKAGE,
  generateCoaCp012ApprovedQuestionStudioBatch,
  isCoaCp012ApprovedQuestionStudioRequest,
} from "../../reasoning-v1/topics/Course-of-Action/COA-001/cp012-internal-eligibility-approved";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 } from "../standard-lifecycle";
import {
  DIR001_STANDARD_REVIEW_ONLY_PACKAGE_V1,
  generateDir001QuestionStudioBatch,
  isDir001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Direction-Sense/DIR-001/dir-001-question-studio-integration";
import { CLK_001_QUESTION_STUDIO_PACKAGE } from "../../reasoning-v1/topics/Clocks/CLK-001/question-studio-integration";
import {
  generateClk001ExamBatch,
  isClk001ExamRequest,
} from "../../reasoning-v1/topics/Clocks/CLK-001/exam-v2/index.ts";
import {
  COD_001_STANDARD_QUESTION_STUDIO_PACKAGE,
  generateCod001QuestionStudioBatch,
  isCod001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Coding-Decoding/COD-001/question-studio-integration";
import {
  COD_002_QUESTION_STUDIO_PACKAGE,
  generateCod002QuestionStudioBatch,
  isCod002QuestionStudioRequest,
} from "../../reasoning-v1/topics/Coding-Decoding/COD-002/question-studio-integration";
import {
  INE_001_QUESTION_STUDIO_PACKAGE,
  generateIne001QuestionStudioBatch,
  isIne001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Inequality/INE-001/question-studio-integration";
import {
  ASM_001_QUESTION_STUDIO_PACKAGE,
  generateAsm001QuestionStudioBatch,
  isAsm001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Assertion-and-Reason/ASM-001/question-studio-integration";
import {
  FLR_001_QUESTION_STUDIO_PACKAGE,
  generateFlr001QuestionStudioBatch,
  isFlr001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Floor-and-Flat-Arrangement/FLR-001/question-studio-integration";
import {
  SEA_002_QUESTION_STUDIO_PACKAGE,
  isSea002QuestionStudioRequest,
} from "../../reasoning-v1/topics/SeatingArrangement/SEA-002/question-studio-integration";
import {
  SEA_003_QUESTION_STUDIO_PACKAGE,
  isSea003QuestionStudioRequest,
} from "../../reasoning-v1/topics/SeatingArrangement/SEA-003/question-studio-integration";
import {
  DM001_STANDARD_REVIEW_ONLY_PACKAGE_V1,
  generateDm001QuestionStudioBatch,
  isDm001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Decision-Making/DM-001/question-studio-integration.ts";
import {
  MIS_001_QUESTION_STUDIO_PACKAGE,
  generateMis001QuestionStudioBatch,
  isMis001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Missing-Number/MIS-001/question-studio-integration";
import {
  ARG_001_STANDARD_QUESTION_STUDIO_PACKAGE,
  generateArg001StandardQuestionStudioBatch,
  isArg001StandardQuestionStudioRequest,
} from "../../reasoning-v1/topics/Statement-and-Arguments/ARG-001/question-studio-integration.ts";
import {
  SIF_001_QUESTION_STUDIO_PACKAGE,
  generateSif001QuestionStudioBatch,
  isSif001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Statement-and-Inference/SIF-001/question-studio-adapter.ts";
import {
  STC_001_QUESTION_STUDIO_PACKAGE,
  generateStc001QuestionStudioBatch,
  isStc001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Statement-and-Conclusion/STC-001/question-studio-integration.ts";
import {
  SYL_001_STANDARD_QUESTION_STUDIO_PACKAGE,
  generateSyl001QuestionStudioBatch,
  isSyl001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Syllogism/SYL-001/question-studio-integration";
import {
  VEN_001_QUESTION_STUDIO_PACKAGE,
} from "../../reasoning-v1/topics/Venn-Diagrams/VEN-001/question-studio-integration.ts";

import { applyReasoningControlledNovelMixV1 } from "../../reasoning-v1/shared/reasoning-novelty-live-mix-v1";

import {
  ALP_001_STANDARD_QUESTION_STUDIO_PACKAGE,
  generateAlp001QuestionStudioBatch,
  isAlp001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Alphabet-Test/ALP-001/question-studio-integration";
import {
  CAE001_STANDARD_QUESTION_STUDIO_PACKAGE_V1,
  generateCae001QuestionStudioBatch,
  isCae001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Cause-and-Effect/CAE-001/question-studio-integration";
import { WFM_002_QUESTION_STUDIO_PACKAGE, generateWfm002QuestionStudioBatch, isWfm002QuestionStudioRequest } from "../../reasoning-v1/topics/Word-Formation/WFM-002/question-studio-integration";
import { DIR_002_QUESTION_STUDIO_PACKAGE, generateDir002QuestionStudioBatch, isDir002QuestionStudioRequest } from "../../reasoning-v1/topics/Direction-Sense/DIR-002/question-studio-integration";
import { SEA_004_QUESTION_STUDIO_PACKAGE, isSea004QuestionStudioRequest } from "../../reasoning-v1/topics/SeatingArrangement/SEA-004/question-studio-integration";
import { generateSeatingQuestionStudioBatchV2 } from "../../reasoning-v1/topics/SeatingArrangement/question-studio-v2";
import { polishBlrBatch, polishBlrQuestion } from "../../reasoning-v1/topics/Blood-Relations/BLR-001/learner-explanation-polish-v1";
import {
  BLR001_STANDARD_QUESTION_STUDIO_PACKAGE_V1,
  generateBlr001ChapterQuestionStudioBatch,
  isBlr001ChapterQuestionStudioRequest,
} from "../../reasoning-v1/topics/Blood-Relations/BLR-001/question-studio-chapter-integration";
import {
  generateBlr001StandardQuestionStudioBatch,
  listBlr001StandardQuestionStudioPackages,
} from "../../reasoning-v1/topics/Blood-Relations/BLR-001/question-studio-standard-integration";
import {
  generateIop001StandardQuestionStudioBatch,
  IOP_001_QUESTION_STUDIO_PACKAGE,
} from "../../reasoning-v1/topics/InputOutput/IOP-001/question-studio-standard-integration";

import {
  CAL001_STANDARD_QUESTION_STUDIO_PACKAGE_V1,
  generateCal001StandardQuestionStudioBatch,
  isCal001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Calendar/CAL-001/question-studio-integration";

import { polishWfmBatch } from "../../reasoning-v1/topics/Word-Formation/WFM-001/learner-explanation-v1.ts";
import {
  WFM001_STANDARD_REVIEW_ONLY_PACKAGE_V1,
  generateWfm001QuestionStudioBatch,
  isWfm001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Word-Formation/WFM-001/question-studio-integration.ts";
import {
  RNK001_STANDARD_REVIEW_ONLY_PACKAGE_V1,
  generateRnk001QuestionStudioBatch,
  isRnk001QuestionStudioRequest,
} from "../../reasoning-v1/topics/Ranking-and-Order/RNK-001/question-studio-integration";
import { RNK_002_QUESTION_STUDIO_PACKAGE, generateRnk002QuestionStudioBatch, isRnk002QuestionStudioRequest } from "../../reasoning-v1/topics/Ranking-and-Order/RNK-002/question-studio-integration";

export const OPS001_QUESTION_STUDIO_PACKAGE_ID_V1 = "OPS-001" as const;
export const OPS001_QUESTION_STUDIO_RUNTIME_MODE_V1 = "review-only" as const;
export const OPS001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1 =
  "OPS-001-FINAL-AUDIT-REMEDIATION-V1" as const;

type OpsExamProfile = "SSC_MODERN" | "BANKING" | "PUNJAB_STATE" | "GENERIC";

// These legacy checkpoint generators were previously exposed through quant-v4
// solely because the Quant dispatcher imported their source modules. Preserve
// all eight package IDs and original runtime modes under their native Reasoning
// owner; never make their review candidates student-publishable.
const coaReviewLocks = {
  ...QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1, lifecycleStage: 'REVIEW_ONLY', lifecycleStatus: 'REVIEW_ONLY',
  questionBankAcceptanceMode: undefined, reviewOnly: true, persistenceAllowed: false,
  manualEditorialApproval: "PENDING", internalQuestionBankEligibility: false,
  internalTestEligibility: false, internalMockEligibility: false,
} as const;
const nativeBlrSourceCards = listBlr001StandardQuestionStudioPackages();
const nativeReasoningSourceCards = [
  ...nativeBlrSourceCards,
  IOP_001_QUESTION_STUDIO_PACKAGE,
];
const nativeBlrSourceIds = new Set(nativeBlrSourceCards.map((card) => card.packageId));

function nativeReasoningSourceCard(card: (typeof nativeReasoningSourceCards)[number]): QuestionStudioPackageDefinition {
  return {
    engineId: "reasoning-v1",
    packageId: card.packageId,
    subject: "Reasoning Ability",
    topic: card.subtopic,
    subtopic: card.subtopic,
    label: card.label,
    enabled: card.enabled,
    cpIds: [...card.cpIds],
    supportedLanguages: [...card.supportedLanguages],
    supportedDifficulties: ["Easy", "Medium", "Hard"],
    difficultyFilterSupported: true,
    runtimeMode: card.runtimeMode,
    supportedRuntimeModes: [...card.supportedRuntimeModes],
    // Native checkpoint sources are review-only and already require manual approval.
    // Declare the review surface explicitly for production chapter admission.
    reviewSurfaceRequired: true,
    manualApprovalRequired: true,
    questionBankStatus: "NOT_STORED",
    questionBankWritable: false,
    testEligibility: "INELIGIBLE",
    testEligible: false,
    mockTestEligible: false,
    publiclyPublishable: false,
    automaticStudentPublication: false,
    productionReleaseAuthorized: false,
    metadata: {
      sourceEngineId: "reasoning-v1",
      sourceRegistration: "NATIVE_REASONING_CHECKPOINT",
      existingGenerationRestrictionsPreserved: true,
    },
  };
}

const lifecycle = QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1;
const qlIds = OPS_QL_ENTRIES.map((entry) => entry.qlId) as OpsQlId[];
const cpIds = [
  ...new Set(OPS_QL_ENTRIES.map((entry) => entry.checkpointId)),
] as OpsCheckpointId[];

const SSC_WEIGHTED_QLS: readonly OpsQlId[] = [
  "OPS-QL-012",
  "OPS-QL-014",
  "OPS-QL-016",
  "OPS-QL-017",
  "OPS-QL-024",
  "OPS-QL-025",
  "OPS-QL-026",
  "OPS-QL-026",
  "OPS-QL-027",
  "OPS-QL-001",
  "OPS-QL-002",
  "OPS-QL-010",
  "OPS-QL-028",
  "OPS-QL-029",
];
const BANKING_WEIGHTED_QLS: readonly OpsQlId[] = [
  "OPS-QL-001",
  "OPS-QL-003",
  "OPS-QL-008",
  "OPS-QL-010",
  "OPS-QL-012",
  "OPS-QL-014",
  "OPS-QL-017",
  "OPS-QL-028",
  "OPS-QL-029",
  "OPS-QL-030",
  "OPS-QL-031",
];
const PUNJAB_WEIGHTED_QLS: readonly OpsQlId[] = [
  "OPS-QL-001",
  "OPS-QL-003",
  "OPS-QL-008",
  "OPS-QL-012",
  "OPS-QL-014",
  "OPS-QL-018",
  "OPS-QL-021",
  "OPS-QL-024",
  "OPS-QL-026",
  "OPS-QL-028",
];

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeCount(value: number | undefined): number {
  if (value == null) return 5;
  if (!Number.isInteger(value) || value < 1 || value > 50) {
    throw new Error("OPS-001 review batches require count between 1 and 50");
  }
  return value;
}

function normalizeLanguage(
  value: QuestionStudioGenerationRequest["language"],
): QuestionStudioLanguage {
  const language = value ?? "en";
  if (language === "en" || language === "hi" || language === "pa")
    return language;
  throw new Error(`OPS-001 does not support language ${String(value)}`);
}

function normalizeDifficulty(
  value: unknown,
): OpsInstanceDifficulty | undefined {
  const normalized = text(value).toLowerCase();
  if (!normalized || normalized === "mixed") return undefined;
  if (normalized === "easy") return "Easy";
  if (normalized === "medium" || normalized === "moderate") return "Medium";
  if (normalized === "hard") return "Hard";
  throw new Error(
    `OPS-001 difficulty must be Easy, Medium, Hard or Mixed; received ${String(value)}`,
  );
}

function resolveExamProfile(value: unknown): OpsExamProfile {
  const normalized = text(value).toLowerCase();
  if (!normalized) return "GENERIC";
  if (/\bssc\b|cgl|chsl|cpo|mts|gd constable/u.test(normalized))
    return "SSC_MODERN";
  if (/ibps|sbi|bank|rrb officer|clerk|po\b/u.test(normalized))
    return "BANKING";
  if (/punjab|psssb|ppsc|patwari|pspcl/u.test(normalized))
    return "PUNJAB_STATE";
  return "GENERIC";
}

function hash(value: string): number {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function isQlId(value: string): value is OpsQlId {
  return qlIds.includes(value as OpsQlId);
}

function isCheckpointId(value: string): value is OpsCheckpointId {
  return cpIds.includes(value as OpsCheckpointId);
}

function resolveQlPool(request: QuestionStudioGenerationRequest): OpsQlId[] {
  const selectors = [
    request.patternId,
    request.canonicalProblemId,
    request.questionLanguageId,
  ]
    .map((value) => text(value).toUpperCase())
    .filter(Boolean);
  const qlMatches = [...new Set(selectors.filter(isQlId))];
  const cpMatches = [...new Set(selectors.filter(isCheckpointId))];
  const allowed = new Set<string>([
    OPS001_QUESTION_STUDIO_PACKAGE_ID_V1,
    ...qlIds,
    ...cpIds,
  ]);
  const unknownOpsSelector = selectors.find(
    (selector) => selector.startsWith("OPS-") && !allowed.has(selector),
  );
  if (unknownOpsSelector)
    throw new Error(`Unknown OPS-001 selector ${unknownOpsSelector}`);
  if (qlMatches.length > 1)
    throw new Error(`Conflicting OPS-001 QL selectors ${qlMatches.join(", ")}`);
  if (cpMatches.length > 1)
    throw new Error(
      `Conflicting OPS-001 checkpoint selectors ${cpMatches.join(", ")}`,
    );

  const qlId = qlMatches[0];
  const checkpointId = cpMatches[0];
  if (qlId && checkpointId) {
    const entry = OPS_QL_ENTRIES.find((candidate) => candidate.qlId === qlId)!;
    if (entry.checkpointId !== checkpointId)
      throw new Error(
        `${qlId} is owned by ${entry.checkpointId}, not ${checkpointId}`,
      );
  }
  if (qlId) return [qlId];
  if (checkpointId)
    return OPS_QL_ENTRIES.filter(
      (entry) => entry.checkpointId === checkpointId,
    ).map((entry) => entry.qlId);
  return [...qlIds];
}

function weightedPool(
  pool: readonly OpsQlId[],
  profile: OpsExamProfile,
): OpsQlId[] {
  if (pool.length !== qlIds.length) return [...pool];
  const weights =
    profile === "SSC_MODERN"
      ? SSC_WEIGHTED_QLS
      : profile === "BANKING"
        ? BANKING_WEIGHTED_QLS
        : profile === "PUNJAB_STATE"
          ? PUNJAB_WEIGHTED_QLS
          : [];
  return [...pool, ...weights.filter((qlId) => pool.includes(qlId))];
}

function shouldUseSscPairedSurface(
  profile: OpsExamProfile,
  qlId: OpsQlId,
  seed: string,
): boolean {
  return (
    profile === "SSC_MODERN" &&
    qlId === "OPS-QL-026" &&
    hash(`${seed}:paired-surface`) % 2 === 0
  );
}

function generateOne(
  qlId: OpsQlId,
  numericSeed: number,
  language: OpsAuditedLanguage,
  profile: OpsExamProfile,
  itemSeed: string,
) {
  return shouldUseSscPairedSurface(profile, qlId, itemSeed)
    ? generateOpsPairedCompoundPresentation(numericSeed, language)
    : generateAuditedOpsQuestion(qlId, numericSeed, language);
}

function resolveInstance(
  preferredQl: OpsQlId,
  pool: readonly OpsQlId[],
  baseSeed: string,
  index: number,
  language: OpsAuditedLanguage,
  profile: OpsExamProfile,
  requestedDifficulty: OpsInstanceDifficulty | undefined,
) {
  const qlCandidates = [
    preferredQl,
    ...pool.filter((qlId) => qlId !== preferredQl),
  ];
  const attemptLimit = requestedDifficulty ? 160 : 1;
  for (const qlId of qlCandidates) {
    for (let attempt = 0; attempt < attemptLimit; attempt += 1) {
      const itemSeed = `${baseSeed}:${qlId}:${index}:attempt:${attempt}`;
      const numericSeed = hash(itemSeed);
      try {
        const english = generateOne(qlId, numericSeed, "en", profile, itemSeed);
        if (!requestedDifficulty || english.instanceDifficulty.difficulty === requestedDifficulty) {
          const generated = language === "en" ? english : generateOne(qlId, numericSeed, language, profile, itemSeed);
          return { qlId, generated, itemSeed, numericSeed, attempt };
        }
      } catch {
        continue;
      }
    }
  }
  throw new Error(
    requestedDifficulty
      ? `OPS-001 could not produce a ${requestedDifficulty} instance for the requested QL/checkpoint scope without relabelling difficulty.`
      : "OPS-001 could not produce a valid deterministic instance for the requested scope.",
  );
}

export function replayOps001Question(
  cpId: string, qlId: string, itemSeed: string, seed: number, language: OpsAuditedLanguage, exam: unknown,
) {
  const entry = OPS_QL_ENTRIES.find(candidate => candidate.qlId === qlId);
  if (!entry || hash(itemSeed) !== seed) throw new Error("OPS-001 native replay identity mismatch");
  const profile = resolveExamProfile(exam);
  const english = generateOne(entry.qlId, seed, "en", profile, itemSeed);
  const question = language === "en" ? english : generateOne(entry.qlId, seed, language, profile, itemSeed);
  if (question.checkpointId !== cpId || english.proof.semanticFingerprint !== question.proof.semanticFingerprint) {
    throw new Error("OPS-001 native replay failed checkpoint or semantic parity");
  }
  return {
    stem: question.stem.trim(),
    explanation: explanationText(question),
    options: question.options.map(option => option.value.trim()),
    correctIndex: question.correctIndex,
  };
}

function explanationText(
  question: ReturnType<typeof generateAuditedOpsQuestion>,
): string {
  return [
    question.explanation.ruleStatement,
    ...question.explanation.steps.map(
      (step) => `${step.label}:\n${step.expression} → ${step.result}`,
    ),
    question.explanation.conclusion,
  ].join("\n\n");
}

function isOps001Request(request: QuestionStudioGenerationRequest): boolean {
  const packageId = text(request.packageId).toUpperCase();
  if (packageId) return packageId === OPS001_QUESTION_STUDIO_PACKAGE_ID_V1;
  const selectors = [
    request.patternId,
    request.canonicalProblemId,
    request.questionLanguageId,
  ].map((value) => text(value).toUpperCase());
  if (
    selectors.some(
      (selector) =>
        selector.startsWith("OPS-QL-") || selector.startsWith("OPS-CP-"),
    )
  )
    return true;
  const topic = text(request.topic).toLowerCase();
  const subtopic = text(request.subtopic).toLowerCase();
  return (
    topic === "mathematical operations" || subtopic === "symbol substitution"
  );
}

export const OPS001_STANDARD_REVIEW_ONLY_PACKAGE_V1: QuestionStudioPackageDefinition =
  {
    engineId: "reasoning-v1",
    packageId: OPS001_QUESTION_STUDIO_PACKAGE_ID_V1,
    subject: "Reasoning",
    topic: "Mathematical Operations",
    subtopic: "Symbol Substitution",
    label: "Reasoning · Mathematical Operations · OPS-001",
    enabled: true,
    cpIds: [...cpIds],
    supportedLanguages: ["en", "hi", "pa"],
    supportedDifficulties: ["Easy", "Medium", "Hard"],
    difficultyFilterSupported: true,
    mixedDifficultySupported: true,
    runtimeMode: OPS001_QUESTION_STUDIO_RUNTIME_MODE_V1,
    supportedRuntimeModes: [OPS001_QUESTION_STUDIO_RUNTIME_MODE_V1],
    lifecycleId: lifecycle.lifecycleId,
    lifecycleStage: lifecycle.stage,
    reviewSurfaceRequired: lifecycle.reviewSurfaceRequired,
    manualApprovalRequired: lifecycle.manualApprovalRequired,
    questionBankStatus: lifecycle.questionBankStatus,
    questionBankWritable: lifecycle.questionBankWritable,
    questionBankAcceptanceMode: lifecycle.questionBankAcceptanceMode,
    questionBankAcceptanceAuthority: lifecycle.questionBankAcceptanceAuthority,
    testEligibility: lifecycle.testEligibility,
    testEligible: lifecycle.testEligible,
    mockTestEligible: lifecycle.mockTestEligible,
    publiclyPublishable: lifecycle.publiclyPublishable,
    automaticStudentPublication: lifecycle.automaticStudentPublication,
    productionReleaseAuthorized: lifecycle.productionReleaseAuthorized,
    metadata: {
      registrationAuthorityId: OPS001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1,
      qlFreezeVersion: OPS_QL_FREEZE_VERSION,
      qlCount: qlIds.length,
      permanentQlRange: "OPS-QL-001..OPS-QL-031",
      deterministicGeneration: true,
      reviewOnly: true,
      difficultyCalibrationStatus: "INSTANCE_DERIVED_V1",
      difficultySelectionStatus: "BOUNDED_GENERATION_MATCH",
      productionDifficultyClaimsAuthorized: true,
      examProfileControlStatus: "ACTIVE_QL_WEIGHTING_AND_SSC_PRESENTATION",
      supportedExamProfiles: [
        "SSC_MODERN",
        "BANKING",
        "PUNJAB_STATE",
        "GENERIC",
      ],
      optionCountPolicy: "CURRENT_REVIEW_SURFACE_4_OPTIONS",
      fiveOptionBankingDeliveryImplemented: false,
    },
  };

export const reasoningV1QuestionStudioAdapter: QuestionStudioEngineAdapter = {
  engineId: "reasoning-v1",

  listPackages() {
    return [
      gamesPackage,
      matrixPackage,
      OPS001_STANDARD_REVIEW_ONLY_PACKAGE_V1,
      ALP_001_STANDARD_QUESTION_STUDIO_PACKAGE,
      BLR001_STANDARD_QUESTION_STUDIO_PACKAGE_V1,
      ...nativeReasoningSourceCards.map(nativeReasoningSourceCard),
      CAE001_STANDARD_QUESTION_STUDIO_PACKAGE_V1,
      CAL001_STANDARD_QUESTION_STUDIO_PACKAGE_V1,
      DIR001_STANDARD_REVIEW_ONLY_PACKAGE_V1,
      DIR_002_QUESTION_STUDIO_PACKAGE,
      CLK_001_QUESTION_STUDIO_PACKAGE,
      COD_001_STANDARD_QUESTION_STUDIO_PACKAGE,
      COD_002_QUESTION_STUDIO_PACKAGE,
      INE_001_QUESTION_STUDIO_PACKAGE,
      ASM_001_QUESTION_STUDIO_PACKAGE,
      FLR_001_QUESTION_STUDIO_PACKAGE,
      SEA_002_QUESTION_STUDIO_PACKAGE,
      SEA_003_QUESTION_STUDIO_PACKAGE,
      SEA_004_QUESTION_STUDIO_PACKAGE,
      DM001_STANDARD_REVIEW_ONLY_PACKAGE_V1,
      RNK001_STANDARD_REVIEW_ONLY_PACKAGE_V1,
      RNK_002_QUESTION_STUDIO_PACKAGE,
      MIS_001_QUESTION_STUDIO_PACKAGE,
      WFM001_STANDARD_REVIEW_ONLY_PACKAGE_V1,
      WFM_002_QUESTION_STUDIO_PACKAGE,
      COA_CP012_APPROVED_QUESTION_STUDIO_PACKAGE,
      // The universal chapter queue requires a manual review boundary.
      // Keep the standalone approved internal generator and its grants separate.
      { ...COA_CP012_APPROVED_QUESTION_STUDIO_PACKAGE, ...coaReviewLocks,
        packageId: "COA-001-REVIEW", label: "Course of Action · Chapter review",
        metadata: { ...COA_CP012_APPROVED_QUESTION_STUDIO_PACKAGE.metadata, ...coaReviewLocks } },
      ARG_001_STANDARD_QUESTION_STUDIO_PACKAGE,
      SIF_001_QUESTION_STUDIO_PACKAGE,
      STC_001_QUESTION_STUDIO_PACKAGE,
      SYL_001_STANDARD_QUESTION_STUDIO_PACKAGE,
      VEN_001_QUESTION_STUDIO_PACKAGE,
      ...listedReasoningPackages(),
    ].map(enrichQuestionStudioPackageCpTitles);
  },

  async generate(
    request: QuestionStudioGenerationRequest,
  ): Promise<QuestionStudioGenerationResult> {
    if (isListedReasoningRequest(request)) return generateListedReasoningBatch(request);
    if (matchesGames(request)) return generateGames(request);
    if (matchesMatrix(request)) return generateMatrix(request);
    if (request.packageId === IOP_001_QUESTION_STUDIO_PACKAGE.packageId) {
      const source = generateIop001StandardQuestionStudioBatch(request);
      return {
        questions: source.questions.map((question) => ({ ...question })),
        generationContext: { ...source.generationContext, engineId: "reasoning-v1" },
      };
    }
    if (request.packageId && nativeBlrSourceIds.has(request.packageId)) {
      const source = generateBlr001StandardQuestionStudioBatch(request);
      return {
        questions: source.questions.map((question) => polishBlrQuestion({ ...question })),
        generationContext: { ...source.generationContext, engineId: "reasoning-v1" },
      };
    }
    if (isVen001ExamRequest(request)) {
      return generateVen001ExamBatch(request);
    }
    if (isSyl001QuestionStudioRequest(request)) {
      return generateSyl001QuestionStudioBatch(request);
    }
    if (isArg001StandardQuestionStudioRequest(request)) {
      return generateArg001StandardQuestionStudioBatch(request);
    }
    if (isSif001QuestionStudioRequest(request)) {
      return generateSif001QuestionStudioBatch(request);
    }
    if (isStc001QuestionStudioRequest(request)) {
      return generateStc001QuestionStudioBatch(request);
    }
    if (isBlr001ChapterQuestionStudioRequest(request)) {
      // exam-v2 builds every question fresh from a seed, so no novelty mix is layered on top
      return polishBlrBatch(await generateBlr001ChapterQuestionStudioBatch(request));
    }
    if (isCae001QuestionStudioRequest(request)) {
      // exam-v2 builds every question from the authored bank, so no novelty mix is layered on top
      return generateCae001QuestionStudioBatch(request);
    }
    if (isAlp001QuestionStudioRequest(request)) {
      const source = await generateAlp001QuestionStudioBatch(request);
      return applyReasoningControlledNovelMixV1(request, source);
    }
    if (isCal001QuestionStudioRequest(request)) {
      // exam-v2 builds every question fresh from a seed, so no novelty mix is layered on top
      return generateCal001StandardQuestionStudioBatch(request);
    }
    if (isClk001ExamRequest(request)) {
      // exam-v2 builds every question fresh from a seed, so no novelty mix is layered on top
      return generateClk001ExamBatch(request);
    }
    if (isSea004QuestionStudioRequest(request)) {
      return generateSeatingQuestionStudioBatchV2({ ...request, packageId: "SEA-004" }) as any;
    }
    if (isCod002QuestionStudioRequest(request)) {
      return generateCod002QuestionStudioBatch(request);
    }
    if (isCod001QuestionStudioRequest(request)) {
      return generateCod001QuestionStudioBatch(request);
    }
    if (isIne001QuestionStudioRequest(request)) {
      return generateIne001QuestionStudioBatch(request);
    }
    if (isAsm001QuestionStudioRequest(request)) {
      return generateAsm001QuestionStudioBatch(request);
    }
    if (isFlr001QuestionStudioRequest(request)) {
      return generateFlr001QuestionStudioBatch(request);
    }
    if (isSea002QuestionStudioRequest(request)) {
      return generateSeatingQuestionStudioBatchV2({ ...request, packageId: "SEA-002" }) as any;
    }
    if (isSea003QuestionStudioRequest(request)) {
      return generateSeatingQuestionStudioBatchV2({ ...request, packageId: "SEA-003" }) as any;
    }
    if (isDm001QuestionStudioRequest(request)) {
      return generateDm001QuestionStudioBatch(request);
    }
    // RNK-002 must be checked before RNK-001, which claims every RNK-QL / RNK-CP selector and the topic.
    if (isRnk002QuestionStudioRequest(request)) {
      return generateRnk002QuestionStudioBatch(request);
    }
    if (isRnk001QuestionStudioRequest(request)) {
      const source = await generateRnk001QuestionStudioBatch(request);
      return applyReasoningControlledNovelMixV1(request, source);
    }
    if (isWfm002QuestionStudioRequest(request)) {
      return generateWfm002QuestionStudioBatch(request);
    }
    if (isWfm001QuestionStudioRequest(request)) {
      return polishWfmBatch(generateWfm001QuestionStudioBatch(request) as any) as any;
    }
    if (isMis001QuestionStudioRequest(request)) {
      return generateMis001QuestionStudioBatch(request);
    }
    // DIR-002 must be checked before DIR-001, which claims every DIR-QL / DIR-CP selector and the topic.
    if (isDir002QuestionStudioRequest(request)) {
      return generateDir002QuestionStudioBatch(request);
    }
    if (isDir001QuestionStudioRequest(request)) {
      const source = await generateDir001QuestionStudioBatch(request);
      return applyReasoningControlledNovelMixV1(request, source);
    }
    if (request.packageId === "COA-001-REVIEW") {
      const cpId = request.canonicalProblemId?.startsWith("COA-CP-") ? request.canonicalProblemId : undefined;
      const batch = await generateCoaCp012ApprovedQuestionStudioBatch({
        ...request, packageId: "COA-001", cpId,
        canonicalProblemId: cpId ? undefined : request.canonicalProblemId,
      });
      const review = { ...coaReviewLocks, packageId: request.packageId };
      return {
        ...batch, ...review,
        questions: batch.questions.map(q => ({ ...q, ...review })),
        generationContext: { ...batch.generationContext, ...review },
      };
    }
    if (
      isCoaCp012ApprovedQuestionStudioRequest(
        request as Readonly<Record<string, unknown>>,
      )
    ) {
      return generateCoaCp012ApprovedQuestionStudioBatch(request);
    }
    if (!isOps001Request(request))
      throw new Error(
        `reasoning-v1 cannot resolve package ${String(request.packageId ?? request.topic ?? "unknown")}`,
      );
    if (
      request.runtimeMode &&
      request.runtimeMode !== OPS001_QUESTION_STUDIO_RUNTIME_MODE_V1
    ) {
      throw new Error(
        `OPS-001 only supports ${OPS001_QUESTION_STUDIO_RUNTIME_MODE_V1} runtime during review`,
      );
    }

    const language = normalizeLanguage(request.language);
    const count = normalizeCount(request.count);
    const requestedDifficulty = normalizeDifficulty(request.difficulty);
    const profile = resolveExamProfile(request.exam);
    const basePool = resolveQlPool(request);
    const pool = weightedPool(basePool, profile);
    const baseSeed = text(request.seed) || "ops001-question-studio-audited-v1";
    const start = hash(`${baseSeed}:${profile}:ql-start`) % pool.length;
    const questions: Record<string, unknown>[] = [];

    for (let index = 0; index < count; index += 1) {
      const preferredQl = pool[(start + index) % pool.length]!;
      const resolved = resolveInstance(
        preferredQl,
        basePool,
        baseSeed,
        index,
        language,
        profile,
        requestedDifficulty,
      );
      const { qlId, generated, itemSeed, numericSeed, attempt } = resolved;
      const entry = OPS_QL_ENTRIES.find(
        (candidate) => candidate.qlId === qlId,
      )!;
      const options = generated.options.map((option) => option.value);
      const questionId = `OPS-001:${qlId}:${numericSeed}:${language}`;
      const difficulty = generated.instanceDifficulty.difficulty;

      questions.push({
        ...lifecycle,
        id: questionId,
        questionId,
        packageId: OPS001_QUESTION_STUDIO_PACKAGE_ID_V1,
        patternId: qlId,
        qlId,
        cpId: generated.checkpointId,
        checkpointId: generated.checkpointId,
        candidateId: generated.candidateId,
        solveMode: generated.solveMode,
        taskKind: generated.taskKind,
        subject: "Reasoning",
        topic: "Mathematical Operations",
        subtopic: "Symbol Substitution",
        language,
        locale: generated.locale,
        stem: generated.stem,
        text: generated.stem,
        options,
        correctIndex: generated.correctIndex,
        correct: generated.correctIndex,
        answer: generated.answer,
        canonicalAnswer: options[generated.correctIndex],
        explanation: explanationText(
          generated as ReturnType<typeof generateAuditedOpsQuestion>,
        ),
        packageExplanation: generated.explanation,
        renderer: generated.renderer,
        difficulty,
        difficultyLabel: difficulty,
        difficultyScore: generated.instanceDifficulty.score,
        difficultyFactors: generated.instanceDifficulty.factors,
        difficultyCalibrationStatus: "INSTANCE_DERIVED_V1",
        requestedDifficulty: request.difficulty ?? null,
        requestedDifficultyApplied: requestedDifficulty
          ? difficulty === requestedDifficulty
          : false,
        difficultySearchAttempts: attempt + 1,
        requestedExam: request.exam ?? null,
        examProfile: profile,
        examProfileApplied: profile !== "GENERIC",
        optionCountProfileApplied: false,
        optionCountPolicy: "CURRENT_REVIEW_SURFACE_4_OPTIONS",
        generationSeed: itemSeed,
        numericSeed,
        registrationStatus: "REGISTERED_REVIEW_ONLY",
        registrationAuthorityId:
          OPS001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1,
        questionStudioDiscoverable: true,
        questionStudioGenerationEnabled: true,
        runtimeRegistered: true,
        reviewOnly: true,
        readOnly: true,
        productionReleased: false,
        presentationMode: generated.metadata.presentationMode ?? "DEFAULT",
        traceability: {
          packageId: OPS001_QUESTION_STUDIO_PACKAGE_ID_V1,
          qlId,
          checkpointId: generated.checkpointId,
          candidateId: generated.candidateId,
          qlFreezeVersion: OPS_QL_FREEZE_VERSION,
          solverRoute: generated.proof.solverRoute,
          semanticFingerprint: generated.proof.semanticFingerprint,
        },
        validation: {
          unique: generated.proof.unique,
          eligibleCandidateCount: generated.proof.eligibleCandidateCount,
          survivingCandidateCount: generated.proof.survivingCandidateCount,
          teachingTraceVerified:
            generated.metadata.teachingTraceVerified === true,
          difficultyDerivedFromInstance:
            generated.metadata.difficultyDerivedFromInstance === true,
          seedUsedAsDifficultyInput:
            generated.metadata.seedUsedAsDifficultyInput === true,
        },
        semanticMetadata: {
          qlId,
          checkpointId: entry.checkpointId,
          solveMode: entry.solveMode,
          answerSemantic:
            generated.metadata.presentationAnswerSemantic ??
            entry.answerSemantic,
          sourceFamilyIds: entry.sourceFamilyIds,
          ambiguityPoolId: entry.ambiguityPoolId,
          explanationStrategyId: entry.explanationStrategyId,
        },
      });
    }

    const sourceResult: QuestionStudioGenerationResult = {
      questions,
      generationContext: {
        ...lifecycle,
        engineId: "reasoning-v1",
        packageId: OPS001_QUESTION_STUDIO_PACKAGE_ID_V1,
        runtimeMode: OPS001_QUESTION_STUDIO_RUNTIME_MODE_V1,
        registrationStatus: "REGISTERED_REVIEW_ONLY",
        registrationAuthorityId:
          OPS001_QUESTION_STUDIO_REGISTRATION_AUTHORITY_V1,
        qlFreezeVersion: OPS_QL_FREEZE_VERSION,
        permanentQlCount: qlIds.length,
        permanentQlIds: [...qlIds],
        cpIds: [...cpIds],
        language,
        requestedDifficulty: requestedDifficulty ?? "Mixed",
        difficultyFilterApplied: Boolean(requestedDifficulty),
        difficultyCalibrationStatus: "INSTANCE_DERIVED_V1",
        requestedExam: request.exam ?? null,
        examProfile: profile,
        examProfileApplied: profile !== "GENERIC",
        optionCountPolicy: "CURRENT_REVIEW_SURFACE_4_OPTIONS",
        fiveOptionBankingDeliveryImplemented: false,
        seed: baseSeed,
        count,
      },
    };
    return applyReasoningControlledNovelMixV1(request, sourceResult);
  },
};
