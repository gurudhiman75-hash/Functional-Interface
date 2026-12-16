import { randomUUID } from "node:crypto";

import { sqlClient } from "../lib/db";
import { onDemandFeedRunKey, runScheduledFeedIngestion, scheduleSlotStart } from "./automation";
import { runScheduledIntelligenceProcessing } from "./daily-orchestration";
import { refreshDailyDiscoveryCensus } from "./daily-discovery-census";
import { loadDailyMasterPacks, materializeDailyMasterPacks } from "./daily-master-pack";
import { rejectBroadOnlyLowSignalDiscoveryEvents } from "./discovery-triage-runtime";
import { reconcilePrimaryEnrichedEvents } from "./enriched-event-reconciliation";
import { refreshTargetDateExamRelevance } from "./exam-relevance-runtime";
import { holdManualAuthorityEventsForReview } from "./manual-enrichment-guard";
import { prepareOfficialYesterdayCandidates } from "./official-candidate-reclassification";
import { previousCalendarDate } from "./one-day-rescue-policy";
import { runOpenNewsDiscovery } from "./open-news-discovery";
import { resolveHistoricalIndiaDate } from "./orchestration-policy";
import { ensurePibHistoricalCandidates } from "./pib-historical-backfill";
import { runScheduledPrimaryFactEnrichment } from "./primary-enrichment";
import { loadCurrentAffairsProductionReadiness } from "./production-readiness-runtime";
import { runCurrentAffairsProductionRecovery } from "./production-recovery-runtime";
import { materializeSelectedDailyMasterPacks } from "./selected-daily-master-pack";

const FAMILIES = ["ssc", "banking", "punjab"] as const;
const MAX_ENRICHMENT_PASSES = 3;
const MAX_INTELLIGENCE_PASSES = 3;

type AutomationStage = "primary_fact_enrichment" | "intelligence_processing";

function slotIso(now: Date) {
  return scheduleSlotStart(now, 3).toISOString();
}

function stageRunKey(stage: AutomationStage, now: Date) {
  return `${stage}:${slotIso(now)}`;
}

function storedPackEventIds(pack: any) {
  const categories = Array.isArray(pack?.payload?.categories) ? pack.payload.categories : [];
  const ids = categories.flatMap((category: any) => Array.isArray(category?.events) ? category.events : [])
    .map((event: any) => String(event?.id ?? "").trim())
    .filter(Boolean);
  return [...new Set(ids)].sort();
}

function storedPackParity(packs: { en: any; hi: any; pa: any }) {
  if (!packs.en || !packs.hi || !packs.pa) return false;
  const en = storedPackEventIds(packs.en);
  const hi = storedPackEventIds(packs.hi);
  const pa = storedPackEventIds(packs.pa);
  return en.length > 0
    && en.length === hi.length
    && en.length === pa.length
    && en.every((id, index) => hi[index] === id && pa[index] === id);
}

async function supersedeCompletedSlot(stage: AutomationStage, now: Date) {
  const runKey = stageRunKey(stage, now);
  const rows = await sqlClient`
    SELECT id::text AS id, status
    FROM content.current_affairs_automation_runs
    WHERE run_key=${runKey}
    LIMIT 1
  `;
  const existing = rows[0];
  if (!existing) return { superseded: false, runKey, previousStatus: null };
  if (String(existing.status) === "running") {
    throw new Error(`${stage} is already running for the current automation slot. Try Generate Yesterday again after that run finishes.`);
  }
  const suffix = `superseded:on_demand:${randomUUID()}`;
  await sqlClient`
    UPDATE content.current_affairs_automation_runs
    SET run_key = run_key || ':' || ${suffix},
        stats = COALESCE(stats, '{}'::jsonb) || ${JSON.stringify({
          supersededBy: "current_affairs_on_demand_yesterday",
          supersededAt: new Date().toISOString(),
        })}::jsonb,
        updated_at=now()
    WHERE id=${String(existing.id)}::uuid
      AND status <> 'running'
  `;
  return { superseded: true, runKey, previousStatus: String(existing.status) };
}

async function supersedeManualRecoverySlot(targetDate: string, now: Date) {
  const runKey = `production_recovery:manual:${targetDate}:${slotIso(now)}`;
  const rows = await sqlClient`
    SELECT id::text AS id, status
    FROM content.current_affairs_ops_runs
    WHERE run_key=${runKey}
    LIMIT 1
  `;
  const existing = rows[0];
  if (!existing) return { superseded: false, runKey, previousStatus: null };
  if (String(existing.status) === "running") {
    throw new Error("A Current Affairs recovery pass is already running. Try Generate Yesterday again after it finishes.");
  }
  await sqlClient`
    UPDATE content.current_affairs_ops_runs
    SET run_key = run_key || ':superseded:on_demand:' || id::text,
        actions = COALESCE(actions, '[]'::jsonb) || ${JSON.stringify([{
          action: "superseded_for_on_demand_yesterday",
          at: new Date().toISOString(),
        }])}::jsonb,
        updated_at=now()
    WHERE id=${String(existing.id)}::uuid
      AND status <> 'running'
  `;
  return { superseded: true, runKey, previousStatus: String(existing.status) };
}

async function loadYesterdayArtifacts(targetDate: string) {
  const rows = await sqlClient`
    SELECT
      compilation.exam_family_key AS family,
      compilation.language_code AS language,
      compilation.public_code AS "publicCode",
      compilation.status,
      compilation.event_count::int AS "eventCount",
      resource.id::text AS "learningResourceId",
      resource.title,
      resource.status AS "learningResourceStatus",
      compilation.question_run_id::text AS "questionRunId"
    FROM content.current_affairs_compilations compilation
    JOIN content.learning_resources resource ON resource.id=compilation.learning_resource_id
    WHERE compilation.period_type='daily'
      AND compilation.period_start=${targetDate}::date
      AND compilation.period_end=${targetDate}::date
      AND compilation.exam_family_key IN ('ssc','banking','punjab')
      AND compilation.language_code IN ('en','hi','pa')
    ORDER BY compilation.exam_family_key, compilation.language_code
  `;
  return rows.map((row) => ({
    family: String(row.family),
    language: String(row.language),
    publicCode: String(row.publicCode),
    status: String(row.status),
    eventCount: Number(row.eventCount ?? 0),
    learningResourceId: String(row.learningResourceId),
    title: String(row.title),
    learningResourceStatus: String(row.learningResourceStatus),
    questionRunId: row.questionRunId ? String(row.questionRunId) : null,
  }));
}

async function countTargetDateState(targetDate: string) {
  const rows = await sqlClient`
    SELECT
      (SELECT count(*) FROM content.current_affairs_ingestion_candidates candidate
        WHERE COALESCE(
          NULLIF(candidate.payload->>'historicalTargetDate',''),
          NULLIF(candidate.payload->>'discoveryTargetDate',''),
          (candidate.published_at AT TIME ZONE 'Asia/Kolkata')::date::text
        )=${targetDate})::int AS "candidateCount",
      (SELECT count(*) FROM content.current_affairs_events event
        WHERE event.event_date=${targetDate}::date AND event.status IN ('review','verified'))::int AS "eventCount",
      (SELECT count(*) FROM content.current_affairs_events event
        WHERE event.event_date=${targetDate}::date AND event.status='verified')::int AS "verifiedEventCount",
      (SELECT count(*) FROM content.current_affairs_events event
        WHERE event.event_date=${targetDate}::date AND event.status='review')::int AS "reviewEventCount"
  `;
  const row = rows[0] ?? {};
  return {
    candidateCount: Number(row.candidateCount ?? 0),
    eventCount: Number(row.eventCount ?? 0),
    verifiedEventCount: Number(row.verifiedEventCount ?? 0),
    reviewEventCount: Number(row.reviewEventCount ?? 0),
  };
}

export async function generateYesterdayCurrentAffairsOnDemand(now = new Date(), requestedTargetDate?: string) {
  const targetDate = resolveHistoricalIndiaDate(requestedTargetDate, now);
  const startedAt = new Date().toISOString();
  const before = await countTargetDateState(targetDate);

  // A manual click gets its own unique run key and never shares the 3-hour cron key.
  const sourceRunKey = onDemandFeedRunKey(now, randomUUID());
  const sourceRefresh = await runScheduledFeedIngestion(now, {
    runKey: sourceRunKey,
    trigger: "on_demand",
  });

  // RSS/latest listings can legitimately omit the requested historical calendar day.
  const historicalSourceBackfill = await ensurePibHistoricalCandidates(targetDate);

  // CP-052 permits exactly one previous calendar day of official-source rescue.
  // Hydrate PIB evidence for that one day so historical replay has the same rescue
  // opportunity as a live run. This is not a previous-day news import.
  const oneDayRescueSourceDate = previousCalendarDate(targetDate);
  const oneDayRescueOfficialBackfill = await ensurePibHistoricalCandidates(oneDayRescueSourceDate, { includeRegionalPriority: false });

  // Rights-safe broad discovery now runs a mandatory exam-category matrix,
  // retries categories with zero target-date hits, and performs a bounded 72-hour
  // missed-story catch-up. Search results remain metadata-only; catch-up candidates
  // retain their original publication date and still require editorial selection.
  const openNewsDiscovery = await runOpenNewsDiscovery(targetDate, [
    { key: "pib_national_archive", status: historicalSourceBackfill.status === "completed" ? "success" : "failed", count: historicalSourceBackfill.archiveEntries },
    { key: "pib_regional_archive", status: historicalSourceBackfill.regionalPriority?.status === "completed" ? "success" : "failed", count: historicalSourceBackfill.regionalPriority?.found ?? 0 },
  ]);

  // Reclassify bounded official evidence before intelligence. CP-043 also makes a
  // narrow, reversible exclusion for residual PIB titles that are explicitly
  // ceremonial/meta-only; ambiguous residual official stories remain open.
  const officialCandidatePreparation = await prepareOfficialYesterdayCandidates(targetDate);

  const enrichmentPasses: unknown[] = [];
  for (let pass = 0; pass < MAX_ENRICHMENT_PASSES; pass += 1) {
    await supersedeCompletedSlot("primary_fact_enrichment", now);
    const result = await runScheduledPrimaryFactEnrichment(now, 100);
    enrichmentPasses.push(result);
    const seen = Number((result as any)?.candidatesSeen ?? 0);
    if ((result as any)?.skipped || seen < 100) break;
  }

  const manualAuthorityBefore = await holdManualAuthorityEventsForReview(200);
  const enrichedBeforeIntelligence = await reconcilePrimaryEnrichedEvents(300);

  const intelligencePasses: unknown[] = [];
  for (let pass = 0; pass < MAX_INTELLIGENCE_PASSES; pass += 1) {
    await supersedeCompletedSlot("intelligence_processing", now);
    const result = await runScheduledIntelligenceProcessing(now);
    intelligencePasses.push(result);
    const queuedSeen = Number((result as any)?.clustering?.queuedSeen ?? 0);
    const examined = Number((result as any)?.promotion?.examined ?? 0);
    if ((result as any)?.skipped || (queuedSeen < 500 && examined < 300)) break;
  }

  const enrichedAfterIntelligence = await reconcilePrimaryEnrichedEvents(300);
  const manualAuthorityAfter = await holdManualAuthorityEventsForReview(200);

  // Legacy broad-only GDELT stories may already have become review events before
  // CP-043. Reject only events whose linked candidates are all GDELT broad-only
  // low-signal and that have no primary evidence. The exclusion remains reversible.
  const discoveryTriage = await rejectBroadOnlyLowSignalDiscoveryEvents(targetDate);

  const recoverySupersede = await supersedeManualRecoverySlot(targetDate, now);
  const recovery = await runCurrentAffairsProductionRecovery({ now, triggerMode: "manual", targetDate });

  // CP-043 recomputes product fit for already-authored target-date events. This
  // separates exam relevance from verification authority and prevents an official
  // source from making every event relevant to every exam family.
  const examRelevanceRefresh = await refreshTargetDateExamRelevance(targetDate);

  const discoveryCensus = await refreshDailyDiscoveryCensus(targetDate);

  // CP-071: replay is a regeneration action, but it must not silently change the
  // canonical membership policy. If the admin has explicitly selected headlines
  // for this date, that selected boundary remains authoritative during replay.
  // Broad materialization is used only for dates that have no manual selections.
  const selectedMasterPackMaterialization = await materializeSelectedDailyMasterPacks(
    targetDate,
    String(discoveryCensus.id),
  );
  const selectedBoundaryActive = selectedMasterPackMaterialization.reason !== "no_admin_selected_headlines";
  const dailyMasterPacks = selectedBoundaryActive
    ? { ...(await loadDailyMasterPacks(targetDate)), allLocalizedParityReady: false }
    : await materializeDailyMasterPacks(targetDate, String(discoveryCensus.id));
  if (selectedBoundaryActive) {
    dailyMasterPacks.allLocalizedParityReady = storedPackParity(dailyMasterPacks);
  }
  const dailyMasterPack = dailyMasterPacks.en;

  const artifacts = await loadYesterdayArtifacts(targetDate);
  const after = await countTargetDateState(targetDate);
  const readiness = await loadCurrentAffairsProductionReadiness(now);
  const englishFamilies = new Set(artifacts.filter((item) => item.language === "en").map((item) => item.family));
  const allEnglishDraftsPresent = FAMILIES.every((family) => englishFamilies.has(family));
  const localizedMasterPackCount = [dailyMasterPacks.hi, dailyMasterPacks.pa]
    .filter((pack) => Boolean((pack as any)?.id))
    .length;

  return {
    targetDate,
    startedAt,
    completedAt: new Date().toISOString(),
    before,
    after,
    sourceRefresh: {
      onDemand: true,
      runKey: sourceRunKey,
      result: sourceRefresh,
    },
    historicalSourceBackfill,
    oneDayRescueOfficialBackfill: {
      sourceDate: oneDayRescueSourceDate,
      lookbackDays: 1,
      result: oneDayRescueOfficialBackfill,
      broadHistoricalNewsScan: false,
    },
    openNewsDiscovery,
    officialCandidatePreparation,
    enrichmentPasses,
    enrichedBeforeIntelligence,
    intelligencePasses,
    enrichedAfterIntelligence,
    manualAuthority: { before: manualAuthorityBefore, after: manualAuthorityAfter },
    discoveryTriage,
    recovery: {
      supersededPreviousSlot: recoverySupersede.superseded,
      result: recovery,
    },
    examRelevanceRefresh,
    discoveryCensus,
    selectedMasterPackMaterialization,
    selectedBoundaryActive,
    dailyMasterPack,
    dailyMasterPacks,
    artifacts,
    summary: {
      allEnglishDraftsPresent,
      englishDraftCount: artifacts.filter((item) => item.language === "en").length,
      localizedDraftCount: artifacts.filter((item) => item.language === "hi" || item.language === "pa").length,
      localizedMasterPackCount,
      localizedMasterPacksParityReady: dailyMasterPacks.allLocalizedParityReady,
      verifiedEvents: after.verifiedEventCount,
      reviewEvents: after.reviewEventCount,
      discoveredNewsArticles: Number(openNewsDiscovery.uniqueArticles ?? 0),
      clusteringEligibleNewsArticles: Number(openNewsDiscovery.eligibleArticles ?? 0),
      withheldBroadLowSignalNewsArticles: Number(openNewsDiscovery.withheldBroadLowSignal ?? 0),
      rejectedLowSignalClusters: Number(openNewsDiscovery.rejectedLowSignalClusters ?? 0),
      rejectedLowSignalReviewEvents: Number(discoveryTriage.rejectedReviewEvents ?? 0),
      oneDayOfficialRescuedHeadlines: Number((openNewsDiscovery as any)?.oneDayOfficialRescue?.rescuedCandidates ?? 0),
      coverageCategoriesSearched: Number((openNewsDiscovery as any)?.coverageDiagnostics?.mandatoryCategoryCount ?? 0),
      coverageCategoriesWithResults: Number((openNewsDiscovery as any)?.coverageDiagnostics?.categoriesWithResults ?? 0),
      coverageHoleCount: Array.isArray((openNewsDiscovery as any)?.coverageDiagnostics?.unresolvedCoverageHoles)
        ? (openNewsDiscovery as any).coverageDiagnostics.unresolvedCoverageHoles.length
        : 0,
      observedPublisherDomainCount: Number((openNewsDiscovery as any)?.coverageDiagnostics?.observedPublisherDomainCount ?? 0),
      lateCatchupCandidates: Number((openNewsDiscovery as any)?.coverageDiagnostics?.lateCatchupCandidates ?? 0),
      masterPackEventCount: Number((dailyMasterPack as any)?.eventCount ?? 0),
      coverageConfidenceScore: Number((discoveryCensus as any)?.coverageConfidenceScore ?? 0),
      readinessColor: readiness.evaluation.color,
      learnerReady: readiness.evaluation.learnerReady,
      blockers: readiness.evaluation.blockers,
      warnings: [
        ...(historicalSourceBackfill.status === "failed" && historicalSourceBackfill.error
          ? [`PIB historical backfill failed: ${historicalSourceBackfill.error}`]
          : []),
        ...(oneDayRescueOfficialBackfill.status === "failed" && oneDayRescueOfficialBackfill.error
          ? [`Previous-day PIB rescue backfill failed for ${oneDayRescueSourceDate}: ${oneDayRescueOfficialBackfill.error}`]
          : []),
        ...(Number((openNewsDiscovery as any)?.coverageDiagnostics?.categorySearchesSucceeded ?? 0) === 0
          ? ["Open-web category discovery was unavailable for all mandatory target-date sweeps."]
          : []),
        ...(selectedBoundaryActive && !selectedMasterPackMaterialization.created && !selectedMasterPackMaterialization.locked
          ? [`Selected canonical pack refresh was withheld (${String(selectedMasterPackMaterialization.reason ?? "unknown")}); broad materialization was not allowed to replace the admin-selected boundary.`]
          : []),
        ...(selectedBoundaryActive && !dailyMasterPacks.allLocalizedParityReady
          ? ["Stored selected canonical pack EN/HI/PA event-ID parity is incomplete. Run Process selected affairs after selected-event blockers are closed."]
          : []),
        ...(!selectedBoundaryActive && (dailyMasterPacks.hi as any)?.reason === "localized_event_parity_incomplete"
          ? [`Hindi canonical master pack withheld: ${(dailyMasterPacks.hi as any)?.parity?.missingPublicCodes?.length ?? 0} event localization(s) are missing.`]
          : []),
        ...(!selectedBoundaryActive && (dailyMasterPacks.pa as any)?.reason === "localized_event_parity_incomplete"
          ? [`Punjabi canonical master pack withheld: ${(dailyMasterPacks.pa as any)?.parity?.missingPublicCodes?.length ?? 0} event localization(s) are missing.`]
          : []),
        ...((discoveryCensus as any)?.warnings ?? []),
        ...readiness.evaluation.warnings,
      ],
    },
    publicationAuthority: false,
    canonicalQuestionPromotion: false,
    automaticStudentPublication: false,
  };
}
