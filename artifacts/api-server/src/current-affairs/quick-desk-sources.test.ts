import assert from "node:assert/strict";

process.env.DATABASE_URL ??= "postgresql://user:pass@localhost:5432/examtree";

(async () => {
  const { assertFeedAddress } = await import("./quick-desk-sources");
  assert.equal(assertFeedAddress(" https://www.thehindu.com/feed.rss#x "), "https://www.thehindu.com/feed.rss");
  for (const bad of [
    "http://example.org/feed", "https://127.0.0.1/", "https://[::1]/", "https://2130706433/", "https://localhost/",
    "https://metadata.google.internal/", "https://user:pw@example.org/", "https://example.org:8080/", "https://intranet/", "nonsense",
  ]) assert.throws(() => assertFeedAddress(bad), undefined, bad);
  console.log("quick desk sources: ok");
  process.exit(0);
})().catch((error) => { console.error(error); process.exit(1); });
