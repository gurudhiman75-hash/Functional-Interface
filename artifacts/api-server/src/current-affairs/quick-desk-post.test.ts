import assert from "node:assert/strict";

import { normalizeQuickDeskItems, parseQuickDeskMarkdown, renderQuickDeskMarkdown } from "./quick-desk-post";

const items = normalizeQuickDeskItems([
  { title: "RBI keeps [repo] rate (unchanged)", note: "# Exam pointer:\n**6%** ", url: "https://example.org/a_(1)", sourceName: "The Hindu — National" },
  { title: "पंजाब सरकार की नई योजना", note: "", url: "" },
]);
assert.equal(items[0].title, "RBI keeps (repo) rate (unchanged)");
assert.equal(items[0].note, "Exam pointer: 6%");
assert.equal(items[0].url, "https://example.org/a_%281%29");
assert.equal(items[1].sourceName, "");
assert.deepEqual(parseQuickDeskMarkdown(renderQuickDeskMarkdown(items)), items);
assert.throws(() => normalizeQuickDeskItems([]), /at least one/);
assert.throws(() => normalizeQuickDeskItems([{ title: " " }]), /headline/);
assert.throws(() => normalizeQuickDeskItems([{ title: "x", url: "javascript:alert(1)" }]), /web addresses/);
console.log("quick desk post: ok");
