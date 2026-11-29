import assert from "node:assert/strict";

import { groupDuplicateHeadlines } from "./quick-desk-duplicates";

const count = (...titles: string[]) => groupDuplicateHeadlines(titles.map((title) => ({ title }))).length;

assert.equal(count(
  "HON’BLE PRESIDENT OF INDIA SMT DROUPADI MURMU REVIEWS PASSING OUT PARADE OF AUTUMN TERM 2026 AT INDIAN NAVAL ACADEMY, EZHIMALA",
  "PRESIDENT OF INDIA REVIEWS THE PASSING OUT PARADE OF AUTUMN TERM 2026 AT THE INDIAN NAVAL ACADEMY, EZHIMALA",
), 1);
assert.equal(count("Vice-President inaugurates the fifth edition of Kashi Tamil Sangamam", "Vice-President inaugurates fifth edition of Kashi Tamil Sangamam"), 1);
assert.equal(count("पंजाब सरकार ने नई योजना शुरू की", "पंजाब सरकार ने नई योजना शुरू की।"), 1);
assert.equal(count("ਪੰਜਾਬ ਸਰਕਾਰ ਵੱਲੋਂ ਨਵੀਂ ਯੋਜਨਾ", "ਪੰਜਾਬ ਸਰਕਾਰ ਵੱਲੋਂ ਨਵਾਂ ਬਜਟ"), 2);
assert.equal(count("Government Stock - Auction Results: Cut-off", "Government Stock - Full Auction Results"), 2);
assert.equal(count("Money market operations as on November 26, 2026", "Money market operations as on November 27, 2026"), 2);
const grouped = groupDuplicateHeadlines([{ title: "Same story", id: 1 }, { title: "Same Story", id: 2 }]);
assert.deepEqual(grouped[0].duplicates.map((item) => item.id), [2]);
console.log("quick desk duplicates: ok");
