import { GEOMETRY_EXTENSIONS } from "./GEO-001/editorial-extensions";
import { generateGeoCp015StudioBatch, isGeoCp015Selector } from "./geo-cp015-exam-gap-runtime";
import {
  GEO_PERMANENT_ENGLISH_RUNTIME_DEFINITIONS_V1,
  getGeometryPermanentEnglishRuntimeDefinitionV1,
} from "./permanent-review/geometry-permanent-english-runtime-v1";
import { generateGeometryPermanentEnglishFrozenV1 } from "./permanent-review/geometry-permanent-english-freeze-v1";
import { generateGeometryPermanentMultilingualFrozenV1 } from "./permanent-review/geometry-permanent-multilingual-freeze-v1";
import { GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1 } from "./permanent-review/geometry-permanent-multilingual-freeze-proof-v1";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 } from "../../../../../question-studio/standard-lifecycle";

export type Geo001QuestionStudioLanguage = "en" | "hi" | "pa";
export type Geo001QuestionStudioCpId = `GEO-CP-${string}`;
export type Geo001QuestionStudioQlId = `GEO-QL-${string}`;
export type Geo001QuestionStudioDifficulty = "Easy" | "Medium" | "Hard";

export type Geo001StandardQuestionStudioRequest = {
  packageId?: unknown;
  archetypeId?: unknown;
  patternId?: unknown;
  topic?: unknown;
  subtopic?: unknown;
  canonicalProblemId?: unknown;
  cpId?: unknown;
  questionLanguageId?: unknown;
  difficulty?: unknown;
  language?: unknown;
  count?: unknown;
  seed?: string;
  auditDiversityOrdinal?: unknown;
};

if (!GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.lifecycle.questionStudioIntegrationAllowed) {
  throw new Error("GEO-001 Question Studio integration requires the proven multilingual freeze.");
}
if (!GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.lifecycle.multilingualFreezeProven) {
  throw new Error("GEO-001 Question Studio integration cannot run before multilingual freeze proof.");
}
if (GEO_PERMANENT_ENGLISH_RUNTIME_DEFINITIONS_V1.length !== 75) {
  throw new Error("GEO-001 Question Studio integration requires exactly 75 permanent QLs.");
}

export const GEO_001_QUESTION_STUDIO_LANGUAGES = Object.freeze([
  "en",
  "hi",
  "pa",
] as const);

export const GEO_001_QUESTION_STUDIO_QL_IDS: readonly Geo001QuestionStudioQlId[] = Object.freeze(
  [...GEO_PERMANENT_ENGLISH_RUNTIME_DEFINITIONS_V1.map(definition => definition.qlId as Geo001QuestionStudioQlId), ...GEOMETRY_EXTENSIONS.map(definition => definition.qlId)],
);

export const GEO_001_QUESTION_STUDIO_CP_IDS: readonly Geo001QuestionStudioCpId[] = Object.freeze(
  [...new Set(GEO_PERMANENT_ENGLISH_RUNTIME_DEFINITIONS_V1.map((definition) => definition.cpId))]
    .sort()
    .map((cpId) => cpId as Geo001QuestionStudioCpId),
);

if (GEO_001_QUESTION_STUDIO_QL_IDS.length !== 102 || new Set(GEO_001_QUESTION_STUDIO_QL_IDS).size !== 102) {
  throw new Error("GEO-001 Question Studio QL registry must contain exactly 102 unique QLs.");
}
if (GEO_001_QUESTION_STUDIO_CP_IDS.length !== 14) {
  throw new Error("GEO-001 Question Studio CP registry must contain exactly 14 checkpoints.");
}

const GEO_PACKAGE_DEFINITION = Object.freeze({
  packageId: "GEO-001" as const,
  topic: "Advanced Mathematics" as const,
  subtopic: "Geometry" as const,
  label: "Geometry" as const,
  cpIds: GEO_001_QUESTION_STUDIO_CP_IDS,
  qlIds: GEO_001_QUESTION_STUDIO_QL_IDS,
  supportedLanguages: GEO_001_QUESTION_STUDIO_LANGUAGES,
});

function normalizeSelector(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function normalizeDifficulty(value: unknown): Geo001QuestionStudioDifficulty | undefined {
  const text = String(value ?? "").trim().toLowerCase();
  if (!text || text === "mixed") return undefined;
  if (text === "easy") return "Easy";
  if (text === "medium" || text === "moderate") return "Medium";
  if (text === "hard") return "Hard";
  throw new Error(`Unsupported GEO-001 difficulty '${String(value)}'.`);
}

function normalizeLanguage(value: unknown): Geo001QuestionStudioLanguage {
  const language = String(value ?? "en").trim().toLowerCase();
  if (!GEO_001_QUESTION_STUDIO_LANGUAGES.includes(language as Geo001QuestionStudioLanguage)) {
    throw new Error(`GEO-001 does not support Question Studio language ${language}.`);
  }
  return language as Geo001QuestionStudioLanguage;
}

function seededHash(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function inferGeo001QuestionStudioCpFromQl(
  value: unknown,
): Geo001QuestionStudioCpId | undefined {
  const qlId = String(value ?? "").trim();
  if (!/^GEO-QL-\d{3}$/u.test(qlId)) return undefined;
  const extension = GEOMETRY_EXTENSIONS.find(candidate => candidate.qlId === qlId);
  if (extension) return extension.cpId;
  const definition = GEO_PERMANENT_ENGLISH_RUNTIME_DEFINITIONS_V1.find(
    (candidate) => candidate.qlId === qlId,
  );
  return definition?.cpId as Geo001QuestionStudioCpId | undefined;
}

export function isGeo001StandardQuestionStudioRequest(
  request: Geo001StandardQuestionStudioRequest,
): boolean {
  const packageId = normalizeSelector(request.packageId ?? request.archetypeId);
  const patternId = normalizeSelector(request.patternId);
  const topic = normalizeSelector(request.topic);
  const subtopic = normalizeSelector(request.subtopic);
  const advancedMathSelectors = new Set([
    "advanced mathematics",
    "advanced math",
    "advanced maths",
    "advanced mathematics quant",
  ]);
  return (
    packageId === "geo 001"
    || patternId.includes("geo 001")
    || (topic === "geometry" && !subtopic)
    || (advancedMathSelectors.has(topic) && subtopic === "geometry")
  );
}

export function listGeo001StandardQuestionStudioPackages() {
  return [
    {
      id: GEO_PACKAGE_DEFINITION.packageId,
      packageId: GEO_PACKAGE_DEFINITION.packageId,
      type: "quant-v4",
      section: "Quant",
      domain: "quant",
      topic: GEO_PACKAGE_DEFINITION.topic,
      subtopic: GEO_PACKAGE_DEFINITION.subtopic,
      name: `${GEO_PACKAGE_DEFINITION.packageId} ${GEO_PACKAGE_DEFINITION.label}`,
      label: GEO_PACKAGE_DEFINITION.label,
      generationDomain: "quant-v4",
      cpIds: [...GEO_PACKAGE_DEFINITION.cpIds],
      canonicalProblems: GEO_PACKAGE_DEFINITION.cpIds.map((cpId) => ({
        id: cpId,
        label: cpId,
      })),
      questionLanguageIds: [...GEO_PACKAGE_DEFINITION.qlIds],
      supportedDifficulties: ["easy", "medium", "hard"],
      supportedLanguages: [...GEO_PACKAGE_DEFINITION.supportedLanguages],
      enabled: true,
      runtimeMode: "QUESTION_STUDIO_ACTIVE",
      supportedRuntimeModes: ["QUESTION_STUDIO_ACTIVE"],
      reviewStatus: "FROZEN_MULTILINGUAL_CONTENT_AUTHORITY",
      lifecycleId: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.lifecycleId,
      lifecycleStage: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.stage,
      reviewSurfaceRequired: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.reviewSurfaceRequired,
      manualApprovalRequired: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.manualApprovalRequired,
      questionBankStatus: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.questionBankStatus,
      questionBankWritable: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.questionBankWritable,
      questionBankAcceptanceMode: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.questionBankAcceptanceMode,
      questionBankAcceptanceAuthority: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.questionBankAcceptanceAuthority,
      testEligibility: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.testEligibility,
      testEligible: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.testEligible,
      mockTestEligible: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.mockTestEligible,
      publiclyPublishable: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.publiclyPublishable,
      automaticStudentPublication: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.automaticStudentPublication,
      productionReleaseAuthorized: QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1.productionReleaseAuthorized,
      questionStudioDiscoverable: true,
    },
  ];
}

function matchingVariantIndexesForDifficulty(
  qlId: string,
  seed: string,
  difficulty: Geo001QuestionStudioDifficulty,
): number[] {
  const extension = GEOMETRY_EXTENSIONS.find(candidate => candidate.qlId === qlId);
  if (extension) return difficulty === extension.difficulty ? [0] : [];
  const definition = getGeometryPermanentEnglishRuntimeDefinitionV1(qlId);
  const matches: number[] = [];
  for (let variantIndex = 0; variantIndex < definition.prototypeIds.length; variantIndex += 1) {
    const candidate = generateGeometryPermanentEnglishFrozenV1(qlId, seed, variantIndex);
    if (candidate.difficulty === difficulty) matches.push(variantIndex);
  }
  return matches;
}

/** Source-owned availability. Never offer a difficulty without a frozen Geometry QL. */
export function listGeo001CpSupportedDifficulties(cpId: string): Geo001QuestionStudioDifficulty[] {
  if (!GEO_001_QUESTION_STUDIO_CP_IDS.includes(cpId as Geo001QuestionStudioCpId)) {
    throw new Error(`Unknown GEO-001 checkpoint ${cpId}`);
  }
  const definitions = GEO_001_QUESTION_STUDIO_QL_IDS.filter(qlId => inferGeo001QuestionStudioCpFromQl(qlId) === cpId).map(qlId => ({qlId}));
  return (["Easy", "Medium", "Hard"] as const).filter(difficulty =>
    definitions.some(definition =>
      matchingVariantIndexesForDifficulty(definition.qlId, `geo-difficulty-eligibility:${difficulty}`, difficulty).length > 0,
    ),
  );
}

function generateFrozenGeometryItem(
  qlId: string,
  seed: string,
  language: Geo001QuestionStudioLanguage,
  difficulty?: Geo001QuestionStudioDifficulty,
) {
  const definition = getGeometryPermanentEnglishRuntimeDefinitionV1(qlId);
  const matchingVariantIndexes = difficulty
    ? matchingVariantIndexesForDifficulty(qlId, seed, difficulty)
    : definition.prototypeIds.map((_prototypeId, variantIndex) => variantIndex);
  if (matchingVariantIndexes.length === 0) {
    throw new Error(`${qlId} has no ${difficulty ?? "available"} Geometry variant in the frozen source.`);
  }
  const variantIndex =
    matchingVariantIndexes[seededHash(`${qlId}:${seed}:${difficulty ?? "Mixed"}:variant`) % matchingVariantIndexes.length]!;
  if (language === "en") {
    return generateGeometryPermanentEnglishFrozenV1(qlId, seed, variantIndex);
  }
  return generateGeometryPermanentMultilingualFrozenV1(
    qlId,
    seed,
    language === "hi" ? "hi-IN" : "pa-IN",
    variantIndex,
  );
}

function buildQuestionStudioPackage(
  qlId: string,
  seed: string,
  language: Geo001QuestionStudioLanguage,
  difficulty?: Geo001QuestionStudioDifficulty,
) {
  const extension = GEOMETRY_EXTENSIONS.find(candidate => candidate.qlId === qlId);
  const generated = extension ? extension.generate(qlId, seed, language) : null;
  const item = generated ? {
    qlId, cpId: generated.cpId, learnerDecision: generated.definition.label,
    canonicalSolveModeFamilyId: `GEO-SM-${qlId.slice(-3)}`, proposalKey: generated.kind,
    prototypeId: `${extension!.code}-EXT-${generated.kind}`, prototypeSolveMode: generated.kind,
    variantIndex: generated.caseIndex, difficulty: generated.definition.difficulty,
    question: generated.stem, options: generated.options, correctIndex: generated.correctIndex,
    canonicalAnswer: generated.answer, explanation: generated.explanation,
    explanationLines: generated.explanation.split("\n"), theoremNames: [],
    stemSvg: null, diagramModel: null, diagramFingerprint: null,
    canonicalGeometryFingerprint: `${qlId}:${generated.reviewId}:${generated.answer}`,
    freezeAuthorityId: null, rawPrototypeQuestion: {validation: {ok:true,errors:[]}},
  } : generateFrozenGeometryItem(qlId, seed, language, difficulty) as any;
  if (difficulty && item.difficulty !== difficulty) {
    throw new Error(`${qlId}: requested ${difficulty} but frozen source generated ${String(item.difficulty)}.`);
  }
  const questionId = `GEO-001:${item.qlId}:${item.prototypeId}:${seed}`;
  const explanationId = `${item.qlId}:${language}:EXP`;
  const traceability = Object.freeze({
    packageId: "GEO-001",
    cpId: item.cpId,
    qlId: item.qlId,
    canonicalSolveModeFamilyId: item.canonicalSolveModeFamilyId,
    proposalKey: item.proposalKey,
    prototypeId: item.prototypeId,
    prototypeSolveMode: item.prototypeSolveMode,
    variantIndex: item.variantIndex,
    englishFreezeAuthorityId: item.freezeAuthorityId,
    multilingualFreezeAuthorityId: item.multilingualFreezeAuthorityId ?? null,
    multilingualFreezeProofAuthorityId: extension ? null : GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.authorityId,
    approvedMultilingualReviewArtifactId: extension ? null : GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.provenClaims.approvedReviewArtifactId,
    approvedMultilingualReviewArtifactDigest: extension ? null : GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.provenClaims.approvedReviewArtifactDigest,
    editorialExtensionAuthorityId: extension ? `GEO-${extension.code}-EXAM-EXTENSION-V1` : null,
  });

  return Object.freeze({
    packageId: "GEO-001" as const,
    questionId,
    canonicalProblemId: item.cpId,
    questionLanguageId: item.qlId,
    explanationId,
    qlId: item.qlId,
    qlName: item.learnerDecision,
    stem: item.question,
    options: Object.freeze([...item.options]),
    correctIndex: item.correctIndex,
    answer: item.canonicalAnswer,
    canonicalAnswer: item.canonicalAnswer,
    explanation: Object.freeze({
      lines: Object.freeze([...item.explanationLines]),
      theoremNames: Object.freeze([...item.theoremNames]),
    }),
    explanationText: item.explanation,
    difficultyBand: item.difficulty,
    language,
    stemSvg: item.stemSvg,
    diagramModel: item.diagramModel,
    canonicalGeometryFingerprint: item.canonicalGeometryFingerprint,
    diagramFingerprint: item.diagramFingerprint,
    validation: item.rawPrototypeQuestion.validation,
    runtimeMode: "QUESTION_STUDIO_ACTIVE" as const,
    reviewStatus: extension ? "EDITORIAL_EXTENSION_REVIEW_REQUIRED" as const : "FROZEN_MULTILINGUAL_CONTENT_AUTHORITY" as const,
    questionStudioDiscoverable: true,
    questionBankStatus: "NOT_STORED" as const,
    questionBankWritable: false,
    testEligibility: "INELIGIBLE" as const,
    testEligible: false,
    publiclyPublishable: false,
    traceability,
    parameters: Object.freeze({
      qlId: item.qlId,
      cpId: item.cpId,
      canonicalSolveModeFamilyId: item.canonicalSolveModeFamilyId,
      prototypeId: item.prototypeId,
      prototypeSolveMode: item.prototypeSolveMode,
      variantIndex: item.variantIndex,
      difficultyRoutingMode: extension ? (difficulty ? "EDITORIAL_EXTENSION_DIFFICULTY_MATCH" : "EDITORIAL_EXTENSION_MIXED") : (difficulty ? "FROZEN_SOURCE_DIFFICULTY_MATCH" : "FROZEN_SOURCE_MIXED"),
      sourceDifficulty: item.difficulty,
    }),
  });
}

function toQuestionStudioPreview(
  pkg: ReturnType<typeof buildQuestionStudioPackage>,
  context: { questionIndex: number; questionCount: number; seed: string },
) {
  const hasDiagram = Boolean(pkg.stemSvg);
  const canonicalAnswer = {
    kind: "symbolic",
    value: pkg.answer,
    display: pkg.answer,
    rendered: pkg.answer,
    rounding: "exact",
  };

  return {
    text: pkg.stem,
    stem: pkg.stem,
    options: [...pkg.options],
    correct: pkg.correctIndex,
    correctIndex: pkg.correctIndex,
    explanation: pkg.explanationText,
    packageExplanation: pkg.explanation,
    difficulty: pkg.difficultyBand,
    difficultyLabel: pkg.difficultyBand,
    patternId: "GEO-001",
    packageId: "GEO-001",
    section: "Quant",
    topic: GEO_PACKAGE_DEFINITION.topic,
    subtopic: GEO_PACKAGE_DEFINITION.subtopic,
    generationBackend: "quant-v4",
    debugSource: "geo-001-question-studio-standard-runtime",
    semanticMetadata: pkg.traceability,
    traceability: pkg.traceability,
    validation: pkg.validation,
    questionId: pkg.questionId,
    seed: context.seed,
    answer: pkg.answer,
    canonicalAnswer,
    runtimeMode: pkg.runtimeMode,
    reviewStatus: pkg.reviewStatus,
    questionStudioDiscoverable: pkg.questionStudioDiscoverable,
    questionBankStatus: pkg.questionBankStatus,
    questionBankWritable: pkg.questionBankWritable,
    testEligibility: pkg.testEligibility,
    testEligible: pkg.testEligible,
    publiclyPublishable: pkg.publiclyPublishable,
    packageSource: "geo-001-question-studio-standard-runtime",
    taskKind: pkg.traceability.canonicalSolveModeFamilyId,
    language: pkg.language,
    qlId: pkg.qlId,
    qlName: pkg.qlName,
    canonicalProblemId: pkg.canonicalProblemId,
    questionLanguageId: pkg.questionLanguageId,
    explanationId: pkg.explanationId,
    stemSvg: pkg.stemSvg,
    canonicalGeometryFingerprint: pkg.canonicalGeometryFingerprint,
    diagramFingerprint: pkg.diagramFingerprint,
    ...(hasDiagram
      ? {
          stimulusSvgs: [pkg.stemSvg],
          renderer: "svg",
          contentFingerprint:
            pkg.diagramFingerprint ?? pkg.canonicalGeometryFingerprint ?? undefined,
        }
      : {
          renderer: "text",
          contentFingerprint: pkg.canonicalGeometryFingerprint ?? undefined,
        }),
    metadata: {
      language: pkg.language,
      packageId: "GEO-001",
      canonicalProblemId: pkg.canonicalProblemId,
      questionLanguageId: pkg.questionLanguageId,
      explanationId: pkg.explanationId,
      qlId: pkg.qlId,
      prototypeId: pkg.traceability.prototypeId,
      prototypeSolveMode: pkg.traceability.prototypeSolveMode,
      variantIndex: pkg.traceability.variantIndex,
      canonicalSolveModeFamilyId: pkg.traceability.canonicalSolveModeFamilyId,
      runtimeMode: pkg.runtimeMode,
      reviewStatus: pkg.reviewStatus,
      questionBankStatus: pkg.questionBankStatus,
      questionBankWritable: pkg.questionBankWritable,
      testEligibility: pkg.testEligibility,
      publiclyPublishable: pkg.publiclyPublishable,
      multilingualFreezeProofAuthorityId:
        pkg.traceability.multilingualFreezeProofAuthorityId,
    },
    questionIndex: context.questionIndex,
    questionCount: context.questionCount,
    proceduralLogic: pkg.parameters,
    logic: pkg.parameters,
    debugMetadata: {
      generationDomain: "quant-v4",
      selectedPattern: "GEO-001",
      selectedArchetype: "GEO-001",
      selectedMotif: pkg.canonicalProblemId,
      canonicalProblemId: pkg.canonicalProblemId,
      questionLanguageId: pkg.questionLanguageId,
      explanationId: pkg.explanationId,
      qlId: pkg.qlId,
      taskKind: pkg.traceability.canonicalSolveModeFamilyId,
      questionIndex: context.questionIndex,
      questionCount: context.questionCount,
      questionId: pkg.questionId,
      packageSource: "geo-001-question-studio-standard-runtime",
      seed: context.seed,
      semanticMetadata: pkg.traceability,
      validatorReports: pkg.validation,
    },
  };
}

export async function generateGeo001StandardQuestionStudioBatch(
  request: Geo001StandardQuestionStudioRequest = {},
) {
  const language = normalizeLanguage(request.language);
  const difficulty = normalizeDifficulty(request.difficulty);
  const count = Math.min(
    1000,
    Math.max(1, Math.floor(Number(request.count ?? 1) || 1)),
  );

  if (isGeoCp015Selector(request.canonicalProblemId ?? request.cpId) || isGeoCp015Selector(request.questionLanguageId)) {
    return generateGeoCp015StudioBatch(request);
  }

  const explicitQlRaw = String(request.questionLanguageId ?? "").trim();
  const explicitQl = explicitQlRaw || undefined;
  if (explicitQl && !GEO_001_QUESTION_STUDIO_QL_IDS.includes(explicitQl as Geo001QuestionStudioQlId)) {
    throw new Error(`Unknown question language '${explicitQl}' for package GEO-001.`);
  }

  const explicitCpRaw = String(request.canonicalProblemId ?? request.cpId ?? "").trim();
  const explicitCp = explicitCpRaw || undefined;
  if (explicitCp && !GEO_001_QUESTION_STUDIO_CP_IDS.includes(explicitCp as Geo001QuestionStudioCpId)) {
    throw new Error(`Unknown canonical problem '${explicitCp}' for package GEO-001.`);
  }

  const inferredCp = explicitQl ? inferGeo001QuestionStudioCpFromQl(explicitQl) : undefined;
  if (explicitCp && inferredCp && explicitCp !== inferredCp) {
    throw new Error(`${explicitQl} belongs to ${inferredCp}, not ${explicitCp}.`);
  }
  const fixedCp = (explicitCp ?? inferredCp) as Geo001QuestionStudioCpId | undefined;

  const scopeDefinitions = (explicitQl ? [explicitQl] : GEO_001_QUESTION_STUDIO_QL_IDS.filter(qlId => !fixedCp || inferGeo001QuestionStudioCpFromQl(qlId) === fixedCp)).map(qlId => ({qlId}));

  const eligibilityProbeSeed = `geo-difficulty-eligibility:${difficulty ?? "Mixed"}`;
  const eligibleDefinitions = difficulty
    ? scopeDefinitions.filter((definition) =>
        matchingVariantIndexesForDifficulty(definition.qlId, eligibilityProbeSeed, difficulty).length > 0,
      )
    : scopeDefinitions;

  if (eligibleDefinitions.length === 0) {
    throw new Error(
      difficulty
        ? `GEO-001 has no ${difficulty} Question Studio QLs for ${fixedCp ?? explicitQl ?? "the selected scope"}.`
        : `GEO-001 has no Question Studio QLs for ${fixedCp ?? explicitQl ?? "the selected scope"}.`,
    );
  }

  const batchSeed =
    request.seed
    ?? `quant-v4:GEO-001:${language}:${fixedCp ?? "mixed"}:${Date.now()}:${Math.random()
      .toString(36)
      .slice(2)}`;
  const auditDiversityOrdinalRaw = Number(request.auditDiversityOrdinal);
  const auditDiversityOrdinal = Number.isInteger(auditDiversityOrdinalRaw)
    ? Math.max(0, Math.floor(auditDiversityOrdinalRaw))
    : null;
  const qlOffset = auditDiversityOrdinal == null
    ? seededHash(`${batchSeed}:ql-offset`) % eligibleDefinitions.length
    : auditDiversityOrdinal % eligibleDefinitions.length;
  const questionPackages: any[] = [];
  const questions: any[] = [];

  for (let index = 0; index < count; index += 1) {
    if (index > 0 && index % 100 === 0) {
      await new Promise((resolve) => setImmediate(resolve));
    }
    const definition = eligibleDefinitions[(qlOffset + index) % eligibleDefinitions.length]!;
    const seed = `${batchSeed}:${definition.qlId}:${index}`;
    const pkg = buildQuestionStudioPackage(definition.qlId, seed, language, difficulty);
    questionPackages.push(pkg);
    questions.push(
      toQuestionStudioPreview(pkg, {
        questionIndex: index + 1,
        questionCount: count,
        seed,
      }),
    );
  }

  return {
    generationContext: {
      generationDomain: "quant-v4",
      seed: batchSeed,
      timestamp: Date.now(),
      runtimeMode: "QUESTION_STUDIO_ACTIVE",
      reviewStatus: questionPackages.some(pkg => pkg.reviewStatus === "EDITORIAL_EXTENSION_REVIEW_REQUIRED") ? "EDITORIAL_EXTENSION_REVIEW_REQUIRED" : "FROZEN_MULTILINGUAL_CONTENT_AUTHORITY",
      questionStudioDiscoverable: true,
      questionBankStatus: "NOT_STORED",
      questionBankWritable: false,
      testEligibility: "INELIGIBLE",
      testEligible: false,
      publiclyPublishable: false,
      language,
      packageId: "GEO-001",
      canonicalProblemId: fixedCp ?? "MIXED",
      questionLanguageId: explicitQl ?? "MIXED",
      mathematicalAuthorityLanguage: "en",
      lifecyclePolicy: "QUESTION_STUDIO_REVIEW_ONLY",
      multilingualFreezeProofAuthorityId:
        GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.authorityId,
      multilingualFreezeArtifactId:
        GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.proof.artifactId,
      approvedMultilingualReviewArtifactId:
        GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.provenClaims.approvedReviewArtifactId,
    },
    questionPackages,
    questions,
  };
}

export const GEO_001_QUESTION_STUDIO_STANDARD_INTEGRATION_V1 = Object.freeze({
  authorityId: "GEO-001-QUESTION-STUDIO-STANDARD-INTEGRATION-V1",
  authorityRevision: 3,
  status: "NORMAL_QUESTION_STUDIO_INTEGRATION_IMPLEMENTED__CI_PROOF_PENDING",
  sourceMultilingualFreezeProofAuthorityId:
    GEO_PERMANENT_MULTILINGUAL_FREEZE_PROOF_V1.authorityId,
  packageId: "GEO-001",
  permanentQlCount: GEO_PERMANENT_ENGLISH_RUNTIME_DEFINITIONS_V1.length,
  editorialExtensionQlCount: GEOMETRY_EXTENSIONS.length,
  questionStudioQlCount: GEO_001_QUESTION_STUDIO_QL_IDS.length,
  cpCount: GEO_001_QUESTION_STUDIO_CP_IDS.length,
  supportedLanguages: GEO_001_QUESTION_STUDIO_LANGUAGES,
  lifecycle: Object.freeze({
    multilingualFreezeProven: true,
    normalQuestionStudioIntegrationImplemented: true,
    questionStudioActivationApplied: true,
    questionStudioDiscoverable: true,
    questionStudioIntegrationProven: false,
    questionBankWriteAllowed: false,
    questionBankWritable: false,
    testEligibilityAllowed: false,
    testEligible: false,
    publicPublicationAllowed: false,
    publiclyPublishable: false,
    prMergeAuthorized: false,
  }),
  postProofNextGate: "QUESTION_STUDIO_NORMAL_WORKFLOW_OPERATIONAL_REVIEW",
} as const);
