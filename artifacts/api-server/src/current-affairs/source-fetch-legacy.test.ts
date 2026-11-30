import assert from "node:assert/strict";

(async () => {
  const { needsLegacyTls } = await import("./source-fetch");
  assert.ok(needsLegacyTls("https://punjab.gov.in/orders"));
  assert.ok(needsLegacyTls("https://ipr.punjab.gov.in/x"));
  for (const other of ["https://punjab.gov.in.evil.example/", "https://evilpunjab.gov.in/", "https://rbi.org.in/", "http://punjab.gov.in/"]) {
    assert.equal(needsLegacyTls(other), false, other);
  }
  console.log("legacy TLS scope: ok");
})().catch((error) => { console.error(error); process.exit(1); });
