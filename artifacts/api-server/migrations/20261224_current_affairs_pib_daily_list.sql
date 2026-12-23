-- PIB's RSS feed holds only the latest releases. Add its month list, which holds every one.

ALTER TABLE content.current_affairs_sources
  DROP CONSTRAINT IF EXISTS current_affairs_sources_listing_adapter_check;

ALTER TABLE content.current_affairs_sources
  ADD CONSTRAINT current_affairs_sources_listing_adapter_check
  CHECK (
    listing_adapter IS NULL
    OR listing_adapter IN (
      'sebi_press_releases',
      'isro_latest_news',
      'punjab_press_releases',
      'punjab_lok_bhavan_press',
      'pib_month_releases'
    )
  );

INSERT INTO content.current_affairs_sources (
  id, source_key, name, source_type, base_url, feed_url, trust_score,
  is_primary_source, is_active, metadata, content_policy, ingestion_mode,
  allow_raw_text_persistence, listing_url, listing_adapter,
  source_family, source_tier, coverage_domain
)
SELECT
  'ca000012-0000-4000-8000-000000000012'::uuid,
  'pib_daily_list',
  name, source_type, base_url, null, trust_score,
  is_primary_source, true,
  '{"coverage":"Every PIB release posted today and yesterday"}'::jsonb,
  content_policy, 'listing', false,
  'https://www.pib.gov.in/AllRelease.aspx?MenuId=30&lang=1&reg=3',
  'pib_month_releases',
  source_family, source_tier, coverage_domain
FROM content.current_affairs_sources
WHERE source_key = 'pib'
ON CONFLICT (source_key) DO NOTHING;
