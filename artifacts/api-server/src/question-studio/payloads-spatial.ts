import { SPATIAL_QUESTION_STUDIO_PRODUCTION_RELEASE_V1 } from "../reasoning-v1/foundation/spatial/spatial-question-studio-integration-v6";
import type { SpatialProductionStudioQuestionV1 } from "../reasoning-v1/foundation/spatial/spatial-question-studio-production-v6";

function lifecycleRecord(question: SpatialProductionStudioQuestionV1): Record<string, unknown> {
  return (question.lifecycle ?? {}) as unknown as Record<string, unknown>;
}

function lifecycleBoolean(question: SpatialProductionStudioQuestionV1, key: string, fallback: boolean): boolean {
  const value = lifecycleRecord(question)[key];
  return typeof value === "boolean" ? value : fallback;
}

function lifecycleString(question: SpatialProductionStudioQuestionV1, key: string, fallback: string): string {
  const value = lifecycleRecord(question)[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function explanationText(question: SpatialProductionStudioQuestionV1): string {
  const labels = question.language === "hi"
    ? ["क्या देखें", "नियम", "कैसे लगाएँ", "जाँच"]
    : question.language === "pa"
      ? ["ਕੀ ਵੇਖਣਾ", "ਨਿਯਮ", "ਕਿਵੇਂ ਲਗਾਉਣਾ", "ਜਾਂਚ"]
      : ["Observe", "Rule", "Apply", "Check"];
  return [
    `${labels[0]}: ${question.explanation.observation}`,
    `${labels[1]}: ${question.explanation.rule}`,
    `${labels[2]}: ${question.explanation.application}`,
    `${labels[3]}: ${question.explanation.check}`,
  ].join("\n\n");
}

function isNumericOptionSpatialQuestion(question: SpatialProductionStudioQuestionV1): question is SpatialProductionStudioQuestionV1 & {
  renderer: { kind: "SVG_WITH_NUMERIC_OPTIONS" };
  options: readonly [number, number, number, number];
} {
  return question.renderer.kind === "SVG_WITH_NUMERIC_OPTIONS" && "options" in question && Array.isArray(question.options);
}

export function productionPayloadV5(question: SpatialProductionStudioQuestionV1) {
  const numericOptions = isNumericOptionSpatialQuestion(question);
  const persistedOptions = numericOptions ? [...question.options] : [...question.optionLabels];
  // Numeric preview option SVGs are UI-only. Persist numeric text options so Question Bank stays semantically native.
  const optionSvgs = !numericOptions && "optionSvgs" in question && Array.isArray(question.optionSvgs)
    ? question.optionSvgs
    : undefined;
  const explanationIllustrationSvg = "explanationIllustrationSvg" in question
    && typeof question.explanationIllustrationSvg === "string"
    && question.explanationIllustrationSvg.trim()
    ? question.explanationIllustrationSvg
    : undefined;
  const canonicalAnswer = numericOptions ? question.options[question.correctIndex] : question.answer;
  const questionBankStatus = lifecycleString(question, "questionBankStatus", "READY_FOR_STORAGE");
  const questionBankWritable = lifecycleBoolean(question, "questionBankWritable", true);
  const questionBankAcceptanceMode = lifecycleString(question, "questionBankAcceptanceMode", "FULL_RELEASE");
  const testEligibility = lifecycleString(question, "testEligibility", "ELIGIBLE");
  const testEligible = lifecycleBoolean(question, "testEligible", true);
  const testBuilderEligible = lifecycleBoolean(question, "testBuilderEligible", testEligible);
  const publiclyPublishable = lifecycleBoolean(question, "publiclyPublishable", true);
  const mockTestEligible = lifecycleBoolean(question, "mockTestEligible", false);
  const publicReleaseAuthorized = lifecycleBoolean(question, "publicReleaseAuthorized", false);
  const studentDeliveryAuthorized = lifecycleBoolean(question, "studentDeliveryAuthorized", false);
  const automaticStudentPublication = lifecycleBoolean(question, "automaticStudentPublication", false);
  const releaseAuthority = lifecycleString(
    question,
    "releaseAuthority",
    SPATIAL_QUESTION_STUDIO_PRODUCTION_RELEASE_V1.authority,
  );
  const sourceFreezeAuthority = "sourceFreezeAuthority" in question
    ? String(question.sourceFreezeAuthority)
    : undefined;

  return {
    text: question.stem,
    stem: question.stem,
    stimulusSvgs: question.stimulusSvgs,
    ...(optionSvgs ? { optionSvgs } : {}),
    ...(explanationIllustrationSvg ? { explanationIllustrationSvg } : {}),
    optionLabels: question.optionLabels,
    options: persistedOptions,
    correct: question.correctIndex,
    correctIndex: question.correctIndex,
    answer: question.answer,
    canonicalAnswer,
    explanation: explanationText(question),
    richExplanation: question.explanation,
    renderer: question.renderer,
    difficulty: question.difficultyBand,
    difficultyLabel: question.difficultyBand,
    patternId: question.qlId,
    qlId: question.qlId,
    qlName: question.qlName,
    proposalId: question.proposalId,
    packageId: question.packageId,
    canonicalProblemId: question.chapterCode,
    canonicalItemId: question.canonicalItemId,
    questionLanguageId: question.questionLanguageId,
    questionId: question.questionId,
    topic: "Reasoning",
    subtopic: "Spatial Reasoning",
    subject: "Reasoning Ability",
    language: question.language,
    locale: question.locale,
    seed: question.seed,
    generationSeed: question.generationSeed,
    mode: question.mode,
    contentFingerprint: question.contentFingerprint,
    localization: question.localization,
    localizationAuthority: question.localization.authority,
    runtimeMode: SPATIAL_QUESTION_STUDIO_PRODUCTION_RELEASE_V1.runtimeMode,
    reviewStatus: SPATIAL_QUESTION_STUDIO_PRODUCTION_RELEASE_V1.reviewStatus,
    questionBankStatus,
    questionBankWritable,
    questionBankAcceptanceMode,
    questionBankAcceptanceAuthority: releaseAuthority,
    testEligibility,
    testEligible,
    testBuilderEligible,
    publiclyPublishable,
    mockTestEligible,
    publicReleaseAuthorized,
    studentDeliveryAuthorized,
    manualApprovalRequired: true,
    automaticStudentPublication,
    integrationAuthority: question.integrationAuthority,
    releaseAuthority,
    ...(sourceFreezeAuthority ? { sourceFreezeAuthority } : {}),
    sourceValidation: question.validation,
    generationContext: {
      generationDomain: "reasoning-v1" as const,
      packageId: question.packageId,
      qlId: question.qlId,
      chapterCode: question.chapterCode,
      language: question.language,
      locale: question.locale,
      runtimeMode: SPATIAL_QUESTION_STUDIO_PRODUCTION_RELEASE_V1.runtimeMode,
      reviewStatus: SPATIAL_QUESTION_STUDIO_PRODUCTION_RELEASE_V1.reviewStatus,
      integrationAuthority: question.integrationAuthority,
      localizationAuthority: question.localization.authority,
      releaseAuthority,
      ...(sourceFreezeAuthority ? { sourceFreezeAuthority } : {}),
      questionStudioDiscoverable: true as const,
      registrationStatus: "REGISTERED" as const,
      persistenceAllowed: true as const,
      questionBankStatus,
      questionBankWritable,
      questionBankAcceptanceMode,
      questionBankAcceptanceAuthority: releaseAuthority,
      testEligibility,
      testEligible,
      testBuilderEligible,
      publiclyPublishable,
      mockTestEligible,
      publicReleaseAuthorized,
      studentDeliveryAuthorized,
      manualApprovalRequired: true as const,
      automaticStudentPublication,
    },
  };
}
