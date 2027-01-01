import { encodeGeneratedSpatialSvgImage } from "../lib/spatial-svg-image";
import { CND_001_QUESTION_STUDIO_REVIEW_ONLY_REGISTRATION_AUTHORITY_V1 } from "../reasoning-v1/foundation/spatial/cubes-dice-question-studio-registered-runtime-v1";
import type { CubesDiceTestBuilderQuestionV1 } from "../reasoning-v1/foundation/spatial/cubes-dice-question-studio-test-builder-runtime-v1";
import { CND_001_INTERNAL_TEST_BUILDER_ACTIVATION_AUTHORITY_V1 as ACTIVATION } from "../reasoning-v1/foundation/spatial/cubes-dice-test-builder-activation-v1";

function detailedSolutionText(question: CubesDiceTestBuilderQuestionV1): string {
  const blocks: string[] = [`Logic / Rule: ${question.solution.logicRule}`];
  for (const table of question.solution.tables) {
    blocks.push(table.title);
    blocks.push(table.headers.join(" | "));
    for (const row of table.rows) blocks.push(row.join(" | "));
  }
  question.solution.steps.forEach((step, index) => blocks.push(`${index + 1}. ${step}`));
  if (question.solution.note) blocks.push(`Note: ${question.solution.note}`);
  blocks.push(question.solution.answerLine);
  return blocks.join("\n");
}

export function buildCndQuestionBankPayloadV2(question: CubesDiceTestBuilderQuestionV1) {
  const stimulusImage = encodeGeneratedSpatialSvgImage(
    question.stimulusSvgs[0],
    `${question.qlId} Cubes and Dice figure`,
  );
  const persistedStem = `${question.stem}\n\n${stimulusImage}`;
  const scalarOptions = question.options.map((option) => String(option));

  return {
    text: persistedStem,
    stem: persistedStem,
    options: scalarOptions,
    optionLabels: [...question.optionLabels],
    correct: question.correctIndex,
    correctIndex: question.correctIndex,
    answer: question.answer,
    canonicalAnswer: question.canonicalAnswer,
    explanation: detailedSolutionText(question),
    richExplanation: question.solution,
    renderer: {
      kind: "CND_SANITIZED_STIMULUS_WITH_SCALAR_OPTIONS_V1" as const,
      sourceStimulusCount: 1 as const,
      stimulusEmbeddedAsSanitizedDataImage: true as const,
    },
    difficulty: question.difficultyBand,
    difficultyLabel: question.difficultyBand,
    patternId: question.qlId,
    qlId: question.qlId,
    qlName: question.qlName,
    packageId: "SPA-001-CND-001" as const,
    sourcePackageId: question.packageId,
    canonicalProblemId: "CND-001" as const,
    canonicalItemId: question.canonicalItemId,
    questionLanguageId: question.questionLanguageId,
    questionId: question.questionLanguageId,
    topic: "Reasoning",
    subtopic: "Cubes & Dice",
    subject: "Reasoning Ability",
    language: question.language,
    locale: question.locale,
    seed: question.seed,
    taskKind: question.taskKind,
    stemVariantId: question.stemVariantId,
    contentFingerprint: question.contentFingerprint,
    runtimeMode: "CANONICAL_REVIEW" as const,
    reviewStatus: "APPROVED_EDITORIAL_CANONICAL" as const,
    questionStudioRegistrationStatus: "REGISTERED_INTERNAL_TEST_BUILDER" as const,
    persistenceAllowed: true as const,
    questionBankStatus: ACTIVATION.questionBankStatus,
    questionBankWritable: true as const,
    questionBankAcceptanceMode: ACTIVATION.questionBankAcceptanceMode,
    questionBankAcceptanceAuthority: ACTIVATION.authorityId,
    testReleaseAuthority: ACTIVATION.authorityId,
    testEligibility: ACTIVATION.testEligibility,
    testEligible: true as const,
    testBuilderEligible: true as const,
    mockTestEligible: false as const,
    publiclyPublishable: true as const,
    publicReleaseAuthorized: false as const,
    studentDeliveryAuthorized: false as const,
    manualApprovalRequired: true as const,
    manualQuestionPublicationRequired: true as const,
    automaticStudentPublication: false as const,
    integrationAuthority: ACTIVATION.authorityId,
    sourceRegistrationAuthority:
      CND_001_QUESTION_STUDIO_REVIEW_ONLY_REGISTRATION_AUTHORITY_V1.authorityId,
    generationContext: {
      generationDomain: "reasoning-v1" as const,
      packageId: "SPA-001-CND-001" as const,
      chapterCode: "CND-001" as const,
      qlId: question.qlId,
      language: question.language,
      locale: question.locale,
      runtimeMode: "CANONICAL_REVIEW" as const,
      reviewStatus: "APPROVED_EDITORIAL_CANONICAL" as const,
      integrationAuthority: ACTIVATION.authorityId,
      questionStudioDiscoverable: true as const,
      registrationStatus: "REGISTERED_INTERNAL_TEST_BUILDER" as const,
      persistenceAllowed: true as const,
      questionBankStatus: ACTIVATION.questionBankStatus,
      questionBankWritable: true as const,
      questionBankAcceptanceMode: ACTIVATION.questionBankAcceptanceMode,
      questionBankAcceptanceAuthority: ACTIVATION.authorityId,
      testReleaseAuthority: ACTIVATION.authorityId,
      testEligibility: ACTIVATION.testEligibility,
      testEligible: true as const,
      testBuilderEligible: true as const,
      mockTestEligible: false as const,
      publiclyPublishable: true as const,
      publicReleaseAuthorized: false as const,
      studentDeliveryAuthorized: false as const,
      manualApprovalRequired: true as const,
      manualQuestionPublicationRequired: true as const,
      automaticStudentPublication: false as const,
    },
  } as const;
}
