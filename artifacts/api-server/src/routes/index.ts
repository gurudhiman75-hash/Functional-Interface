import { Router, type IRouter, type RequestHandler } from "express";

function lazyRouter(loader: () => Promise<{ default: IRouter }>): RequestHandler {
  let routerPromise: Promise<IRouter> | null = null;
  return (req, res, next) => {
    routerPromise ??= loader().then((module) => module.default);
    void routerPromise
      .then((loadedRouter) => loadedRouter(req, res, next))
      .catch(next);
  };
}

function lazyExactRouter(
  pathname: string,
  loader: () => Promise<{ default: IRouter }>,
): RequestHandler {
  let routerPromise: Promise<IRouter> | null = null;
  return (req, res, next) => {
    if (req.path !== pathname) {
      next();
      return;
    }
    routerPromise ??= loader().then((module) => module.default);
    void routerPromise
      .then((loadedRouter) => loadedRouter(req, res, next))
      .catch(next);
  };
}

// Keep route modules out of the shared registry chunk. Each router is loaded
// only when a request reaches its mount, preventing a public API request from
// importing the entire admin / Question Studio / content-engine graph.
const healthRouter = lazyRouter(() => import("./health"));
const usersRouter = lazyRouter(() => import("./users"));
const categoriesRouter = lazyRouter(() => import("./categories"));
const subcategoriesRouter = lazyRouter(() => import("./subcategories"));
const testsRouter = lazyRouter(() => import("./tests"));
const learningResourcesRouter = lazyRouter(() => import("./learning-resources"));
const mobileHomeRouter = lazyRouter(() => import("./mobile-home"));
const mobilePagesRouter = lazyRouter(() => import("./mobile-pages"));
const mobilePromotionsRouter = lazyRouter(() => import("./mobile-promotions"));
const mobilePushDevicesRouter = lazyRouter(() => import("./mobile-push-devices"));
const mobileContentPlanningRouter = lazyRouter(() => import("./mobile-content-planning"));
const mobileConfigurationRouter = lazyRouter(() => import("./mobile-configuration"));
const mobileAnalyticsRouter = lazyRouter(() => import("./mobile-analytics"));
const webExamPagesRouter = lazyRouter(() => import("./web-exam-pages"));
const learnPracticeRouter = lazyRouter(() => import("./learn-practice"));
const publicPracticeRouter = lazyRouter(() => import("./public-practice"));
const adminLearningResourcesRouter = lazyRouter(() => import("./admin-learning-resources"));
const adminLearningResourceEditorRouter = lazyRouter(() => import("./admin-learning-resource-editor"));
const adminNotesStudioJobListRouter = lazyRouter(() => import("./admin-notes-studio-job-list"));
const adminNotesStudioRouter = lazyRouter(() => import("./admin-notes-studio"));
const adminNotesStudioBriefEditorRouter = lazyRouter(() => import("./admin-notes-studio-brief-editor"));
const adminNotesStudioResearchReviewRouter = lazyRouter(() => import("./admin-notes-studio-research-review"));
const adminNotesStudioSourcePolicyRouter = lazyRouter(() => import("./admin-notes-studio-source-policy"));
const adminNotesStudioSourceCoverageRouter = lazyRouter(() => import("./admin-notes-studio-source-coverage"));
const adminNotesStudioSourcePackProposalsRouter = lazyRouter(() => import("./admin-notes-studio-source-pack-proposals"));
const adminNotesStudioCoverageReviewRouter = lazyRouter(() => import("./admin-notes-studio-coverage-review"));
const adminNotesStudioEvidenceRouter = lazyRouter(() => import("./admin-notes-studio-evidence"));
const adminNotesStudioSectionsRouter = lazyRouter(() => import("./admin-notes-studio-sections"));
const adminNotesStudioQualityRouter = lazyRouter(() => import("./admin-notes-studio-quality"));
const adminNotesStudioApprovalRouter = lazyRouter(() => import("./admin-notes-studio-approval"));
const adminNotesStudioReleaseRouter = lazyRouter(() => import("./admin-notes-studio-release"));
const adminNotesStudioOperationsRouter = lazyRouter(() => import("./admin-notes-studio-operations"));
const adminNotesStudioPlanningRouter = lazyRouter(() => import("./admin-notes-studio-planning"));
const adminNotesStudioSourceLibraryRouter = lazyRouter(() => import("./admin-notes-studio-source-library"));
const adminNotesStudioV2GenerationRouter = lazyRouter(() => import("./admin-notes-studio-v2-generation"));
const adminNotesStudioV2ProgressRouter = lazyRouter(() => import("./admin-notes-studio-v2-progress"));
const adminNotesStudioV2MetadataRouter = lazyRouter(() => import("./admin-notes-studio-v2-metadata"));
const adminNotesStudioV2Router = lazyRouter(() => import("./admin-notes-studio-v2"));
const adminNotesStudioV2ReviewStateRouter = lazyRouter(() => import("./admin-notes-studio-v2-review-state"));
const adminAuditEventsHardeningRouter = lazyRouter(() => import("./admin-audit-events-hardening"));
const adminAccessControlHardeningRouter = lazyRouter(() => import("./admin-access-control-hardening"));
const adminAccessControlRouter = lazyRouter(() => import("./admin-access-control"));
const adminAttemptExportsRouter = lazyRouter(() => import("./admin-attempt-exports"));
const adminAttemptInvestigationsRouter = lazyRouter(() => import("./admin-attempt-investigations"));
const adminAttemptIntegrityRouter = lazyRouter(() => import("./admin-attempt-integrity"));
const adminAttemptsRouter = lazyRouter(() => import("./admin-attempts"));
const adminBusinessAnalyticsRouter = lazyRouter(() => import("./admin-business-analytics"));
const adminWebTrafficAnalyticsRouter = lazyRouter(() => import("./admin-web-traffic-analytics"));
const adminContentQualityRouter = lazyRouter(() => import("./admin-content-quality"));
const adminExamConfigurationRouter = lazyRouter(() => import("./admin-exam-configuration"));
const adminCatalogBrandingRouter = lazyRouter(() => import("./admin-catalog-branding"));
const adminMobileHomeRouter = lazyRouter(() => import("./admin-mobile-home"));
const adminMobilePagesRouter = lazyRouter(() => import("./admin-mobile-pages"));
const adminMediaRouter = lazyRouter(() => import("./admin-media"));
const adminMobilePromotionsRouter = lazyRouter(() => import("./admin-mobile-promotions"));
const adminMobileNotificationsRouter = lazyRouter(() => import("./admin-mobile-notifications"));
const adminMobileContentPlanningRouter = lazyRouter(() => import("./admin-mobile-content-planning"));
const adminMobileConfigurationRouter = lazyRouter(() => import("./admin-mobile-configuration"));
const adminMobileAnalyticsRouter = lazyRouter(() => import("./admin-mobile-analytics"));
const adminWebExamPagesRouter = lazyRouter(() => import("./admin-web-exam-pages"));
const adminCommerceCouponsRouter = lazyRouter(() => import("./admin-commerce-coupons"));
const adminCommerceEntitlementsRouter = lazyRouter(() => import("./admin-commerce-entitlements"));
const adminCommerceOrdersRouter = lazyRouter(() => import("./admin-commerce-orders"));
const adminCommerceProductsRouter = lazyRouter(() => import("./admin-commerce-products"));
const adminQuestionAnalyticsQualityRouter = lazyRouter(() => import("./admin-question-analytics-quality"));
const adminQuestionAnalyticsDetailRouter = lazyRouter(() => import("./admin-question-analytics-detail"));
const adminQuestionAnalyticsRouter = lazyRouter(() => import("./admin-question-analytics"));
const adminTestAnalyticsQualityRouter = lazyRouter(() => import("./admin-test-analytics-quality"));
const adminTestAnalyticsRouter = lazyRouter(() => import("./admin-test-analytics"));
const adminContentIntelligenceRouter = lazyRouter(() => import("./admin-content-intelligence"));
const adminContentReviewRouter = lazyRouter(() => import("./admin-content-review"));
const adminQuestionStudioCapabilitiesRouter = lazyExactRouter("/capabilities", () => import("./admin-question-studio-capabilities"));
const adminQuestionStudioReviewPageRouter = lazyExactRouter("/review-page", () => import("./admin-question-studio"));
const adminQuestionStudioRegistryRouter = lazyRouter(() => import("./admin-question-studio-registry"));
const adminQuestionBulkWorkflowRouter = lazyRouter(() => import("./admin-question-bulk-workflow"));
const adminQuestionLifecycleHardeningRouter = lazyRouter(() => import("./admin-question-lifecycle-hardening"));
const adminQuestionTaxonomyHardeningRouter = lazyRouter(() => import("./admin-question-taxonomy-hardening"));
const adminQuestionTaxonomyStudioSyncRouter = lazyRouter(() => import("./admin-question-taxonomy-studio-sync"));
const adminUploadsRouter = lazyRouter(() => import("./admin-question-uploads"));
const adminQuestionsRouter = lazyRouter(() => import("./admin-questions"));
const adminStudentDirectoryResilientRouter = lazyRouter(() => import("./admin-student-directory-resilient"));
const adminStudentDirectoryHardeningRouter = lazyRouter(() => import("./admin-student-directory-hardening"));
const adminStudentFirebaseSyncRouter = lazyRouter(() => import("./admin-student-firebase-sync"));
const adminStudentProfileManagementRouter = lazyRouter(() => import("./admin-student-profile-management"));
const adminStudentAccountRecoveryRouter = lazyRouter(() => import("./admin-student-account-recovery"));
const adminStudentRecoveryRequestsRouter = lazyRouter(() => import("./admin-student-recovery-requests"));
const adminStudentLifecycleConsistencyRouter = lazyRouter(() => import("./admin-student-lifecycle-consistency"));
const adminStudentOperationsRouter = lazyRouter(() => import("./admin-student-operations"));
const adminStudentDisableActionsRouter = lazyRouter(() => import("./admin-student-disable-actions"));
const adminStudentActionsRouter = lazyRouter(() => import("./admin-student-actions"));
const adminStudentsRouter = lazyRouter(() => import("./admin-students"));
const adminRequestFailuresRouter = lazyRouter(() => import("./admin-request-failures"));
const adminSystemHealthActionsRouter = lazyRouter(() => import("./admin-system-health-actions"));
const adminSystemHealthRedactionRouter = lazyRouter(() => import("./admin-system-health-redaction"));
const adminSystemHealthRouter = lazyRouter(() => import("./admin-system-health"));
const adminTaxonomyCoverageRouter = lazyRouter(() => import("./admin-taxonomy-coverage"));
const adminTaxonomyRouter = lazyRouter(() => import("./admin-taxonomy"));
const adminTestBlueprintAssemblyRouter = lazyRouter(() => import("./admin-test-blueprint-assembly"));
const adminTestBlueprintsRouter = lazyRouter(() => import("./admin-test-blueprints"));
const adminTestBulkWorkflowRouter = lazyRouter(() => import("./admin-test-bulk-workflow"));
const adminTestLocalizationGateRouter = lazyRouter(() => import("./admin-test-localization-gate"));
const adminTestSeriesRouter = lazyRouter(() => import("./admin-test-series"));
const adminTestQaGateRouter = lazyRouter(() => import("./admin-test-qa-gate"));
const adminTestQaRouter = lazyRouter(() => import("./admin-test-qa"));
const adminTestTranslationsRouter = lazyRouter(() => import("./admin-test-translations"));
const adminTestQuestionPickerRouter = lazyRouter(() => import("./admin-test-question-picker"));
const adminTestsRouter = lazyRouter(() => import("./admin-tests"));
const adminTranslationActionsRouter = lazyRouter(() => import("./admin-translation-actions"));
const adminTranslationHardeningRouter = lazyRouter(() => import("./admin-translation-hardening"));
const adminTranslationsRouter = lazyRouter(() => import("./admin-translations"));
const canonicalCommerceAccessGuardRouter = lazyRouter(() => import("./canonical-commerce-access-guard"));
const canonicalCommerceCheckoutRouter = lazyRouter(() => import("./canonical-commerce-checkout"));
const canonicalCommercePurchasesRouter = lazyRouter(() => import("./canonical-commerce-purchases"));
const publishedTestsRouter = lazyRouter(() => import("./published-tests"));
const publishedTestMultilingualRunnerRouter = lazyRouter(() => import("./published-test-multilingual-runner"));
const publishedTestRunnerRouter = lazyRouter(() => import("./published-test-runner"));
const attemptReliabilityRouter = lazyRouter(() => import("./attempt-reliability"));
const canonicalAttemptResultsRouter = lazyRouter(() => import("./canonical-attempt-results"));
const canonicalStudentReadRouter = lazyRouter(() => import("./canonical-student-read"));
const studentAccountDeletionRouter = lazyRouter(() => import("./student-account-deletion"));
const studentAccountRecoveryRouter = lazyRouter(() => import("./student-account-recovery"));
const studentProfileRouter = lazyRouter(() => import("./student-profile"));
const studentExamPreferencesRouter = lazyRouter(() => import("./student-exam-preferences"));
const studentTestSeriesRouter = lazyRouter(() => import("./student-test-series"));
const retiredLegacyRouter = lazyRouter(() => import("./retired-legacy"));


const router: IRouter = Router();
router.use(healthRouter);
// Switch due scheduled tests live (throttled to once a minute per instance;
// waits at most 10s (Cloud Run throttles CPU after the response, so the work must finish first) so a slow database cannot stall ordinary requests).
router.use((_req, _res, next) => {
  const timeout = new Promise<void>((resolve) => setTimeout(resolve, 10_000));
  Promise.race([
    import("../lib/scheduled-test-activation").then((m) => m.maybeActivateDueScheduledTests()),
    timeout,
  ]).catch(() => undefined).finally(() => next());
});
// Public products must resolve before unrelated routers with router-wide authentication.
// Checkout and purchase history enforce authentication inside their own handlers.
router.use(canonicalCommerceCheckoutRouter);
router.use(canonicalCommercePurchasesRouter);
router.use("/account-recovery", studentAccountRecoveryRouter);
router.use("/users", studentAccountDeletionRouter);
router.use("/users", studentExamPreferencesRouter);
router.use("/users", studentProfileRouter);
router.use("/users", usersRouter);
router.use("/categories", categoriesRouter);
router.use("/subcategories", subcategoriesRouter);
// Series guards must run before the canonical /tests router so a caller cannot
// reveal a series-bound test merely by adding an arbitrary seriesId query.
// The guard validates membership, authentication and progression, then calls
// next() for the canonical test reader.
router.use(studentTestSeriesRouter);
router.use("/tests", testsRouter);
router.use(learningResourcesRouter);
router.use(mobileHomeRouter);
router.use(mobilePagesRouter);
router.use(mobilePromotionsRouter);
router.use(mobilePushDevicesRouter);
router.use(mobileContentPlanningRouter);
router.use(mobileConfigurationRouter);
router.use(mobileAnalyticsRouter);
router.use(webExamPagesRouter);
router.use(learnPracticeRouter);
router.use(publicPracticeRouter);
router.use(canonicalCommerceAccessGuardRouter);
router.use(attemptReliabilityRouter);
router.use(canonicalAttemptResultsRouter);
router.use(canonicalStudentReadRouter);
router.use(publishedTestMultilingualRunnerRouter);
router.use(publishedTestRunnerRouter);
router.use("/published-tests", publishedTestsRouter);
router.use("/admin/learning-resources", adminLearningResourcesRouter);
router.use("/admin/learning-resource-editor", adminLearningResourceEditorRouter);
router.use("/admin/notes-studio", adminNotesStudioJobListRouter);
router.use("/admin/notes-studio", adminNotesStudioRouter);
router.use("/admin/notes-studio", adminNotesStudioBriefEditorRouter);
router.use("/admin/notes-studio", adminNotesStudioResearchReviewRouter);
router.use("/admin/notes-studio", adminNotesStudioSourcePolicyRouter);
router.use("/admin/notes-studio", adminNotesStudioSourceCoverageRouter);
router.use("/admin/notes-studio", adminNotesStudioSourcePackProposalsRouter);
router.use("/admin/notes-studio", adminNotesStudioCoverageReviewRouter);
router.use("/admin/notes-studio", adminNotesStudioEvidenceRouter);
router.use("/admin/notes-studio", adminNotesStudioSectionsRouter);
router.use("/admin/notes-studio", adminNotesStudioQualityRouter);
router.use("/admin/notes-studio", adminNotesStudioApprovalRouter);
router.use("/admin/notes-studio", adminNotesStudioReleaseRouter);
router.use("/admin/notes-studio", adminNotesStudioOperationsRouter);
router.use("/admin/notes-studio", adminNotesStudioPlanningRouter);
router.use("/admin/notes-studio", adminNotesStudioSourceLibraryRouter);
router.use("/admin/notes-studio-v2", adminNotesStudioV2ProgressRouter);
router.use("/admin/notes-studio-v2", adminNotesStudioV2GenerationRouter);
router.use("/admin/notes-studio-v2", adminNotesStudioV2Router);
router.use("/admin/notes-studio-v2", adminNotesStudioV2ReviewStateRouter);
router.use("/admin/notes-studio-v2", adminNotesStudioV2MetadataRouter);
router.use("/admin/access-control", adminAuditEventsHardeningRouter);
router.use("/admin/access-control", adminAccessControlHardeningRouter);
router.use("/admin/access-control", adminAccessControlRouter);
router.use("/admin/analytics", adminBusinessAnalyticsRouter);
router.use("/admin/analytics", adminWebTrafficAnalyticsRouter);
router.use("/admin/analytics", adminContentQualityRouter);
router.use("/admin/analytics", adminQuestionAnalyticsQualityRouter);
router.use("/admin/analytics", adminQuestionAnalyticsDetailRouter);
router.use("/admin/analytics", adminQuestionAnalyticsRouter);
router.use("/admin/analytics", adminTestAnalyticsQualityRouter);
router.use("/admin/analytics", adminTestAnalyticsRouter);
router.use("/admin/commerce/coupons", adminCommerceCouponsRouter);
router.use("/admin/commerce/entitlements", adminCommerceEntitlementsRouter);
router.use("/admin/commerce/orders", adminCommerceOrdersRouter);
router.use("/admin/commerce/products", adminCommerceProductsRouter);
router.use("/admin/attempts", adminAttemptExportsRouter);
router.use("/admin/attempts", adminAttemptInvestigationsRouter);
router.use("/admin/attempts", adminAttemptIntegrityRouter);
router.use("/admin/attempts", adminAttemptsRouter);
router.use("/admin/students", adminStudentDirectoryResilientRouter);
router.use("/admin/students", adminStudentDirectoryHardeningRouter);
router.use("/admin/students", adminStudentFirebaseSyncRouter);
router.use("/admin/students", adminStudentProfileManagementRouter);
router.use("/admin/students", adminStudentAccountRecoveryRouter);
router.use("/admin/students", adminStudentRecoveryRequestsRouter);
router.use("/admin/students", adminStudentLifecycleConsistencyRouter);
router.use("/admin/students", adminStudentOperationsRouter);
router.use("/admin/students", adminStudentDisableActionsRouter);
router.use("/admin/students", adminStudentActionsRouter);
router.use("/admin/students", adminStudentsRouter);
router.use("/admin/content-review", adminContentIntelligenceRouter);
router.use("/admin/content-review", adminContentReviewRouter);
// Keep read-only Question Studio bootstrap paths out of the chapter engine graph.
// These two endpoints are used immediately on page load and must stay safe on
// the 512 MiB production API process.
router.use("/admin/question-studio", adminQuestionStudioCapabilitiesRouter);
router.use("/admin/question-studio", adminQuestionStudioReviewPageRouter);
router.use("/admin/question-studio", adminQuestionStudioRegistryRouter);
router.use("/admin/question-uploads", adminUploadsRouter);
router.use("/admin/questions", adminQuestionBulkWorkflowRouter);
router.use("/admin/questions", adminQuestionLifecycleHardeningRouter);
router.use("/admin/questions", adminQuestionTaxonomyHardeningRouter);
router.use("/admin/questions", adminQuestionTaxonomyStudioSyncRouter);
router.use("/admin/questions", adminQuestionsRouter);
router.use("/admin/translations", adminTranslationHardeningRouter);
router.use("/admin/translations", adminTranslationActionsRouter);
router.use("/admin/translations", adminTestTranslationsRouter);
router.use("/admin/translations", adminTranslationsRouter);
router.use("/admin/system-health", adminRequestFailuresRouter);
router.use("/admin/system-health", adminSystemHealthRedactionRouter);
router.use("/admin/system-health", adminSystemHealthActionsRouter);
router.use("/admin/system-health", adminSystemHealthRouter);
router.use("/admin/taxonomy", adminTaxonomyCoverageRouter);
router.use("/admin/taxonomy", adminTaxonomyRouter);
router.use("/admin/exam-configuration", adminExamConfigurationRouter);
router.use("/admin/catalog-branding", adminCatalogBrandingRouter);
router.use("/admin/mobile/home", adminMobileHomeRouter);
router.use("/admin/mobile/pages", adminMobilePagesRouter);
router.use("/admin/media", adminMediaRouter);
router.use("/admin/mobile/promotions", adminMobilePromotionsRouter);
router.use("/admin/mobile/notifications", adminMobileNotificationsRouter);
router.use("/admin/mobile/content-planning", adminMobileContentPlanningRouter);
router.use("/admin/mobile/configuration", adminMobileConfigurationRouter);
router.use("/admin/mobile/analytics", adminMobileAnalyticsRouter);
router.use("/admin/web/exam-pages", adminWebExamPagesRouter);
router.use("/admin/test-blueprints", adminTestBlueprintAssemblyRouter);
router.use("/admin/test-blueprints", adminTestBlueprintsRouter);
router.use("/admin/test-series", adminTestSeriesRouter);
router.use("/admin/test-qa", adminTestQaRouter);
router.use("/admin/tests", adminTestBulkWorkflowRouter);
router.use("/admin/tests", adminTestLocalizationGateRouter);
router.use("/admin/tests", adminTestQaGateRouter);
router.use("/admin/tests", adminTestQuestionPickerRouter);
router.use("/admin/tests", adminTestsRouter);
router.use(retiredLegacyRouter);
export default router;
