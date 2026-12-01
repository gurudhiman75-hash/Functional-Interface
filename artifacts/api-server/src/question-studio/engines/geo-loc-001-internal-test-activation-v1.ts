import { auditGeoLoc001ChapterClosureV1 } from "../../knowledge-v1/indian-geography/location-extent-neighbours/geo-loc-001-chapter-closure-v1";

const closure = auditGeoLoc001ChapterClosureV1();
if (!closure.valid || closure.closureOwningQuestionCount !== 648 || closure.permanentQlCount !== 108) {
  throw new Error("GEO-LOC-001 internal activation requires the audited 648-question closed corpus.");
}

/**
 * User-directed internal activation of the frozen Location corpus.
 * Every item still needs explicit editorial approval before Question Bank
 * acceptance and an explicit publication action before student delivery.
 */
export const GEO_LOC_001_INTERNAL_TEST_ACTIVATION_V1 = Object.freeze({
  authorityId: "GEO-LOC-001-QUESTION-STUDIO-INTERNAL-TEST-ACTIVATION-V1" as const,
  packageId: "GEO-LOC-001" as const,
  status: "ACTIVE_INTERNAL_TEST_ELIGIBLE" as const,
  activationReason: "USER_DIRECTED_QUESTION_BANK_AND_EXAM_USE" as const,
  activationScope: "QUESTION_STUDIO_MANUAL_APPROVAL_QUESTION_BANK_TEST_BUILDER" as const,
  sourceAuthorities: Object.freeze({
    contentClosureAuthorityId: "GEO-LOC-001-CHAPTER-CLOSURE-V1" as const,
    contentAuthorityVersion: "GEO-LOC-001-CONTENT-CLOSED-V1" as const,
    localizationAudit: "GEO-LOC-001-HI-PA-QUALITY-AUDIT-PASS" as const,
    sourceCorpusQuestionCount: 648 as const,
    permanentQlCount: 108 as const,
    supportedLanguages: Object.freeze(["en", "hi", "pa"] as const),
  }),
  authorization: Object.freeze({
    activationStatus: "ACTIVE_INTERNAL_TEST_ELIGIBLE" as const,
    authoringReviewApproved: true as const,
    localizationStatus: "QUALITY_AUDITED" as const,
    reviewOnly: false as const,
    productionReleased: false as const,
    examIndependent: true as const,
    questionStudioDiscoverable: true as const,
    questionStudioGenerationEnabled: true as const,
    reviewSurfaceRequired: true as const,
    reviewRunPersistenceAllowed: true as const,
    canonicalQuestionPersistenceAllowed: true as const,
    manualApprovalRequired: true as const,
    manualQuestionPublicationRequired: true as const,
    questionBankStatus: "READY_FOR_STORAGE" as const,
    questionBankWritable: true as const,
    questionBankAcceptanceMode: "FULL_RELEASE" as const,
    questionBankAcceptanceAuthority: "GEO-LOC-001-QUESTION-STUDIO-INTERNAL-TEST-ACTIVATION-V1" as const,
    testEligibility: "ELIGIBLE" as const,
    testEligible: true as const,
    testBuilderEligible: true as const,
    mockTestEligible: true as const,
    publiclyPublishable: true as const,
    automaticStudentPublication: false as const,
    productionReleaseAuthorized: false as const,
    contentMutationAuthorized: false as const,
    immutableCorpus: true as const,
  }),
  locks: Object.freeze({
    automaticStudentPublication: false as const,
    productionReleaseAuthorized: false as const,
    contentMutationAuthorized: false as const,
    questionBankApprovalRequired: true as const,
    studentPublicationRequiresExplicitAction: true as const,
  }),
});
