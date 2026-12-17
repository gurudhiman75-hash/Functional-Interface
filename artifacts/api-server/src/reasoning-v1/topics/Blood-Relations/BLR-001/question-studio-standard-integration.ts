import {
  BLR_CP001_QUESTION_STUDIO_PACKAGE_ID,
  BLR_CP002_QUESTION_STUDIO_PACKAGE_ID,
  BLR_CP003_QUESTION_STUDIO_PACKAGE_ID,
  BLR_CP004_QUESTION_STUDIO_PACKAGE_ID,
  BLR_CP005_QUESTION_STUDIO_PACKAGE_ID,
  type BlrChapterStudioPackageId,
} from "./question-studio-chapter-adapter";
import { BLR_CP006_QUESTION_STUDIO_PACKAGE_ID } from "./BLR-CP-006/question-studio-review-adapter";
import {
  assertBlrStandardMappingIntegrity,
  BLR_001_POST_CLOSURE_MAPPING_PROOF_AUTHORITY,
} from "./question-studio-post-closure-proof";
import { BLR_CP007_QUESTION_STUDIO_PACKAGE_ID } from "./BLR-CP-007/question-studio-review-adapter";
import { BLR2_RECORD_AUTHORITY, blr2QlIds, previewBlr2Checkpoint } from "./exam-v2/blr2-runtime";

export const BLR_001_STANDARD_QUESTION_STUDIO_LANGUAGES = ["en", "hi", "pa"] as const;
export type Blr001StandardLanguage = (typeof BLR_001_STANDARD_QUESTION_STUDIO_LANGUAGES)[number];
export type Blr001StandardDifficulty = "Easy" | "Medium" | "Hard";

export type Blr001StandardPackageId =
  | BlrChapterStudioPackageId
  | typeof BLR_CP006_QUESTION_STUDIO_PACKAGE_ID
  | typeof BLR_CP007_QUESTION_STUDIO_PACKAGE_ID;

export type Blr001StandardQuestionStudioRequest = Readonly<{
  packageId?: string;
  archetypeId?: string;
  patternId?: string;
  topic?: string;
  subtopic?: string;
  canonicalProblemId?: string;
  cpId?: string;
  difficulty?: Blr001StandardDifficulty | string | number;
  language?: Blr001StandardLanguage;
  questionLanguageId?: string;
  seed?: string;
  count?: number;
}>;

const PACKAGE_SPECS = [
  {
    packageId: BLR_CP001_QUESTION_STUDIO_PACKAGE_ID,
    checkpointId: "BLR-CP-001",
    label: "Named Blood Relations",
    qlIds: blr2QlIds("BLR-CP-001"),
    supportedLanguages: ["en", "hi", "pa"],
    releaseEligibleAfterApproval: false,
  },
  {
    packageId: BLR_CP002_QUESTION_STUDIO_PACKAGE_ID,
    checkpointId: "BLR-CP-002",
    label: "Pointing & Introduction Relations",
    qlIds: blr2QlIds("BLR-CP-002"),
    supportedLanguages: ["en", "hi", "pa"],
    releaseEligibleAfterApproval: false,
  },
  {
    packageId: BLR_CP003_QUESTION_STUDIO_PACKAGE_ID,
    checkpointId: "BLR-CP-003",
    label: "Family Sets, Status & Lineage",
    qlIds: blr2QlIds("BLR-CP-003"),
    supportedLanguages: ["en", "hi", "pa"],
    releaseEligibleAfterApproval: false,
  },
  {
    packageId: BLR_CP004_QUESTION_STUDIO_PACKAGE_ID,
    checkpointId: "BLR-CP-004",
    label: "Family Counting & Composition",
    qlIds: blr2QlIds("BLR-CP-004"),
    supportedLanguages: ["en", "hi", "pa"],
    releaseEligibleAfterApproval: false,
  },
  {
    packageId: BLR_CP005_QUESTION_STUDIO_PACKAGE_ID,
    checkpointId: "BLR-CP-005",
    label: "Possibility & Uncertainty",
    qlIds: blr2QlIds("BLR-CP-005"),
    supportedLanguages: ["en", "hi", "pa"],
    releaseEligibleAfterApproval: false,
  },
  {
    packageId: BLR_CP006_QUESTION_STUDIO_PACKAGE_ID,
    checkpointId: "BLR-CP-006",
    label: "Coded Relation Decoding",
    qlIds: blr2QlIds("BLR-CP-006"),
    supportedLanguages: ["en", "hi", "pa"],
    releaseEligibleAfterApproval: false,
  },
  {
    packageId: BLR_CP007_QUESTION_STUDIO_PACKAGE_ID,
    checkpointId: "BLR-CP-007",
    label: "Advanced Coded Blood Relations",
    qlIds: blr2QlIds("BLR-CP-007"),
    supportedLanguages: ["en", "hi", "pa"],
    releaseEligibleAfterApproval: true,
  },
] as const satisfies readonly {
  packageId: Blr001StandardPackageId;
  checkpointId: string;
  label: string;
  qlIds: readonly string[];
  supportedLanguages: readonly string[];
  releaseEligibleAfterApproval: boolean;
}[];

type PackageSpec = (typeof PACKAGE_SPECS)[number];

type SourcePreview = Readonly<{
  generationContext: Record<string, any>;
  questions: readonly Record<string, any>[];
}>;

function selectedPackage(request: Blr001StandardQuestionStudioRequest): PackageSpec | undefined {
  const explicit = String(request.packageId ?? request.archetypeId ?? "").trim().toUpperCase();
  if (explicit) {
    return PACKAGE_SPECS.find((entry) => entry.packageId === explicit);
  }
  const pattern = String(request.patternId ?? "").trim().toUpperCase();
  if (pattern) {
    const byPattern = PACKAGE_SPECS.find((entry) => pattern === entry.packageId || pattern.includes(entry.checkpointId));
    if (byPattern) return byPattern;
  }
  const qlId = String(request.canonicalProblemId ?? request.cpId ?? "").trim().toUpperCase();
  if (qlId) {
    const byQl = PACKAGE_SPECS.find((entry) => (entry.qlIds as readonly string[]).includes(qlId));
    if (byQl) return byQl;
  }
  const topic = String(request.topic ?? "").trim().toLowerCase();
  const subtopic = String(request.subtopic ?? "").trim().toLowerCase();
  if (topic === "blood relations" || subtopic === "blood relations" || (topic === "reasoning" && subtopic.includes("blood"))) {
    return PACKAGE_SPECS[0];
  }
  return undefined;
}

function normalizeDifficulty(value: unknown): Blr001StandardDifficulty | undefined {
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (normalized === "easy") return "Easy";
    if (normalized === "medium" || normalized === "moderate") return "Medium";
    if (normalized === "hard") return "Hard";
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    if (value >= 6) return "Hard";
    if (value >= 3) return "Medium";
    return "Easy";
  }
  return undefined;
}

function requestedQlId(spec: PackageSpec, request: Blr001StandardQuestionStudioRequest) {
  const ids = [request.canonicalProblemId, request.cpId,
    ...[request.questionLanguageId, request.patternId].filter(v=>String(v??"").trim().toUpperCase().startsWith("BLR-QL-"))]
    .map(v=>String(v??"").trim().toUpperCase()).filter(Boolean);
  if (new Set(ids).size>1) throw new Error("Conflicting BLR QL selectors");
  const explicit = ids[0];
  if (!explicit) return undefined;
  if (!(spec.qlIds as readonly string[]).includes(explicit)) {
    throw new Error(`${explicit} does not belong to ${spec.checkpointId}.`);
  }
  return explicit;
}

function sourcePreview(
  spec: PackageSpec,
  request: Blr001StandardQuestionStudioRequest,
): SourcePreview {
  const language = request.language ?? "en";
  if (!(spec.supportedLanguages as readonly string[]).includes(language)) {
    throw new Error(`${spec.checkpointId} does not support Question Studio language '${language}'.`);
  }
  return previewBlr2Checkpoint({
    checkpointId: spec.checkpointId,
    language,
    qlId: requestedQlId(spec, request),
    difficulty: normalizeDifficulty(request.difficulty),
    questionLanguageId: /^BLR-QL-\d+$/i.test(request.questionLanguageId?.trim() ?? "") ? undefined : request.questionLanguageId,
    seed: request.seed,
    count: request.count,
  }) as SourcePreview;
}

function sourceAuthority(_spec: PackageSpec, _language: Blr001StandardLanguage, source: Record<string, any>) {
  return String(source.traceability?.recordAuthority ?? BLR2_RECORD_AUTHORITY);
}

function compactLearnerExplanation(source: Record<string, any>) {
  const explanation = source.explanation ?? {};
  const {
    shortcut: _shortcut,
    commonTrap: _commonTrap,
    examShortcut: _examShortcut,
    commonTraps: _commonTraps,
    optionAnalysis: _optionAnalysis,
    distractorAnalysis: _distractorAnalysis,
    ...useful
  } = explanation;

  const steps =
    Array.isArray(explanation.steps) ? explanation.steps
      : Array.isArray(explanation.stepByStepSolution) ? explanation.stepByStepSolution
        : Array.isArray(explanation.solutionPhases) ? explanation.solutionPhases
          : Array.isArray(explanation.graphAudit) ? explanation.graphAudit
            : [];

  return {
    ...useful,
    steps: [...steps],
    conclusion: explanation.conclusion,
  };
}

function explanationText(source: Record<string, any>) {
  const explanation = compactLearnerExplanation(source);
  return [
    ...(Array.isArray(explanation.steps) ? explanation.steps : []),
    explanation.conclusion,
  ].filter(Boolean).map(String).join("\n\n");
}

function toStandardQuestion(
  spec: PackageSpec,
  language: Blr001StandardLanguage,
  source: Record<string, any>,
) {
  const releaseEligibleAfterApproval = spec.releaseEligibleAfterApproval;
  const prompt = String(source.sharedPrompt ?? "").trim();
  const learnerStem = String(source.stem ?? "").trim();
  const text = prompt ? `${prompt}\n\n${learnerStem}` : learnerStem;
  const authority = sourceAuthority(spec, language, source);
  const questionBankStatus = "NOT_STORED";
  const testEligibility = "INELIGIBLE";
  const reviewStatus = "REVIEW_REQUIRED";

  const mapped = {
    text,
    stem: text,
    originalStem: learnerStem,
    sharedPrompt: prompt,
    options: [...(source.options ?? [])],
    correct: source.correctIndex,
    correctIndex: source.correctIndex,
    answer: source.answer,
    canonicalAnswer: source.answer,
    explanation: explanationText(source),
    richExplanation: compactLearnerExplanation(source),
    difficulty: source.difficultyBand,
    difficultyLabel: source.difficultyBand,
    patternId: spec.packageId,
    packageId: spec.packageId,
    section: "Reasoning",
    topic: "Reasoning",
    subtopic: "Blood Relations",
    chapterId: "BLR-001",
    checkpointId: spec.checkpointId,
    qlId: source.qlId,
    language,
    locale: source.locale,
    generationBackend: "reasoning-v1",
    debugSource: "reasoning-v1-blr-001-standard-question-studio",
    traceability: source.traceability,
    validation: source.validation,
    questionId: source.questionId,
    localizedQuestionId: source.questionLanguageId,
    canonicalItemId: source.canonicalItemId,
    questionLanguageId: source.questionLanguageId,
    explanationId: source.explanationId,
    seed: source.parameters?.seed,
    renderer: source.renderer,
    reasoningGraph: source.reasoningGraph,
    runtimeMode: "STANDARD_QUESTION_STUDIO",
    reviewStatus,
    questionBankStatus,
    questionBankWritable: false,
    questionBankEligible: false,
    testEligibility,
    testEligible: false,
    mockTestEligible: false,
    publiclyPublishable: false,
    automaticStudentPublication: false,
    publicReleaseStatus: "LOCKED",
    reviewOnly: true,
    manualApprovalRequired: true,
    releaseEligibleAfterApproval,
    releaseFreezeStatus: "REVIEW_ONLY",
    integrationAuthority: authority,
    sourceSafety: source.safety,
    sourceParameters: source.parameters,
    postClosureMappingProofAuthority: BLR_001_POST_CLOSURE_MAPPING_PROOF_AUTHORITY,
    postClosureMappingProofVerified: true as const,
  } as const;
  assertBlrStandardMappingIntegrity(source, mapped);
  return mapped;
}

export function isBlr001StandardQuestionStudioRequest(request: Blr001StandardQuestionStudioRequest) {
  return Boolean(selectedPackage(request));
}

export function listBlr001StandardQuestionStudioPackages() {
  return PACKAGE_SPECS.map((spec) => ({
    id: spec.packageId,
    packageId: spec.packageId,
    type: "reasoning-v1",
    section: "Reasoning",
    domain: "reasoning",
    topic: "Reasoning",
    subtopic: "Blood Relations",
    chapterId: "BLR-001",
    checkpointId: spec.checkpointId,
    name: `${spec.checkpointId} ${spec.label}`,
    label: `${spec.checkpointId} · ${spec.label}`,
    generationDomain: "reasoning-v1",
    cpIds: [...spec.qlIds],
    qlIds: [...spec.qlIds],
    canonicalProblems: spec.qlIds.map((qlId) => ({ id: qlId, label: qlId })),
    supportedDifficulties: ["Easy", "Medium", "Hard"],
    supportedLanguages: [...spec.supportedLanguages],
    enabled: true,
    releaseEligibleAfterApproval: spec.releaseEligibleAfterApproval,
    runtimeMode: "STANDARD_QUESTION_STUDIO",
    supportedRuntimeModes: ["STANDARD_QUESTION_STUDIO"],
  }));
}

export function generateBlr001StandardQuestionStudioBatch(
  request: Blr001StandardQuestionStudioRequest = {},
) {
  const spec = selectedPackage(request);
  if (!spec) throw new Error("A Blood Relations Question Studio package is required.");
  const language = request.language ?? "en";
  const source = sourcePreview(spec, request);
  const questions = source.questions.map((question) =>
    toStandardQuestion(spec, language, question),
  );
  return {
    generationContext: {
      ...source.generationContext,
      generationDomain: "reasoning-v1" as const,
      chapterId: "BLR-001" as const,
      checkpointId: spec.checkpointId,
      packageId: spec.packageId,
      language,
      runtimeMode: "STANDARD_QUESTION_STUDIO" as const,
      questionStudioRegistrationStatus: "REGISTERED_STANDARD" as const,
      questionStudioStagingStatus: "STANDARD_REVIEW_QUEUE" as const,
      persistenceAllowed: false as const,
      reviewStatus: "REVIEW_REQUIRED" as const,
      questionBankStatus: "NOT_STORED" as const,
      testEligibility: "INELIGIBLE" as const,
      publiclyPublishable: false as const,
      automaticStudentPublication: false as const,
      manualApprovalRequired: true as const,
      releaseEligibleAfterApproval: spec.releaseEligibleAfterApproval,
      postClosureMappingProofAuthority: BLR_001_POST_CLOSURE_MAPPING_PROOF_AUTHORITY,
      postClosureMappingProofVerified: true as const,
    },
    questionPackages: [],
    questions,
  };
}