import { randomUUID } from "node:crypto";

import { sqlClient } from "../lib/db";
import { onDemandFeedRunKey, runScheduledFeedIngestion } from "./automation";
import { groupDuplicateHeadlines } from "./quick-desk-duplicates";
import { normalizeQuickDeskItems, parseQuickDeskMarkdown, renderQuickDeskMarkdown } from "./quick-desk-post";

const publicCode = (date: string) => `CA-QUICK-${date.replaceAll("-", "")}`;
// Unpublished work lives in a separate row, so saving never changes the live post.
const draftCode = (date: string) => `CA-QDRAFT-${date.replaceAll("-", "")}`;
const title = (date: string) => `Current Affairs: ${new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
}).format(new Date(`${date}T00:00:00Z`))}`;

export async function loadQuickDesk(date: string) {
  const [headlines, posts] = await Promise.all([
    sqlClient`
      SELECT candidate.id::text AS id, candidate.raw_title AS title,
        candidate.source_url AS url, source.name AS "sourceName"
      FROM content.current_affairs_ingestion_candidates candidate
      JOIN content.current_affairs_sources source ON source.id=candidate.source_id
      WHERE source.ingestion_mode <> 'api'
        AND candidate.status <> 'rejected'
        AND COALESCE(
          NULLIF(candidate.payload->>'historicalTargetDate',''),
          NULLIF(candidate.payload->>'discoveryTargetDate',''),
          (candidate.published_at AT TIME ZONE 'Asia/Kolkata')::date::text
        )=${date}
      ORDER BY candidate.published_at DESC NULLS LAST, candidate.created_at DESC
      LIMIT 500
    `,
    readPosts(sqlClient, date),
  ]);
  const { post, draft } = posts;
  return {
    date,
    headlines: groupDuplicateHeadlines(headlines.map((row) => ({
      id: String(row.id),
      title: String(row.title ?? "").replace(/\s+/g, " ").trim(),
      url: String(row.url ?? ""),
      sourceName: String(row.sourceName),
    }))),
    // Changes whenever anyone saves or publishes this date.
    version: versionOf(posts),
    draft: draft ? { items: parseQuickDeskMarkdown(String(draft.bodyMarkdown ?? "")) } : null,
    post: post ? {
      published: String(post.status) === "published",
      items: parseQuickDeskMarkdown(String(post.bodyMarkdown ?? "")),
    } : null,
  };
}

async function readPosts(client: typeof sqlClient, date: string) {
  const rows = await client`
    SELECT public_code AS "publicCode", status, body_markdown AS "bodyMarkdown", updated_at::text AS "updatedAt"
    FROM content.learning_resources
    WHERE public_code IN (${publicCode(date)}, ${draftCode(date)})
  `;
  return {
    post: rows.find((row) => row.publicCode === publicCode(date)),
    draft: rows.find((row) => row.publicCode === draftCode(date)),
  };
}

function versionOf({ post, draft }: Awaited<ReturnType<typeof readPosts>>) {
  return `${post?.updatedAt ?? ""}|${draft?.updatedAt ?? ""}`;
}

// Serialises writes for one date and refuses to overwrite newer work.
async function changeDate<T>(date: string, version: string, change: (client: typeof sqlClient) => Promise<T>) {
  return sqlClient.begin(async (tx) => {
    const client = tx as unknown as typeof sqlClient;
    await client`SELECT pg_advisory_xact_lock(hashtext(${publicCode(date)}))`;
    if (versionOf(await readPosts(client, date)) !== version) {
      throw new Error("This date was changed somewhere else. Reload the page before saving.");
    }
    await change(client);
    return versionOf(await readPosts(client, date));
  });
}

export async function fetchQuickDeskFeeds(now = new Date()) {
  const result = await runScheduledFeedIngestion(now, {
    runKey: onDemandFeedRunKey(now, randomUUID()),
    trigger: "on_demand",
    feedsOnly: true,
  });
  return {
    created: "candidateCreatedCount" in result ? Number(result.candidateCreatedCount) : 0,
    failed: "failureCount" in result ? Number(result.failureCount) : 0,
  };
}

async function writeAudit(client: typeof sqlClient, actorUserId: string, action: string, resourceId: string, summary: string) {
  await client`
    INSERT INTO platform.audit_events (
      id, actor_type, actor_user_id, action_key, entity_type, entity_id, summary
    ) VALUES (
      ${randomUUID()}::uuid, 'user'::audit_actor_type, ${actorUserId}::uuid,
      ${action}, 'learning_resource', ${resourceId}::uuid, ${summary}
    )
  `;
}

/** Saves unpublished work for a date. An empty list discards it. */
export async function saveQuickDeskDraft(args: { date: string; items: unknown; version: string; actorUserId: string }) {
  const items = Array.isArray(args.items) && args.items.length === 0 ? [] : normalizeQuickDeskItems(args.items);
  const code = draftCode(args.date);
  const version = await changeDate(args.date, args.version, async (client) => {
    if (items.length === 0) {
      await client`DELETE FROM content.learning_resources WHERE public_code=${code} AND status='draft'`;
      return;
    }
    await client`
      INSERT INTO content.learning_resources (
        id, public_code, category, format, title, summary, language_code, content_date,
        body_markdown, status, created_by, updated_by, created_at, updated_at
      ) VALUES (
        ${randomUUID()}::uuid, ${code}, 'current_affairs', 'article', ${`Quick Desk draft: ${args.date}`},
        'Working draft. Publish it from the Quick Desk.', 'en', ${args.date}::date,
        ${renderQuickDeskMarkdown(items)}, 'draft', ${args.actorUserId}::uuid, ${args.actorUserId}::uuid, now(), now()
      )
      ON CONFLICT (public_code) DO UPDATE SET
        body_markdown=EXCLUDED.body_markdown,
        status='draft',
        published_at=NULL,
        updated_by=EXCLUDED.updated_by,
        updated_at=clock_timestamp()
    `;
  });
  return { date: args.date, version };
}

export async function publishQuickDesk(args: { date: string; items: unknown; version: string; actorUserId: string }) {
  const items = normalizeQuickDeskItems(args.items);
  const body = renderQuickDeskMarkdown(items);
  const summary = `${items.length} ${items.length === 1 ? "story" : "stories"}`;
  const code = publicCode(args.date);
  const version = await changeDate(args.date, args.version, async (client) => {
    const rows = await client`
      INSERT INTO content.learning_resources (
        id, public_code, category, format, title, summary, language_code, content_date,
        body_markdown, status, published_at, created_by, updated_by, created_at, updated_at
      ) VALUES (
        ${randomUUID()}::uuid, ${code}, 'current_affairs', 'article', ${title(args.date)}, ${summary}, 'en',
        ${args.date}::date, ${body}, 'published', now(),
        ${args.actorUserId}::uuid, ${args.actorUserId}::uuid, now(), now()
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
    await client`DELETE FROM content.learning_resources WHERE public_code=${draftCode(args.date)} AND status='draft'`;
    await writeAudit(client, args.actorUserId, "current_affairs.quick_desk.published", String(rows[0].id), `Published ${code} with ${summary}`);
  });
  return { date: args.date, storyCount: items.length, version };
}

export async function unpublishQuickDesk(args: { date: string; version: string; actorUserId: string }) {
  const code = publicCode(args.date);
  const version = await changeDate(args.date, args.version, async (client) => {
    const rows = await client`
      UPDATE content.learning_resources
      SET status='draft', published_at=NULL, updated_by=${args.actorUserId}::uuid, updated_at=now()
      WHERE public_code=${code} AND status='published'
      RETURNING id::text AS id
    `;
    if (!rows[0]) throw new Error("This date has nothing published from the Quick Desk");
    await writeAudit(client, args.actorUserId, "current_affairs.quick_desk.unpublished", String(rows[0].id), `Unpublished ${code}`);
  });
  return { date: args.date, version };
}
