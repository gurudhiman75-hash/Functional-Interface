import assert from "node:assert/strict";
import { test } from "node:test";
import { assertGroupedSourceState, matchesGroupedApprovalLanguages, parseGroupedApprovalItems } from "./grouped-approval";

const english = {
  itemId: "1874c000-0000-4000-8000-0000000000ab",
  expectedStatus: "unreviewed",
  expectedVersion: 4,
  languages: ["hi", "pa"],
};

test("admits one selected question or a bounded selection with each question's own identity", () => {
  const second = { ...english, itemId: "1874c000-0000-4000-8000-0000000000cd", languages: ["pa"] };
  assert.deepEqual(parseGroupedApprovalItems([english]), [english]);
  assert.deepEqual(parseGroupedApprovalItems([english, second]), [english, second]);
  assert.equal(parseGroupedApprovalItems([]), null);
  assert.equal(parseGroupedApprovalItems(Array.from({length: 11}, (_, i) => ({
    ...english, itemId: `1874c000-0000-4000-8000-0000000000${i.toString(16).padStart(2, "0")}`,
  }))), null);
});

test("refuses duplicate, stale-form and invalid target requests before review", () => {
  assert.equal(parseGroupedApprovalItems([english, { ...english, itemId: english.itemId.toUpperCase() }]), null);
  assert.equal(parseGroupedApprovalItems([{ ...english, expectedVersion: "4" }]), null);
  assert.equal(parseGroupedApprovalItems([{ ...english, expectedStatus: "needs_fix" }]), null);
  assert.equal(parseGroupedApprovalItems([{ ...english, languages: ["en", "hi"] }]), null);
  assert.equal(parseGroupedApprovalItems([{ ...english, languages: ["hi", "hi"] }]), null);
});

test("only stable saved items in a reviewable run can be grouped", () => {
  assert.equal(assertGroupedSourceState("unreviewed", "review", "unreviewed"), null);
  assert.equal(assertGroupedSourceState("approved", "partially_approved", "approved"), null);
  assert.equal(assertGroupedSourceState("needs_fix", "review", "unreviewed"), "NATIVE_APPROVE_SOURCE_STATUS_CHANGED");
  assert.equal(assertGroupedSourceState("unreviewed", "cancelled", "unreviewed"), "NATIVE_APPROVE_RUN_NOT_IN_REVIEW");
  assert.equal(assertGroupedSourceState("unreviewed", "running", "unreviewed"), "NATIVE_APPROVE_RUN_NOT_IN_REVIEW");
});

test("does not silently skip a requested language or approve an unrequested one", () => {
  const supported = ["en", "hi", "pa"];
  assert.equal(matchesGroupedApprovalLanguages(["pa", "hi"], ["en", "hi", "pa"], supported), true);
  assert.equal(matchesGroupedApprovalLanguages(["hi"], ["en", "hi", "pa"], supported), false);
  assert.equal(matchesGroupedApprovalLanguages(["pa"], ["en", "pa"], supported), true);
  assert.equal(matchesGroupedApprovalLanguages(["hi", "pa"], ["en", "pa"], supported), false);
  assert.equal(matchesGroupedApprovalLanguages(["pa"], ["en"], supported), false);
  assert.equal(matchesGroupedApprovalLanguages(["hi", "pa"], undefined, supported), true);
});
