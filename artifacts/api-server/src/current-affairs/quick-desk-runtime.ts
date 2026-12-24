import { randomUUID } from "node:crypto";

import { sqlClient } from "../lib/db";
import { onDemandFeedRunKey, runScheduledFeedIngestion } from "./automation";
import { BANKING_SOURCE_SWEEPS, bankingReviewReason, bankingSourceForUrl } from "./banking-coverage-policy";
import { PRIORITY_SOURCE_SWEEPS, editorialPriorityReason, sourceHost } from "./editorial-coverage-policy";
import { mustIncludeReason } from "./must-include";
import { quickDeskAIAvailable } from "./quick-desk-assist";
import {
  LANGUAGES, approvalProblems, contentHash, currentApprovals, describeChanges, normalizeStories,
  renderDeskMarkdown, renderQuizMarkdown, type DeskDocument, type DeskLanguage, type Story,
} from "./quick-desk-document";
import { ensurePibHistoricalCandidates } from "./pib-historical-backfill";
import { groupDuplicateHeadlines } from "./quick-desk-duplicates";
import { splitByRelevance } from "./quick-desk-relevance";
import { fillReleaseSummaries } from "./quick-desk-summaries";

export type DeskStage = "draft" | "review" | "approved" | "published";
export type DeskAction = "save" | "submit" | "return" | "approve" | "publish" | "unpublish";

const publicCode = (date: string, language: DeskLanguage) =>
  `CA-QUICK-${date.replaceAll("-", "")}${language === "en" ? "" : `-${language.toUpperCase()}`}`;

const TITLES: Record<DeskLanguage, { text: string; quiz: string; locale: string }> = {
  en: { text: "Current Affairs", quiz: "Current Affairs Quiz", locale: "en-IN" },
  hi: { text: "करेंट अफेयर्स", quiz: "करेंट अफेयर्स प्रश्नोत्तरी", locale: "hi-IN" },
  pa: { text: "ਕਰੰਟ ਅਫੇਅਰਜ਼", quiz: "ਕਰੰਟ ਅਫੇਅਰਜ਼ ਕੁਇਜ਼", locale: "pa-IN" },
};
// The day's questions are a second resource beside the article.
const quizCode = (date: string, language: DeskLanguage) => `${publicCode(date, language)}-QUIZ`;
const titled = (name: string, date: string, language: DeskLanguage) => `${name}: ${new Intl.DateTimeFormat(TITLES[language].locale, {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
}).format(new Date(`${date}T00:00:00Z`))}`;
const resourceTitle = (date: string, language: DeskLanguage) => titled(TITLES[language].text, date, language);
const quizTitle = (date: string, language: DeskLanguage) => titled(TITLES[language].quiz, date, language);

type Client = typeof sqlClient;

const asDocument = (value: unknown): DeskDocument => {
  const parsed = (typeof value === "string" ? JSON.parse(value) : value) as Partial<DeskDocument> | null;
  // JSONB reorders keys, so re-normalise to keep content fingerprints stable.
  return { stories: normalizeStories(parsed?.stories ?? []), approvals: parsed?.approvals ?? {} };
};

async function readDay(client: Client, date: string) {
  const rows = await client`
    SELECT stage, document, revision FROM content.current_affairs_desk_days WHERE desk_date=${date}::date
  `;
  const row = rows[0];
  return row
    ? { stage: String(row.stage) as DeskStage, revision: Number(row.revision), document: asDocument(row.document) }
    : { stage: "draft" as DeskStage, revision: 0, document: asDocument(null) };
}

async function publishedLanguages(client: Client, date: string) {
  const rows = await client`
    SELECT language_code AS language FROM content.learning_resources
    WHERE public_code IN (${publicCode(date, "en")}, ${publicCode(date, "hi")}, ${publicCode(date, "pa")})
      AND status='published'
  `;
  return LANGUAGES.filter((language) => rows.some((row) => row.language === language));
}

async function loadReferences() {
  const [subjects, topics, exams, people] = await Promise.all([
    sqlClient`
      SELECT id::text AS id, name FROM catalog.taxonomy_nodes
      WHERE node_type='subject' AND is_active AND deleted_at IS NULL ORDER BY name
    `,
    sqlClient`
      WITH RECURSIVE tree AS (
        SELECT id AS subject_id, id AS node_id, 0 AS depth FROM catalog.taxonomy_nodes
        WHERE node_type='subject' AND is_active AND deleted_at IS NULL
        UNION ALL
        SELECT tree.subject_id, edge.child_id, tree.depth + 1
        FROM tree JOIN catalog.taxonomy_edges edge ON edge.parent_id=tree.node_id
        WHERE tree.depth < 4
      )
      SELECT DISTINCT node.id::text AS id, node.name, tree.subject_id::text AS "subjectId"
      FROM catalog.taxonomy_nodes node
      LEFT JOIN tree ON tree.node_id=node.id
      WHERE node.node_type='topic' AND node.is_active AND node.deleted_at IS NULL
      ORDER BY node.name
    `,
    sqlClient`SELECT code, name FROM catalog.exams WHERE is_active ORDER BY name`,
    sqlClient`
      SELECT DISTINCT account.id::text AS id, COALESCE(NULLIF(account.display_name,''), account.email) AS name
      FROM identity.users account
      JOIN identity.user_roles assignment ON assignment.user_id=account.id AND assignment.revoked_at IS NULL
        AND (assignment.valid_until IS NULL OR assignment.valid_until > now())
      WHERE account.deleted_at IS NULL
      ORDER BY name
    `,
  ]);
  return { subjects, topics, exams, people };
}

export async function loadQuickDesk(date: string) {
  const [headlines, day, published, references, bankingChecks, fetches] = await Promise.all([
    sqlClient`
      SELECT candidate.id::text AS id, candidate.raw_title AS title,
        candidate.source_url AS url, source.name AS "sourceName",
        source.coverage_domain AS domain, source.source_type AS "sourceType",
        COALESCE(candidate.raw_summary, '') AS summary,
        CASE WHEN (candidate.published_at AT TIME ZONE 'UTC')::time = '00:00' THEN NULL -- date only, no time
          ELSE to_char(candidate.published_at AT TIME ZONE 'Asia/Kolkata', 'HH12:MI AM') END AS "publishedTime"
      FROM content.current_affairs_ingestion_candidates candidate
      JOIN content.current_affairs_sources source ON source.id=candidate.source_id
      WHERE (source.ingestion_mode <> 'api' OR (source.source_key = 'tavily_open_news'
        AND (candidate.payload->>'bankingOfficialDiscovery' = 'true' OR candidate.payload->>'priorityOfficialDiscovery' = 'true')))
        AND candidate.status <> 'rejected'
        AND COALESCE(
          NULLIF(candidate.payload->>'historicalTargetDate',''),
          NULLIF(candidate.payload->>'discoveryTargetDate',''),
          (candidate.published_at AT TIME ZONE 'Asia/Kolkata')::date::text
        )=${date}
      ORDER BY (candidate.payload->>'bankingOfficialDiscovery' = 'true' OR candidate.payload->>'priorityOfficialDiscovery' = 'true') DESC NULLS LAST,
        candidate.published_at DESC NULLS LAST, candidate.created_at DESC
      LIMIT 1500
    `,
    readDay(sqlClient, date),
    publishedLanguages(sqlClient, date),
    loadReferences(),
    sqlClient`
      SELECT COALESCE(metadata->'editorialCoverageChecks'->(${date}::text),
        CASE WHEN metadata->>'lastBankingSourceCheckDate' = ${date} THEN metadata->'lastBankingSourceResults' END
      ) AS results FROM content.current_affairs_sources WHERE source_key = 'tavily_open_news'
    `,
    sqlClient`
      SELECT max(last_ingested_at) AS "lastFetchedAt" FROM content.current_affairs_sources
      WHERE ingestion_mode <> 'api' AND last_ingestion_status = 'success'
    `,
  ]);
  const cleaned = headlines.map((row) => ({
    bankingReview: bankingReviewReason(String(row.title ?? ""), String(row.summary ?? ""), String(row.url ?? "")),
    mustInclude: mustIncludeReason(String(row.title ?? "")),
    priorityReview: editorialPriorityReason(String(row.title ?? ""), String(row.summary ?? ""), String(row.url ?? ""))?.label ?? null,
    id: String(row.id),
    title: String(row.title ?? "").replace(/\s+/g, " ").trim(),
    url: String(row.url ?? ""),
    sourceName: row.sourceName === "Tavily Open-Web News Discovery"
      ? bankingSourceForUrl(String(row.url ?? ""))?.label ?? (sourceHost(String(row.url ?? "")) === "newsonair.gov.in" ? "Akashvani (government broadcaster)" : sourceHost(String(row.url ?? "")) || String(row.sourceName))
      : String(row.sourceName),
    domain: String(row.domain ?? ""),
    sourceType: String(row.sourceType ?? ""),
    summary: String(row.summary ?? "").replace(/\s+/g, " ").trim().slice(0, 300),
  }));
  const { visible: regularVisible, hidden } = splitByRelevance(cleaned.filter((item) => !item.priorityReview && !item.mustInclude));
  const visibleIds = new Set(regularVisible.map((item) => item.id));
  const visible = cleaned.filter((item) => item.priorityReview || item.mustInclude || visibleIds.has(item.id));
  const results = bankingChecks[0]?.results;
  const checkRows = Array.isArray(results) ? results as Array<{ key: string; status: string; count: number }> : [];
  return {
    date,
    coverageSources: [
      { key: "pib_national_archive", label: "PIB national dated archive", page: "https://www.pib.gov.in/AllRelease.aspx?lang=1&reg=3" },
      { key: "pib_regional_archive", label: "PIB regional dated archive", page: "https://www.pib.gov.in/AllRelease.aspx?lang=1&reg=1" },
      ...BANKING_SOURCE_SWEEPS, ...PRIORITY_SOURCE_SWEEPS,
    ].map(({ key, label, page }) => {
      const check = checkRows.find((item) => item.key === key);
      return { key, label, page, status: check?.status ?? "not_checked", count: check?.count ?? 0 };
    }),
    headlines: groupDuplicateHeadlines(visible),
    hidden: hidden.slice(0, 300),
    hiddenCount: hidden.length,
    lastFetchedAt: fetches[0]?.lastFetchedAt ? new Date(String(fetches[0].lastFetchedAt)).toISOString() : null,
    stage: day.stage,
    revision: day.revision,
    stories: day.document.stories,
    approved: LANGUAGES.filter((language) => currentApprovals(day.document.stories, day.document.approvals)[language]),
    published,
    references,
    aiAvailable: quickDeskAIAvailable(),
  };
}

export async function loadQuickDeskHistory(date: string) {
  return {
    entries: await sqlClient`
      SELECT history.revision, history.action, history.stage, history.detail,
        history.created_at::text AS "createdAt",
        COALESCE(NULLIF(account.display_name,''), account.email, 'Unknown') AS actor
      FROM content.current_affairs_desk_history history
      LEFT JOIN identity.users account ON account.id=history.actor_user_id
      WHERE history.desk_date=${date}::date
      ORDER BY history.revision DESC
      LIMIT 100
    `,
  };
}

export async function loadQuickDeskRevision(date: string, revision: number) {
  const rows = await sqlClient`
    SELECT document FROM content.current_affairs_desk_history
    WHERE desk_date=${date}::date AND revision=${revision}
  `;
  if (!rows[0]) throw new Error("That version no longer exists");
  return { stories: asDocument(rows[0].document).stories };
}

export async function loadQuickDeskRange(from: string, to: string) {
  const days = (Date.parse(to) - Date.parse(from)) / 86_400_000;
  if (days < 0 || days > 62) throw new Error("Choose a range of up to two months");
  const rows = await sqlClient`
    SELECT desk_date::text AS date, stage, document FROM content.current_affairs_desk_days
    WHERE desk_date BETWEEN ${from}::date AND ${to}::date
    ORDER BY desk_date
  `;
  return {
    days: rows.map((row) => {
      const document = asDocument(row.document);
      return {
        date: String(row.date),
        stage: String(row.stage),
        approved: LANGUAGES.filter((language) => currentApprovals(document.stories, document.approvals)[language]),
        stories: document.stories.map(({ editorNote: _note, assigneeId: _assignee, ...story }) => story),
      };
    }),
  };
}

/** `date` also reads PIB's archive for that day: its feed gives no dates and drops older releases. */
export async function fetchQuickDeskFeeds(date?: string, now = new Date()) {
  const result = await runScheduledFeedIngestion(now, {
    runKey: onDemandFeedRunKey(now, randomUUID()),
    trigger: "on_demand",
  });
  // After the feeds, so that releases the feed has just stored get their date too.
  const pib = date ? await ensurePibHistoricalCandidates(date, { includeRegionalPriority: false }) : null;
  // Early in the day PIB may simply have nothing for today yet.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
  const pibFailed = pib?.status === "failed" && date !== today;
  if (pib?.status === "failed") console.error("Quick Desk PIB archive failed", pib.error);
  await fillReleaseSummaries().catch((error) => console.error("Quick Desk summaries failed", error));
  return {
    created: ("candidateCreatedCount" in result ? Number(result.candidateCreatedCount) : 0)
      + (pib && "created" in pib ? Number(pib.created) : 0),
    failed: ("failureCount" in result ? Number(result.failureCount) : 0) + (pibFailed ? 1 : 0),
  };
}

async function writeAudit(client: Client, actorUserId: string, action: string, resourceId: string, summary: string) {
  await client`
    INSERT INTO platform.audit_events (
      id, actor_type, actor_user_id, action_key, entity_type, entity_id, summary
    ) VALUES (
      ${randomUUID()}::uuid, 'user'::audit_actor_type, ${actorUserId}::uuid,
      ${action}, 'learning_resource', ${resourceId}::uuid, ${summary}
    )
  `;
}

async function publishLanguage(client: Client, date: string, language: DeskLanguage, stories: Story[], actorUserId: string) {
  const code = publicCode(date, language);
  // Tag names go into the summary so searches can find the day by topic.
  const tags = [...new Set(stories.flatMap((story) => [story.tags.topic || story.tags.subject]).filter(Boolean))];
  const summary = [`${stories.length} ${stories.length === 1 ? "story" : "stories"}`, tags.slice(0, 8).join(", ")].filter(Boolean).join(" · ").slice(0, 480);
  const rows = await client`
    INSERT INTO content.learning_resources (
      id, public_code, category, format, title, summary, language_code, content_date,
      body_markdown, status, published_at, created_by, updated_by, created_at, updated_at
    ) VALUES (
      ${randomUUID()}::uuid, ${code}, 'current_affairs', 'article', ${resourceTitle(date, language)}, ${summary}, ${language},
      ${date}::date, ${renderDeskMarkdown(stories, language)}, 'published', now(),
      ${actorUserId}::uuid, ${actorUserId}::uuid, now(), now()
    )
    ON CONFLICT (public_code) DO UPDATE SET
      summary=EXCLUDED.summary,
      body_markdown=EXCLUDED.body_markdown,
      published_at=CASE WHEN content.learning_resources.status='published'
        THEN content.learning_resources.published_at ELSE now() END,
      status='published',
      updated_by=EXCLUDED.updated_by,
      updated_at=now()
    RETURNING id::text AS id
  `;
  await writeAudit(client, actorUserId, "current_affairs.quick_desk.published", String(rows[0].id), `Published ${code}`);
  await publishQuiz(client, date, language, stories, actorUserId);
}

/** The day's questions, in their own resource. With no questions, any earlier quiz is withdrawn. */
async function publishQuiz(client: Client, date: string, language: DeskLanguage, stories: Story[], actorUserId: string) {
  const body = renderQuizMarkdown(stories, language);
  const code = quizCode(date, language);
  if (!body.trim()) {
    await withdrawCode(client, code, actorUserId);
    return;
  }
  const count = stories.reduce((total, story) => total + (language === "en" ? story : story.translations[language]!).mcqs.length, 0);
  const rows = await client`
    INSERT INTO content.learning_resources (
      id, public_code, category, format, title, summary, language_code, content_date,
      body_markdown, status, published_at, created_by, updated_by, created_at, updated_at
    ) VALUES (
      ${randomUUID()}::uuid, ${code}, 'current_affairs', 'article', ${quizTitle(date, language)}, ${`${count} ${count === 1 ? "question" : "questions"}`}, ${language},
      ${date}::date, ${body}, 'published', now(),
      ${actorUserId}::uuid, ${actorUserId}::uuid, now(), now()
    )
    ON CONFLICT (public_code) DO UPDATE SET
      summary=EXCLUDED.summary,
      body_markdown=EXCLUDED.body_markdown,
      published_at=CASE WHEN content.learning_resources.status='published'
        THEN content.learning_resources.published_at ELSE now() END,
      status='published',
      updated_by=EXCLUDED.updated_by,
      updated_at=now()
    RETURNING id::text AS id
  `;
  await writeAudit(client, actorUserId, "current_affairs.quick_desk.published", String(rows[0].id), `Published ${code}`);
}

async function withdrawCode(client: Client, code: string, actorUserId: string) {
  const rows = await client`
    UPDATE content.learning_resources
    SET status='draft', published_at=NULL, updated_by=${actorUserId}::uuid, updated_at=now()
    WHERE public_code=${code} AND status='published'
    RETURNING id::text AS id
  `;
  if (rows[0]) await writeAudit(client, actorUserId, "current_affairs.quick_desk.unpublished", String(rows[0].id), `Unpublished ${code}`);
  return Boolean(rows[0]);
}

async function withdrawLanguage(client: Client, date: string, language: DeskLanguage, actorUserId: string) {
  const withdrawn = await withdrawCode(client, publicCode(date, language), actorUserId);
  // The quiz goes with its article.
  await withdrawCode(client, quizCode(date, language), actorUserId);
  return withdrawn;
}

/**
 * The single write path. It serialises changes per date, refuses to overwrite
 * newer work, and records a revision for every change.
 */
export async function changeQuickDesk(args: {
  date: string; action: DeskAction; revision: number; actorUserId: string;
  stories?: unknown; language?: DeskLanguage; comment?: string;
}) {
  const { date, action, actorUserId } = args;
  const comment = String(args.comment ?? "").trim().slice(0, 500);
  await sqlClient.begin(async (tx) => {
    const client = tx as unknown as Client;
    await client`SELECT pg_advisory_xact_lock(hashtext(${publicCode(date, "en")}))`;
    const day = await readDay(client, date);
    if (day.revision !== args.revision) {
      throw new Error("This date was changed somewhere else. Reload the page before saving.");
    }
    let { stories } = day.document;
    let approvals = currentApprovals(stories, day.document.approvals);
    let stage = day.stage;
    let detail = comment;
    const approve = (language: DeskLanguage) => {
      const problems = approvalProblems(stories, language);
      if (problems.length) throw new Error(problems.slice(0, 3).join(". "));
      if (language !== "en" && !approvals.en) throw new Error("Approve English first");
      approvals = { ...approvals, [language]: { hash: contentHash(stories, language), by: actorUserId, at: new Date().toISOString() } };
    };

    if (action === "save") {
      const next = normalizeStories(args.stories);
      detail = [comment, describeChanges(stories, next)].filter(Boolean).join(" — ");
      const englishChanged = contentHash(stories, "en") !== contentHash(next, "en");
      stories = next;
      approvals = currentApprovals(next, approvals);
      if (englishChanged) stage = "draft";
    } else {
      if (day.revision === 0) throw new Error("Save the draft first");
      if (action === "submit") {
        if (stories.length === 0) throw new Error("Add at least one story");
        if (stage !== "draft") throw new Error("Only a draft can be sent to review");
        stage = "review";
      } else if (action === "return") {
        if (stage === "draft") throw new Error("This is already a draft");
        if (!comment) throw new Error("Say what needs to change");
        approvals = {};
        stage = "draft";
      } else if (action === "approve") {
        if (stage === "draft") throw new Error("Send it to review first");
        const language = args.language ?? "en";
        approve(language);
        detail = [language.toUpperCase(), comment].filter(Boolean).join(" — ");
        if (stage === "review") stage = "approved";
      } else if (action === "publish") {
        // A publisher publishing directly is approving the English version.
        if (!approvals.en) approve("en");
        const published: string[] = [];
        for (const language of LANGUAGES) {
          if (approvals[language]) {
            await publishLanguage(client, date, language, stories, actorUserId);
            published.push(language.toUpperCase());
          } else {
            // Never leave an out-of-date translation beside newer English.
            await withdrawLanguage(client, date, language, actorUserId);
          }
        }
        detail = [published.join(", "), comment].filter(Boolean).join(" — ");
        stage = "published";
      } else {
        let withdrawn = 0;
        for (const language of LANGUAGES) withdrawn += Number(await withdrawLanguage(client, date, language, actorUserId));
        if (!withdrawn) throw new Error("This date has nothing published from the Quick Desk");
        stage = approvals.en ? "approved" : "draft";
      }
    }

    const document = JSON.stringify({ stories, approvals });
    const revision = day.revision + 1;
    // Cast from text so the driver does not encode the JSON a second time.
    await client`
      INSERT INTO content.current_affairs_desk_days (desk_date, stage, document, revision, updated_by)
      VALUES (${date}::date, ${stage}, ${document}::text::jsonb, ${revision}, ${actorUserId}::uuid)
      ON CONFLICT (desk_date) DO UPDATE SET
        stage=EXCLUDED.stage, document=EXCLUDED.document, revision=EXCLUDED.revision,
        updated_by=EXCLUDED.updated_by, updated_at=now()
    `;
    await client`
      INSERT INTO content.current_affairs_desk_history (desk_date, revision, action, stage, detail, document, actor_user_id)
      VALUES (${date}::date, ${revision}, ${action}, ${stage}, ${detail}, ${document}::text::jsonb, ${actorUserId}::uuid)
    `;
  });
  return { date, revision: args.revision + 1 };
}
