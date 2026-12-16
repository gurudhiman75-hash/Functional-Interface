import { strict as assert } from "node:assert";
import { test } from "node:test";

import { BANKING_SOURCE_SWEEPS, bankingReviewReason, bankingSourceForUrl } from "./banking-coverage-policy";
import { parsePibRegionalPriorityListing } from "./pib-historical-backfill";

const nabard = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348691&lang=2&reg=48";
const adb = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348278&lang=1&reg=3";

test("regional PIB NABARD and national PIB ADB releases both trigger banking review", () => {
  assert.equal(bankingSourceForUrl(nabard)?.key, "pib");
  assert.equal(bankingSourceForUrl(adb)?.key, "pib");
  for (const [title, url] of [
    ["NABARD and AIIB Inks USD 200 Million Loan Agreement to Power India's Green Transition", nabard],
    ["Government of India and ADB sign three loan agreements worth over $366 million for development projects in Karnataka, Nagaland and Sikkim", adb],
  ]) {
    assert.equal(bankingReviewReason(title!, "", url!), "Major loan, credit or development financing");
  }
});

test("the daily check covers each official institution independently", () => {
  assert.deepEqual(BANKING_SOURCE_SWEEPS.map((source) => source.domain),
    ["pib.gov.in", "pib.gov.in", "rbi.org.in", "nabard.org", "sidbi.in", "adb.org", "aiib.org"]);
  assert.equal(bankingSourceForUrl("https://www.adb.org.example.com/news/india"), undefined);
  assert.equal(bankingSourceForUrl("https://adb.org@other.example/news/india"), undefined);
});

test("material regulator decisions and banking schemes qualify; routine and foreign-only items do not", () => {
  assert.match(bankingReviewReason("RBI issues directions on digital lending", "", "https://www.rbi.org.in/Scripts/NotificationUser.aspx") ?? "", /regulator/);
  assert.match(bankingReviewReason("Union Cabinet approves interest subsidy scheme for farmers", "", adb) ?? "", /scheme/);
  assert.equal(bankingReviewReason("RBI imposes monetary penalty on bank", "", "https://rbi.org.in/"), null);
  assert.equal(bankingReviewReason("ADB approves loan to improve sanitation in Cambodia", "", "https://www.adb.org/news/loan-cambodia"), null);
  assert.equal(bankingReviewReason("Government announces annual cultural awards", "", adb), null);
});

test("the regional archive backstop admits only material priority leads on the exact edition date", () => {
  const archive = [
    '<a href="/PressReleasePage.aspx?PRID=2348691&amp;lang=1&amp;reg=1">NABARD and AIIB Inks USD 200 Million Loan Agreement to Power India&#39;s Green Transition</a> Posted on: 12 Dec 2026',
    '<a href="/PressReleasePage.aspx?PRID=2348278&amp;lang=1&amp;reg=3">Government of India and ADB sign three loan agreements worth over $366 million for development projects in Karnataka, Nagaland and Sikkim</a> Posted on: 11 Dec 2026',
    '<a href="/PressReleasePage.aspx?PRID=2348692">Ministry launches annual cultural awards</a> Posted on: 12 Dec 2026',
  ].join("\n");
  assert.deepEqual(parsePibRegionalPriorityListing(archive, "2026-12-12").map((item) => item.externalId), ["2348691"]);
  assert.deepEqual(parsePibRegionalPriorityListing(archive, "2026-12-11").map((item) => item.externalId), ["2348278"]);
  assert.deepEqual(parsePibRegionalPriorityListing(archive, "2026-12-10"), []);
});
