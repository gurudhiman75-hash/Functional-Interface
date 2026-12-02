import assert from "node:assert/strict";

process.env.DATABASE_URL ??= "postgresql://user:pass@localhost:5432/examtree";

(async () => {
  const { briefSummary, releaseSummary } = await import("./quick-desk-summaries");
  assert.equal(briefSummary("The RBI &lsquo;released&rsquo;  data on bank credit today."), "The RBI ‘released’ data on bank credit today.");
  assert.equal(briefSummary("Bank credit data released today", "Bank Credit Data Released Today"), "");
  assert.equal(briefSummary("short"), "");
  assert.equal(briefSummary(`${"a".repeat(30)}. ${"b".repeat(60)}`, "", 50), `${"a".repeat(30)}.`);
  assert.ok(briefSummary("word ".repeat(100)).endsWith("…"));

  const page = `<body><form><div><h2>Solar mission expanded</h2><p>Ministry of Power. Posted On: 30 NOV 2026 5:00PM by PIB Delhi</p><p>The solar mission has been expanded to more districts. ${"More detail follows here. ".repeat(5)}</p></div></form></body>`;
  assert.ok(releaseSummary(page, "Solar mission expanded").startsWith("The solar mission has been expanded"));
  assert.equal(releaseSummary("<body><p>Access denied, please enable scripts.</p></body>", "Solar mission expanded"), "");
  assert.equal(releaseSummary("<body><p>Solar mission expanded. Menu and links only here.</p></body>", "Solar mission expanded"), "");
  const { releaseBody, officialSourceKey } = await import("./quick-desk-summaries");
  assert.ok(releaseBody(page, "Solar mission expanded").length > 100);
  assert.equal(officialSourceKey("https://rbi.org.in/a"), "rbi");
  assert.equal(officialSourceKey("https://rbi.org.in.evil.example/a"), null);

  const { contentHash, normalizeStories, renderDeskMarkdown } = await import("./quick-desk-document");
  const plain = normalizeStories([{ title: "T", note: "N" }]);
  const full = normalizeStories([{ title: "T", note: "N", background: "B" }]);
  assert.notEqual(contentHash(plain, "en"), contentHash(full, "en"));
  assert.ok(!renderDeskMarkdown(plain, "en").includes("Why in news"));
  assert.match(renderDeskMarkdown(full, "en"), /Why in news:\*\* N[\s\S]*Background:\*\* B/);
  const { articleText } = await import("./article-text");
  const sentence = "The state cabinet approved a new irrigation scheme for farmers on Monday.";
  assert.equal(articleText(`<nav><p>${sentence} menu</p></nav><p>Share</p><p>${sentence}</p>`).text, sentence);
  const ld = (extra: object) => `<script type="application/ld+json">${JSON.stringify({ "@graph": [{ articleBody: sentence.repeat(8), ...extra }] })}</script>`;
  assert.ok(articleText(ld({})).text.length >= 400);
  assert.deepEqual(articleText(ld({ isAccessibleForFree: "False" })), { text: "", paywalled: true });
  const tagged = normalizeStories([{ title: "T", note: "N", categories: ["sports", "bogus", "sports", "economy_banking"] }]);
  assert.deepEqual(tagged[0]!.categories, ["sports", "economy_banking"]);
  assert.notEqual(contentHash(plain, "en"), contentHash(tagged, "en"));
  assert.deepEqual(plain[0]!.categories, []);
  console.log("quick desk summaries: ok");
  process.exit(0);
})().catch((error) => { console.error(error); process.exit(1); });
