// Feed source manager: list, add, edit, switch off and test RSS/Atom sources.
import { createHash, randomUUID } from "node:crypto";

import { sqlClient } from "../lib/db";
import { parseSyndicationFeed } from "./ingestion";
import { fetchBoundedOfficialText } from "./source-fetch";
import sourceDirectory from "./source-directory.json";

const DOMAINS = ["national", "economy_banking", "science_space", "punjab", "international", "sports", "environment", "other"];
const TYPES = ["newspaper", "official", "regulator", "state_government", "international_organization", "newswire", "other"];
const MAX_FEED_BYTES = 2_500_000;

/** Admin-entered feeds must be named public hosts, never IP addresses or internal names. */
export function assertFeedAddress(value: unknown) {
  let url: URL;
  try { url = new URL(String(value ?? "").trim()); } catch { throw new Error("Enter a full feed address starting with https://"); }
  const host = url.hostname.toLowerCase().replace(/\.$/, "");
  if (url.protocol !== "https:") throw new Error("The feed address must start with https://");
  if (url.username || url.password || url.port) throw new Error("The feed address cannot include a login or port");
  if (!/\.[a-z]{2,}$/.test(host) || /(^|\.)(localhost|local|internal|home|lan|arpa)$/.test(host)) {
    throw new Error("The feed must be on a public website");
  }
  url.hash = "";
  return url.toString();
}

export async function listFeedSources() {
  return {
    sources: await sqlClient`
      SELECT id::text AS id, name, source_type AS "sourceType", coverage_domain AS "domain",
        ingestion_mode AS mode, COALESCE(feed_url, '') AS "feedUrl", COALESCE(listing_url, base_url) AS "pageUrl",
        is_active AS active, last_ingested_at::text AS "lastSyncedAt",
        last_ingestion_status AS "lastStatus", last_ingestion_error AS "lastError",
        metadata->'directory' AS "directory"
      FROM content.current_affairs_sources
      ORDER BY is_active DESC, name
    `,
    domains: DOMAINS,
    types: TYPES,
  };
}

export async function testFeed(feedUrl: unknown) {
  const url = assertFeedAddress(feedUrl);
  const xml = await fetchBoundedOfficialText(url, {
    accept: "application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9",
    maxBytes: MAX_FEED_BYTES,
    label: "Feed",
  });
  const entries = parseSyndicationFeed(xml, url);
  if (entries.length === 0) throw new Error("The address opened, but no feed stories were found");
  return {
    count: entries.length,
    undated: entries.filter((entry) => !entry.publishedAt).length,
    sample: entries.slice(0, 5).map((entry) => ({ title: entry.title, publishedAt: entry.publishedAt ?? null })),
  };
}

export async function saveFeedSource(input: Record<string, unknown>, actorUserId: string) {
  const id = String(input.id ?? "");
  const name = String(input.name ?? "").replace(/\s+/g, " ").trim().slice(0, 120);
  const domain = String(input.domain ?? "");
  const sourceType = String(input.sourceType ?? "");
  const active = input.active !== false;
  const fetchFeed = input.fetchFeed !== false;
  const rawUrl = String(input.feedUrl ?? "").trim();
  if (!name) throw new Error("Give the source a name");
  if (domain && !DOMAINS.includes(domain)) throw new Error("Choose a valid coverage area");

  await sqlClient.begin(async (tx) => {
    const client = tx as unknown as typeof sqlClient;
    let sourceId = id;
    if (!id) {
      if (!TYPES.includes(sourceType)) throw new Error("Choose the source type");
      const feedUrl = assertFeedAddress(rawUrl);
      const duplicate = await client`SELECT name FROM content.current_affairs_sources WHERE feed_url=${feedUrl} LIMIT 1`;
      if (duplicate[0]) throw new Error(`This feed is already added as ${String(duplicate[0].name)}`);
      sourceId = randomUUID();
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 60) || "feed";
      const key = `${slug}_${sourceId.slice(0, 8)}`;
      // New sources supply headlines only; they never count as verified facts.
      await client`
        INSERT INTO content.current_affairs_sources (
          id, source_key, name, source_type, base_url, feed_url, is_active, content_policy,
          ingestion_mode, source_family, source_tier, coverage_domain, metadata
        ) VALUES (
          ${sourceId}::uuid, ${key}, ${name}, ${sourceType}, ${new URL(feedUrl).origin}, ${feedUrl}, ${active},
          'discovery_only', ${fetchFeed ? "feed" : "manual"}, ${key}, 'specialist', ${domain || null},
          '{"metadataOnly": true, "addedFrom": "quick_desk"}'::jsonb
        )
      `;
    } else {
      const rows = await client`
        SELECT ingestion_mode AS mode, feed_url AS "feedUrl" FROM content.current_affairs_sources WHERE id=${id}::uuid FOR UPDATE
      `;
      if (!rows[0]) throw new Error("Source not found");
      let mode = String(rows[0].mode);
      let feedUrl = rows[0].feedUrl ? String(rows[0].feedUrl) : null;
      // Official page readers keep their own settings; only plain feeds are editable.
      if (mode === "feed" || mode === "manual") {
        if (rawUrl && rawUrl !== feedUrl) feedUrl = assertFeedAddress(rawUrl);
        mode = fetchFeed && feedUrl ? "feed" : "manual";
      }
      await client`
        UPDATE content.current_affairs_sources
        SET name=${name}, coverage_domain=${domain || null}, is_active=${active},
          feed_url=${feedUrl}, ingestion_mode=${mode}, updated_at=now()
        WHERE id=${id}::uuid
      `;
    }
    await client`
      INSERT INTO platform.audit_events (id, actor_type, actor_user_id, action_key, entity_type, entity_id, summary)
      VALUES (${randomUUID()}::uuid, 'user'::audit_actor_type, ${actorUserId}::uuid,
        ${id ? "current_affairs.source.updated" : "current_affairs.source.created"},
        'current_affairs_source', ${sourceId}::uuid, ${`${name}: ${active ? "enabled" : "disabled"}`})
    `;
  });
  return { saved: true };
}

type DirectoryEntry = {
  name: string; category: string; domain: string; tracks: string[]; capture: string; access: string;
  page: string; feed: string | null; notes: string; type: string;
};

export const keyFor = (name: string, page: string) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 50) || "source";
  return `dir_${slug}_${createHash("sha1").update(page).digest("hex").slice(0, 6)}`;
};

/**
 * Loads the curated ExamTree source directory (reference pages, portals and feeds).
 * Existing sources are only given directory details; their on/off state and fetch
 * settings are never changed. Feeds that need a rights review stay switched off.
 */
export async function importSourceDirectory(actorUserId: string) {
  const entries = sourceDirectory as DirectoryEntry[];
  let added = 0, updated = 0, feeds = 0;
  await sqlClient.begin(async (tx) => {
    const client = tx as unknown as typeof sqlClient;
    for (const entry of entries) {
      const rightsReview = /rights|licens/i.test(entry.access);
      const feedUrl = entry.feed && /^RSS$|Rights review RSS/i.test(entry.access) ? entry.feed : null;
      const details = JSON.stringify({
        directory: { category: entry.category, tracks: entry.tracks, capture: entry.capture, access: entry.access, notes: entry.notes },
      });
      const existing = await client`
        SELECT id::text AS id FROM content.current_affairs_sources
        WHERE lower(name) = ${entry.name.toLowerCase()} ${feedUrl ? client`OR feed_url = ${feedUrl}` : client``}
        LIMIT 1
      `;
      if (existing[0]) {
        await client`
          UPDATE content.current_affairs_sources
          SET metadata = metadata || ${details}::jsonb, listing_url = COALESCE(listing_url, ${entry.page}),
            coverage_domain = COALESCE(coverage_domain, ${entry.domain}), updated_at = now()
          WHERE id = ${existing[0].id}::uuid
        `;
        updated += 1;
        continue;
      }
      const id = randomUUID();
      const key = keyFor(entry.name, entry.page);
      const fetchable = Boolean(feedUrl) && !rightsReview;
      if (fetchable) feeds += 1;
      await client`
        INSERT INTO content.current_affairs_sources (
          id, source_key, name, source_type, base_url, listing_url, feed_url, is_active, content_policy,
          ingestion_mode, source_family, source_tier, coverage_domain, metadata
        ) VALUES (
          ${id}::uuid, ${key}, ${entry.name.slice(0, 120)}, ${entry.type}, ${new URL(entry.page).origin}, ${entry.page},
          ${feedUrl}, ${fetchable}, 'discovery_only', ${fetchable ? "feed" : "manual"}, ${key}, 'specialist',
          ${entry.domain}, ${JSON.stringify({ metadataOnly: true, addedFrom: "source_directory" })}::jsonb || ${details}::jsonb
        )
      `;
      added += 1;
    }
    await client`
      INSERT INTO platform.audit_events (id, actor_type, actor_user_id, action_key, entity_type, entity_id, summary)
      VALUES (${randomUUID()}::uuid, 'user'::audit_actor_type, ${actorUserId}::uuid, 'current_affairs.source.directory_imported',
        'current_affairs_source', ${randomUUID()}::uuid, ${`Source directory: ${added} added, ${updated} updated`})
    `;
  });
  return { added, updated, feeds, total: entries.length };
}
