import { adminRequest } from '@/lib/admin-request';

export type GenerationRunStatus =
  | 'draft'
  | 'queued'
  | 'running'
  | 'paused'
  | 'validation'
  | 'review'
  | 'partially_approved'
  | 'approved'
  | 'failed'
  | 'cancelled';

export type GenerationItemStatus =
  | 'unreviewed'
  | 'needs_fix'
  | 'approved'
  | 'rejected';

export interface QuestionStudioItem {
  id: string;
  generationRunId: string;
  itemNumber: number;
  status: GenerationItemStatus;
  currentVersionNumber: number;
  retryReason: string | null;
  reviewerUserId: string | null;
  acceptedQuestionId: string | null;
  acceptedQuestionVersionId: string | null;
  currentApprovedQuestionVersionId?: string | null;
  createdAt: string;
  updatedAt: string;
  versionId: string | null;
  payload: Record<string, unknown> | null;
  savedNativeReview?: NativeReviewLocalizations | null;
  nativeDecisions?: Partial<Record<'hi'|'pa', NativeEditorialDraft['status']>>;
}

export interface QuestionStudioRun {
  id: string;
  publicCode: string;
  status: GenerationRunStatus;
  attemptNumber: number;
  provider: string | null;
  model: string | null;
  promptTokens: number;
  completionTokens: number;
  estimatedCostPaise: number | null;
  actualCostPaise: number | null;
  budgetLimitPaise: number | null;
  dueAt: string | null;
  failureReason: string | null;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  requestSnapshot: Record<string, unknown>;
  recipeVersionId: string | null;
  reviewSummary: {
    total: number;
    unreviewed: number;
    needsFix: number;
    approved: number;
    rejected: number;
  };
  items: QuestionStudioItem[];
}

export interface QuestionStudioReviewQuery {
  runIds?: string;
  page?: number;
  pageSize?: number;
  subject?: string;
  chapter?: string;
  packageId?: string;
  status?: GenerationItemStatus;
  search?: string;
}

export interface QuestionStudioReviewDuplicateMatch {
  itemId: string;
  matchedItemId: string;
  matchedRunCode: string;
  similarity: number;
  exact: boolean;
}

export interface QuestionStudioReviewPage {
  runs: QuestionStudioRun[];
  duplicateMatches: QuestionStudioReviewDuplicateMatch[];
  pagination: {
    page: number;
    pageSize: number;
    totalRuns: number;
    totalPages: number;
    hasPreviousPage: boolean;
    hasNextPage: boolean;
  };
  filters: {
    subject: string | null;
    chapter: string | null;
    packageId: string | null;
    status: string | null;
    search: string | null;
  };
  generatedAt: string;
}

export interface GenerationPackage {
  engineId?: string;
  packageId: string;
  subject: string;
  chapter: string;
  topic: string;
  subtopic: string;
  label: string;
  enabled: boolean;
  cpIds: string[];
  cpLabels?: Record<string, string>;
  /** Measured count of different questions per checkpoint and difficulty. */
  availability?: { counts: Record<string, Record<string, number>>; banking?: Record<string, Record<string, number>> };
  supportedLanguages: string[];
  supportedDifficulties?: string[];
  difficultyFilterSupported?: boolean;
  runtimeMode?: string;
  supportedRuntimeModes?: string[];
  dynamicCandidateCpIds?: string[];
  lifecycleId?: string;
  lifecycleStage?: 'REVIEW_ONLY' | 'BANK_ONLY';
  reviewSurfaceRequired?: boolean;
  manualApprovalRequired?: boolean;
  questionBankStatus?: string;
  questionBankWritable?: boolean;
  questionBankAcceptanceMode?: 'BANK_ONLY' | 'FULL_RELEASE';
  questionBankAcceptanceAuthority?: string | null;
  testEligibility?: string;
  testEligible?: boolean;
  mockTestEligible?: boolean;
  publiclyPublishable?: boolean;
  automaticStudentPublication?: boolean;
  productionReleaseAuthorized?: boolean;
}

export interface QuestionStudioCapabilities {
  generationSystem: string;
  defaultGenerationSystem?: string;
  generationSystems?: string[];
  packages: GenerationPackage[];
  difficulties: string[];
  languages: string[];
  maxBatchSize: number;
}

export type NumberCoverage = { cycle: number; total: number; covered: number; start: number; end: number };
export function getNumberCoverage(mixture = false, ratio = false, percentage = false) {
  return adminRequest<NumberCoverage>(percentage ? '/admin/question-studio/percentage-coverage' : ratio ? '/admin/question-studio/ratio-coverage' : mixture ? '/admin/question-studio/mixture-coverage' : '/admin/question-studio/number-system-coverage', undefined,
    { fallbackMessage: 'Unable to load template coverage.' });
}

export interface CreateGenerationRunInput {
  percentageCoverage?: boolean;
  ratioCoverage?: boolean;
  mixtureCoverage?: boolean;
  numberSystemCoverage?: boolean;
  engineId?: string;
  exam: string;
  subject: string;
  difficulty: string;
  count: number;
  packageId?: string;
  cpIds?: string[];
  patternId?: string;
  questionLanguageId?: string;
  topic?: string;
  subtopic?: string;
  language: string;
  seed?: string;
  nativeGroupedReview?: boolean;
  languages?: Array<'en'|'hi'|'pa'>;
  runtimeMode?: string;
  canonicalProblemId?: string;
}

export interface ConvertedQuestion {
  itemId: string;
  questionId: string;
  questionVersionId: string;
  publicCode: string;
}

export interface QuestionStudioQualityIssue {
  code: string;
  severity: 'blocker' | 'warning';
  field: string;
  message: string;
}

export interface QuestionStudioQualityReport {
  score: number;
  readyForApproval: boolean;
  blockerCount: number;
  warningCount: number;
  issues: QuestionStudioQualityIssue[];
}

export interface ReviseGenerationItemInput {
  itemId: string;
  expectedVersionNumber: number;
  stem: string;
  explanation: string;
  options: string[];
  correctIndex: number;
  changeReason: string;
}

export interface RegenerateGenerationItemsInput {
  itemIds: string[];
  reason: string;
}

export interface RegeneratedGenerationItem {
  itemId: string;
  generationRunId: string;
  runCode: string;
  itemNumber: number;
  previousVersionNumber: number;
  currentVersionNumber: number;
  versionId: string;
  quality: QuestionStudioQualityReport;
}

export interface RegenerateGenerationItemsResult {
  regenerated: RegeneratedGenerationItem[];
  regeneratedCount: number;
  skipped: Array<{ itemId: string; code: string; message: string }>;
  failed: Array<{ itemId: string; message: string }>;
}

export function getQuestionStudioCapabilities() {
  return adminRequest<QuestionStudioCapabilities>(
    '/admin/question-studio/capabilities',
    undefined,
    { fallbackMessage: 'Unable to load Question Studio capabilities.' },
  );
}

export type NativeReviewLanguage = 'en' | 'hi' | 'pa';
export type NativeReviewQuestion = {
  stem: string;
  explanation: string;
  options: string[];
  correctIndex: number;
};
export type NativeReviewVariant =
  | ({ language: 'hi' | 'pa'; status: 'verified' } & NativeReviewQuestion)
  | { language: 'hi' | 'pa'; status: 'blocked'; reason: string };
export interface NativeReviewLocalizations {
  itemId: string;
  version: number;
  packageId: string;
  source: { language: 'en'; status: 'verified' } & NativeReviewQuestion;
  variants: NativeReviewVariant[];
  saved: boolean;
  approved: false;
}
export function getQuestionStudioNativeReviewLocalizations(itemId: string, version: number) {
  return adminRequest<NativeReviewLocalizations>(
    `/admin/question-studio/items/${encodeURIComponent(itemId)}/native-localizations?version=${version}`,
    undefined,
    { fallbackMessage: 'Unable to verify existing Hindi and Punjabi versions.' },
  );
}

export interface NativeEditorialDraft extends NativeReviewQuestion {
  language: 'hi' | 'pa';
  status: 'draft' | 'needs_fix' | 'approved';
  revision: number;
  changeReason: string;
  updatedAt: string;
  reviewedAt: string | null;
}
export interface NativeEditorialState {
  itemId: string;
  version: number;
  locales: NativeEditorialDraft[];
}
export function getQuestionStudioNativeEditorial(itemId: string, version: number) {
  return adminRequest<NativeEditorialState>(
    `/admin/question-studio/items/${encodeURIComponent(itemId)}/native-editorial?version=${version}`,
    undefined,
    { fallbackMessage: 'Unable to load saved language edits.' },
  );
}
export function saveQuestionStudioNativeEditorial(
  itemId: string, language: 'hi' | 'pa',
  input: { expectedVersion: number; expectedRevision: number; changeReason: string; question: NativeReviewQuestion },
) {
  return adminRequest<{language:'hi'|'pa';revision:number;status:'draft'}>(
    `/admin/question-studio/items/${encodeURIComponent(itemId)}/native-editorial/${language}`,
    {method:'PUT', body:JSON.stringify(input)},
    {fallbackMessage:'Unable to save native language draft.'},
  );
}
export function decideQuestionStudioNativeEditorial(
  itemId: string, language: 'hi' | 'pa',
  input: { expectedVersion: number; expectedRevision: number; decision:'approved'|'needs_fix';reason:string },
) {
  return adminRequest<{language:'hi'|'pa';revision:number;status:'approved'|'needs_fix'}>(
    `/admin/question-studio/items/${encodeURIComponent(itemId)}/native-editorial/${language}/decision`,
    {method:'POST', body:JSON.stringify(input)},
    {fallbackMessage:'Unable to record native language editorial decision.'},
  );
}

export function approveQuestionStudioNativeLanguages(
  itemId:string,
  input:{expectedVersion:number;languages:Array<'hi'|'pa'>;revisions:{hi:number;pa:number};reason:string},
) {
  return adminRequest<{englishStatus:'approved';approved:Array<{language:'hi'|'pa';status:'approved';revision:number}>}>(
    `/admin/question-studio/items/${encodeURIComponent(itemId)}/native-editorial/approve-languages`,
    {method:'POST',body:JSON.stringify(input)},
    {fallbackMessage:'Could not approve selected language versions.'},
  );
}

export type AllLanguagesApprovalItem = {
  itemId: string;
  expectedVersion: number;
  expectedStatus: 'unreviewed' | 'approved';
  languages: Array<'hi' | 'pa'>;
};

export function approveQuestionStudioAllLanguages(items: AllLanguagesApprovalItem[]) {
  return adminRequest<{ results: Array<{
    itemId: string;
    ok: boolean;
    approved?: Array<{ language: 'hi' | 'pa'; revision: number }>;
    code?: string;
    details?: { language?: 'hi' | 'pa'; issues?: Array<{ message: string }> };
  }> }>('/admin/question-studio/native-editorial/approve-selected',
    { method: 'POST', body: JSON.stringify({ items }) },
    { fallbackMessage: 'Could not approve all languages.' },
  );
}

export function acceptQuestionStudioNativeBatch(
  items: Array<{ itemId: string; expectedVersion: number }>,
  languages: Array<'hi' | 'pa'>,
) {
  return adminRequest<{ results: Array<{ itemId: string; ok: boolean; code?: string;
    details?: { language?: string; issues?: Array<{ message: string }> } }> }>(
    '/admin/question-studio/native-editorial/batch-accept',
    { method: 'POST', body: JSON.stringify({ items, languages }) },
    { fallbackMessage: 'Could not add the selected language versions to Question Bank.' },
  );
}

export function promoteQuestionStudioNativeEditorial(
  itemId:string, input:{expectedVersion:number;revisions:{hi:number;pa:number};reason:string;acceptApprovedLocales?:boolean;languages?:Array<"hi"|"pa">},
) {
  return adminRequest<{status:'draft'|'approved';questionVersionId:string;translations:Partial<Record<'hi'|'pa',string>>}>(
    `/admin/question-studio/items/${encodeURIComponent(itemId)}/native-editorial/${input.acceptApprovedLocales ? "accept-approved" : "promote"}`,
    {method:'POST',body:JSON.stringify(input)},
    {fallbackMessage:'Could not send approved language drafts to Question Bank review.'},
  );
}

export function getQuestionStudioReviewDuplicates(itemIds: string[]) {
  if (!itemIds.length) return Promise.resolve({duplicateMatches: [] as QuestionStudioReviewDuplicateMatch[]});
  const params = new URLSearchParams({ itemIds: itemIds.join(',') });
  return adminRequest<{duplicateMatches: QuestionStudioReviewDuplicateMatch[]}>(
    `/admin/question-studio/review-duplicates?${params.toString()}`,
    {headers:{'X-Examtree-Review-Read':'native-candidate'}},
    {fallbackMessage:'Unable to load duplicate warnings.'},
  );
}

export function getQuestionStudioReviewPage(query: QuestionStudioReviewQuery = {}) {
  const params = new URLSearchParams();
  if (query.runIds) params.set('runIds', query.runIds);
  if (query.page) params.set('page', String(query.page));
  if (query.pageSize) params.set('pageSize', String(query.pageSize));
  if (query.subject) params.set('subject', query.subject);
  if (query.chapter) params.set('chapter', query.chapter);
  if (query.packageId) params.set('packageId', query.packageId);
  if (query.status) params.set('status', query.status);
  if (query.search?.trim()) params.set('search', query.search.trim());

  const suffix = params.toString();
  return adminRequest<QuestionStudioReviewPage>(
    `/admin/question-studio/review-page${suffix ? `?${suffix}` : ''}`,
    {headers:{'X-Examtree-Review-Read':'native-candidate'}},
    { fallbackMessage: 'Unable to load the Question Studio review queue.' },
  );
}

/**
 * Pollable run status. Existing synchronous Generate responses remain
 * unchanged; the async rollout will consume this endpoint when enabled.
 */
export interface QuestionStudioRunProgress {
  id: string;
  publicCode: string;
  status: GenerationRunStatus;
  attemptNumber: number;
  requestedCount: number;
  generatedCount: number;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  error: string | null;
  queueState: 'awaiting_dispatch' | 'queued_for_processing' | 'processing' | 'processing_delayed' | 'validating' | 'ready_for_review' | 'failed' | 'cancelled' | 'unknown';
  queueMessage: string;
  retryAfterSeconds: number | null;
}

export function getQuestionStudioRunProgress(runId: string) {
  return adminRequest<QuestionStudioRunProgress>(
    `/admin/question-studio/runs/${encodeURIComponent(runId)}/status`,
    undefined,
    { fallbackMessage: 'Unable to load the generation run progress.' },
  );
}

/**
 * Read-only status of real (outbox-backed) Question Studio staging requests.
 * Synthetic validation records are deliberately excluded by the server.
 * Does not assert Cloud Scheduler/Tasks state, which requires GCP telemetry.
 */
export interface QuestionStudioStagingOperations {
  source: 'isolated-neon-outbox';
  windowDays: number;
  checkedAt: string;
  requiresAttention: boolean;
  metrics: {
    total: number;
    queued: number;
    running: number;
    completed: number;
    failed: number;
    overdue: number;
    awaitingDispatch: number;
    dispatchDelayed: number;
    taskDelayed: number;
    expiredLeases: number;
  };
  lastCompletedAt: string | null;
  lastDispatchedAt: string | null;
  lastEnqueuedAt: string | null;
  incidents: Array<{
    publicCode: string;
    status: string;
    reason: string;
    createdAt: string | null;
    dueAt: string | null;
    dispatchedAt: string | null;
    dispatchAttempts: number;
    taskAttempts: number;
  }>;
  infrastructureStatus: 'not-verified-by-database';
}

export function getQuestionStudioStagingOperations() {
  return adminRequest<QuestionStudioStagingOperations>(
    '/admin/question-studio/operations/staging',
    undefined,
    { fallbackMessage: 'Unable to check staging generation operations.' },
  );
}

export function createGenerationRun(input: CreateGenerationRunInput) {
  return adminRequest<{
    percentageCoverage?: NumberCoverage;
    ratioCoverage?: NumberCoverage;
    mixtureCoverage?: NumberCoverage;
    numberSystemCoverage?: NumberCoverage;
    id: string;
    publicCode: string;
    status: GenerationRunStatus;
    itemCount: number;
    chapterMixOmissions?: { cpId: string; reason: string }[];
    generationSystem: string;
    engineId?: string;
  }>(
    '/admin/question-studio/runs',
    { method: 'POST',
      ...(input.nativeGroupedReview && input.language === 'en' &&
        input.languages?.some(language => language === 'hi' || language === 'pa')
          ? { headers: { 'X-Examtree-Native-Grouped-Review': 'true' } } : {}),
      body: JSON.stringify(input) },
    { fallbackMessage: 'Unable to create the generation run.' },
  );
}

/**
 * Explicit staging-only async enqueue. Never replaces the existing
 * synchronous POST /runs route. The server independently enforces
 * Cloud Run staging flags, admin RBAC and durable idempotency.
 */
export interface QuestionStudioStagingEnqueueReceipt {
  id: string;
  publicCode: string;
  status: GenerationRunStatus;
  reused: boolean;
  retryAfterSeconds: number | null;
}

export function enqueueQuestionStudioStagingRun(
  input: CreateGenerationRunInput,
  idempotencyKey: string,
) {
  const request = {
    engineId: input.engineId,
    packageId: input.packageId,
    exam: input.exam,
    subject: input.subject,
    topic: input.topic,
    subtopic: input.subtopic,
    language: input.language,
    nativeGroupedReview: input.nativeGroupedReview || undefined,
    difficulty: input.difficulty,
    count: input.count,
    seed: input.seed,
    // Match the selected package's registered runtime; never override all chapters with review-only.
    runtimeMode: input.runtimeMode,
    patternId: input.patternId, questionLanguageId: input.questionLanguageId,
    canonicalProblemId: input.canonicalProblemId,
  };
  return adminRequest<QuestionStudioStagingEnqueueReceipt>(
    '/admin/question-studio/runs/async-staging',
    {
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey },
      body: JSON.stringify({
        request,
        count: input.count,
        selectedCpIds: input.cpIds ?? [],
      }),
    },
    { fallbackMessage: 'Unable to enqueue staging Question Studio run.' },
  );
}


/** Optional production chapter-batch enqueue. Never called unless the
 * cockpit's separate build-time opt-in is enabled. Server-side admin RBAC,
 * manifest scope and release flags remain authoritative.
 */
export function enqueueQuestionStudioProductionChapterRun(
  input: CreateGenerationRunInput,
  idempotencyKey: string,
) {
  const request = {
    engineId: input.engineId,
    packageId: input.packageId,
    exam: input.exam,
    subject: input.subject,
    topic: input.topic,
    subtopic: input.subtopic,
    language: input.language,
    nativeGroupedReview: input.nativeGroupedReview || undefined,
    difficulty: input.difficulty,
    count: input.count,
    runtimeMode: input.runtimeMode,
    patternId: input.patternId, questionLanguageId: input.questionLanguageId,
    canonicalProblemId: input.canonicalProblemId,
    // Production seed is always assigned by the durable enqueue transaction.
  };
  return adminRequest<QuestionStudioStagingEnqueueReceipt & { dispatchRequested: boolean }>(
    '/admin/question-studio/runs/async-production-chapter',
    {
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey },
      body: JSON.stringify({
        request, count: input.count, selectedCpIds: input.cpIds ?? [],
      }),
    },
    { fallbackMessage: 'Unable to enqueue production chapter review batch.' },
  );
}

export function retryQuestionStudioProductionChapterDispatch(runId: string) {
  return adminRequest<{ id: string; status: GenerationRunStatus; dispatchRequested: boolean }>(
    `/admin/question-studio/runs/${encodeURIComponent(runId)}/dispatch-production-chapter`,
    { method: 'POST' },
    { fallbackMessage: 'Unable to retry dispatch. The saved review run has not been replaced.' },
  );
}


export interface QuestionStudioBulkReviewProgress {
  id: string;
  status: string;
  requestedCount: number;
  generatedCount: number;
  awaitingReview: number;
  completedBatches: number;
  failedBatches: number;
  activeBatches: number;
  plannedBatches: number;
  needsReconciliationBatches: number;
  readyForReview: boolean;
  requiresAttention: boolean;
  batches: Array<{
    batchIndex: number;
    count: number;
    generatedCount: number;
    status: string;
    runId: string | null;
    selectedCpIds: string[];
    dueAt: string | null;
    deadlineExpired: boolean;
    leaseActive?: boolean;
    overdueNeedsAttention?: boolean;
    canRecoverExpired?: boolean;
    dispatchState: 'not_requested' | 'unknown' | 'pending' | 'acknowledged';
    dispatchAcknowledgedAt: string | null;
    dispatchAttempts: number;
    dispatchLastError: string | null;
    expectedTaskId: string | null;
  }>;
}

export function reserveQuestionStudioBulkReview(
  input: CreateGenerationRunInput, idempotencyKey: string,
) {
  return adminRequest<{id: string; reused: boolean; status: string;
    requestedCount: number; childCount: number}>('/admin/question-studio/bulk-async', {
    method: 'POST',
    headers: {'Idempotency-Key': idempotencyKey},
    body: JSON.stringify({
      request: {
        engineId: input.engineId, packageId: input.packageId, exam: input.exam,
        subject: input.subject, topic: input.topic, subtopic: input.subtopic,
        language: input.language, nativeGroupedReview: input.nativeGroupedReview || undefined,
        difficulty: input.difficulty,
        count: input.count, runtimeMode: input.runtimeMode,
        patternId: input.patternId, questionLanguageId: input.questionLanguageId, canonicalProblemId: input.canonicalProblemId,
      },
      count: input.count, selectedCpIds: input.cpIds ?? [],
    }),
  }, {fallbackMessage:'Unable to reserve asynchronous bulk review.'});
}

export function getQuestionStudioBulkReviewProgress(id: string) {
  return adminRequest<QuestionStudioBulkReviewProgress>(
    `/admin/question-studio/bulk-async/${encodeURIComponent(id)}`,
    {method:'GET'}, {fallbackMessage:'Unable to load bulk review progress.'});
}

export function launchQuestionStudioBulkReviewChild(id: string, index: number) {
  return adminRequest<{runId: string; status: string; dispatchRequested: boolean;
    needsDispatchAttention: boolean}>(
    `/admin/question-studio/bulk-async/${encodeURIComponent(id)}/children/${index}/launch`,
    {method:'POST'},
    {fallbackMessage:'Unable to launch the next bounded review batch.'},
  );
}

export function recoverExpiredQuestionStudioBulkReviewChild(id: string, index: number) {
  return adminRequest<{recovered:true;oldRunId:string;batchIndex:number}>(
    `/admin/question-studio/bulk-async/${encodeURIComponent(id)}/children/${index}/recover-expired`,
    {method:'POST'},
    {fallbackMessage:'Expired batch could not be safely recovered. No replacement run was created.'},
  );
}

export function reconcileQuestionStudioBulkReviewChild(id: string, index: number) {
  return adminRequest<{runId:string;reconciled:boolean;alreadyLinked:boolean}>(
    `/admin/question-studio/bulk-async/${encodeURIComponent(id)}/children/${index}/reconcile`,
    {method:'POST'},
    {fallbackMessage:'Unable to reconcile the existing child run. No new generation was requested.'},
  );
}

export function updateGenerationItems(input: {
  itemIds: string[];
  expectedStatuses: Record<string, GenerationItemStatus>;
  bankHandoff?: { expectedVersions: Record<string, number> };
  status: GenerationItemStatus;
  reason?: string;
}) {
  return adminRequest<{
    items: Array<{
      id: string;
      generationRunId: string;
      previousStatus: GenerationItemStatus;
      status: GenerationItemStatus;
      approvalMode: 'question_bank' | 'review_only' | null;
      conversionSkippedReason: string | null;
      convertedQuestion: ConvertedQuestion | null;
    }>;
    updatedCount: number;
    converted: ConvertedQuestion[];
    convertedCount: number;
    reviewOnlyApprovedCount: number;
    results?: Array<{ itemId: string; ok: boolean; code?: string; message?: string }>;
  }>(
    input.bankHandoff ? '/admin/question-studio/items/bulk-bank' : '/admin/question-studio/items/bulk',
    { method: 'PATCH', body: JSON.stringify(input) },
    { fallbackMessage: 'Unable to update generated questions.' },
  );
}

export function reviseGenerationItem(input: ReviseGenerationItemInput) {
  const { itemId, ...body } = input;
  return adminRequest<{
    kind: 'updated';
    item: {
      id: string;
      generationRunId: string;
      itemNumber: number;
      currentVersionNumber: number;
      status: 'unreviewed';
      versionId: string;
      payload: Record<string, unknown>;
    };
    quality: QuestionStudioQualityReport;
  }>(
    `/admin/question-studio/items/${encodeURIComponent(itemId)}/revision`,
    { method: 'PATCH', body: JSON.stringify(body) },
    { fallbackMessage: 'Unable to save the generated-item revision.', affectedRecord: itemId },
  );
}

export function regenerateGenerationItems(input: RegenerateGenerationItemsInput) {
  return adminRequest<RegenerateGenerationItemsResult>(
    '/admin/question-studio/items/regenerate',
    { method: 'POST', body: JSON.stringify(input) },
    { fallbackMessage: 'Unable to regenerate selected questions.' },
  );
}

export function deleteGenerationItems(itemIds: string[]) {
  return adminRequest<{ deletedCount: number; deletedItemIds: string[] }>(
    '/admin/question-studio/items',
    { method: 'DELETE', body: JSON.stringify({ itemIds }) },
    { fallbackMessage: 'Unable to delete the question from the queue.' },
  );
}

export function deleteGenerationRun(runId: string) {
  return adminRequest<{ deleted: boolean; runId: string; publicCode: string; deletedItemCount: number }>(
    `/admin/question-studio/runs/${encodeURIComponent(runId)}`,
    { method: 'DELETE' },
    { fallbackMessage: 'Unable to delete the batch run from the queue.' },
  );
}

export type PunjabiFamily = { id: string; name: string; difficulties: string[] };
export function getPunjabiFamilies() {
  return adminRequest<PunjabiFamily[]>('/admin/question-studio/punjabi/families',
    { method: 'GET' }, { fallbackMessage: 'Unable to load Punjabi question types.' });
}
export function previewPunjabiFamily(questionLanguageId: string, difficulty: string, seed: string) {
  return adminRequest<{ availableThisBatch: number; reachedBatchLimit: boolean }>(
    '/admin/question-studio/punjabi/availability',
    { method: 'POST', body: JSON.stringify({ questionLanguageId, difficulty, seed }) },
    { fallbackMessage: 'Unable to check Punjabi question availability.' });
}
