import assert from "node:assert/strict";

process.env.DATABASE_URL ??= "postgresql://user:pass@localhost:5432/examtree";

(async () => {
  const { assertFeedAddress } = await import("./quick-desk-sources");
  assert.equal(assertFeedAddress(" https://www.thehindu.com/feed.rss#x "), "https://www.thehindu.com/feed.rss");
  for (const bad of [
    "http://example.org/feed", "https://127.0.0.1/", "https://[::1]/", "https://2130706433/", "https://localhost/",
    "https://metadata.google.internal/", "https://user:pw@example.org/", "https://example.org:8080/", "https://intranet/", "nonsense",
  ]) assert.throws(() => assertFeedAddress(bad), undefined, bad);
  // The curated directory must satisfy every database rule before it is imported.
  const { keyFor } = await import("./quick-desk-sources");
  const directory = (await import("./source-directory.json", { with: { type: "json" } })).default as {
    name: string; page: string; feed: string | null; type: string; domain: string; tracks: string[];
  }[];
  const types = ["newspaper", "official", "regulator", "state_government", "international_organization", "newswire", "other"];
  const domains = ["national", "economy_banking", "science_space", "punjab", "international", "sports", "environment", "other"];
  const keys = new Set<string>();
  assert.ok(directory.length >= 200);
  for (const entry of directory) {
    assert.match(entry.page, /^https:\/\//, entry.name);
    if (entry.feed) assert.equal(assertFeedAddress(entry.feed), entry.feed, entry.name);
    assert.ok(types.includes(entry.type), entry.name);
    assert.ok(domains.includes(entry.domain), entry.name);
    assert.ok(entry.tracks.length > 0, entry.name);
    const key = keyFor(entry.name, entry.page);
    assert.match(key, /^[a-z0-9][a-z0-9_-]{1,79}$/, entry.name);
    assert.ok(!keys.has(key), `duplicate key ${key}`);
    keys.add(key);
  }
  console.log("quick desk sources: ok");
  process.exit(0);
})().catch((error) => { console.error(error); process.exit(1); });
