import assert from "node:assert/strict";

import { parsePibDailyList } from "./pib-daily-list";

const item = (id: number, title: string, date: string) =>
  `<li><a href="/PressReleseDetail.aspx?PRID=${id}&reg=3&lang=1">${title}</a><span>Posted on: ${date}</span></li>`;
const html = `<ul>
  ${item(2353987, "Secretary-General of Muslim World League meets Vice-President", "23 Dec 2026")}
  ${item(2353371, "PM participates in Nari Samman Karyakram in Varanasi", "22 Dec 2026")}
  ${item(2352637, "President graces convocation of the English and Foreign Languages University", "21 Dec 2026")}
</ul>`;
// 01:00 on the 23rd in India is still the 22nd in UTC.
const entries = parsePibDailyList(html, "https://www.pib.gov.in/AllRelease.aspx?MenuId=30&lang=1&reg=3", new Date("2026-12-22T19:30:00Z"));

assert.deepEqual(entries.map((entry) => entry.externalId), ["2353987", "2353371"]);
assert.equal(entries[0]?.link, "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2353987");
assert.equal(entries[1]?.publishedAt, "2026-12-22T00:00:00.000Z");
console.log("pib-daily-list tests passed");
