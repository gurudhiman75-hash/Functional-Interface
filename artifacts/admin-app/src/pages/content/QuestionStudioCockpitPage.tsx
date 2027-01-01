import { getPunjabiFamilies, previewPunjabiFamily, type PunjabiFamily } from '@/features/question-studio/api';
import { QuestionStem } from '@/components/QuestionStem';
import { availableLabel, batchLimit, cpAvailable } from '@/features/question-studio/availability';
import { DownloadReviewBatch } from '@/features/question-studio/DownloadReviewBatch';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Database,
  ExternalLink,
  FileCheck2,
  Filter,
  Layers3,
  Loader2,
  PencilLine,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';

import { ExplanationDiagrams } from '@/features/question-studio/ExplanationDiagrams';
import { ALL_LANGUAGE_APPROVAL_ENABLED, EditorialReadContext, NativeLocaleReview, hasRegisteredNativeLocales, hasVerifiedNativeLocaleEngine } from '@/features/question-studio/NativeLocaleReview';
import { NativeLanguageStatus } from '@/features/question-studio/NativeLanguageStatus';
import { prefetchNativePreview } from '@/features/question-studio/native-review-preview-cache';
import { PageHeader } from '@/components/shared/PageHeader';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { showToast } from '@/components/shared/toast';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { EXAMS } from '@/data/exams';
import {
  type GenerationItemStatus,
  type GenerationPackage,
  type GenerationRunStatus,
  type QuestionStudioItem,
  type QuestionStudioRun,
  type QuestionStudioRunProgress,
  type CreateGenerationRunInput,
  enqueueQuestionStudioStagingRun,
  enqueueQuestionStudioProductionChapterRun,
  retryQuestionStudioProductionChapterDispatch,
  getQuestionStudioRunProgress,
  getQuestionStudioReviewPage,
  updateGenerationItems,
  deleteGenerationItems,
  deleteGenerationRun,
  acceptQuestionStudioNativeBatch,
  approveQuestionStudioAllLanguages,
  getQuestionStudioNativeEditorial,
  type NativeEditorialState,
  type AllLanguagesApprovalItem,
  getQuestionStudioStagingOperations,
  type QuestionStudioStagingOperations,
  type QuestionStudioBulkReviewProgress,
  reserveQuestionStudioBulkReview,
  getQuestionStudioBulkReviewProgress,
  launchQuestionStudioBulkReviewChild,
  reconcileQuestionStudioBulkReviewChild,
  recoverExpiredQuestionStudioBulkReviewChild,
  getNumberCoverage, type NumberCoverage,
} from '@/features/question-studio/api';
import { isProductionChapterPackage, productionChapterCpIds, PRODUCTION_CHAPTER_BATCH_LIMIT } from '@/features/question-studio/production-chapter';
import {
  analyzeItemQuality,
  findDuplicateMatches,
  itemCorrectIndex,
  itemExplanation,
  itemExplanationSvgs,
  itemFormulaLatex,
  itemOptionSvgs,
  itemOptionValues,
  itemStem,
  itemStimulusSvgs,
  qualityWithDuplicate,
  type DuplicateMatch,
  type ItemQualityReport,
} from '@/features/question-studio/quality';
import { useQuestionStudio, useQuestionStudioReviewPage } from '@/features/question-studio/useQuestionStudio';
import { getStagingResumeRunId, STAGING_ASYNC_RUN_PARAM, withStagingResumeRunId } from '@/features/question-studio/staging-async-resume';
import { generationChapter, packageMainTopic, sortMainTopics } from '@/features/question-studio/package-hierarchy';
import { useAdminPermissions } from '@/integrations/AdminPermissionContext';
import { AdminApiError } from '@/lib/admin-api-error';
import { cn } from '@/lib/utils';

// Opt-in preview only. Default production builds continue to use synchronous Generate.
const STAGING_ASYNC_ENABLED = import.meta.env.VITE_QUESTION_STUDIO_ASYNC_STAGING === 'true';
// Explicitly separate production approval; OFF in existing frontend builds.
const CHAPTER_ASYNC_ENABLED = import.meta.env.VITE_QUESTION_STUDIO_ASYNC_PRODUCTION_CHAPTER === 'true';
const ASYNC_ENABLED = STAGING_ASYNC_ENABLED || CHAPTER_ASYNC_ENABLED;
const BULK_ASYNC_ENABLED = CHAPTER_ASYNC_ENABLED && import.meta.env.VITE_QUESTION_STUDIO_BULK_ASYNC_REVIEW === 'true';
// Safe rollout: expose native grouped generation/review only once the tagged
// production Cloud Run candidate has the new read-only locale endpoint.
const NATIVE_GROUPED_REVIEW_ENABLED = import.meta.env.VITE_QUESTION_STUDIO_NATIVE_GROUPED_REVIEW === 'true';
const BULK_RESUME_PARAM = 'qsBulkOperationId';

// Large sync submissions are split into separately saved bounded review runs.
const SYNC_BULK_LIMIT = 250;
const SYNC_CHUNK_TARGET = 25;
const ALL = 'all';
const LANGUAGE_LABELS: Record<string, string> = { en: 'English', hi: 'Hindi', pa: 'Punjabi' };
function useNativeGroupedReview(supported: readonly string[], languages: readonly string[]): boolean {
  return NATIVE_GROUPED_REVIEW_ENABLED && supported.includes('en') &&
    supported.some(entry => entry === 'hi' || entry === 'pa') &&
    languages.length > 1 && languages.some(entry => entry === 'hi' || entry === 'pa') &&
    languages.every(entry => supported.includes(entry));
}
const SUBJECT_ORDER = ['Quantitative Aptitude', 'Reasoning Ability', 'English', 'Static GK', 'Punjabi Language'];

function packageSubject(entry: GenerationPackage) {
  const subject = typeof entry.subject === 'string' ? entry.subject.trim() : '';
  return subject || 'Other';
}

function packageChapter(entry: GenerationPackage) {
  const chapter = typeof entry.chapter === 'string' ? entry.chapter.trim() : '';
  if (chapter) return chapter;
  const topic = typeof entry.topic === 'string' ? entry.topic.trim() : '';
  if (topic) return topic;
  const subtopic = typeof entry.subtopic === 'string' ? entry.subtopic.trim() : '';
  if (subtopic) return subtopic;
  const label = typeof entry.label === 'string' ? entry.label.trim() : '';
  return label || entry.packageId || 'Other';
}

// Canonical QL ranges for chapters whose CP list does not already contain QL IDs.
const reasoningRanges: Record<string, readonly [number,number]> = {
  'ALP-001': [1, 156],
  'ANA-001': [1, 268],
  'ASM-001': [1, 1],
  'BLR-001': [1, 40],
  'CAE-001': [1, 9],
  'CLS-001': [1, 13],
  'COA-001-REVIEW': [1, 9],
  'COD-001': [1, 203],
  'COD-002': [204, 210],
  'DIR-001': [1, 44],
  'DIR-002': [45, 47],
  'DM-001': [1, 60],
  'DSF-001': [1, 2],
  'FLR-001': [1, 8],
  'GAM-001': [1, 18],
  'INE-001': [1, 10],
  'LP-001': [1, 4],
  'LP-002': [5, 8],
  'LP-003': [9, 12],
  'LP-004': [13, 16],
  'LP-005': [17, 20],
  'LP-006': [21, 24],
  'LP-007': [25, 28],
  'LP-008': [29, 32],
  'LP-009': [33, 36],
  'LP-010': [37, 40],
  'LP-011': [41, 44],
  'LP-006-PROJECTION': [45, 46],
  'LP-CP04-COUNTERFACTUAL': [47, 47],
  'MAT-001': [1, 24],
  'MIS-001': [1, 73],
  'OPS-001': [1, 31],
  'RNK-001': [1, 42],
  'RNK-002': [43, 45],
  'SEA-001': [1, 9],
  'SEA-002': [21, 42],
  'SEA-003': [43, 51],
  'SEA-004': [52, 60],
  'SYL-001': [1, 20],
  'VEN-001': [1, 11],
  'WFM-001': [1, 6],
  'WFM-002': [7, 10],
};
function reasoningTypes(entry: GenerationPackage | undefined, exam: string) {
  if (!entry || entry.engineId !== 'reasoning-v1') return [];
  const range = reasoningRanges[entry.packageId];
  if (!range) return [];
  const [first,last] = range;
  const prefix = entry.packageId.split('-')[0];
  return Array.from({length:last-first+1}, (_,i)=>first+i).filter(n=>{
    if (prefix==='COA' && n===7) return false;
    if (prefix==='DSF' && n===2) return bankingWordFormation(exam);
    if (entry.packageId!=='WFM-001') return true;
    return bankingWordFormation(exam) ? [3,5,6].includes(n) : n<=4;
  }).map(n=>prefix+'-QL-'+String(n).padStart(3,'0'));
}
function bankingWordFormation(exam:string) {
  return /bank|ibps|sbi|rrb officer|po\b/i.test(EXAMS.find(e => e.code === exam)?.name ?? exam);
}

function packageCpIds(entry: GenerationPackage) {
  return [...new Set([...(entry.cpIds ?? []), ...(entry.dynamicCandidateCpIds ?? [])])];
}

function cpDisplayLabel(entry: GenerationPackage, cpId: string) {
  const label = entry.cpLabels?.[cpId]?.trim();
  return label && label !== cpId ? label : '';
}

function sortSubjects(values: string[]) {
  return [...values].sort((left, right) => {
    const leftRank = SUBJECT_ORDER.indexOf(left);
    const rightRank = SUBJECT_ORDER.indexOf(right);
    if (leftRank !== -1 || rightRank !== -1) {
      if (leftRank === -1) return 1;
      if (rightRank === -1) return -1;
      if (leftRank !== rightRank) return leftRank - rightRank;
    }
    return left.localeCompare(right);
  });
}

type QualityFilter = 'all' | 'ready' | 'warning' | 'blocked' | 'duplicate';

function asText(value: unknown) {
  return typeof value === 'string' ? value : '';
}

function firstText(payload: Record<string, unknown> | null, keys: string[], fallback = '—') {
  for (const key of keys) {
    const value = asText(payload?.[key]).trim();
    if (value) return value;
  }
  return fallback;
}

function formatStatus(status: string) {
  return status.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function runStatusTone(status: GenerationRunStatus) {
  if (status === 'approved') return 'success' as const;
  if (status === 'failed' || status === 'cancelled') return 'destructive' as const;
  if (status === 'review' || status === 'validation' || status === 'partially_approved') return 'warning' as const;
  if (status === 'queued' || status === 'running' || status === 'paused') return 'info' as const;
  return 'neutral' as const;
}

function queueStatusLabel(run: QuestionStudioRunProgress) {
  switch (run.queueState) {
    case 'awaiting_dispatch': return 'Queued for dispatch';
    case 'queued_for_processing': return 'Queued for processing';
    case 'processing': return 'Processing';
    case 'processing_delayed': return 'Processing delayed';
    case 'validating': return 'Validating';
    case 'ready_for_review': return 'Ready for review';
    case 'failed': return 'Failed';
    case 'cancelled': return 'Cancelled';
    default: return formatStatus(run.status);
  }
}

function itemStatusTone(status: GenerationItemStatus) {
  if (status === 'approved') return 'success' as const;
  if (status === 'needs_fix') return 'warning' as const;
  if (status === 'rejected') return 'destructive' as const;
  return 'info' as const;
}

function runReviewState(run: QuestionStudioRun) {
  const summary = run.reviewSummary;
  if (summary.total > 0 && summary.approved === summary.total) {
    return { label: 'Editorially approved', tone: 'success' as const };
  }
  if (summary.needsFix > 0) {
    return { label: 'Action required', tone: 'warning' as const };
  }
  if (summary.unreviewed > 0) {
    return { label: 'In review', tone: 'info' as const };
  }
  if (summary.rejected > 0) {
    return { label: 'Review complete · rejections', tone: 'neutral' as const };
  }
  return { label: 'Review complete', tone: 'neutral' as const };
}

function runSnapshotText(run: QuestionStudioRun, key: string, fallback = '—') {
  const value = run.requestSnapshot?.[key];
  return typeof value === 'string' && value.trim() ? value : fallback;
}

function reviewCpId(item: QuestionStudioItem) {
  return firstText(item.payload, ['selectedCpId', 'canonicalProblemId', 'cpId'], '');
}

function summarizeReviewCps(entries: { run: QuestionStudioRun; item: QuestionStudioItem }[]) {
  const groups = new Map<string, {
    packageId: string;
    cpId: string;
    count: number;
    runs: Map<string, number>;
  }>();
  for (const { run, item } of entries) {
    const cpId = reviewCpId(item);
    const packageId = firstText(item.payload, ['packageId'], runSnapshotText(run, 'packageId', ''));
    const key = JSON.stringify([packageId, cpId]);
    let group = groups.get(key);
    if (!group) {
      group = { packageId, cpId, count: 0, runs: new Map() };
      groups.set(key, group);
    }
    group.count++;
    group.runs.set(run.publicCode, (group.runs.get(run.publicCode) ?? 0) + 1);
  }
  return [...groups.values()].sort((a, b) =>
    b.count - a.count || a.cpId.localeCompare(b.cpId, 'en', { numeric: true }) ||
    a.packageId.localeCompare(b.packageId));
}

function ReviewCpSummary({ entries, packages }: {
  entries: { run: QuestionStudioRun; item: QuestionStudioItem }[];
  packages: GenerationPackage[];
}) {
  const rows = useMemo(() => summarizeReviewCps(entries), [entries]);
  const byPackage = useMemo(() => new Map(packages.map(pkg => [pkg.packageId, pkg])), [packages]);
  if (!entries.length) return null;
  return (
    <details className="rounded-lg border bg-muted/10 text-xs">
      <summary className="cursor-pointer px-3 py-2.5 font-semibold">
        Generated questions by CP
        <span className="ml-2 font-normal text-muted-foreground">
          {entries.length} matching {entries.length === 1 ? 'question' : 'questions'} on this page
        </span>
      </summary>
      <div className="max-h-64 overflow-auto border-t">
        <table className="w-full text-left">
          <thead className="sticky top-0 bg-muted">
            <tr><th className="px-3 py-2">CP / Family</th><th className="px-3 py-2">Run counts</th>
              <th className="px-3 py-2 text-right">Total</th></tr>
          </thead>
          <tbody className="divide-y">
            {rows.map(({ packageId, cpId, count, runs }) => {
              const pkg = byPackage.get(packageId);
              const label = pkg && cpId ? cpDisplayLabel(pkg, cpId) : '';
              return (
                <tr key={JSON.stringify([packageId, cpId])}>
                  <th scope="row" className="px-3 py-2 font-medium">
                    <span className="font-mono">{cpId || 'Unassigned'}</span>
                    {label && <span> · {label}</span>}
                    <span className="block text-muted-foreground">{packageId}</span>
                  </th>
                  <td className="break-words px-3 py-2 text-muted-foreground">
                    {Array.from(runs, ([code, total]) => `${code} (${total})`).join(', ')}
                  </td>
                  <td className="px-3 py-2 text-right font-semibold tabular-nums">{count}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function qualityTone(report: ItemQualityReport) {
  if (report.blockerCount > 0) return 'border-destructive/30 bg-destructive/5 text-destructive';
  if (report.warningCount > 0) return 'border-warning/30 bg-warning/5 text-warning';
  return 'border-success/30 bg-success/5 text-success';
}

function SpatialSvgFigure({ svg, label }: { svg: string; label: string }) {
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return <div className="rounded-lg border bg-white p-2 text-center text-slate-950"><div className="mb-1 text-[10px] font-semibold text-slate-500">{label}</div><img src={src} alt={label} className="mx-auto h-auto w-full max-w-[150px] object-contain" /></div>;
}

export function QuestionStudioCockpitPage() {
  const [urlSearchParams, setUrlSearchParams] = useSearchParams();
  const resumeRunId = ASYNC_ENABLED ? getStagingResumeRunId(urlSearchParams) : null;
  const { hasPermission } = useAdminPermissions();
  const canRun = hasPermission('content.generation.run');
  const canReview = hasPermission('content.generation.review');
  const {
    capabilities,
    loading,
    generating,
    updating: updatingStatus,
    revisingItemId,
    error,
    refresh,
    generate,
    updateItems,
    reviseItem,
  } = useQuestionStudio();

  const [deleting, setDeleting] = useState(false);
  const updating = updatingStatus || deleting;
  const [batchApprovalLanguages, setBatchApprovalLanguages] = useState<'en' | 'all'>('en');
  const [batchRunIds, setBatchRunIds] = useState<string[]>([]);
  const [batchSelection, setBatchSelection] = useState<QuestionStudioItem[]>([]);
  const [batchReviewBusy, setBatchReviewBusy] = useState(false);
  const [allLanguageFailures, setAllLanguageFailures] = useState<Array<{ id: string; label: string; message: string }>>([]);
  const [groupedFeedback, setGroupedFeedback] = useState<{
    id: string; version: number; state: 'pending' | 'saved' | 'error'; message: string;
  } | null>(null);
  const [languageApprovalRefresh, setLanguageApprovalRefresh] = useState<Record<string, number>>({});
  const groupedApprovalInFlight = useRef(false);
  const [batchFailures, setBatchFailures] = useState<Array<{ itemId: string; message?: string }>>([]);
  const batchRunFilter = batchRunIds.join(',');
  const [batchTopic, setBatchTopic] = useState('');
  const [batchLocales, setBatchLocales] = useState<Array<'hi' | 'pa'>>([]);
  const [batchHandoffSummary, setBatchHandoffSummary] = useState('');
  const [workspaceView, setWorkspaceView] = useState<'generate' | 'review'>('generate');
  const [subject, setSubject] = useState('');
  const [mainTopic, setMainTopic] = useState('');
  const [chapter, setChapter] = useState('');
  const [exam, setExam] = useState(EXAMS[0]?.code ?? 'SSC_CGL_T1');
  const [packageId, setPackageId] = useState('');
  const [selectedCpIds, setSelectedCpIds] = useState<Set<string>>(() => new Set());
  const [cpSearch, setCpSearch] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [languages, setLanguages] = useState<string[]>(['en']);
  const [queuedLanguageRuns, setQueuedLanguageRuns] = useState<Array<{ id: string; publicCode: string; language: string }>>([]);
  const [queuedBulkLanguageJobs, setQueuedBulkLanguageJobs] = useState<Array<{ id: string; language: string }>>([]);
  const [count, setCount] = useState(10);
  const [bulkProgress, setBulkProgress] = useState<{ completed: number; requested: number; runs: string[] } | null>(null);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [bulkAsyncSelected, setBulkAsyncSelected] = useState(false);
  const [bulkAsyncOperation, setBulkAsyncOperation] = useState<QuestionStudioBulkReviewProgress | null>(null);
  const [bulkAsyncError, setBulkAsyncError] = useState<string | null>(null);
  const [bulkAsyncSubmitting, setBulkAsyncSubmitting] = useState(false);
  const [bulkAutoAdvance, setBulkAutoAdvance] = useState(false);
  const bulkAutoLaunchInFlight = useRef(false);
  const bulkAutoAttemptedChildren = useRef(new Set<string>());

  const [seed, setSeed] = useState('');
  const [asyncPreference, setStagingAsyncSelected] = useState(CHAPTER_ASYNC_ENABLED);
  const [fullNumberSystem, setFullNumberSystem] = useState(true);
  const coveringNumbers = fullNumberSystem && /^NUM-00[12]$/.test(packageId);
  const [fullMixture, setFullMixture] = useState(true);
  const coveringMixture = fullMixture && packageId === 'MAL-001';
  const [fullRatio, setFullRatio] = useState(true);
  const isRatio = /^RAP-00[1-4]$/.test(packageId);
  const coveringRatio = fullRatio && isRatio;
  const [fullPercentage, setFullPercentage] = useState(true);
  const isPercentage = /^PCT-00[1-7]$/.test(packageId);
  const coveringPercentage = fullPercentage && isPercentage;
  const fullCoverage = coveringPercentage || coveringNumbers || coveringMixture || coveringRatio;
  const [coverage, setCoverage] = useState<NumberCoverage | null>(null);
  const [coverageError, setCoverageError] = useState(false);
  useEffect(() => {
    if (!fullCoverage) return;
    setCoverage(null);
    let live = true;
    setCoverageError(false);
    getNumberCoverage(coveringMixture, coveringRatio, coveringPercentage).then(value => {
      if (live) setCoverage(current => current && current.end > value.end ? current : value);
    }).catch(() => { if (live) setCoverageError(true); });
    return () => { live = false; };
  }, [fullCoverage, coveringMixture, coveringRatio, coveringPercentage, workspaceView]);
  const [retryingChapterDispatch, setRetryingChapterDispatch] = useState(false);
  const [stagingAsyncSubmitting, setStagingAsyncSubmitting] = useState(false);
  const [stagingAsyncRun, setStagingAsyncRun] = useState<QuestionStudioRunProgress | null>(null);
  const [stagingAsyncPollError, setStagingAsyncPollError] = useState<string | null>(null);
  const [stagingOperations, setStagingOperations] = useState<QuestionStudioStagingOperations | null>(null);
  const [stagingOperationsError, setStagingOperationsError] = useState<string | null>(null);
  const [stagingOperationsRefreshKey, setStagingOperationsRefreshKey] = useState(0);
  // Retain the same idempotency key after a transport error; never replay a
  // potentially committed request with a different key unless its input changes.
  const stagingAsyncRetry = useRef(new Map<string, string>());
  // One stable idempotency key per language/request, including after a partial
  // multi-language reservation. Do not create fresh keys on an uncertain retry.
  const bulkAsyncRetry = useRef(new Map<string, string>());
  const [search, setSearch] = useState('');
  const [serverSearch, setServerSearch] = useState('');
  const [reviewPageNumber, setReviewPageNumber] = useState(1);
  const [reviewPageSize, setReviewPageSize] = useState(50);
  const [reviewSubjectFilter, setReviewSubjectFilter] = useState(ALL);
  const [reviewChapterFilter, setReviewChapterFilter] = useState(ALL);
  const [reviewPackageFilter, setReviewPackageFilter] = useState(ALL);
  const [statusFilter, setStatusFilter] = useState(ALL);
  const [qualityFilter, setQualityFilter] = useState<QualityFilter>('all');
  const [reason, setReason] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [expandedRuns, setExpandedRuns] = useState<Set<string>>(() => new Set());
  const [expandedItems, setExpandedItems] = useState<Set<string>>(() => new Set());
  const [focusedReview, setFocusedReview] = useState(() => {
    try { return window.localStorage.getItem('qs-review-view') === 'focus'; } catch { return false; }
  });
  const [compactView, setCompactView] = useState(() => {
    try { return window.localStorage.getItem('qs-review-view') === 'compact'; } catch { return false; }
  });
  const [editedOnly, setEditedOnly] = useState(false);
  const chooseReviewView = (view: 'list' | 'compact' | 'focus') => {
    setFocusedReview(view === 'focus');
    setCompactView(view === 'compact');
    setSelectedIds(new Set());
    try { window.localStorage.setItem('qs-review-view', view); } catch { /* private mode */ }
  };
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

  const enabledPackages = useMemo(
    () => capabilities.packages.filter((entry) => entry.enabled),
    [capabilities.packages],
  );
  const reviewNativeLanguagesByPackage = useMemo(() => new Map(
    enabledPackages.map(entry => [entry.packageId, entry.supportedLanguages] as const),
  ), [enabledPackages]);

  const subjects = useMemo(
    () => sortSubjects([...new Set(enabledPackages.map(packageSubject))]),
    [enabledPackages],
  );

  const reviewSubjects = useMemo(() => sortSubjects([...new Set(enabledPackages.map(packageSubject))]), [enabledPackages]);

  const reviewChapters = useMemo(
    () => [...new Set(
      enabledPackages
        .filter((entry) => reviewSubjectFilter === ALL || packageSubject(entry) === reviewSubjectFilter)
        .map(packageChapter),
    )].sort((left, right) => left.localeCompare(right)),
    [enabledPackages, reviewSubjectFilter],
  );

  useEffect(() => {
    if (reviewChapterFilter !== ALL && !reviewChapters.includes(reviewChapterFilter)) {
      setReviewChapterFilter(ALL);
      setReviewPackageFilter(ALL);
      setReviewPageNumber(1);
    }
  }, [reviewChapterFilter, reviewChapters]);

  const reviewPackages = useMemo(
    () => enabledPackages.filter((entry) =>
      (reviewSubjectFilter === ALL || packageSubject(entry) === reviewSubjectFilter)
      && (reviewChapterFilter === ALL || packageChapter(entry) === reviewChapterFilter)),
    [enabledPackages, reviewChapterFilter, reviewSubjectFilter],
  );

  useEffect(() => {
    if (
      reviewPackageFilter !== ALL
      && !reviewPackages.some((entry) => entry.packageId === reviewPackageFilter)
    ) {
      setReviewPackageFilter(ALL);
      setReviewPageNumber(1);
    }
  }, [reviewPackageFilter, reviewPackages]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setServerSearch(search.trim());
      setReviewPageNumber(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  const {
    reviewPage,
    loadingReviewPage,
    reviewPageError,
    refreshReviewPage,
    applyRevision,
    applyReviewResults,
  } = useQuestionStudioReviewPage({
    page: reviewPageNumber,
    runIds: batchRunFilter || undefined,
    pageSize: reviewPageSize,
    subject: batchRunFilter || reviewSubjectFilter === ALL ? undefined : reviewSubjectFilter,
    chapter: batchRunFilter || reviewChapterFilter === ALL ? undefined : reviewChapterFilter,
    packageId: batchRunFilter || reviewPackageFilter === ALL ? undefined : reviewPackageFilter,
    status: statusFilter === ALL ? undefined : statusFilter as GenerationItemStatus,
    search: serverSearch || undefined,
  });

  // Use the existing editorial reads, never infer approval from a generated snapshot.
  const [decisions, setDecisions] = useState<Record<string, {
    version: number; locales: Pick<NativeEditorialState['locales'][number], 'language'|'revision'|'status'>[];
  }>>({});
  const reportRead = useCallback((read: NativeEditorialState) => {
    setDecisions(previous => {
      const old = previous[read.itemId];
      if (old && (old.version > read.version || (old.version === read.version &&
        old.locales.some(saved => !read.locales.some(next => next.language === saved.language && next.revision >= saved.revision))))) return previous;
      if (old?.version === read.version && old.locales.length === read.locales.length &&
          read.locales.every(row => old.locales.some(prior => prior.language === row.language &&
            prior.status === row.status && prior.revision === row.revision))) return previous;
      // Keep only status metadata, not the complete translation text.
      return { ...previous, [read.itemId]: { version: read.version,
        locales: read.locales.map(({ language, revision, status }) => ({ language, revision, status })) } };
    });
  }, []);
  const reviewRuns = useMemo(() => {
    const runs = batchRunFilter ? reviewPage.runs.filter(run => batchRunFilter.split(',').includes(run.id)) : reviewPage.runs;
    return runs.map(run => ({ ...run, items: run.items.map(item => {
      const saved = decisions[item.id];
      if (!saved || saved.version !== item.currentVersionNumber) return item;
      return { ...item, nativeDecisions: Object.fromEntries(saved.locales.map(d => [d.language, d.status])) };
    }) }));
  }, [batchRunFilter, reviewPage.runs, decisions]);

  // A bounded read-only summary of outbox-backed staging runs. Do not infer
  // Cloud Tasks queue/Scheduler state from a healthy DB response.
  useEffect(() => {
    if (!STAGING_ASYNC_ENABLED) return;
    let active = true;
    let inFlight = false;
    const update = async () => {
      if (!active || inFlight) return;
      inFlight = true;
      try {
        const result = await getQuestionStudioStagingOperations();
        if (!active) return;
        setStagingOperations(result);
        setStagingOperationsError(null);
      } catch (error) {
        if (!active) return;
        // Preserve the last successful snapshot, but never label it healthy
        // while subsequent authenticated refresh requests are failing.
        setStagingOperationsError(error instanceof Error ? error.message : 'Operational data unavailable.');
      } finally {
        inFlight = false;
      }
    };
    const retryWhenVisible = () => {
      if (document.visibilityState === 'visible') void update();
    };
    const retryWhenOnline = () => void update();
    void update();
    const interval = window.setInterval(() => void update(), 60000);
    // Mobile browsers suspend background timers. Refresh immediately when an
    // administrator returns rather than relying on the next timer tick.
    document.addEventListener('visibilitychange', retryWhenVisible);
    window.addEventListener('focus', retryWhenVisible);
    window.addEventListener('online', retryWhenOnline);
    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', retryWhenVisible);
      window.removeEventListener('focus', retryWhenVisible);
      window.removeEventListener('online', retryWhenOnline);
    };
  }, [stagingOperationsRefreshKey]);

  // Reloading the browser or opening a saved link restores only the run ID.
  // Status always comes from the authenticated, permission-checked API.
  // Never keep queue input, secrets or Firebase identity in browser storage.
  useEffect(() => {
    if (!resumeRunId || stagingAsyncRun?.id === resumeRunId) return;
    let cancelled = false;
    setStagingAsyncPollError(null);
    void getQuestionStudioRunProgress(resumeRunId).then((progress) => {
      if (cancelled) return;
      setStagingAsyncRun(progress);
      if (['review', 'approved', 'partially_approved'].includes(progress.status)) {
        setExpandedRuns((current) => new Set(current).add(progress.id));
        setWorkspaceView('review');
      }
    }).catch((error: unknown) => {
      if (cancelled) return;
      setStagingAsyncPollError(error instanceof Error
        ? error.message : 'Unable to resume this staging generation run.');
    });
    return () => { cancelled = true; };
    // The status-polling effect owns subsequent refreshes for the same run ID.
  }, [resumeRunId, stagingAsyncRun?.id]);

  useEffect(() => {
    const runId = stagingAsyncRun?.id;
    const status = stagingAsyncRun?.status;
    if (!ASYNC_ENABLED || !runId ||
        !['queued', 'running', 'validation', 'paused'].includes(status ?? '')) return;
    let cancelled = false;
    let timer: number | undefined;
    const poll = async () => {
      try {
        const progress = await getQuestionStudioRunProgress(runId);
        if (cancelled) return;
        setStagingAsyncPollError(null);
        setStagingAsyncRun(progress);
        if (['review', 'approved', 'partially_approved'].includes(progress.status)) {
          await refreshReviewPage();
          if (cancelled) return;
          setExpandedRuns((current) => new Set(current).add(progress.id));
          setWorkspaceView('review');
          showToast.success(CHAPTER_ASYNC_ENABLED ? 'Review generation complete' : 'Staging generation complete', `${progress.publicCode} saved ${progress.generatedCount} review item(s).`);
          return;
        }
        if (['failed', 'cancelled'].includes(progress.status)) {
          showToast.error(CHAPTER_ASYNC_ENABLED ? 'Review generation stopped' : 'Staging generation stopped', progress.error ?? `Run is ${progress.status}.`);
          return;
        }
      } catch (caught) {
        if (cancelled) return;
        setStagingAsyncPollError(caught instanceof Error ? caught.message : 'Unable to refresh generation progress.');
      }
      if (!cancelled) timer = window.setTimeout(() => void poll(), 3000);
    };
    timer = window.setTimeout(() => void poll(), 3000);
    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [stagingAsyncRun?.id, stagingAsyncRun?.status, refreshReviewPage]);

  useEffect(() => {
    if (reviewPage.pagination.page !== reviewPageNumber) {
      setReviewPageNumber(reviewPage.pagination.page);
    }
  }, [reviewPage.pagination.page, reviewPageNumber]);

  useEffect(() => {
    if (!subjects.length) return;
    if (!subject || !subjects.includes(subject)) setSubject(subjects[0]!);
  }, [subject, subjects]);

  const subjectPackages = useMemo(
    () => enabledPackages.filter((entry) => packageSubject(entry) === subject),
    [enabledPackages, subject],
  );

  const mainTopics = useMemo(
    () => sortMainTopics(subject, subjectPackages.map(packageMainTopic)),
    [subject, subjectPackages],
  );

  useEffect(() => {
    if (!mainTopics.length) {
      setMainTopic('');
      return;
    }
    if (!mainTopic || !mainTopics.includes(mainTopic)) setMainTopic(mainTopics[0]!);
  }, [mainTopic, mainTopics]);

  const mainTopicPackages = useMemo(
    () => subjectPackages.filter((entry) => packageMainTopic(entry) === mainTopic),
    [subjectPackages, mainTopic],
  );

  const chapters = useMemo(
    () => [...new Set(mainTopicPackages.map(generationChapter))]
      .sort((left, right) => left.localeCompare(right)),
    [mainTopicPackages],
  );

  useEffect(() => {
    if (!chapters.length) {
      setChapter('');
      return;
    }
    if (!chapter || !chapters.includes(chapter)) setChapter(chapters[0]!);
  }, [chapter, chapters]);

  const chapterPackages = useMemo(
    () => mainTopicPackages
      .filter((entry) => generationChapter(entry) === chapter)
      .sort((left, right) => {
        const cpDelta = packageCpIds(right).length - packageCpIds(left).length;
        if (cpDelta !== 0) return cpDelta;
        return left.packageId.localeCompare(right.packageId);
      }),
    [chapter, mainTopicPackages],
  );

  useEffect(() => {
    if (!chapterPackages.length) {
      setPackageId('');
      return;
    }
    if (!packageId || !chapterPackages.some((entry) => entry.packageId === packageId)) {
      setFullPercentage(true);
      setPackageId(chapterPackages[0]!.packageId);
      setSelectedCpIds(new Set());
      setCpSearch('');
    }
  }, [chapterPackages, packageId]);

  const activePackage = useMemo(() => {
    const source = chapterPackages.find(entry => entry.packageId === packageId);
    return source && { ...source, numberSystemCoverage: coveringNumbers, mixtureCoverage: coveringMixture, ratioCoverage: coveringRatio, percentageCoverage: coveringPercentage };
  }, [chapterPackages, packageId, coveringNumbers, coveringMixture, coveringRatio, coveringPercentage]);
  // Queue eligibility affects submission only. Keep the editor's preference across package changes.
  const queueAvailable = !fullCoverage && !!activePackage &&
    (!CHAPTER_ASYNC_ENABLED || isProductionChapterPackage(activePackage));
  const [selectedQl, setSelectedQl] = useState('');
  const [punFamilies, setPunFamilies] = useState<PunjabiFamily[]>([]);
  const [punError, setPunError] = useState(false);
  const [refreshPun, setRefreshPun] = useState(0);
  const isPunjabiPackage = activePackage?.packageId === 'PUN-001';
  useEffect(() => {
    if (!isPunjabiPackage || !canRun) return;
    let current = true;
    setPunError(false);
    getPunjabiFamilies().then(rows => { if (current) setPunFamilies(rows); })
      .catch(() => { if (current) setPunError(true); });
    return () => { current = false; };
  }, [isPunjabiPackage, canRun, refreshPun]);
  const qlChoices = useMemo(() => isPunjabiPackage ? punFamilies.map(f => f.id)
    : reasoningTypes(activePackage ?? undefined, exam), [activePackage, exam, isPunjabiPackage, punFamilies]);
  const exactQl = qlChoices.includes(selectedQl) ? selectedQl : '';
  const punFamily = isPunjabiPackage ? punFamilies.find(f => f.id === exactQl) : undefined;
  const stagingAsyncSelected = queueAvailable && asyncPreference && !punFamily;
  const [preview, setPreview] = useState<{ key: string; available: number }>();
  const previewKey = JSON.stringify([exactQl, difficulty, seed.trim(), refreshPun]);
  const available = preview?.key === previewKey ? preview.available : undefined;
  const punBlocked = !!punFamily && (selectedCpIds.size > 0 || !available || available < count || !punFamily.difficulties.includes(difficulty));
  useEffect(() => {
    setPreview(undefined);
    if (!punFamily || !punFamily.difficulties.includes(difficulty) || generating) return;
    let current = true;
    const timer = setTimeout(() => {
      previewPunjabiFamily(punFamily.id, difficulty, seed.trim()).then(result => {
        if (!current) return;
        setPreview({ key: previewKey, available: result.availableThisBatch });
      }).catch(() => { if (current) setPreview({ key: previewKey, available: -1 }); });
    }, 250);
    return () => { current = false; clearTimeout(timer); };
  }, [previewKey, punFamily, difficulty, seed, generating]);
  useEffect(() => {
    if (punFamily && available && available > 0 && count > available) setCount(available);
  }, [punFamily, available, count]);
  useEffect(() => { setSelectedQl(''); }, [packageId, exam]);
  const listedCpIds = useMemo(() => {
    if (!activePackage || activePackage.numberSystemCoverage || activePackage.mixtureCoverage || activePackage.percentageCoverage || activePackage.ratioCoverage) return [];
    const ids = CHAPTER_ASYNC_ENABLED && stagingAsyncSelected
      ? productionChapterCpIds(activePackage) : packageCpIds(activePackage);
    if (activePackage.packageId !== 'WFM-001') return ids;
    const banking = bankingWordFormation(exam);
    return ids.filter(id => banking ? ['WFM-CP-002','WFM-CP-004','WFM-CP-005'].includes(id)
      : ['WFM-CP-001','WFM-CP-002','WFM-CP-003'].includes(id));
  }, [activePackage, stagingAsyncSelected, exam]);
  // Checkpoints measured as empty for this difficulty are hidden; unmeasured ones always stay.
  const bankingExam = bankingWordFormation(exam);
  const availableCpIds = useMemo(() => {
    if (!activePackage) return listedCpIds;
    const filled = listedCpIds.filter(cpId => cpAvailable(activePackage, cpId, difficulty, bankingExam) !== 0);
    return filled.length ? filled : listedCpIds;
  }, [activePackage, listedCpIds, difficulty, bankingExam]);
  const hiddenCpCount = listedCpIds.length - availableCpIds.length;
  const choiceLimit = (entry: string) => activePackage && !punFamily && !exactQl
    ? batchLimit(activePackage, [...selectedCpIds].filter(cpId => listedCpIds.includes(cpId)), listedCpIds, entry, bankingExam)
    : undefined;
  const questionLimit = choiceLimit(difficulty);
  useEffect(() => {
    if (questionLimit && count > questionLimit) setCount(questionLimit);
  }, [questionLimit, count]);
  useEffect(() => {
    setSelectedCpIds(current => {
      const next = new Set([...current].filter(cp => availableCpIds.includes(cp)));
      return next.size === current.size ? current : next;
    });
  }, [availableCpIds]);

  const visibleCpIds = useMemo(() => {
    const normalizedSearch = cpSearch.trim().toLowerCase();
    if (!normalizedSearch || !activePackage) return availableCpIds;
    return availableCpIds.filter((cpId) => {
      const label = cpDisplayLabel(activePackage, cpId);
      return `${cpId} ${label}`.toLowerCase().includes(normalizedSearch);
    });
  }, [activePackage, availableCpIds, cpSearch]);

  const selectedAfterVisibleCount = useMemo(
    () => new Set([...selectedCpIds, ...visibleCpIds]).size,
    [selectedCpIds, visibleCpIds],
  );

  useEffect(() => {
    setSelectedCpIds((current) => {
      const valid = new Set(availableCpIds);
      return new Set([...current].filter((cpId) => valid.has(cpId)));
    });
  }, [availableCpIds]);

  const supportedLanguages = useMemo(
    () => activePackage?.supportedLanguages.length ? activePackage.supportedLanguages : ['en'],
    [activePackage],
  );
  const difficultyFilterSupported = !coveringPercentage && !coveringMixture && !coveringRatio && activePackage?.difficultyFilterSupported !== false;
  const supportedDifficulties = useMemo(
    () => punFamily ? punFamily.difficulties : activePackage?.supportedDifficulties?.length
      ? activePackage.supportedDifficulties
      : capabilities.difficulties,
    [activePackage, capabilities.difficulties, punFamily],
  );

  useEffect(() => {
    setLanguages((current) => {
      const next = current.filter((entry) => supportedLanguages.includes(entry));
      if (next.length === current.length && next.length > 0) return current;
      return next.length ? next : [supportedLanguages[0] ?? 'en'];
    });
  }, [supportedLanguages]);

  useEffect(() => {
    if (!difficultyFilterSupported) return;
    if (!supportedDifficulties.includes(difficulty)) {
      setDifficulty(supportedDifficulties[0] ?? 'Medium');
      return;
    }
    if (questionLimit !== 0) return;
    const filled = supportedDifficulties.find(entry => choiceLimit(entry) !== 0);
    if (filled) setDifficulty(filled);
  }, [difficulty, difficultyFilterSupported, supportedDifficulties, questionLimit]);

  // Only open the newest run once on initial load. Previously every time the
  // last run was collapsed this effect reopened it, making its button inert.
  const initialReviewOpened = useRef(false);
  useEffect(() => {
    if (initialReviewOpened.current || !reviewRuns[0]) return;
    initialReviewOpened.current = true;
    setExpandedRuns(new Set([reviewRuns[0].id]));
    const firstItem = reviewRuns[0].items?.[0];
    if (firstItem) setExpandedItems(new Set([firstItem.id]));
  }, [reviewRuns]);

  const duplicates = useMemo(() => {
    const combined = findDuplicateMatches(reviewRuns);
    for (const match of reviewPage.duplicateMatches) {
      const current = combined.get(match.itemId);
      if (!current || match.exact || current.similarity < match.similarity) {
        combined.set(match.itemId, match as DuplicateMatch);
      }
    }
    return combined;
  }, [reviewPage.duplicateMatches, reviewRuns]);
  const qualityByItem = useMemo(() => {
    const map = new Map<string, ItemQualityReport>();
    for (const run of reviewRuns) {
      for (const item of run.items) map.set(item.id, qualityWithDuplicate(item, duplicates.get(item.id)));
    }
    return map;
  }, [reviewRuns, duplicates]);

  const allItems = useMemo(
    () => reviewRuns.flatMap((run) => run.items.map((item) => ({ run, item }))),
    [reviewRuns],
  );

  useEffect(() => {
    const valid = new Set(allItems.map(({ item }) => item.id));
    setSelectedIds((current) => new Set([...current].filter((id) => valid.has(id))));
  }, [allItems]);

  const filteredRuns = useMemo(() => {
    return reviewRuns.map((run) => {
      const items = run.items.filter((item) => {
        const quality = qualityByItem.get(item.id) ?? analyzeItemQuality(item.payload);
        const duplicate = duplicates.has(item.id);
        if (qualityFilter === 'ready' && (!quality.readyForApproval || quality.warningCount > 0)) return false;
        if (qualityFilter === 'warning' && (quality.blockerCount > 0 || quality.warningCount === 0)) return false;
        if (qualityFilter === 'blocked' && quality.blockerCount === 0) return false;
        if (qualityFilter === 'duplicate' && !duplicate) return false;
        if (editedOnly && item.currentVersionNumber <= 1) return false;
        return true;
      });
      return { run, items };
    }).filter(({ items }) => items.length > 0);
  }, [duplicates, editedOnly, qualityByItem, qualityFilter, reviewRuns]);

  // One canonical EN/HI/PA group per focus step; the full paginated list
  // remains available. Focus never selects hidden questions for bulk actions.
  const focusEntries=useMemo(()=>filteredRuns.flatMap(({run,items})=>
    items.map(item=>({run,item}))),[filteredRuns]);
  const safeFocusedIndex=Math.min(Math.max(focusedIndex,0),Math.max(0,focusEntries.length-1));
  useEffect(() => {
    if (!compactView || focusedReview) return;
    setExpandedRuns((current) => {
      const next = new Set(current);
      reviewRuns.forEach((run) => next.add(run.id));
      return next.size === current.size ? current : next;
    });
  }, [compactView, focusedReview, reviewRuns]);
  const reviewDisplayRuns=useMemo(()=>{
    if(!focusedReview)return filteredRuns;
    const target=focusEntries[safeFocusedIndex];
    return target?[{run:target.run,items:[target.item]}]:[];
  },[focusedReview,filteredRuns,focusEntries,safeFocusedIndex]);

  useEffect(()=>{
    if(!focusedReview || workspaceView!=='review')return;
    const listener=(event:KeyboardEvent)=>{
      const target=event.target;
      if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||
         target instanceof HTMLElement && (target.isContentEditable ||
           ['INPUT','TEXTAREA','SELECT'].includes(target.tagName)))return;
      if(event.key==='ArrowRight'||event.key.toLowerCase()==='j'){
        event.preventDefault();
        setFocusedIndex(index=>Math.min(index+1,focusEntries.length-1));
        setEditingItemId(null);
        setSelectedIds(new Set());
      }else if(event.key==='ArrowLeft'||event.key.toLowerCase()==='k'){
        event.preventDefault();
        setFocusedIndex(index=>Math.max(0,index-1));
        setEditingItemId(null);
        setSelectedIds(new Set());
      }
    };
    window.addEventListener('keydown',listener);
    return ()=>window.removeEventListener('keydown',listener);
  },[focusedReview,workspaceView,focusEntries.length]);

  const nextFocusedItem = focusEntries[safeFocusedIndex + 1]?.item;
  useEffect(() => {
    if (!NATIVE_GROUPED_REVIEW_ENABLED || workspaceView !== 'review' || !focusedReview || !nextFocusedItem) return;
    const saved = nextFocusedItem.savedNativeReview;
    if (saved?.itemId === nextFocusedItem.id && saved.version === nextFocusedItem.currentVersionNumber) return;
    const languages = reviewNativeLanguagesByPackage.get(firstText(nextFocusedItem.payload, ['packageId'], '')) ?? [];
    if (!hasVerifiedNativeLocaleEngine(nextFocusedItem, languages)) return;
    const timer = window.setTimeout(() => {
      prefetchNativePreview(nextFocusedItem.id, nextFocusedItem.currentVersionNumber);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [workspaceView, focusedReview, nextFocusedItem, reviewNativeLanguagesByPackage]);

  const visibleItemIds = useMemo(
    () => reviewDisplayRuns.flatMap(({ items }) => items.map(item=>item.id)),
    [reviewDisplayRuns],
  );

  const stats = useMemo(() => {
    const values = { runs: reviewPage.pagination.totalRuns, total: allItems.length, unreviewed: 0, blocked: 0, duplicates: duplicates.size, inQuestionBank: 0 };
    for (const { item } of allItems) {
      if (item.status === 'unreviewed') values.unreviewed += 1;
      if (item.acceptedQuestionId) values.inQuestionBank += 1;
      if ((qualityByItem.get(item.id)?.blockerCount ?? 0) > 0) values.blocked += 1;
    }
    return values;
  }, [allItems, duplicates.size, qualityByItem, reviewPage.pagination.totalRuns]);

  const bulkResumeId = BULK_ASYNC_ENABLED ? urlSearchParams.get(BULK_RESUME_PARAM) : null;
  useEffect(() => {
    if (!BULK_ASYNC_ENABLED || !bulkResumeId ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(bulkResumeId)) return;
    let mounted = true;
    const refreshBulk = async () => {
      try {
        const next = await getQuestionStudioBulkReviewProgress(bulkResumeId);
        if (mounted) {setBulkAsyncOperation(next);setBulkAsyncError(null);}
      } catch(error) {
        if (mounted) setBulkAsyncError(error instanceof Error ? error.message : 'Progress unavailable');
      }
    };
    void refreshBulk();
    const timer = window.setInterval(() => void refreshBulk(), 4000);
    return () => {mounted = false;window.clearInterval(timer);};
  }, [bulkResumeId]);

  // Explicit browser-session bulk advancement: each next child is launched only
  // after every earlier child has fully reached review. Never retry an uncertain
  // launch response or continue through a partial/failed child. Closing the tab
  // stops automation; no scheduler, new queue or backend privilege is introduced.
  useEffect(() => {
    if (!bulkAutoAdvance || !bulkAsyncOperation ||
        bulkAutoLaunchInFlight.current || bulkAsyncSubmitting ||
        generating || stagingAsyncSubmitting || bulkBusy) return;
    if (bulkAsyncOperation.requiresAttention) {
      setBulkAutoAdvance(false);
      showToast.error('Bulk run stopped', 'A batch needs operator review. No further batches were launched.');
      return;
    }
    if (bulkAsyncOperation.readyForReview) {
      setBulkAutoAdvance(false);
      showToast.success('Bulk generation complete', 'All saved questions are ready for manual review.');
      return;
    }
    const next = bulkAsyncOperation.batches.find(batch =>
      batch.status === 'planned' &&
      bulkAsyncOperation.batches.slice(0,batch.batchIndex)
        .every(previous => previous.status === 'review' || previous.status === 'completed'));
    if (!next) return; // An active batch is still being processed.
    const attemptKey = `${bulkAsyncOperation.id}:${next.batchIndex}`;
    if (bulkAutoAttemptedChildren.current.has(attemptKey)) return;
    bulkAutoAttemptedChildren.current.add(attemptKey);
    bulkAutoLaunchInFlight.current = true;
    setBulkAsyncSubmitting(true);
    void (async () => {
      try {
        const receipt = await launchQuestionStudioBulkReviewChild(bulkAsyncOperation.id,next.batchIndex);
        const current = await getQuestionStudioBulkReviewProgress(bulkAsyncOperation.id);
        setBulkAsyncOperation(current);
        if (!receipt.dispatchRequested) {
          setBulkAutoAdvance(false);
          showToast.error('Bulk run paused', 'Dispatch was not confirmed. Inspect the saved run; do not retry blindly.');
        }
      } catch (error) {
        setBulkAutoAdvance(false);
        showToast.error('Bulk run stopped', error instanceof Error
          ? error.message : 'A launch was uncertain; inspect the saved run before continuing.');
      } finally {
        bulkAutoLaunchInFlight.current = false;
        setBulkAsyncSubmitting(false);
      }
    })();
  }, [bulkAutoAdvance, bulkAsyncOperation, bulkAsyncSubmitting,
      generating, stagingAsyncSubmitting, bulkBusy]);

  const handleGenerate = async () => {
    if (bulkBusy || generating || stagingAsyncSubmitting || bulkAsyncSubmitting) return;
    const bulkAsyncMode = BULK_ASYNC_ENABLED && stagingAsyncSelected && bulkAsyncSelected;
    const asyncMode = ASYNC_ENABLED && stagingAsyncSelected;
    const limit = bulkAsyncMode ? SYNC_BULK_LIMIT : asyncMode ? (CHAPTER_ASYNC_ENABLED ? PRODUCTION_CHAPTER_BATCH_LIMIT : capabilities.maxBatchSize) : SYNC_BULK_LIMIT;
    if (!Number.isInteger(count) || count < 1 || count > limit) {
      showToast.error('Invalid batch size', `Choose 1–${limit} questions.`);
      return;
    }
    if (!activePackage) {
      showToast.error('Generation source required', 'Select a subject and chapter with an enabled generation source.');
      return;
    }
    const cpIds = activePackage.numberSystemCoverage || activePackage.mixtureCoverage || activePackage.percentageCoverage || activePackage.ratioCoverage ? [] : [...selectedCpIds];
    // Released native localizers reuse one QL/seed, so generating independent
    // HI/PA review runs would create unrelated canonical questions. Generate
    // the English source once and display paired variants in its review item.
    // Keep all other chapters on their existing per-language workflow.
    // Inline the condition because isolated generation-contract tests execute
    // this callback directly; keep it equivalent to the UI selection helper.
    const nativeGroupedReview = NATIVE_GROUPED_REVIEW_ENABLED &&
      activePackage.supportedLanguages.includes('en') &&
      activePackage.supportedLanguages.some(entry => entry === 'hi' || entry === 'pa') &&
      languages.length > 1 && languages.some(entry => entry === 'hi' || entry === 'pa') &&
      languages.every(entry => activePackage.supportedLanguages.includes(entry));
    const generationLanguages = nativeGroupedReview ? ['en'] : languages;
    if (CHAPTER_ASYNC_ENABLED && stagingAsyncSelected && !bulkAsyncMode &&
        (!Number.isInteger(count) || count < 1 || count > PRODUCTION_CHAPTER_BATCH_LIMIT)) {
      showToast.error('Invalid batch size', `Choose 1–${PRODUCTION_CHAPTER_BATCH_LIMIT} questions for a chapter review batch.`);
      return;
    }
    if (cpIds.length > count) {
      showToast.error(
        'Question count too small',
        `Select at least ${cpIds.length} questions so every chosen CP contributes at least one question.`,
      );
      return;
    }
    try {
      const selectedExam = EXAMS.find((entry) => entry.code === exam);
      const input: CreateGenerationRunInput = {
        exam: selectedExam?.name ?? exam,
        engineId: activePackage.engineId,
        ...(activePackage.percentageCoverage && { percentageCoverage: true }),
        ...(activePackage.ratioCoverage && {ratioCoverage:true}),
        ...(activePackage.mixtureCoverage && { mixtureCoverage: true }),
        ...(activePackage.numberSystemCoverage && { numberSystemCoverage: true }),
        subject: packageSubject(activePackage),
        difficulty: difficultyFilterSupported ? difficulty : 'Mixed',
        count: bulkAsyncMode ? count : Math.min(asyncMode ? limit : capabilities.maxBatchSize, count),
        packageId: activePackage.packageId,
        cpIds: cpIds.length > 0 ? cpIds : undefined,
        ...((activePackage.engineId === 'reasoning-v1' || activePackage.packageId === 'PUN-001') && exactQl && !cpIds.length ? {questionLanguageId: exactQl} : {}),
        topic: activePackage.topic,
        subtopic: activePackage.subtopic,
        language: nativeGroupedReview ? 'en' : languages[0],
        nativeGroupedReview,
        languages: languages.filter((language): language is 'en'|'hi'|'pa' => language === 'en' || language === 'hi' || language === 'pa'),
        seed: seed.trim() || undefined,
      };
      if (bulkAsyncMode) {
        // The durable bulk endpoint accepts one language per operation. Reserve
        // a separate parent for each selected language, retaining every parent
        // ID and stable retry key. Child batches still require explicit launch.
        setBulkAsyncSubmitting(true);
        const confirmed: Array<{ id: string; language: string }> = [];
        try {
          for (const language of generationLanguages) {
            const asyncInput: CreateGenerationRunInput = {
              ...input, language, seed: undefined, runtimeMode: activePackage.runtimeMode,
            };
            const signature = JSON.stringify(asyncInput);
            let key = bulkAsyncRetry.current.get(signature);
            if (!key) {
              key = `qs-bulk-${crypto.randomUUID()}`;
              bulkAsyncRetry.current.set(signature, key);
            }
            const receipt = await reserveQuestionStudioBulkReview(asyncInput, key);
            confirmed.push({ id: receipt.id, language });
            setQueuedBulkLanguageJobs((current) => current.some(job => job.id === receipt.id)
              ? current : [...current, { id: receipt.id, language }]);
            setUrlSearchParams(previous => {
              const next = new URLSearchParams(previous);
              next.set(BULK_RESUME_PARAM, receipt.id);
              return next;
            }, { replace: true });
            setBulkAutoAdvance(false);
            setBulkAsyncOperation(await getQuestionStudioBulkReviewProgress(receipt.id));
            setBulkAsyncError(null);
          }
          for (const language of generationLanguages) {
            bulkAsyncRetry.current.delete(JSON.stringify({
              ...input, language, seed: undefined, runtimeMode: activePackage.runtimeMode,
            }));
          }
          showToast.success('Multilingual bulk reviews saved',
            `${confirmed.length} native question-group source job(s), ${count} review questions each (${count * confirmed.length} total canonical questions). Each job has separately launched review batches.`);
        } catch (caught) {
          const detail = caught instanceof Error ? caught.message : 'Reservation could not be confirmed.';
          setBulkAsyncError(detail);
          showToast.error('Some language jobs may need attention',
            `${confirmed.length} language job(s) confirmed. ${detail} Inspect saved jobs before retrying; existing requests retain their idempotency keys.`);
        } finally {
          setBulkAsyncSubmitting(false);
        }
        return;
      }
      if (ASYNC_ENABLED && stagingAsyncSelected) {
        // Async compute validates the package runtime strictly. Keep normal Generate unchanged.
        setStagingAsyncSubmitting(true);
        setQueuedLanguageRuns([]);
        try {
          for (const language of generationLanguages) {
            const asyncInput: CreateGenerationRunInput = { ...input, language, runtimeMode: activePackage.runtimeMode };
            const signature = JSON.stringify(asyncInput);
            let key = stagingAsyncRetry.current.get(signature);
            if (!key) {
              key = `qs-staging-${crypto.randomUUID()}`;
              stagingAsyncRetry.current.set(signature, key);
            }
            const receipt = CHAPTER_ASYNC_ENABLED
              ? await enqueueQuestionStudioProductionChapterRun(asyncInput, key)
              : await enqueueQuestionStudioStagingRun(asyncInput, key);
            // Retain confirmed keys until the entire language submission succeeds.
            // Retrying after a later language fails reuses the already saved runs.
            setQueuedLanguageRuns((current) => [...current, { id: receipt.id, publicCode: receipt.publicCode, language }]);
            setUrlSearchParams(withStagingResumeRunId(urlSearchParams, receipt.id), { replace: true });
            setStagingAsyncRun({
              id: receipt.id, publicCode: receipt.publicCode, status: receipt.status,
              attemptNumber: 0, requestedCount: input.count, generatedCount: 0,
              startedAt: null, completedAt: null, createdAt: null, updatedAt: null,
              error: null,
              queueState: 'dispatchRequested' in receipt && receipt.dispatchRequested
                ? 'queued_for_processing' : 'awaiting_dispatch',
              queueMessage: 'dispatchRequested' in receipt && receipt.dispatchRequested
                ? 'Dispatched and waiting for a worker.' : 'Queued and waiting for the dispatcher.',
              retryAfterSeconds: receipt.retryAfterSeconds,
            });
            setStagingAsyncPollError(null);
            setReviewSubjectFilter(packageSubject(activePackage));
            setReviewChapterFilter(packageChapter(activePackage));
            setReviewPackageFilter(activePackage.packageId);
            setReviewPageNumber(1);
            showToast.info(CHAPTER_ASYNC_ENABLED ? 'Review batch queued' : 'Staging run queued',
              CHAPTER_ASYNC_ENABLED
                ? ('dispatchRequested' in receipt && receipt.dispatchRequested
                  ? `${receipt.publicCode} is queued and dispatch has been requested; questions will appear here for review.`
                  : `${receipt.publicCode} is saved. Dispatch was not confirmed; retry the saved run from its progress panel.`)
                : `${receipt.publicCode} is queued for automated staging dispatch; the scheduler checks every five minutes.`);
          }
          stagingAsyncRetry.current.clear();
        } finally {
          setStagingAsyncSubmitting(false);
        }
        return;
      }
      // Never replay uncertain failures; a timed-out request may already have
      // saved a review run. Each HTTP request retains the backend <=50 limit.
      const chunkMax = Math.min(capabilities.maxBatchSize, activePackage.packageId === 'PUN-001' && exactQl ? 50 : Math.max(SYNC_CHUNK_TARGET, cpIds.length || 1));
      const requested = count * generationLanguages.length;
      let completed = 0;
      let offset = 0;
      const savedRuns: string[] = [];
      const omissions = new Set<string>();
      const savedRunIds: string[] = [];
      setBatchRunIds([]);
      setBatchTopic(generationChapter(activePackage));
      setBatchLocales(nativeGroupedReview ? input.languages?.filter((locale): locale is 'hi' | 'pa' => locale !== 'en') ?? [] : []);
      setBatchApprovalLanguages('en');
      setBatchHandoffSummary('');
      setFocusedReview(true);
      setFocusedIndex(0);
      setBatchSelection([]);
      setBatchFailures([]);
      setSelectedIds(new Set());
      setReviewSubjectFilter(ALL);
      setReviewChapterFilter(ALL);
      setReviewPackageFilter(ALL);
      setStatusFilter(ALL);
      setQualityFilter('all');
      setSearch('');
      setServerSearch('');
      setReviewPageNumber(1);
      setBulkBusy(true);
      setBulkProgress({ completed, requested, runs: [] });
      try {
        for (const language of generationLanguages) {
          let languageCompleted = 0;
          while (languageCompleted < count) {
            const remaining = count - languageCompleted;
            const chunkSize = Math.min(chunkMax, remaining);
            const chunkCps = cpIds.length > chunkSize
              ? Array.from({ length: chunkSize }, (_, index) => cpIds[(offset + index) % cpIds.length])
              : cpIds;
            const chunkSeed = input.seed && requested > chunkMax
              ? `${input.seed}:batch:${savedRuns.length + 1}`
              : input.seed;
            const result = await generate({
              ...input,
              language,
              count: chunkSize,
              cpIds: chunkCps.length ? chunkCps : undefined,
              seed: chunkSeed,
            });
            for (const { cpId, reason } of result.chapterMixOmissions ?? []) {
              if (reason !== 'Batch size or difficulty distribution') omissions.add(`${cpId} — ${reason}`);
            }
            if (result.percentageCoverage || result.ratioCoverage || result.mixtureCoverage || result.numberSystemCoverage) {
              setCoverage(result.percentageCoverage ?? result.ratioCoverage ?? result.mixtureCoverage ?? result.numberSystemCoverage ?? null);
              setCoverageError(false);
            }
            savedRuns.push(result.publicCode);
            savedRunIds.push(result.id);
            setBatchRunIds([...savedRunIds]);
            setWorkspaceView('review');
            completed += result.itemCount;
            languageCompleted += result.itemCount;
            offset += chunkSize;
            setBulkProgress({ completed, requested, runs: [...savedRuns] });
            setExpandedRuns((current) => new Set(current).add(result.id));
            if (result.itemCount !== chunkSize) {
              throw new Error(`Run ${result.publicCode} returned ${result.itemCount} instead of ${chunkSize} items. Remaining batches were not submitted.`);
            }
          }
        }
      } catch (caught) {
        showToast.error('Bulk generation stopped', `${completed}/${requested} questions confirmed across ${savedRuns.length} saved runs. ${caught instanceof Error ? caught.message : 'Request failed.'} Do not retry the entire submission; check review runs before continuing.`);
        setWorkspaceView('review');
        return;
      } finally {
        setBulkBusy(false);
      }
      // Sync Generate must not leave a stale staging resume link attached.
      // Only clear the link after synchronous generation succeeds.
      if (ASYNC_ENABLED && resumeRunId) {
        setUrlSearchParams((previous) => {
          const next = new URLSearchParams(previous);
          next.delete(STAGING_ASYNC_RUN_PARAM);
          return next;
        }, { replace: true });
        setStagingAsyncRun(null);
        setStagingAsyncPollError(null);
      }
      setStatusFilter(ALL);
      setQualityFilter('all');
      setSearch('');
      setServerSearch('');
      setReviewPageNumber(1);
      setWorkspaceView('review');
      if (omissions.size) showToast.info('CPs unavailable in one or more runs', [...omissions].join(' · '));
      showToast.success(
        'Generation completed',
        `${completed} questions saved in ${savedRuns.length} review run(s). All remain subject to manual review and approval.`,
      );
    } catch (caught) {
      const errorCode = caught && typeof caught === 'object' && 'code' in caught && typeof caught.code === 'string'
        ? caught.code : null;
      showToast.error('Generation failed', caught instanceof Error
        ? `${caught.message}${errorCode ? ` (code: ${errorCode})` : ''}`
        : 'Unable to generate questions.');
    }
  };

  const applyStatus = async (status: GenerationItemStatus, explicitIds?: string[]) => {
    if (updating || revisingItemId || loadingReviewPage || batchReviewBusy) return;
    const ids = explicitIds ?? [...selectedIds];
    if (ids.length === 0) {
      showToast.info('No items selected', 'Select one or more generated questions first.');
      return;
    }
    const selectedStatusById = new Map(allItems.map(({ item }) => [item.id, item.status]));
    const reopeningApproved = status !== 'approved'
      && ids.some((id) => selectedStatusById.get(id) === 'approved');

    if ((status === 'needs_fix' || status === 'rejected' || reopeningApproved) && !reason.trim()) {
      showToast.error(
        'Reason required',
        reopeningApproved
          ? 'Describe why the approved review-only item is being reopened.'
          : 'Describe the issue before marking items needs-fix or rejected.',
      );
      return;
    }
    if (status === 'approved') {
      const blocked = ids.filter((id) => (qualityByItem.get(id)?.blockerCount ?? 0) > 0);
      if (blocked.length > 0) {
        showToast.error('Quality gate blocked approval', `${blocked.length} selected item(s) still have approval blockers.`);
        return;
      }
    }
    try {
      const expectedStatuses = Object.fromEntries(
        ids.map((id) => [id, selectedStatusById.get(id)]).filter((entry): entry is [string, GenerationItemStatus] => Boolean(entry[1])),
      );
      const result = await updateItems({
        itemIds: ids,
        expectedStatuses,
        status,
        reason: reason.trim() || undefined,
      });
      applyReviewResults(result.items);
      setSelectedIds((current) => new Set([...current].filter((id) => !ids.includes(id))));
      setReason('');
      const outcomeText = [
        result.convertedCount > 0 ? `${result.convertedCount} added to Question Bank.` : '',
        result.reviewOnlyApprovedCount > 0
          ? `${result.reviewOnlyApprovedCount} approved for editorial review only; no Question Bank write.`
          : '',
      ].filter(Boolean).join(' ');
      showToast.success(
        'Review state updated',
        `${result.updatedCount} item(s) moved to ${formatStatus(status)}.${outcomeText ? ` ${outcomeText}` : ''}`,
      );
    } catch (caught) {
      if (caught && typeof caught === 'object' && 'result' in caught) {
        const partial = caught.result as { items?: Array<{ id: string }> };
        const succeeded = new Set(partial.items?.map((item) => item.id) ?? []);
        if (Array.isArray(partial.items)) applyReviewResults(partial.items as Parameters<typeof applyReviewResults>[0]);
        setSelectedIds((current) => new Set([...current].filter((id) => !succeeded.has(id))));
      }
      showToast.error('Review update failed', caught instanceof Error ? caught.message : 'Unable to update review state.');
    }
  };

  async function deleteFromQueue(run: QuestionStudioRun, target: QuestionStudioItem | 'batch') {
    if (!canReview || updating || batchReviewBusy || loadingReviewPage || revisingItemId) return;
    if (!canDeleteFromRun(run, target)) return;
    const message = target === 'batch'
      ? `Permanently delete batch ${run.publicCode} and all its questions, including those outside this view?`
      : `Permanently delete question ${target.itemNumber} from batch ${run.publicCode}?`;
    if (!window.confirm(`${message} This cannot be undone.`)) return;

    setDeleting(true);
    try {
      if (target === 'batch') {
        const result = await deleteGenerationRun(run.id);
        showToast.success('Batch deleted', `${result.publicCode} · ${result.deletedItemCount} question(s) removed.`);
      } else {
        await deleteGenerationItems([target.id]);
        showToast.success('Question deleted', `Question ${target.itemNumber} removed from ${run.publicCode}.`);
      }
      // Batch approval selections can include questions on other pages.
      const keep = (item: QuestionStudioItem) => target === 'batch'
        ? item.generationRunId !== run.id
        : item.id !== target.id;
      setBatchSelection(current => current.filter(keep));
      const removed = new Set([...run.items, ...batchSelection].filter(item => !keep(item)).map(item => item.id));
      setBatchFailures(current => current.filter(failure => !removed.has(failure.itemId)));
      setSelectedIds(current => new Set([...current].filter(id => !removed.has(id))));
      if (run.items.some(item => item.id === editingItemId && !keep(item))) setEditingItemId(null);
      if (target === 'batch' && batchRunIds.includes(run.id)) {
        setBatchRunIds(current => current.filter(id => id !== run.id));
      } else {
        await refreshReviewPage();
      }
    } catch (caught) {
      showToast.error('Delete failed', caught instanceof Error ? caught.message : 'Unable to delete from the review queue.');
    } finally {
      setDeleting(false);
    }
  }

  function allLanguageCandidate(item: QuestionStudioItem, run?: QuestionStudioRun): AllLanguagesApprovalItem | null {
    if (!ALL_LANGUAGE_APPROVAL_ENABLED || (item.status !== 'approved' && item.status !== 'unreviewed')) return null;
    const supported = reviewNativeLanguagesByPackage.get(firstText(item.payload, ['packageId'], '')) ?? [];
    if (!hasRegisteredNativeLocales(item, supported)) return null;
    const savedLanguages = item.savedNativeReview?.version === item.currentVersionNumber
      ? item.savedNativeReview.variants.map(variant => variant.language) : undefined;
    const requested = run?.requestSnapshot?.languages ?? savedLanguages ??
      (!run && batchLocales.length ? batchLocales : undefined);
    const languages = (['hi', 'pa'] as const).filter(language =>
      supported.includes(language) && (!Array.isArray(requested) || requested.includes(language)));
    if (!languages.length || (item.status === 'approved' &&
        languages.every(language => item.nativeDecisions?.[language] === 'approved'))) return null;
    return { itemId: item.id, expectedStatus: item.status, expectedVersion: item.currentVersionNumber, languages };
  }

  async function approveAllLanguages(items: QuestionStudioItem[]) {
    if (!canReview || updating || batchReviewBusy || groupedApprovalInFlight.current ||
      loadingReviewPage || revisingItemId || !items.length) return;
    const unique = [...new Map(items.map(item => [item.id, item])).values()];
    const runs = new Map(reviewRuns.map(run => [run.id, run]));
    const byId = new Map(unique.map(item => [item.id, item]));
    const label = (item: QuestionStudioItem) => itemStem(item.payload).slice(0, 130) || `Question ${item.itemNumber}`;
    const candidates = unique.map(item => allLanguageCandidate(item, runs.get(item.generationRunId)))
      .filter((candidate): candidate is AllLanguagesApprovalItem => candidate !== null);
    if (!candidates.length) return;
    if (unique.length > 1 && !window.confirm(
      `Approve English and the requested Hindi/Punjabi versions for ${candidates.length} selected question(s)? Nothing will be published.`,
    )) return;
    groupedApprovalInFlight.current = true;
    setBatchReviewBusy(true);
    setAllLanguageFailures([]);
    const single = unique.length === 1 ? candidates[0] : undefined;
    setGroupedFeedback(single ? {
      id: single.itemId, version: single.expectedVersion, state: 'pending',
      message: 'Approving English and ' + single.languages.map(lang => LANGUAGE_LABELS[lang]).join(' and ') + '…',
    } : null);
    const succeeded = new Set<string>();
    const failures = unique.filter(item => !candidates.some(candidate => candidate.itemId === item.id))
      .map(item => ({ id: item.id, label: label(item), message: 'Not eligible for all-language approval. Review it individually.' }));
    try {
      for (let offset = 0; offset < candidates.length; offset += 10) {
        const chunk = candidates.slice(offset, offset + 10);
        try {
          const result = await approveQuestionStudioAllLanguages(chunk);
          const outcomes = new Map(result.results.map(outcome => [outcome.itemId, outcome]));
          await Promise.all(chunk.map(async candidate => {
            const outcome = outcomes.get(candidate.itemId);
            if (outcome?.ok && candidate.languages.every(language =>
              outcome.approved?.some(version => version.language === language))) {
              try {
                const saved = await getQuestionStudioNativeEditorial(candidate.itemId, candidate.expectedVersion);
                if (saved.itemId !== candidate.itemId || saved.version !== candidate.expectedVersion)
                  throw new Error('Wrong review version');
                if (!candidate.languages.every(lang => saved.locales.some(row => row.language === lang &&
                    row.status === 'approved' && row.revision > 0 &&
                    row.revision === outcome.approved?.find(entry => entry.language === lang)?.revision)))
                  throw new Error('Approval not verified');
                reportRead(saved);
                succeeded.add(candidate.itemId);
              } catch {
                failures.push({ id: candidate.itemId, label: label(byId.get(candidate.itemId)!),
                  message: 'Could not verify the saved Studio approvals. Reopen this question to check its language statuses.' });
              }
            } else {
              const reason = outcome?.details?.issues?.[0]?.message ??
                allLanguageApprovalMessage(outcome?.code);
              failures.push({ id: candidate.itemId, label: label(byId.get(candidate.itemId)!),
                message: (outcome?.details?.language ? LANGUAGE_LABELS[outcome.details.language] + ': ' : '') + reason });
            }
          }));
        } catch (error) {
          const message = error instanceof AdminApiError
            ? error.message + (error.code ? ' [' + error.code + ']' : '')
            : error instanceof Error ? error.message : 'Approval was not confirmed. Refresh before retrying.';
          failures.push(...chunk.map(candidate => ({
            id: candidate.itemId, label: label(byId.get(candidate.itemId)!), message,
          })));
        }
      }
      setAllLanguageFailures(failures);
      if (single) {
        const saved = succeeded.has(single.itemId);
        setGroupedFeedback({
          id: single.itemId, version: single.expectedVersion, state: saved ? 'saved' : 'error',
          message: saved
            ? 'Verified in Question Studio: ' + ['en', ...single.languages].map(lang => LANGUAGE_LABELS[lang]).join(' · ')
            : failures[0]?.message ?? 'Approval was not confirmed. Refresh before retrying.',
        });
      }
      if (succeeded.size) {
        setSelectedIds(current => new Set([...current].filter(id => !succeeded.has(id))));
        setBatchSelection(current => current.filter(item => !succeeded.has(item.id)));

        setLanguageApprovalRefresh(current => {
          const next = { ...current };
          for (const id of succeeded) next[id] = (next[id] ?? 0) + 1;
          return next;
        });
      }
      const summary = `${succeeded.size} verified in Question Studio · ${failures.length} need attention`;
      if (failures.length) showToast.info('Language approval results', summary);
      else showToast.success('Studio approvals verified', summary);
      try {
        await refreshReviewPage({ background: true });
      } catch {
        showToast.error('Review queue could not refresh', 'Reload the queue to see current approval statuses.');
      }
    } finally {
      groupedApprovalInFlight.current = false;
      setBatchReviewBusy(false);
    }
  }

  const checkedForAllLanguages = allItems.filter(({ item }) => selectedIds.has(item.id));
  const canApproveAllChecked = checkedForAllLanguages.some(({ item, run }) => allLanguageCandidate(item, run));
  const canApproveAllBatch = batchSelection.some(item =>
    allLanguageCandidate(item, reviewRuns.find(run => run.id === item.generationRunId)));
  const allLanguageBusy = batchReviewBusy || updating || loadingReviewPage || Boolean(revisingItemId);

  function canSelectForBatchHandoff(item: QuestionStudioItem) {
    const sourceLanguage = firstText(item.payload, ['language', 'languageCode'], 'en');
    const isPunjabi = firstText(item.payload, ['packageId'], '') === 'PUN-001';
    if (sourceLanguage !== (isPunjabi ? 'pa' : 'en')) return false;
    if (batchApprovalLanguages === 'all' && item.status === 'approved' && item.acceptedQuestionId) return true;
    return item.status === 'unreviewed' && !item.acceptedQuestionId && analyzeItemQuality(item.payload).readyForApproval;
  }

  async function selectEligibleBatch() {
    if (!batchRunFilter || batchReviewBusy || deleting) return;
    setBatchReviewBusy(true);
    try {
      const first = await getQuestionStudioReviewPage({ runIds: batchRunFilter, pageSize: 50 });
      const rest = await Promise.all(Array.from({ length: Math.max(0, first.pagination.totalPages - 1) },
        (_, index) => getQuestionStudioReviewPage({ runIds: batchRunFilter, pageSize: 50, page: index + 2 })));
      const eligible = [first, ...rest].flatMap(page => page.runs.filter(run => batchRunIds.includes(run.id)).flatMap(run => run.items))
        .filter(canSelectForBatchHandoff);
      setBatchSelection(eligible);
      setBatchFailures([]);
    } catch (caught) {
      showToast.error('Could not select batch', caught instanceof Error ? caught.message : 'Reload the review queue and try again.');
    } finally {
      setBatchReviewBusy(false);
    }
  }

  async function approveSelectedBatch() {
    if (!canReview || batchReviewBusy || updating || !batchSelection.length) return;
    const punjabiBatch = batchSelection.every(item => firstText(item.payload, ['packageId'], '') === 'PUN-001');
    const includeLocales = !punjabiBatch && batchApprovalLanguages === 'all' && batchLocales.length > 0;
    const languageLabel = punjabiBatch ? 'Punjabi version' : includeLocales ? ["English", ...batchLocales.map(locale => locale === 'hi' ? 'Hindi' : 'Punjabi')].join(', ') + ' versions' : 'English version';
    if (!window.confirm(`Approve the ${languageLabel} of ${batchSelection.length} selected questions and add them to Question Bank?`)) return;
    setBatchReviewBusy(true);
    const failed: Array<{ itemId: string; message?: string }> = [];
    let added = 0;
    try {
      for (let offset = 0; offset < batchSelection.length; offset += 25) {
        const chunk = batchSelection.slice(offset, offset + 25);
        try {
          const result = await updateGenerationItems({
            itemIds: chunk.map(item => item.id),
            status: 'approved',
            expectedStatuses: Object.fromEntries(chunk.map(item => [item.id, item.status])),
            bankHandoff: { expectedVersions: Object.fromEntries(chunk.map(item => [item.id, item.currentVersionNumber])) },
          });
          applyReviewResults(result.items);
          const outcomes = result.results ?? [];
          failed.push(...outcomes.filter(result => !result.ok));
          const unconfirmed = chunk.filter(item => !outcomes.some(result => result.itemId === item.id && !result.ok)
            && !result.items.some(result => result.id === item.id && result.convertedQuestion));
          failed.push(...unconfirmed.map(item => ({ itemId: item.id, message: 'Question Bank write was not confirmed.' })));
          const banked = chunk.filter(item => result.items.some(update => update.id === item.id && update.convertedQuestion));
          if (!includeLocales) {
            added += banked.length;
            continue;
          }
          if (!banked.length) continue;
          try {
            const handoff = await acceptQuestionStudioNativeBatch(
              banked.map(item => ({ itemId: item.id, expectedVersion: item.currentVersionNumber })),
              batchLocales,
            );
            const byId = new Map(handoff.results.map(outcome => [outcome.itemId, outcome]));
            for (const item of banked) {
              const outcome = byId.get(item.id);
              if (outcome?.ok) {
                added += 1;
                continue;
              }
              const detail = outcome?.details?.issues?.[0]?.message ?? outcome?.code ?? 'Language handoff was not confirmed.';
              const language = outcome?.details?.language;
              failed.push({ itemId: item.id, message: `English is in the bank. ${language ? LANGUAGE_LABELS[language] + ': ' : ''}${detail}` });
            }
          } catch (caught) {
            const detail = caught instanceof Error ? caught.message : 'Language handoff was not confirmed.';
            failed.push(...banked.map(item => ({ itemId: item.id, message: `English is in the bank. ${detail}` })));
          }
        } catch (caught) {
          failed.push(...chunk.map(item => ({
            itemId: item.id, message: caught instanceof Error ? caught.message : 'Question Bank write was not confirmed.',
          })));
        }
      }
      setBatchFailures(failed);
      setBatchSelection(batchSelection.filter(item => failed.some(failure => failure.itemId === item.id)));
      const summary = `${added} fully added · ${failed.length} need attention`;
      setBatchHandoffSummary(summary);
      showToast.info('Question Bank handoff', summary);
      void refreshReviewPage({ background: true });
    } finally {
      setBatchReviewBusy(false);
    }
  }

  const toggleAllVisible = (checked: boolean) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      visibleItemIds.forEach((id) => checked ? next.add(id) : next.delete(id));
      return next;
    });
  };

  const allVisibleSelected = visibleItemIds.length > 0 && visibleItemIds.every((id) => selectedIds.has(id));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Question Studio"
        description="Generate, quality-check, revise, approve, and route eligible questions to Question Bank from one production cockpit."
        icon={<Sparkles className="h-5 w-5" />}
        actions={(
          <>
            <Badge variant="outline" className="gap-1.5 border-success/30 bg-success/5 text-success"><Database className="h-3.5 w-3.5" /> Live canonical data</Badge>
            <Button
              variant="outline"
              onClick={() => void Promise.all([refresh(), refreshReviewPage()])}
              disabled={loading || loadingReviewPage || generating || updating || Boolean(revisingItemId)}
            >
              <RefreshCw className={cn('mr-1.5 h-4 w-4', (loading || loadingReviewPage) && 'animate-spin')} /> Refresh
            </Button>
          </>
        )}
      />

      {(error || reviewPageError) && <div className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /><div><p className="font-semibold">Question Studio could not complete the last request</p><p className="mt-1 text-xs opacity-90">{error || reviewPageError}</p></div></div>}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        <Metric label="Matching runs" value={stats.runs} icon={<Layers3 className="h-4 w-4" />} />
        <Metric label="Items on page" value={stats.total} icon={<FileCheck2 className="h-4 w-4" />} />
        <Metric label="Review on page" value={stats.unreviewed} icon={<RefreshCw className="h-4 w-4" />} tone={stats.unreviewed ? 'info' : 'neutral'} />
        <Metric label="Blockers on page" value={stats.blocked} icon={<ShieldCheck className="h-4 w-4" />} tone={stats.blocked ? 'warning' : 'success'} />
        <Metric label="Duplicates on page" value={stats.duplicates} icon={<CircleAlert className="h-4 w-4" />} tone={stats.duplicates ? 'warning' : 'success'} />
        <Metric label="Bank on page" value={stats.inQuestionBank} icon={<CheckCircle2 className="h-4 w-4" />} tone="success" />
      </div>

      {STAGING_ASYNC_ENABLED && (
        <Card className="border-border/70">
          <CardContent className="space-y-3 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">Staging async pipeline · Neon outbox</p>
                <p className="text-xs text-muted-foreground">Read-only · rolling 30-day totals · refreshes every minute</p>
              </div>
              <div className="flex items-center gap-2">
                {stagingOperations && (
                  <Badge variant="outline" className={stagingOperationsError ||
                    Date.now() - new Date(stagingOperations.checkedAt).getTime() > 180000
                      ? 'border-warning/40 text-warning'
                      : stagingOperations.requiresAttention
                        ? 'border-warning/40 text-warning'
                        : 'border-success/40 text-success'}>
                    {stagingOperationsError ||
                      Date.now() - new Date(stagingOperations.checkedAt).getTime() > 180000
                      ? 'Monitoring needs refresh'
                      : stagingOperations.requiresAttention ? 'Needs investigation' : 'No database alerts'}
                  </Badge>
                )}
                <Button variant="outline" size="sm"
                  onClick={() => setStagingOperationsRefreshKey((key) => key + 1)}>
                  <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Retry status
                </Button>
              </div>
            </div>
            {stagingOperations ? (
              <>
                <div className="grid gap-3 text-sm sm:grid-cols-3 lg:grid-cols-6">
                  <div><p className="text-xs text-muted-foreground">Completed</p><p className="font-semibold">{stagingOperations.metrics.completed}</p></div>
                  <div><p className="text-xs text-muted-foreground">Queued</p><p className="font-semibold">{stagingOperations.metrics.queued}</p></div>
                  <div><p className="text-xs text-muted-foreground">Running</p><p className="font-semibold">{stagingOperations.metrics.running}</p></div>
                  <div><p className="text-xs text-muted-foreground">Awaiting dispatch</p><p className="font-semibold">{stagingOperations.metrics.awaitingDispatch}</p></div>
                  <div><p className="text-xs text-muted-foreground">Overdue</p><p className="font-semibold">{stagingOperations.metrics.overdue}</p></div>
                  <div><p className="text-xs text-muted-foreground">Failed</p><p className="font-semibold">{stagingOperations.metrics.failed}</p></div>
                </div>
                {stagingOperations.incidents.length > 0 && (
                  <div className="space-y-1 rounded-md border border-warning/30 p-3 text-xs" role="status">
                    <p className="font-semibold">Runs requiring investigation (no automatic replay)</p>
                    {stagingOperations.incidents.map((issue) => (
                      <p key={issue.publicCode} className="break-words font-mono">{issue.publicCode} · {issue.status} · {issue.reason.replace(/_/g, ' ')}</p>
                    ))}
                  </div>
                )}
                <p className="text-xs text-muted-foreground">Last completed: {stagingOperations.lastCompletedAt
                  ? new Date(stagingOperations.lastCompletedAt).toLocaleString() : 'None'}
                  {' · '}Last checked: {new Date(stagingOperations.checkedAt).toLocaleTimeString()}
                </p>
              </>
            ) : <p className="text-xs text-muted-foreground">{stagingOperationsError
              ? 'No successful operational snapshot yet.' : 'Loading staging operations…'}</p>}
            {stagingOperationsError && (
              <p className="text-xs text-warning" role="status">Monitoring refresh failed: {stagingOperationsError}
                {stagingOperations ? ' Figures are from the last successful check, not current health.' : ''}
                {' '}Use Retry status or reopen this tab; automatic retries continue while open.
              </p>
            )}
            <p className="text-xs text-muted-foreground">Database metrics cannot confirm Cloud Scheduler or Cloud Tasks availability. Verify those separately in Google Cloud before activating production.</p>
          </CardContent>
        </Card>
      )}

      {ASYNC_ENABLED && urlSearchParams.has(STAGING_ASYNC_RUN_PARAM) && !resumeRunId && (
        <p className="text-xs text-destructive" role="status">
          Invalid async review resume link. Open a saved link containing a valid run ID.
        </p>
      )}
      {ASYNC_ENABLED && (stagingAsyncRun || (resumeRunId && stagingAsyncPollError)) && (
        <div role="status" aria-live="polite" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/20 px-3 py-3 text-xs">
          <div className="space-y-1">
            {stagingAsyncRun ? (
              <>
                <p className="font-semibold">{CHAPTER_ASYNC_ENABLED ? 'Production review run' : 'Staging async run'}: {stagingAsyncRun.publicCode}</p>
                <p>Status: <span className={cn(
                  'font-semibold',
                  stagingAsyncRun.queueState === 'failed' || stagingAsyncRun.queueState === 'processing_delayed'
                    ? 'text-destructive'
                    : stagingAsyncRun.queueState === 'ready_for_review'
                      ? 'text-emerald-700'
                      : 'text-foreground',
                )}>{queueStatusLabel(stagingAsyncRun)}</span> · Attempt {stagingAsyncRun.attemptNumber} · {stagingAsyncRun.generatedCount}/{stagingAsyncRun.requestedCount} review questions</p>
                <p className="text-muted-foreground">{stagingAsyncRun.queueMessage}</p>
                {stagingAsyncRun.error && <p className="text-destructive">{stagingAsyncRun.error}</p>}
                {['review', 'approved', 'partially_approved'].includes(stagingAsyncRun.status) && (
                  <p className="text-muted-foreground">Saved in the editorial review queue; no automatic publication.</p>
                )}
              </>
            ) : <p className="font-semibold">Restoring review run…</p>}
            {stagingAsyncPollError && <p className="text-destructive">Progress unavailable: {stagingAsyncPollError}. You can reload this link to retry.</p>}
          </div>
          {CHAPTER_ASYNC_ENABLED && stagingAsyncRun?.status === 'queued' && canRun && (
            <Button variant="outline" size="sm" disabled={retryingChapterDispatch} onClick={async () => {
              setRetryingChapterDispatch(true);
              try {
                await retryQuestionStudioProductionChapterDispatch(stagingAsyncRun.id);
                const progress = await getQuestionStudioRunProgress(stagingAsyncRun.id);
                setStagingAsyncRun(progress);
                showToast.info('Dispatch requested', 'The same saved run will be used. No new batch was created.');
              } catch (error) {
                showToast.error('Dispatch unavailable', error instanceof Error ? error.message : 'Try again later.');
              } finally { setRetryingChapterDispatch(false); }
            }}>Request saved run dispatch</Button>
          )}
          {stagingAsyncRun && (
            <Button variant="outline" size="sm" type="button" onClick={async () => {
              try {
                await navigator.clipboard.writeText(window.location.href);
                showToast.success('Resume link copied', 'Reopen this link to check the review run without submitting another batch.');
              } catch {
                showToast.error('Unable to copy link', 'Copy the current page address from your browser instead.');
              }
            }}>
              Copy resume link
            </Button>
          )}
        </div>
      )}

      <Tabs value={workspaceView} onValueChange={(value) => setWorkspaceView(value as 'generate' | 'review')} className="space-y-4">
        <TabsList className="h-auto p-1">
          <TabsTrigger value="generate">Generate batch</TabsTrigger>
          <TabsTrigger value="review" className="gap-2">
            Review queue
            {stats.unreviewed > 0 && <Badge variant="secondary" className="h-5 min-w-5 px-1.5 text-[10px]">{stats.unreviewed}</Badge>}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="generate" className="mt-0">
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Sparkles className="h-4 w-4 text-primary" /> Create generation run</CardTitle><p className="text-xs text-muted-foreground">Choose a subject, main topic and chapter, then select a generation package and optional CPs. Navigation never changes the package's registered generation engine or source settings.</p></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
            <Field label="Subject" className="xl:col-span-2">
              <Select
                value={subject}
                onValueChange={(value) => {
                  setSubject(value);
                  setMainTopic('');
                  setChapter('');
                  setPackageId('');
                  setSelectedCpIds(new Set());
                  setCpSearch('');
                }}
              >
                <SelectTrigger><SelectValue placeholder="Select subject" /></SelectTrigger>
                <SelectContent>{subjects.map((entry) => <SelectItem key={entry} value={entry}>{entry}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Main topic" className="xl:col-span-2">
              <Select
                value={mainTopic}
                onValueChange={(value) => {
                  setMainTopic(value);
                  setChapter('');
                  setPackageId('');
                  setSelectedCpIds(new Set());
                  setCpSearch('');
                }}
                disabled={!subject || mainTopics.length === 0}
              >
                <SelectTrigger><SelectValue placeholder="Select main topic" /></SelectTrigger>
                <SelectContent>{mainTopics.map((entry) => <SelectItem key={entry} value={entry}>{entry}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Chapter / subtopic" className="xl:col-span-2">
              <Select
                value={chapter}
                onValueChange={(value) => {
                  setChapter(value);
                  setPackageId('');
                  setSelectedCpIds(new Set());
                  setCpSearch('');
                }}
                disabled={!mainTopic || chapters.length === 0}
              >
                <SelectTrigger><SelectValue placeholder="Select chapter" /></SelectTrigger>
                <SelectContent>{chapters.map((entry) => <SelectItem key={entry} value={entry}>{entry}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Generation package" className="md:col-span-2 xl:col-span-6">
              <Select value={coveringPercentage ? 'PCT-ALL' : coveringRatio ? 'RAP-ALL' : coveringNumbers ? 'NUM-ALL' : coveringMixture ? 'MAL-AUTO' : packageId} onValueChange={(value) => {
                setFullNumberSystem(value === 'NUM-ALL' || !/^NUM-00[12]$/.test(value));
                setFullMixture(value !== 'MAL-001');
                setFullRatio(!/^RAP-00[1-4]$/.test(value));
                setFullPercentage(!/^PCT-00[1-7]$/.test(value));
                if (!['PCT-ALL','RAP-ALL','NUM-ALL','MAL-AUTO'].includes(value)) setPackageId(value); setSelectedCpIds(new Set()); setCpSearch(''); }} disabled={!chapter || chapterPackages.length === 0}>
                <SelectTrigger><SelectValue placeholder="Select generation package" /></SelectTrigger>
                <SelectContent>
                  {isPercentage && <SelectItem value="PCT-ALL">Percentage · All seven packages · PCT-ALL</SelectItem>}
                  {isRatio && <SelectItem value="RAP-ALL">Ratio and Proportion · All four packages</SelectItem>}
                  {packageId === 'MAL-001' && <SelectItem value="MAL-AUTO">Mixture and Alligation · 67 automatic QLs</SelectItem>}
                  {chapterPackages.some(p => /^NUM-00[12]$/.test(p.packageId)) &&
                    <SelectItem value="NUM-ALL">Number System · All QLs (both packages)</SelectItem>}
                  {chapterPackages.map((entry) => (
                  <SelectItem key={entry.packageId} value={entry.packageId}>
                    {entry.label} · {entry.packageId}
                  </SelectItem>
                ))}</SelectContent>
              </Select>
            </Field>
          </div>

          {fullCoverage && <div className="rounded-xl border bg-muted/10 p-4 text-sm" aria-live="polite">
            <strong>{coveringPercentage ? 'Percentage · 66 checkpoints' : coveringRatio ? 'Ratio and Proportion · 27 checkpoints' : coveringMixture ? 'Mixture and Alligation · CP-001 to CP-006' : 'Number System · All 15 checkpoints'}</strong>
            {coveringMixture && <p className="text-xs">Choose MAL-001 for difficulty filters or to select CP-007 and its 18 additional templates.</p>}
            {coverage && <>
              <div className="mt-2 flex justify-between"><span>Cycle {coverage.cycle}</span>
                <span>{coverage.covered} / {coverage.total} QLs · {coverage.total - coverage.covered} remaining</span></div>
              <progress className="w-full accent-emerald-600" value={coverage.covered} max={coverage.total} />
            </>}
            {coverageError && <p>Coverage could not be refreshed.</p>}
            <p className="text-xs text-muted-foreground">Shared across editors. Each template appears once per cycle. Exam ranking and difficulty filters are off. Batches save directly to review.</p>
          </div>}
          {isPunjabiPackage && punError && <Button variant="outline" onClick={() => setRefreshPun(n => n + 1)}>Retry loading Punjabi QLs</Button>}
          {qlChoices.length > 0 && (
            <Field label="Question type (QL)">
              <Select value={exactQl || 'mix'} onValueChange={value => {
                setSelectedQl(value === 'mix' ? '' : value);
                setSelectedCpIds(new Set());
              }}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="mix">Choose CPs or use chapter mix</SelectItem>
                  {qlChoices.map(id => <SelectItem key={id} value={id}>{id}{isPunjabiPackage && " · " + punFamilies.find(f => f.id === id)?.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
          )}
          {punFamily && <div role="status" className="rounded-md border p-3 text-sm">
            {available === undefined ? 'Checking availability…' : available < 0 ? 'Availability check failed.' :
              <>{seed.trim() ? 'Seeded replay · saved questions may repeat' : 'Unused questions'} · <strong>{available === 50 ? '50+' : available}</strong>
              {available === 0 ? ' · Choose another QL.' : ' · Batch size is capped at ' + available + '.'}</>}
            <Button variant="ghost" size="sm" onClick={() => setRefreshPun(n => n + 1)}>Refresh</Button>
          </div>}
          {!exactQl && activePackage && availableCpIds.length > 0 && (
            <div className="rounded-xl border bg-muted/10">
              <div className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold">Content patterns (CPs)</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {selectedCpIds.size > 0
                      ? `${selectedCpIds.size} of ${availableCpIds.length} CPs selected`
                      : activePackage.engineId === 'quant-v4' && availableCpIds.length > 1
                        ? `Chapter mix prioritises distinct eligible CPs. Request at least ${availableCpIds.length} questions per language for full coverage. Exam and difficulty filters apply.`
                        : 'No explicit CP filter · not every CP is guaranteed in a batch'}
                    {cpSearch.trim() ? ` · ${visibleCpIds.length} shown` : ''}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" size="sm" variant="outline" onClick={() => setSelectedCpIds(new Set())}>
                    Use chapter mix
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedCpIds((current) => new Set([...current, ...visibleCpIds]))}
                    disabled={visibleCpIds.length === 0 || selectedAfterVisibleCount > (CHAPTER_ASYNC_ENABLED && stagingAsyncSelected ? PRODUCTION_CHAPTER_BATCH_LIMIT : capabilities.maxBatchSize)}
                  >
                    Select visible
                  </Button>
                </div>
              </div>
              <div className="border-b p-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={cpSearch}
                    onChange={(event) => setCpSearch(event.target.value)}
                    placeholder="Search CP code or title"
                    className="pl-9"
                  />
                </div>
              </div>
              {visibleCpIds.length > 0 ? (
                <div className="grid max-h-64 gap-2 overflow-y-auto p-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {visibleCpIds.map((cpId) => {
                    const checked = selectedCpIds.has(cpId);
                    return (
                      <label key={cpId} className={cn('flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-colors', checked ? 'border-primary/40 bg-primary/5' : 'bg-background hover:bg-muted/40')}>
                        <Checkbox
                          checked={checked}
                          onCheckedChange={(value) => setSelectedCpIds((current) => {
                            const next = new Set(current);
                            value === true ? next.add(cpId) : next.delete(cpId);
                            return next;
                          })}
                        />
                        <span className="min-w-0">
                          <span className="block font-mono">{cpId}</span>
                          {cpDisplayLabel(activePackage, cpId) && (
                            <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
                              {cpDisplayLabel(activePackage, cpId)}
                            </span>
                          )}
                          {cpAvailable(activePackage, cpId, difficulty, bankingExam) !== undefined && (
                            <span className="mt-0.5 block text-[10px] text-muted-foreground">
                              {availableLabel(cpAvailable(activePackage, cpId, difficulty, bankingExam))}
                            </span>
                          )}
                        </span>
                      </label>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-muted-foreground">
                  No CP matches “{cpSearch.trim()}”.
                </div>
              )}
              {hiddenCpCount > 0 && (
                <div className="border-t px-4 py-2 text-[11px] text-muted-foreground">
                  {hiddenCpCount} checkpoint{hiddenCpCount === 1 ? ' has' : 's have'} no {difficultyFilterSupported && difficulty !== 'Mixed' ? `${difficulty} ` : ''}questions for this exam and {hiddenCpCount === 1 ? 'is' : 'are'} hidden.
                </div>
              )}
              {selectedCpIds.size > count && (
                <div className="border-t border-warning/20 bg-warning/5 px-4 py-2 text-[11px] text-warning">
                  Increase question count to at least {selectedCpIds.size} so each selected CP receives a question.
                </div>
              )}
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Field label="Exam profile"><Select value={exam} onValueChange={setExam}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{EXAMS.map((entry) => <SelectItem key={entry.code} value={entry.code}>{entry.name}</SelectItem>)}</SelectContent></Select></Field>
            {difficultyFilterSupported ? (
              <Field label="Difficulty"><Select value={difficulty} onValueChange={setDifficulty}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{supportedDifficulties.map((entry) => { const limit = choiceLimit(entry); return <SelectItem key={entry} value={entry} disabled={limit === 0}>{entry}{limit === undefined ? '' : ` · ${availableLabel(limit)}`}</SelectItem>; })}</SelectContent></Select></Field>
            ) : (
              <div className="rounded-lg border bg-muted/20 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Difficulty</p>
                <p className="mt-1 text-xs font-medium">Engine managed / not classified</p>
              </div>
            )}
            <Field label="Languages"><div className="flex min-h-10 flex-wrap items-center gap-3 rounded-md border px-3 py-2">{supportedLanguages.map((entry) => <label key={entry} className="flex items-center gap-2 text-xs"><Checkbox checked={languages.includes(entry)} disabled={generating || bulkBusy || stagingAsyncSubmitting || (languages.length === 1 && languages.includes(entry))} onCheckedChange={(checked) => setLanguages((current) => checked === true ? [...current, entry] : current.filter((value) => value !== entry))} />{LANGUAGE_LABELS[entry] ?? entry}</label>)}</div></Field>
            <Field label={useNativeGroupedReview(activePackage?.supportedLanguages ?? [], languages) ? 'Canonical question groups' : 'Questions per language'}><Input type="number" min={1} max={punFamily ? Math.max(1, available ?? 1) : Math.min(questionLimit || Infinity, BULK_ASYNC_ENABLED && stagingAsyncSelected && bulkAsyncSelected ? SYNC_BULK_LIMIT : ASYNC_ENABLED && stagingAsyncSelected ? (CHAPTER_ASYNC_ENABLED ? PRODUCTION_CHAPTER_BATCH_LIMIT : capabilities.maxBatchSize) : SYNC_BULK_LIMIT)} value={count} onChange={(event) => setCount(Number(event.target.value) || 1)} /></Field>
          </div>
          {questionLimit !== undefined && (
            <p role="status" className="text-xs text-muted-foreground">
              {questionLimit === 0
                ? 'This choice has no questions. Pick another difficulty, checkpoint or exam.'
                : `This choice has ${questionLimit} different question${questionLimit === 1 ? '' : 's'}, so a batch stops there. Nothing is repeated inside a batch.`}
            </p>
          )}
          {useNativeGroupedReview(activePackage?.supportedLanguages ?? [], languages)
            ? <p className="rounded-lg border border-primary/20 bg-primary/[0.03] px-3 py-2 text-xs">
                <strong>{count} canonical question groups</strong> with one English-source review item each.
                Existing Hindi/Punjabi versions are checked inside each expanded review item using its exact QL and seed;
                no additional language-specific question records or AI translation are generated.
                Native previews are not saved or approved translations.
              </p>
            : <p className="text-xs text-muted-foreground">{count} questions × {languages.length} language(s) = {count * languages.length} total. Each language gets separate review runs with independently generated questions. Select a saved run below to view its progress.</p>}
          {queuedBulkLanguageJobs.length > 0 && (
            <div role="status" className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-muted-foreground">Saved bulk language jobs:</span>
              {queuedBulkLanguageJobs.map(job => (
                <Button key={job.id} size="sm" variant={bulkResumeId === job.id ? 'secondary' : 'outline'}
                  onClick={() => {
                    // Changing the active language must never keep auto-launching
                    // child batches from a previously selected parent operation.
                    setBulkAutoAdvance(false);
                    setUrlSearchParams(previous => {
                      const next = new URLSearchParams(previous);
                      next.set(BULK_RESUME_PARAM, job.id);
                      return next;
                    }, { replace: true });
                  }}>
                  {LANGUAGE_LABELS[job.language] ?? job.language} · {job.id.slice(0,8)}
                </Button>
              ))}
              <span className="text-muted-foreground">Select a job to launch its batches. Copy its resume link to return later.</span>
            </div>
          )}
          {queuedLanguageRuns.length > 0 && <div role="status" className="flex flex-wrap gap-2 text-xs">{queuedLanguageRuns.map((run) => <Button key={run.id} size="sm" variant="outline" onClick={() => setUrlSearchParams(withStagingResumeRunId(urlSearchParams, run.id), { replace: true })}>{LANGUAGE_LABELS[run.language] ?? run.language}: {run.publicCode}</Button>)}</div>}
          {!ASYNC_ENABLED || !stagingAsyncSelected ? <p className="text-xs text-muted-foreground">
            Up to {punFamily ? 50 : SYNC_BULK_LIMIT} questions per language. Requests are split into review runs of at most {Math.min(capabilities.maxBatchSize, punFamily ? 50 : Math.max(SYNC_CHUNK_TARGET, selectedCpIds.size || 1))} questions. Keep this tab open until completion. After a failure, check saved runs before requesting more. No automatic publication.
          </p> : null}
          {BULK_ASYNC_ENABLED && stagingAsyncSelected && (
            <label className="flex items-center gap-2 text-xs">
              <Checkbox checked={bulkAsyncSelected} onCheckedChange={v=>setBulkAsyncSelected(v===true)}
                disabled={bulkAsyncSubmitting || stagingAsyncSubmitting || bulkBusy}/>
              Plan durable bulk reviews (up to 250 questions per language; separate language jobs with batches of 20, launched individually)
            </label>
          )}
          {BULK_ASYNC_ENABLED && bulkAsyncOperation && (
            <div className="rounded-lg border p-3 space-y-2 text-xs" role="status" aria-live="polite">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="font-semibold">Bulk review: {bulkAsyncOperation.generatedCount}/{bulkAsyncOperation.requestedCount} generated · {bulkAsyncOperation.completedBatches}/{bulkAsyncOperation.batches.length} batches ready</span>
                <Button variant="outline" size="sm" onClick={async()=>{
                  try {await navigator.clipboard.writeText(window.location.href);
                    showToast.success('Resume link copied','This job can be reopened without creating a duplicate.');}
                  catch {showToast.error('Copy failed','Copy the browser URL manually.');}
                }}>Copy resume link</Button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {bulkAutoAdvance ? (
                  <Button variant="outline" size="sm" onClick={()=>setBulkAutoAdvance(false)}>
                    Stop automatic batch launches
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" disabled={!canRun || bulkAsyncSubmitting ||
                    bulkAsyncOperation.readyForReview || bulkAsyncOperation.requiresAttention ||
                    !bulkAsyncOperation.batches.some(batch=>batch.status==='planned') ||
                    bulkAutoLaunchInFlight.current}
                    onClick={()=>{
                      bulkAutoAttemptedChildren.current.clear();
                      setBulkAutoAdvance(true);
                    }}>
                    Run all remaining batches (up to 250)
                  </Button>
                )}
                <span className="text-muted-foreground">{bulkAutoAdvance
                  ? 'Automatic sequence active while this tab stays open. Only one saved review batch runs at a time.'
                  : 'One click advances through completed review batches; keep this tab open. No automatic question approval.'}</span>
              </div>
              {bulkAsyncOperation.requiresAttention && <p className="text-destructive">A batch failed or needs reconciliation. Do not resubmit the whole operation.</p>}
              <div className="space-y-1">{bulkAsyncOperation.batches.map(batch=>(
                <div key={batch.batchIndex} className="flex flex-wrap items-center justify-between gap-2 border-t pt-2">
                  <span>Batch {batch.batchIndex+1}: {batch.generatedCount}/{batch.count} · {batch.status}
                    {batch.runId && <span className="font-mono"> · {batch.runId}</span>}
                  </span>
                  {batch.runId && (
                    <div className="w-full space-y-1 text-[11px] text-muted-foreground">
                      <p>Dispatch record: {batch.dispatchState==='acknowledged' ? 'Acknowledged by outbox (Cloud Task not independently verified)' :
                        batch.dispatchState==='pending' ? 'Awaiting dispatcher' :
                        batch.dispatchState==='unknown' ? 'No matching outbox event — operator investigation required' :
                        batch.dispatchState==='not_requested' ? 'Not requested' : 'Unknown — backend diagnostics may not be deployed'}
                        {batch.dispatchAttempts>0 ? ` · attempts: ${batch.dispatchAttempts}` : ''}
                      </p>
                      {batch.expectedTaskId && <p className="font-mono break-all">Expected task ID: {batch.expectedTaskId}</p>}
                      {batch.dispatchLastError && <p className="text-destructive">Dispatch error: {batch.dispatchLastError}</p>}
                      {batch.status==='queued' && batch.deadlineExpired &&
                        <p className="text-destructive font-medium">Run deadline expired. Do not redispatch: the receiver will reject an expired run. Operator recovery required.</p>}
                      {batch.status==='queued' && !batch.deadlineExpired && batch.dispatchState==='acknowledged' &&
                        <p>Dispatch was acknowledged. Verify the task and queue state before any retry; acknowledgement is not proof that a task exists.</p>}
                      {batch.overdueNeedsAttention &&
                        <p className="text-destructive font-medium">Run deadline and worker lease expired. This batch needs operator recovery; automatic launch is stopped. Do not retry this run.</p>}
                      {batch.status==='running' && !batch.overdueNeedsAttention &&
                        <p>Worker claimed the run. No dispatch retry is needed.</p>}
                    </div>
                  )}
                  {batch.runId && canRun &&
                    (batch.canRecoverExpired ||
                      (batch.status==='failed' && batch.generatedCount===0 &&
                       batch.deadlineExpired && !batch.leaseActive &&
                       batch.dispatchState==='acknowledged')) && (
                    <Button variant="destructive" size="sm" disabled={bulkAsyncSubmitting || bulkAutoAdvance}
                      onClick={async()=>{
                        if(!window.confirm('Request guarded recovery of this expired, empty batch? The server will independently verify the old run, dispatch record, saved questions and leases. Unsafe recovery will be rejected. No generation starts automatically.')) return;
                        setBulkAutoAdvance(false);
                        setBulkAsyncSubmitting(true);
                        try {
                          await recoverExpiredQuestionStudioBulkReviewChild(bulkAsyncOperation.id,batch.batchIndex);
                          setBulkAsyncOperation(await getQuestionStudioBulkReviewProgress(bulkAsyncOperation.id));
                          showToast.info('Expired batch recovered','Previous run preserved. This batch is now planned; launch it explicitly only when the dispatch path is healthy.');
                        } catch(error){
                          const failure=error instanceof AdminApiError
                            ? `${error.message} (HTTP ${error.status??'?'}, code ${error.code??'UNKNOWN'})`
                            : error instanceof Error ? error.message : 'The run did not pass recovery safety checks.';
                          showToast.error('Recovery denied',failure);
                        } finally {setBulkAsyncSubmitting(false);}
                      }}>Recover expired empty batch</Button>
                  )}
                  {(batch.status==='reserved' || (batch.status==='needs_reconciliation' && !batch.runId)) && canRun && (
                    <Button variant="outline" size="sm" disabled={bulkAsyncSubmitting} onClick={async()=>{
                      setBulkAsyncSubmitting(true);
                      try {
                        await reconcileQuestionStudioBulkReviewChild(bulkAsyncOperation.id,batch.batchIndex);
                        setBulkAsyncOperation(await getQuestionStudioBulkReviewProgress(bulkAsyncOperation.id));
                        showToast.info('Recovered saved run','No additional question run was created or dispatched.');
                      } catch(error){
                        showToast.error('Manual check required',error instanceof Error ? error.message : 'Existing run could not be confirmed.');
                      } finally {setBulkAsyncSubmitting(false);}
                    }}>Reconcile saved batch</Button>
                  )}
                  {batch.runId && batch.status==='queued' && batch.dispatchState==='pending' && !batch.deadlineExpired && canRun && (
                    <Button variant="outline" size="sm" disabled={bulkAsyncSubmitting} onClick={async()=>{
                      if (!window.confirm('Only request dispatch after checking the saved run and confirming the dispatcher is not already running. Continue with this same run?')) return;
                      setBulkAsyncSubmitting(true);
                      try{
                        await retryQuestionStudioProductionChapterDispatch(batch.runId!);
                        setBulkAsyncOperation(await getQuestionStudioBulkReviewProgress(bulkAsyncOperation.id));
                        showToast.info('Saved run dispatch requested','No new generation run was created.');
                      }catch(error){
                        showToast.error('Dispatch uncertain',error instanceof Error ? error.message : 'Check the saved run.');
                      }finally{setBulkAsyncSubmitting(false);}
                    }}>Request saved dispatch</Button>
                  )}
                  {batch.status==='planned' && canRun && !bulkAutoAdvance &&
                    bulkAsyncOperation.batches.slice(0,batch.batchIndex).every(x=>x.status==='review' || x.status==='completed') &&
                    <Button variant="outline" size="sm" disabled={bulkAsyncSubmitting} onClick={async()=>{
                      setBulkAsyncSubmitting(true);
                      try{
                        const receipt=await launchQuestionStudioBulkReviewChild(bulkAsyncOperation.id,batch.batchIndex);
                        setBulkAsyncOperation(await getQuestionStudioBulkReviewProgress(bulkAsyncOperation.id));
                        showToast.info('Child run reserved',receipt.dispatchRequested
                          ? 'Dispatch requested for the saved review run.'
                          : 'Run saved; dispatch not confirmed. Inspect the saved run before retrying.');
                      }catch(error){
                        setBulkAsyncError(error instanceof Error ? error.message : 'Batch launch unavailable');
                        showToast.error('Batch not confirmed','Review the saved parent job before another attempt.');
                      }finally{setBulkAsyncSubmitting(false);}
                    }}>Launch batch {batch.batchIndex+1}</Button>}
                </div>
              ))}</div>
              {bulkAsyncError && <p className="text-destructive">{bulkAsyncError}</p>}
              <p className="text-muted-foreground">This panel reads the saved run and outbox; it does not verify live Cloud Tasks queue state. An acknowledged dispatch may still have no task. Do not retry acknowledged or expired runs. Queue pause/resume remains an operator-only Cloud Tasks action.</p>
              <p className="text-muted-foreground">Every batch requires administrator action. Questions remain for manual review; none are automatically published.</p>
            </div>
          )}
          {bulkProgress && <div role="status" aria-live="polite" className="rounded-md border bg-muted/20 px-3 py-2 text-xs">
            Generated {bulkProgress.completed} of {bulkProgress.requested} requested questions in {bulkProgress.runs.length} confirmed review run(s).
            {bulkProgress.runs.length > 0 && <span className="mt-1 block font-mono">{bulkProgress.runs.join(' · ')}</span>}
          </div>}
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <Field label={CHAPTER_ASYNC_ENABLED && stagingAsyncSelected ? "Server-assigned production seed" : "Optional deterministic seed"}><Input value={seed} onChange={(event) => setSeed(event.target.value)} disabled={CHAPTER_ASYNC_ENABLED && stagingAsyncSelected} placeholder={CHAPTER_ASYNC_ENABLED && stagingAsyncSelected ? "Assigned after enqueue" : "Leave blank for a fresh generated seed"} /></Field>

            <div className="space-y-2">
              {CHAPTER_ASYNC_ENABLED && activePackage && !fullCoverage && !queueAvailable && (
                <p className="max-w-80 text-xs text-muted-foreground" role="status">
                  This package uses standard generation. The production queue is unavailable for it.
                </p>
              )}
              {ASYNC_ENABLED && queueAvailable && !punFamily && (
                <label className="flex max-w-80 items-start gap-2 text-xs text-muted-foreground">
                  <Checkbox checked={stagingAsyncSelected}
                    onCheckedChange={(value) => setStagingAsyncSelected(value === true)}
                    disabled={generating || stagingAsyncSubmitting || bulkAsyncSubmitting || bulkBusy} />
                  <span>{CHAPTER_ASYNC_ENABLED ? `Queue a production chapter review batch (1–${PRODUCTION_CHAPTER_BATCH_LIMIT} questions; subject to server approval; no automatic publication).` : 'Use isolated staging async queue (automatic staging dispatch when Cloud Scheduler and Cloud Tasks are running; normal Generate is unchanged).'}</span>
                </label>
              )}
              <Button onClick={() => void handleGenerate()} disabled={punBlocked || questionLimit === 0 || loading || generating || stagingAsyncSubmitting || bulkAsyncSubmitting || bulkBusy || !activePackage || !canRun} className="min-w-44">{generating || stagingAsyncSubmitting || bulkAsyncSubmitting || bulkBusy ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Sparkles className="mr-1.5 h-4 w-4" />}{generating || stagingAsyncSubmitting || bulkAsyncSubmitting || bulkBusy ? 'Working…' : BULK_ASYNC_ENABLED && stagingAsyncSelected && bulkAsyncSelected ? 'Create bulk review job' : stagingAsyncSelected && ASYNC_ENABLED ? (CHAPTER_ASYNC_ENABLED ? 'Queue chapter review batch' : 'Queue staging batch') : 'Generate review batch'}</Button>
            </div>
          </div>
          {activePackage && !fullCoverage && <div className="rounded-lg border bg-muted/20 px-3 py-2 text-xs text-muted-foreground"><span className="font-semibold text-foreground">{packageSubject(activePackage)} · {packageMainTopic(activePackage)} · {generationChapter(activePackage)}</span> · {activePackage.packageId} · {punFamily ? punFamily.id : selectedCpIds.size > 0 ? `${selectedCpIds.size} selected CP(s)` : `${availableCpIds.length} CP(s), chapter mix`} · {difficultyFilterSupported ? `Difficulty: ${difficulty}` : 'Difficulty: engine managed'} · {activePackage.lifecycleStage ? `Lifecycle: ${activePackage.lifecycleStage.replace(/_/g, ' ')}` : 'Lifecycle: legacy'} · {activePackage.engineId ?? capabilities.defaultGenerationSystem ?? capabilities.generationSystem}</div>}
        </CardContent>
      </Card>
        </TabsContent>

        <TabsContent value="review" className="mt-0 space-y-4">
      {batchRunFilter && <Card>
        <CardHeader className="gap-2">
          <CardTitle className="text-base">{batchTopic} batch</CardTitle>
          {batchHandoffSummary && <p role="status" className="text-sm">{batchHandoffSummary}</p>}
          {bulkProgress && <div role="status" className="space-y-1 text-sm">
            <p>{bulkProgress.completed} of {bulkProgress.requested} generated</p>
            <progress className="h-2 w-full accent-primary" max={bulkProgress.requested} value={bulkProgress.completed} />
          </div>}
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-2">
          <DownloadReviewBatch ids={batchRunIds} languages={reviewNativeLanguagesByPackage}
            disabled={!canReview || allLanguageBusy || deleting || bulkBusy || !!editingItemId} />
          <Button variant="outline" disabled={batchReviewBusy || deleting || !canReview} onClick={() => void selectEligibleBatch()}>
            Select eligible across batch
          </Button>
          <Button variant="outline" disabled={batchReviewBusy || deleting || !canReview || !selectedIds.size}
            onClick={() => setBatchSelection(allItems.map(({ item }) => item).filter(item => selectedIds.has(item.id) && canSelectForBatchHandoff(item)))}>
            Use checked questions
          </Button>
          <Button variant="ghost" disabled={batchReviewBusy || !batchSelection.length} onClick={() => setBatchSelection([])}>Clear selection</Button>
          <Button className="ml-auto" variant="ghost" disabled={batchReviewBusy || bulkBusy} onClick={() => {
            setBatchRunIds([]);
            setBatchSelection([]);
            setBatchFailures([]);
            setSelectedIds(new Set());
            setReviewPageNumber(1);
          }}>Show full queue</Button>
        </CardContent>
      </Card>}
      <Card>
        <CardHeader className="space-y-4">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start"><div><CardTitle className="text-base">Multilingual Review Studio</CardTitle><p className="mt-1 text-xs text-muted-foreground">Review each canonical question once. For released multilingual engines, expand a question to inspect its dedicated Hindi and Punjabi versions side by side with the English source. Parity verification never implies approval. Subject, chapter, status and search are filtered server-side; quality signals are evaluated on the current page.</p></div><div className="flex flex-wrap items-center gap-2">
            {selectedIds.size > 0 && <DownloadReviewBatch label="Download selected"
              ids={checkedForAllLanguages.map(({ run }) => run.id)} selected={[...selectedIds]}
              languages={reviewNativeLanguagesByPackage} disabled={!canReview || allLanguageBusy || deleting || !!editingItemId} />}
            <Badge variant="outline">{selectedIds.size} selected</Badge>
            <div role="group" aria-label="Review layout" className="inline-flex overflow-hidden rounded-md border">
              {([['list','Full list'],['compact','Compact'],['focus','Focus one']] as const).map(([view,label]) => {
                const active = view === 'focus' ? focusedReview : view === 'compact' ? compactView && !focusedReview : !compactView && !focusedReview;
                return <button key={view} type="button" aria-pressed={active} onClick={() => chooseReviewView(view)}
                  className={cn('min-h-9 px-3 text-xs font-semibold', active ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-muted')}>{label}</button>;
              })}
            </div>
          </div></div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search run code, stem, CP, topic, package or exam" className="pl-9" />
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
            <Select disabled={Boolean(batchRunFilter)} value={reviewSubjectFilter} onValueChange={(value) => { setReviewSubjectFilter(value); setReviewChapterFilter(ALL); setReviewPackageFilter(ALL); setReviewPageNumber(1); }}>
              <SelectTrigger><SelectValue placeholder="Subject" /></SelectTrigger>
              <SelectContent><SelectItem value={ALL}>All subjects</SelectItem>{reviewSubjects.map((entry) => <SelectItem key={entry} value={entry}>{entry}</SelectItem>)}</SelectContent>
            </Select>
            <Select disabled={Boolean(batchRunFilter)} value={reviewChapterFilter} onValueChange={(value) => { setReviewChapterFilter(value); setReviewPackageFilter(ALL); setReviewPageNumber(1); }}>
              <SelectTrigger><SelectValue placeholder="Chapter" /></SelectTrigger>
              <SelectContent><SelectItem value={ALL}>All chapters</SelectItem>{reviewChapters.map((entry) => <SelectItem key={entry} value={entry}>{entry}</SelectItem>)}</SelectContent>
            </Select>
            <Select disabled={Boolean(batchRunFilter)} value={reviewPackageFilter} onValueChange={(value) => { setReviewPackageFilter(value); setReviewPageNumber(1); }}>
              <SelectTrigger><SelectValue placeholder="Question family" /></SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All question families</SelectItem>
                {reviewPackages.map((entry) => (
                  <SelectItem key={entry.packageId} value={entry.packageId}>
                    {entry.label} · {entry.packageId}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={(value) => { setStatusFilter(value); setReviewPageNumber(1); }}><SelectTrigger><Filter className="mr-2 h-4 w-4" /><SelectValue /></SelectTrigger><SelectContent><SelectItem value={ALL}>All statuses</SelectItem><SelectItem value="unreviewed">Unreviewed</SelectItem><SelectItem value="needs_fix">Needs fix</SelectItem><SelectItem value="approved">Approved</SelectItem><SelectItem value="rejected">Rejected</SelectItem></SelectContent></Select>
            <Select value={qualityFilter} onValueChange={(value) => setQualityFilter(value as QualityFilter)}><SelectTrigger><ShieldCheck className="mr-2 h-4 w-4" /><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All quality states</SelectItem><SelectItem value="ready">Approval ready</SelectItem><SelectItem value="warning">Warnings only</SelectItem><SelectItem value="blocked">Approval blocked</SelectItem><SelectItem value="duplicate">Duplicate signals</SelectItem></SelectContent></Select>
          </div>
          {!loadingReviewPage && !reviewPageError && <ReviewCpSummary entries={focusEntries} packages={capabilities.packages} />}
          <div className="grid gap-3 lg:grid-cols-[1fr_auto] lg:items-end">
            <Field label="Reason for needs-fix or rejection"><Textarea value={reason} onChange={(event) => setReason(event.target.value)} placeholder="State the accuracy, language, duplication, explanation, or policy issue" className="min-h-20" /></Field>
            <div className="flex flex-wrap gap-2"><Button onClick={() => void applyStatus('approved')} disabled={updating || loadingReviewPage || Boolean(revisingItemId) || selectedIds.size === 0 || !canReview}><CheckCircle2 className="mr-1.5 h-4 w-4" /> Approve</Button><Button variant="outline" onClick={() => void applyStatus('needs_fix')} disabled={updating || loadingReviewPage || Boolean(revisingItemId) || selectedIds.size === 0 || !canReview}><AlertTriangle className="mr-1.5 h-4 w-4" /> Needs fix</Button><Button variant="outline" onClick={() => void applyStatus('unreviewed')} disabled={updating || loadingReviewPage || Boolean(revisingItemId) || selectedIds.size === 0 || !canReview}><RefreshCw className="mr-1.5 h-4 w-4" /> Return</Button><Button variant="destructive" onClick={() => void applyStatus('rejected')} disabled={updating || loadingReviewPage || Boolean(revisingItemId) || selectedIds.size === 0 || !canReview}><XCircle className="mr-1.5 h-4 w-4" /> Reject</Button></div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {allLanguageFailures.length > 0 && <div role="status" className="max-h-48 overflow-auto border-y p-4 text-sm">
            <p className="font-medium">{allLanguageFailures.length} question(s) still need attention</p>
            <ul className="mt-2 space-y-1">{allLanguageFailures.map(failure =>
              <li key={failure.id}>{failure.label} · {failure.message}</li>)}</ul>
          </div>}
          {batchRunFilter && batchFailures.length > 0 && <div role="status" className="max-h-44 overflow-auto border-y p-4 text-sm">
            <p className="font-medium">{batchFailures.length} questions need attention</p>
            <ul className="mt-2 space-y-1">{batchFailures.map(failure => {
              const item = batchSelection.find(selected => selected.id === failure.itemId);
              return <li key={failure.itemId}>{item ? firstText(item.payload, ['stem', 'text'], failure.itemId) : failure.itemId} · {failure.message}</li>;
            })}</ul>
          </div>}
          {compactView && !focusedReview && <div className="flex flex-wrap gap-2 border-t px-4 py-3" role="group" aria-label="Quick filters">
            {([
              ['All', statusFilter === ALL && qualityFilter === 'all' && !editedOnly, () => { setStatusFilter(ALL); setQualityFilter('all'); setEditedOnly(false); setReviewPageNumber(1); }],
              ['Unreviewed', statusFilter === 'unreviewed', () => { setStatusFilter('unreviewed'); setQualityFilter('all'); setEditedOnly(false); setReviewPageNumber(1); }],
              ['Edited', editedOnly, () => { setStatusFilter(ALL); setQualityFilter('all'); setEditedOnly(true); setReviewPageNumber(1); }],
              ['Blocked', qualityFilter === 'blocked', () => { setStatusFilter(ALL); setQualityFilter('blocked'); setEditedOnly(false); setReviewPageNumber(1); }],
              ['Approved', statusFilter === 'approved', () => { setStatusFilter('approved'); setQualityFilter('all'); setEditedOnly(false); setReviewPageNumber(1); }],
            ] as const).map(([label, active, pick]) => <button key={label} type="button" aria-pressed={active} onClick={pick}
              className={cn('min-h-9 rounded-full border px-3 text-xs font-semibold', active ? 'border-primary bg-primary text-primary-foreground' : 'bg-background hover:bg-muted')}>{label}</button>)}
          </div>}
          <div className="flex items-center gap-3 border-y bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground"><Checkbox checked={allVisibleSelected} onCheckedChange={(checked) => toggleAllVisible(checked === true)} aria-label="Select all visible generated items" /><span>{visibleItemIds.length} visible item(s) across {filteredRuns.length} run(s)</span>{updating && <Loader2 className="ml-auto h-4 w-4 animate-spin" />}</div>{selectedIds.size>0&&canReview&&<div className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 p-3 shadow-lg backdrop-blur"><div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2"><Badge variant="outline">{selectedIds.size} selected</Badge><Input value={reason} onChange={(event)=>setReason(event.target.value)} placeholder="Reason (required for Needs fix / Reject)" className="min-w-40 flex-1" /><Button size="sm" onClick={()=>void applyStatus('approved')} disabled={updating||loadingReviewPage||Boolean(revisingItemId)}><CheckCircle2 className="mr-1.5 h-4 w-4" /> Approve</Button>{canApproveAllChecked && <Button size="sm" variant="outline" disabled={allLanguageBusy} onClick={() => void approveAllLanguages(checkedForAllLanguages.map(({ item }) => item))}>Approve selected in all languages</Button>}<Button size="sm" variant="outline" onClick={()=>void applyStatus('needs_fix')} disabled={updating||loadingReviewPage||Boolean(revisingItemId)}><AlertTriangle className="mr-1.5 h-4 w-4" /> Needs fix</Button><Button size="sm" variant="destructive" onClick={()=>void applyStatus('rejected')} disabled={updating||loadingReviewPage||Boolean(revisingItemId)}><XCircle className="mr-1.5 h-4 w-4" /> Reject</Button></div></div>}
          {focusedReview && focusEntries.length>0 && <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-background p-3">
            <div>
              <p className="text-sm font-semibold">Review question {safeFocusedIndex+1} of {focusEntries.length}</p>
              <p className="text-xs text-muted-foreground">Approve all requested languages together or review each separately · left/right arrows or J/K to navigate</p>
            </div>
            <div className="flex gap-2">
              <Button type="button" size="sm" variant="outline" disabled={safeFocusedIndex===0}
                onClick={()=>{setFocusedIndex(v=>Math.max(0,v-1));setEditingItemId(null);setSelectedIds(new Set());}}>
                <ChevronLeft className="mr-1 h-4 w-4"/> Previous
              </Button>
              <Button type="button" size="sm" variant="outline" disabled={safeFocusedIndex>=focusEntries.length-1}
                onClick={()=>{setFocusedIndex(v=>Math.min(v+1,focusEntries.length-1));setEditingItemId(null);setSelectedIds(new Set());}}>
                Next <ChevronRight className="ml-1 h-4 w-4"/>
              </Button>
            </div>
          </div>}
          <div className={batchRunFilter && focusedReview && focusEntries.length ? 'grid xl:grid-cols-[minmax(14rem,1fr)_3fr]' : undefined}>
          {batchRunFilter && focusedReview && focusEntries.length > 0 && <ul aria-label="Questions in this batch"
            className="max-h-72 overflow-auto border-b xl:max-h-[32rem] xl:border-b-0 xl:border-r">
            {focusEntries.map(({ item }, index) => <li key={item.id} className="flex items-center gap-2 border-b px-3 py-2">
              <Checkbox aria-label={`Select question ${index + 1}`} checked={batchSelection.some(selected => selected.id === item.id)}
                disabled={batchReviewBusy || deleting || !canReview || !canSelectForBatchHandoff(item)}
                onCheckedChange={checked => setBatchSelection(current => checked === true
                  ? [...current.filter(selected => selected.id !== item.id), item] : current.filter(selected => selected.id !== item.id))} />
              <button type="button" aria-current={index === safeFocusedIndex ? 'true' : undefined}
                className="min-w-0 flex-1 truncate rounded p-1 text-left text-sm aria-[current=true]:bg-muted aria-[current=true]:font-semibold"
                onClick={() => { setFocusedIndex(index); setEditingItemId(null); }}>
                {firstText(item.payload, ['stem', 'text'], `Question ${index + 1}`)}
              </button>
            </li>)}
          </ul>}
          {loadingReviewPage && reviewRuns.length === 0 ? <div className="flex items-center justify-center gap-2 p-12 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Loading review queue…</div> : filteredRuns.length === 0 ? <div className="p-12 text-center"><Database className="mx-auto h-7 w-7 text-muted-foreground" /><p className="mt-3 text-sm font-semibold">No generated items match this view</p><p className="mt-1 text-xs text-muted-foreground">Create a run or clear the filters.</p></div> : <EditorialReadContext.Provider value={reportRead}><div className="divide-y">{reviewDisplayRuns.map(({ run, items }) => <RunSection key={run.id} compact={compactView && !focusedReview} run={run} items={items} nativeLanguagesByPackage={reviewNativeLanguagesByPackage} expanded={focusedReview || expandedRuns.has(run.id)} selectedIds={selectedIds} qualityByItem={qualityByItem} duplicates={duplicates} expandedItems={focusedReview ? new Set(items.map(item=>item.id)) : expandedItems} editingItemId={editingItemId} revisingItemId={revisingItemId} canReview={canReview && !updating && !loadingReviewPage && !revisingItemId && !batchReviewBusy}
            allLanguagesAction={item => {
              const candidate = allLanguageCandidate(item, run);
              const feedback = groupedFeedback?.id === item.id && groupedFeedback.version === item.currentVersionNumber
                ? groupedFeedback : null;
              if (!candidate && !feedback) return null;
              return <>
                {candidate && <Button type="button" size="sm" variant="outline"
                  disabled={!canReview || allLanguageBusy || editingItemId === item.id}
                  onClick={() => void approveAllLanguages([item])}>Approve all languages</Button>}
                {feedback && <span role={feedback.state === 'error' ? 'alert' : 'status'}
                  className={cn('self-center text-xs', feedback.state === 'error' ? 'text-destructive' :
                    feedback.state === 'saved' ? 'text-success' : 'text-muted-foreground')}>
                  {feedback.message}
                </span>}
              </>;
            }}
            languageApprovalRefresh={languageApprovalRefresh}
            onDelete={target => void deleteFromQueue(run, target)} onToggle={() => focusedReview ? setFocusedReview(false) : setExpandedRuns((current) => { const next = new Set(current); next.has(run.id) ? next.delete(run.id) : next.add(run.id); return next; })} onToggleItem={(id) => focusedReview ? setFocusedReview(false) : setExpandedItems((current) => { const next = new Set(current); next.has(id) ? next.delete(id) : next.add(id); return next; })} onSelect={(id, checked) => setSelectedIds((current) => { const next = new Set(current); checked ? next.add(id) : next.delete(id); return next; })} onSelectRun={(checked) => setSelectedIds((current) => { const next = new Set(current); items.forEach((item) => checked ? next.add(item.id) : next.delete(item.id)); return next; })} onEdit={setEditingItemId} onDecision={(status, id) => void applyStatus(status, [id])} onRevise={async (input) => { try { const result = await reviseItem(input); applyRevision(result.item); setEditingItemId(null); showToast.success('Revision saved', 'Question updated in place. The rest of your review list stays open.'); } catch (caught) { showToast.error('Revision failed', caught instanceof Error ? caught.message : 'Unable to save revision.'); } }} />)}</div></EditorialReadContext.Provider>}
          </div>
        </CardContent>
        <div className="flex flex-col gap-3 border-t px-4 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>
            Page {reviewPage.pagination.page}{reviewPage.pagination.totalPages > 0 ? ` of ${reviewPage.pagination.totalPages}` : ''} · {reviewPage.pagination.totalRuns} matching run(s)
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={String(reviewPageSize)}
              onValueChange={(value) => {
                setReviewPageSize(Number(value));
                setReviewPageNumber(1);
              }}
            >
              <SelectTrigger className="h-8 w-[120px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 runs/page</SelectItem>
                <SelectItem value="20">20 runs/page</SelectItem>
                <SelectItem value="50">50 runs/page</SelectItem>
              </SelectContent>
            </Select>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={!reviewPage.pagination.hasPreviousPage || loadingReviewPage}
              onClick={() => setReviewPageNumber((current) => Math.max(1, current - 1))}
            >
              <ChevronLeft className="mr-1 h-3.5 w-3.5" /> Previous
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={!reviewPage.pagination.hasNextPage || loadingReviewPage}
              onClick={() => setReviewPageNumber((current) => current + 1)}
            >
              Next <ChevronRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </Card>
      {batchRunFilter && <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-background p-4 shadow-sm">
        <span role="status" className="text-sm font-medium">{batchSelection.length} questions selected</span>
        {batchLocales.length > 0 && import.meta.env.VITE_QUESTION_STUDIO_NATIVE_EDITORIAL_ENABLED === 'true' && <Select
          value={batchApprovalLanguages} onValueChange={value => setBatchApprovalLanguages(value as 'en' | 'all')} disabled={batchReviewBusy}>
          <SelectTrigger aria-label="Approval languages" className="w-auto"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="en">English only</SelectItem><SelectItem value="all">All batch languages</SelectItem></SelectContent>
        </Select>}
        {canApproveAllBatch && <Button variant="outline" disabled={!canReview || allLanguageBusy}
          onClick={() => void approveAllLanguages(batchSelection)}>Approve selected in all languages</Button>}
        <Button disabled={!canReview || !batchSelection.length || batchReviewBusy || updating}
          onClick={() => void approveSelectedBatch()}>
          {batchReviewBusy ? 'Saving approvals…' : 'Approve selected & add to Question Bank'}
        </Button>
      </div>}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function allLanguageApprovalMessage(code: string | undefined): string {
  switch (code) {
    case 'NATIVE_APPROVE_SOURCE_STATUS_CHANGED':
    case 'NATIVE_EDITORIAL_SOURCE_CHANGED':
    case 'NATIVE_APPROVE_SOURCE_CHANGED':
    case 'NATIVE_APPROVE_REVISION_CHANGED':
    case 'GENERATION_ITEM_VERSION_CONFLICT':
      return 'Question or language version changed. Reload and review the latest version.';
    case 'NATIVE_APPROVE_SAVED_EDIT_REQUIRES_REVIEW':
    case 'NATIVE_APPROVE_SELF_REVIEW_BLOCKED':
      return 'A saved language edit needs individual review. Open the language panel to review it.';
    case 'NATIVE_APPROVE_GENERATION_BLOCKED':
    case 'NATIVE_APPROVE_ANSWER_MAPPING_CHANGED':
    case 'NATIVE_EDITORIAL_SOURCE_PARITY_FAILED':
      return 'A native version could not be verified against the English source. Open the language panel.';
    case 'NATIVE_APPROVE_GROUP_LANGUAGES_CHANGED':
    case 'NATIVE_APPROVE_UNSUPPORTED_LANGUAGE':
      return 'The available languages changed. Refresh the review queue.';
    case 'NATIVE_APPROVE_RUN_NOT_IN_REVIEW':
      return 'The batch is not ready for review.';
    case 'NATIVE_APPROVE_FIX_REQUIRED':
      return 'A language is marked Needs fix.';
    case 'QUESTION_STUDIO_QUALITY_BLOCKED':
      return 'The English question failed its approval quality checks.';
    case 'QUESTION_STUDIO_DUPLICATE_BLOCKED':
      return 'The English question is an exact duplicate.';
    default:
      return code ? `Approval not saved (${code}).` : 'Approval was not confirmed. Refresh before retrying.';
  }
}

function canDeleteFromRun(run: QuestionStudioRun, target: QuestionStudioItem | 'batch') {
  if (['queued', 'running', 'paused', 'validation'].includes(run.status)) return false;
  return target === 'batch'
    ? !run.items.some(item => item.acceptedQuestionId)
    : target.generationRunId === run.id && !target.acceptedQuestionId;
}

function RunSection({ onDelete, allLanguagesAction, languageApprovalRefresh, compact, run, items, nativeLanguagesByPackage, expanded, selectedIds, qualityByItem, duplicates, expandedItems, editingItemId, revisingItemId, canReview, onToggle, onToggleItem, onSelect, onSelectRun, onEdit, onDecision, onRevise }: { onDelete: (target: QuestionStudioItem | 'batch') => void; allLanguagesAction: (item: QuestionStudioItem) => ReactNode; languageApprovalRefresh: Record<string, number>; compact?: boolean; run: QuestionStudioRun; items: QuestionStudioItem[]; nativeLanguagesByPackage: ReadonlyMap<string, string[]>; expanded: boolean; selectedIds: Set<string>; qualityByItem: Map<string, ItemQualityReport>; duplicates: Map<string, DuplicateMatch>; expandedItems: Set<string>; editingItemId: string | null; revisingItemId: string | null; canReview: boolean; onToggle: () => void; onToggleItem: (id: string) => void; onSelect: (id: string, checked: boolean) => void; onSelectRun: (checked: boolean) => void; onEdit: (id: string | null) => void; onDecision: (status: GenerationItemStatus, id: string) => void; onRevise: (input: { itemId: string; expectedVersionNumber: number; stem: string; explanation: string; options: string[]; correctIndex: number; changeReason: string }) => Promise<void> }) {
  const runSelected = items.length > 0 && items.every((item) => selectedIds.has(item.id));
  const blocked = run.items.filter((item) => (qualityByItem.get(item.id)?.blockerCount ?? 0) > 0).length;
  const editorialState = runReviewState(run);
  const summary = run.reviewSummary;
  const deleteButton = (target: QuestionStudioItem | 'batch') => {
    const allowed = canDeleteFromRun(run, target);
    return (
      <Button type="button" size="sm" variant="outline" className="text-destructive"
        disabled={!canReview || !allowed}
        title={allowed ? undefined : 'Active batches and questions in the Question Bank are protected.'}
        onClick={() => onDelete(target)}>
        <Trash2 className="mr-1.5 h-3.5 w-3.5" />
        {target === 'batch' ? 'Delete whole batch' : 'Delete question'}
      </Button>
    );
  };
  return <div><div className="flex flex-col gap-3 px-4 py-4 xl:flex-row xl:items-center"><div className="flex items-center gap-3"><Checkbox checked={runSelected} onCheckedChange={(checked) => onSelectRun(checked === true)} aria-label={`Select items in ${run.publicCode}`} /><button type="button" aria-label={`${expanded ? "Collapse" : "Expand"} run ${run.publicCode}`} aria-expanded={expanded} onClick={onToggle} className="rounded-md p-1 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}</button></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="font-mono text-xs font-bold">{run.publicCode}</span><StatusBadge tone={runStatusTone(run.status)} dot>{formatStatus(run.status)}</StatusBadge><StatusBadge tone={editorialState.tone}>{editorialState.label}</StatusBadge><Badge variant="secondary" className="text-[10px]">{items.length} item(s) in view · {summary.total} total</Badge>{blocked > 0 && <Badge variant="outline" className="border-destructive/30 text-destructive">{blocked} blocked in view</Badge>}</div><p className="mt-1 text-xs text-muted-foreground">{LANGUAGE_LABELS[runSnapshotText(run, 'language')] ?? runSnapshotText(run, 'language')} · {runSnapshotText(run, 'subject')} · {runSnapshotText(run, 'exam')} · {runSnapshotText(run, 'difficulty')} · {runSnapshotText(run, 'packageId', runSnapshotText(run, 'patternId'))}</p><p className="mt-1 text-[10px] text-muted-foreground">{new Date(run.createdAt).toLocaleString()} · {run.model ?? run.provider ?? 'generator'}</p></div><div className="grid grid-cols-4 gap-2 text-center text-[10px] xl:w-72"><RunCount label="Review" value={summary.unreviewed} /><RunCount label="Fix" value={summary.needsFix} /><RunCount label="Approved" value={summary.approved} /><RunCount label="Rejected" value={summary.rejected} /></div><DownloadReviewBatch ids={[run.id]} languages={nativeLanguagesByPackage}
    disabled={!canReview || !!editingItemId || ['queued', 'running', 'validation'].includes(run.status)} />
    {deleteButton('batch')}</div>{expanded && <div className="border-t bg-muted/10">{items.map((item) => { const Row = compact ? CompactRow : ReviewItem; return <Row deleteButton={deleteButton(item)} allLanguagesAction={allLanguagesAction(item)} languageApprovalRefresh={languageApprovalRefresh[item.id] ?? 0} key={item.id} item={item} supportedLanguages={nativeLanguagesByPackage.get(firstText(item.payload, ['packageId'], '')) ?? []} quality={qualityByItem.get(item.id) ?? analyzeItemQuality(item.payload)} duplicate={duplicates.get(item.id)} selected={selectedIds.has(item.id)} expanded={expandedItems.has(item.id)} editing={editingItemId === item.id} revising={revisingItemId === item.id} canReview={canReview} onSelected={(checked) => onSelect(item.id, checked)} onExpanded={() => onToggleItem(item.id)} onEdit={() => onEdit(editingItemId === item.id ? null : item.id)} onDecision={(status) => onDecision(status, item.id)} onRevise={onRevise} />; })}</div>}</div>;
}

function ReviewItem({ deleteButton, allLanguagesAction, languageApprovalRefresh, item, supportedLanguages, quality, duplicate, selected, expanded, editing, revising, canReview, onSelected, onExpanded, onEdit, onDecision, onRevise }: { deleteButton: ReactNode; allLanguagesAction: ReactNode; languageApprovalRefresh: number; item: QuestionStudioItem; supportedLanguages: readonly string[]; quality: ItemQualityReport; duplicate?: DuplicateMatch; selected: boolean; expanded: boolean; editing: boolean; revising: boolean; canReview: boolean; onSelected: (checked: boolean) => void; onExpanded: () => void; onEdit: () => void; onDecision: (status: GenerationItemStatus) => void; onRevise: (input: { itemId: string; expectedVersionNumber: number; stem: string; explanation: string; options: string[]; correctIndex: number; changeReason: string }) => Promise<void> }) {
  const stem = itemStem(item.payload) || 'Generated stem unavailable';
  const cpId = reviewCpId(item);
  return <div className="border-b px-4 py-4 last:border-b-0"><div className="flex items-start gap-3"><Checkbox checked={selected} onCheckedChange={(checked) => onSelected(checked === true)} aria-label={`Select generated item ${item.itemNumber}`} /><button type="button" aria-label={`${expanded ? "Collapse" : "Expand"} item ${item.itemNumber}`} aria-expanded={expanded} onClick={onExpanded} className="mt-0.5 rounded-md p-1 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}</button><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="font-mono text-[10px] text-muted-foreground">Item {item.itemNumber} · v{item.currentVersionNumber}</span>{cpId && <Badge variant="secondary" className="font-mono text-[10px]">{cpId}</Badge>}{hasRegisteredNativeLocales(item, supportedLanguages) ? <NativeLanguageStatus item={item} supportedLanguages={supportedLanguages} /> : firstText(item.payload, ['language'], '') ? <Badge variant="outline" className="text-[10px]">{LANGUAGE_LABELS[firstText(item.payload, ['language'], '')] ?? firstText(item.payload, ['language'], '')}</Badge> : null}<StatusBadge tone={itemStatusTone(item.status)}>{formatStatus(item.status)}</StatusBadge><Badge variant="outline" className={cn('text-[10px]', qualityTone(quality))}>{quality.readyForApproval ? quality.warningCount ? `${quality.score} · warnings` : `${quality.score} · ready` : `${quality.score} · blocked`}</Badge>{duplicate && <Badge variant="outline" className="border-warning/30 text-warning">{duplicate.exact ? 'Exact duplicate' : `${Math.round(duplicate.similarity * 100)}% similar`}</Badge>}{item.acceptedQuestionId && <Badge className="bg-success/10 text-success hover:bg-success/10">In Question Bank</Badge>}</div><QuestionStem className="mt-2 text-sm leading-relaxed" text={stem} />{item.retryReason && <p className="mt-2 text-xs text-warning">Review reason: {item.retryReason}</p>}<div className="mt-3 flex flex-wrap gap-2">{allLanguagesAction}{item.acceptedQuestionId ? <><Button asChild size="sm" variant="outline"><Link to={`/content/questions/${item.acceptedQuestionId}`}><ExternalLink className="mr-1.5 h-3.5 w-3.5" /> Open canonical question</Link></Button>
              {item.acceptedQuestionVersionId &&
                supportedLanguages.includes('en') && supportedLanguages.some(locale=>locale==='hi'||locale==='pa') &&
                firstText(item.payload, ['language', 'locale'], 'en').toLowerCase() === 'en' &&
                (['hi', 'pa'] as const).filter(language=>supportedLanguages.includes(language)).map((language) => (
                  <Button key={language} asChild size="sm" variant="outline">
                    <Link to={`/settings/languages?questionVersionId=${encodeURIComponent(item.currentApprovedQuestionVersionId ?? item.acceptedQuestionVersionId!)}&languageCode=${language}`}>
                      {language === 'hi' ? 'Add Hindi' : 'Add Punjabi'}
                    </Link>
                  </Button>
                ))}
            </> : <><Button size="sm" variant="outline" onClick={onEdit} disabled={!canReview}><PencilLine className="mr-1.5 h-3.5 w-3.5" /> {editing ? 'Close editor' : 'Revise'}</Button><Button size="sm" onClick={() => onDecision('approved')} disabled={!canReview || quality.blockerCount > 0 || item.status === 'approved'}><CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> Approve</Button><Button size="sm" variant="outline" onClick={() => onDecision('needs_fix')} disabled={!canReview || item.status === 'needs_fix'}><AlertTriangle className="mr-1.5 h-3.5 w-3.5" /> Needs fix</Button><Button size="sm" variant="ghost" onClick={() => onDecision('rejected')} disabled={!canReview || item.status === 'rejected'} className="text-destructive"><XCircle className="mr-1.5 h-3.5 w-3.5" /> Reject</Button>{deleteButton}</>}</div></div></div><div className="ml-8 mt-2 lg:ml-16"><button type="button" onClick={onExpanded}
    onMouseEnter={() => { if(NATIVE_GROUPED_REVIEW_ENABLED && hasVerifiedNativeLocaleEngine(item,supportedLanguages)) prefetchNativePreview(item.id,item.currentVersionNumber); }}
    onFocus={() => { if(NATIVE_GROUPED_REVIEW_ENABLED && hasVerifiedNativeLocaleEngine(item,supportedLanguages)) prefetchNativePreview(item.id,item.currentVersionNumber); }}
    aria-expanded={expanded} className="rounded-md px-2 py-1.5 text-xs font-semibold text-primary hover:bg-muted/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{expanded ? "Hide options & explanation" : "View options & explanation"}</button></div>{expanded && <section aria-label={`Options, correct answer, explanation and quality for item ${item.itemNumber}`} className="mt-3"><ItemInspection item={item} quality={quality} duplicate={duplicate} />{NATIVE_GROUPED_REVIEW_ENABLED && <NativeLocaleReview key={languageApprovalRefresh} item={item} supportedLanguages={supportedLanguages} />}</section>}{editing && !item.acceptedQuestionId && <RevisionEditor item={item} saving={revising} onCancel={onEdit} onSave={onRevise} />}</div>;
}

function CompactRow(props: Parameters<typeof ReviewItem>[0]) {
  const { item, supportedLanguages, quality, duplicate, selected, expanded, editing, revising, canReview, onSelected, onExpanded, onEdit, onDecision, onRevise, languageApprovalRefresh } = props;
  const stem = itemStem(item.payload) || 'Generated stem unavailable';
  const cpId = reviewCpId(item);
  const bankVersionId = item.currentApprovedQuestionVersionId ?? item.acceptedQuestionVersionId;
  return <div className={cn('border-b last:border-b-0', selected && 'bg-primary/5')}>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-1.5">
      <Checkbox checked={selected} onCheckedChange={(checked) => onSelected(checked === true)} aria-label={`Select generated item ${item.itemNumber}`} className="m-2" />
      <span className="w-6 text-xs tabular-nums text-muted-foreground">{item.itemNumber}</span>
      {cpId && <Badge variant="secondary" className="font-mono text-[10px]">{cpId}</Badge>}
      <QuestionStem text={stem} compact={!expanded} className={expanded ? "min-w-0 basis-full text-sm leading-relaxed" : "line-clamp-2 min-w-[14rem] flex-1 text-[13px] leading-snug"} />
      <span className="flex flex-wrap items-center gap-1">
        {hasRegisteredNativeLocales(item, supportedLanguages) && <NativeLanguageStatus item={item} supportedLanguages={supportedLanguages} />}
        {item.currentVersionNumber > 1 && <Badge variant="outline" className="text-[10px]">edited v{item.currentVersionNumber}</Badge>}
        <StatusBadge tone={itemStatusTone(item.status)}>{formatStatus(item.status)}</StatusBadge>
        {quality.blockerCount > 0 && <Badge variant="outline" className="border-destructive/30 text-[10px] text-destructive">blocked</Badge>}
        {duplicate && <Badge variant="outline" className="border-warning/30 text-[10px] text-warning">{duplicate.exact ? 'duplicate' : `${Math.round(duplicate.similarity * 100)}% similar`}</Badge>}
        {item.acceptedQuestionId && <Badge className="bg-success/10 text-[10px] text-success hover:bg-success/10">In bank</Badge>}
      </span>
      <Button type="button" size="sm" variant="outline" aria-expanded={expanded} aria-label={`${expanded ? 'Collapse' : 'Expand'} item ${item.itemNumber}`}
        onMouseEnter={() => { if (NATIVE_GROUPED_REVIEW_ENABLED && hasVerifiedNativeLocaleEngine(item, supportedLanguages)) prefetchNativePreview(item.id, item.currentVersionNumber); }}
        onClick={onExpanded} className="min-h-9">{expanded ? 'Collapse' : 'Expand'}</Button>
      {props.allLanguagesAction}
      {!item.acceptedQuestionId && props.deleteButton}
    </div>
    {expanded && <section aria-label={`Details for item ${item.itemNumber}`} className="border-t bg-background px-3 pb-4">
      <ItemInspection item={item} quality={quality} duplicate={duplicate} />
      {NATIVE_GROUPED_REVIEW_ENABLED && <NativeLocaleReview key={languageApprovalRefresh} item={item} supportedLanguages={supportedLanguages} />}
      <div className="ml-8 mt-3 flex flex-wrap gap-2 lg:ml-16">
        {item.acceptedQuestionId ? <>
          <Button asChild size="sm" variant="outline"><Link to={`/content/questions/${item.acceptedQuestionId}`}><ExternalLink className="mr-1.5 h-3.5 w-3.5" /> Open in Question Bank</Link></Button>
          {bankVersionId && (['hi', 'pa'] as const).filter((language) => supportedLanguages.includes(language)).map((language) =>
            <Button key={language} asChild size="sm" variant="outline"><Link to={`/settings/languages?questionVersionId=${encodeURIComponent(bankVersionId)}&languageCode=${language}`}>{language === 'hi' ? 'Add Hindi' : 'Add Punjabi'}</Link></Button>)}
        </> : <>
          <Button size="sm" variant="outline" onClick={onEdit} disabled={!canReview}><PencilLine className="mr-1.5 h-3.5 w-3.5" /> {editing ? 'Close editor' : 'Revise'}</Button>
          <Button size="sm" onClick={() => onDecision('approved')} disabled={!canReview || quality.blockerCount > 0 || item.status === 'approved'}><CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> Approve</Button>
          <Button size="sm" variant="outline" onClick={() => onDecision('needs_fix')} disabled={!canReview || item.status === 'needs_fix'}><AlertTriangle className="mr-1.5 h-3.5 w-3.5" /> Needs fix</Button>
          <Button size="sm" variant="ghost" onClick={() => onDecision('rejected')} disabled={!canReview || item.status === 'rejected'} className="text-destructive"><XCircle className="mr-1.5 h-3.5 w-3.5" /> Reject</Button>
        </>}
      </div>
      {editing && !item.acceptedQuestionId && <RevisionEditor item={item} saving={revising} onCancel={onEdit} onSave={onRevise} />}
    </section>}
  </div>;
}

type DiReview = {
  title?: string;
  instruction?: string;
  headers?: string[];
  rows?: (string | number)[][];
  passage?: string;
  note?: string;
  unavailable?: boolean;
};

function DiReviewFigure({ review, figures }: { review: DiReview; figures: string[] }) {
  return <section aria-label="Data interpretation" className="mb-4 space-y-3 text-sm">
    {review.title && <h4 className="font-semibold">{review.title}</h4>}
    {review.instruction && <p>{review.instruction}</p>}
    {review.unavailable && <p role="alert" className="font-medium text-destructive">
      The data for this question is unavailable. Mark it as Needs fix.
    </p>}
    {figures.map((svg, index) => <div key={index} className="overflow-x-auto rounded-lg border bg-white">
      <img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`}
        alt={`Data interpretation chart ${index + 1}`}
        className="mx-auto h-auto w-full min-w-[640px] max-w-[1000px]" />
    </div>)}
    {review.passage && <p className="whitespace-pre-line leading-relaxed">{review.passage}</p>}
    {review.headers && review.rows && <div className="overflow-x-auto">
      <table className="w-full border-collapse text-center tabular-nums">
        <thead><tr>{review.headers.map((header, i) =>
          <th scope="col" className="border bg-muted p-2" key={i}>{header}</th>)}</tr></thead>
        <tbody>{review.rows.map((row, i) => <tr key={i}>{row.map((value, j) =>
          <td className="border p-2" key={j}>{value}</td>)}</tr>)}</tbody>
      </table>
    </div>}
    {review.note && <p>{review.note}</p>}
  </section>;
}

function ItemInspection({ item, quality, duplicate }: { item: QuestionStudioItem; quality: ItemQualityReport; duplicate?: DuplicateMatch }) {
  const options = itemOptionValues(item.payload);
  const stimulusSvgs = itemStimulusSvgs(item.payload);
  const di = item.payload?.diReview as DiReview | undefined;
  const optionSvgs = itemOptionSvgs(item.payload);
  const correctIndex = itemCorrectIndex(item.payload);
  const visual = optionSvgs.length > 0;
  return <div className="ml-8 mt-4 rounded-xl border bg-background p-4 lg:ml-16">
    {di && <DiReviewFigure review={di} figures={stimulusSvgs} />}
    <div className="grid gap-4 lg:grid-cols-[1fr_1fr]"><div>{!di && stimulusSvgs.length > 0 && <div className="mb-4"><p className="mb-2 text-xs font-semibold">Question figures</p><div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{stimulusSvgs.map((svg, index) => <SpatialSvgFigure key={`${item.id}-stimulus-${index}`} svg={svg} label={`Figure ${index + 1}`} />)}</div></div>}<p className="mb-2 text-xs font-semibold">Answer options</p>{visual ? <div className="grid gap-2 sm:grid-cols-2">{optionSvgs.map((svg, index) => <div key={`${item.id}-${index}`} className={cn('rounded-lg', index === correctIndex && 'ring-2 ring-success/50')}><SpatialSvgFigure svg={svg} label={`Option ${String.fromCharCode(65 + index)}`} /></div>)}</div> : <div className="space-y-2">{options.map((option, index) => <div key={`${item.id}-${index}`} className={cn('rounded-md border px-3 py-2 text-xs', index === correctIndex && 'border-success/40 bg-success/5 text-success')}><span className="mr-2 font-mono font-bold">{String.fromCharCode(65 + index)}.</span>{option || <span className="italic">Empty option</span>}</div>)}</div>}<p className="mt-4 text-xs font-semibold">Explanation</p><ExplanationDiagrams explanation={itemExplanation(item.payload)} />{itemFormulaLatex(item.payload) && <div className="math-only mt-2 overflow-x-auto text-xs"><span>{`\\(${itemFormulaLatex(item.payload)}\\)`}</span></div>}{itemExplanationSvgs(item.payload).map((svg, index) => <SpatialSvgFigure key={`${item.id}-solution-${index}`} svg={svg} label={`Solved Venn diagram ${index + 1}`} />)}</div><div><div className={cn('rounded-lg border p-3', qualityTone(quality))}><div className="flex items-center justify-between gap-3"><p className="text-xs font-semibold">Production quality gate</p><span className="text-lg font-bold">{quality.score}</span></div><p className="mt-1 text-[11px]">{quality.blockerCount} blocker(s) · {quality.warningCount} warning(s)</p></div><div className="mt-3 space-y-2">{quality.issues.length === 0 ? <div className="flex items-center gap-2 rounded-md border border-success/30 bg-success/5 p-3 text-xs text-success"><CheckCircle2 className="h-4 w-4" /> No automatic quality issues detected.</div> : quality.issues.map((issue) => <div key={`${issue.code}-${issue.field}`} className={cn('flex items-start gap-2 rounded-md border p-3 text-xs', issue.severity === 'blocker' ? 'border-destructive/30 bg-destructive/5 text-destructive' : 'border-warning/30 bg-warning/5 text-warning')}><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" /><div><p className="font-semibold">{issue.message}</p><p className="mt-0.5 text-[10px] uppercase tracking-wide opacity-70">{issue.field} · {issue.code}</p></div></div>)}</div>{duplicate && <p className="mt-3 text-[11px] text-muted-foreground">Closest match: {duplicate.matchedRunCode} · {Math.round(duplicate.similarity * 100)}% similarity</p>}</div></div></div>;
}

function RevisionEditor({ item, saving, onCancel, onSave }: { item: QuestionStudioItem; saving: boolean; onCancel: () => void; onSave: (input: { itemId: string; expectedVersionNumber: number; stem: string; explanation: string; options: string[]; correctIndex: number; changeReason: string }) => Promise<void> }) {
  const visualOptions = itemOptionSvgs(item.payload);
  const [expectedVersionNumber] = useState(item.currentVersionNumber);
  const [stem, setStem] = useState(() => itemStem(item.payload));
  const [explanation, setExplanation] = useState(() => itemExplanation(item.payload));
  const [options, setOptions] = useState(() => { const current = itemOptionValues(item.payload); return current.length >= 2 ? current : ['', '', '', '']; });
  const [correctIndex, setCorrectIndex] = useState(() => Math.max(0, itemCorrectIndex(item.payload)));
  const [changeReason, setChangeReason] = useState('Editorial correction during generated-question review');
  const draftQuality = analyzeItemQuality({ ...(item.payload ?? {}), stem, text: stem, explanation, options, correctIndex });
  const updateOption = (index: number, value: string) => setOptions((current) => current.map((option, optionIndex) => optionIndex === index ? value : option));
  return <div className="ml-8 mt-4 rounded-xl border border-primary/20 bg-primary/[0.03] p-4 lg:ml-16"><div className="flex items-center justify-between gap-3"><div><p className="text-sm font-semibold">Create immutable revision</p><p className="mt-1 text-xs text-muted-foreground">Saving creates version {expectedVersionNumber + 1}; the previous payload remains unchanged.</p></div><Button size="icon" variant="ghost" disabled={saving} onClick={onCancel}><X className="h-4 w-4" /></Button></div><div className="mt-4 grid gap-4 lg:grid-cols-2"><Field label="Question stem"><Textarea value={stem} onChange={(event) => setStem(event.target.value)} className="min-h-32" /></Field><Field label="Question-specific explanation"><Textarea value={explanation} onChange={(event) => setExplanation(event.target.value)} className="min-h-32" />{explanation.match(/\[\[EXAMTREE_(?:ALLIGATION|RATIO_ADJUSTMENT)_SVG_V1:/) && <div className="mt-2 rounded-md border bg-background p-2"><p className="text-xs font-semibold">Explanation preview</p><ExplanationDiagrams explanation={explanation} /></div>}</Field></div>{visualOptions.length > 0 ? <div className="mt-4"><p className="mb-2 text-xs font-semibold">Correct visual option</p><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{visualOptions.map((svg, index) => <button type="button" key={index} onClick={() => setCorrectIndex(index)} className={cn('rounded-lg text-left', correctIndex === index ? 'ring-2 ring-success/60' : 'ring-1 ring-border')}><SpatialSvgFigure svg={svg} label={`Option ${String.fromCharCode(65 + index)}`} /></button>)}</div><p className="mt-2 text-[11px] text-muted-foreground">Spatial figures remain immutable in this editor; regenerate the item if the geometry itself needs correction.</p></div> : <div className="mt-4 grid gap-3 md:grid-cols-2">{options.map((option, index) => <div key={index} className="flex items-center gap-2"><button type="button" onClick={() => setCorrectIndex(index)} className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-md border text-xs font-bold', correctIndex === index ? 'border-success bg-success/10 text-success' : 'bg-background text-muted-foreground')}>{String.fromCharCode(65 + index)}</button><Input value={option} onChange={(event) => updateOption(index, event.target.value)} placeholder={`Option ${String.fromCharCode(65 + index)}`} /></div>)}</div>}<div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end"><Field label="Revision reason"><Input value={changeReason} onChange={(event) => setChangeReason(event.target.value)} /></Field><div className="flex flex-wrap gap-2"><Badge variant="outline" className={cn('h-9 px-3', qualityTone(draftQuality))}>{draftQuality.readyForApproval ? `Quality ${draftQuality.score}` : `${draftQuality.blockerCount} blocker(s)`}</Badge><Button variant="outline" disabled={saving} onClick={onCancel}>Cancel</Button><Button disabled={saving || !draftQuality.readyForApproval || !changeReason.trim()} onClick={() => void onSave({ itemId: item.id, expectedVersionNumber, stem, explanation, options, correctIndex, changeReason })}>{saving ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Save className="mr-1.5 h-4 w-4" />} Save revision</Button></div></div>{draftQuality.issues.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{draftQuality.issues.map((issue) => <Badge key={`${issue.code}-${issue.field}`} variant="outline" className={issue.severity === 'blocker' ? 'border-destructive/30 text-destructive' : 'border-warning/30 text-warning'}>{issue.message}</Badge>)}</div>}</div>;
}

function Field({ label, children, className }: { label: string; children: ReactNode; className?: string }) { return <div className={className}><Label className="mb-1.5 block text-xs">{label}</Label>{children}</div>; }
function Metric({ label, value, icon, tone = 'neutral' }: { label: string; value: number | string; icon: ReactNode; tone?: 'neutral' | 'success' | 'warning' | 'info' }) { const toneClass = tone === 'success' ? 'text-success' : tone === 'warning' ? 'text-warning' : tone === 'info' ? 'text-info' : 'text-muted-foreground'; return <Card><CardContent className="p-4"><div className={cn('flex items-center gap-2 text-xs', toneClass)}>{icon}{label}</div><p className="mt-2 text-xl font-bold">{value}</p></CardContent></Card>; }
function RunCount({ label, value }: { label: string; value: number }) { return <div className="rounded-md border bg-background px-2 py-1.5"><p className="font-bold text-foreground">{value}</p><p className="text-muted-foreground">{label}</p></div>; }

