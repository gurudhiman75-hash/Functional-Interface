import assert from "node:assert/strict";
import {
  nativeIdentityHash, nativeSourceHash, nativeSourceQuestion,
  readPersistedNativeSnapshot, readRevisedNativeSnapshot,
} from "./persisted-native-review-format";

const base: Record<string, unknown> = {
  packageId: "TRG-001", canonicalProblemId: "TRG-CP-001", questionLanguageId: "TRG-QL-001",
  seed: "s1", difficulty: "Easy", language: "en",
  text: "What is 2 + 2?", explanation: "Add the numbers. 2 + 2 = 4.", options: ["3", "4", "5", "6"], correctIndex: 1,
};
const snapshot = (payload: Record<string, unknown>) => ({
  schemaVersion: 1, sourceVerified: true, generatedAt: "2026-12-01T00:00:00Z",
  sourceHash: nativeSourceHash(nativeSourceQuestion(payload)), identityHash: nativeIdentityHash(payload),
  variants: [
    { language: "hi", status: "verified", stem: "2 + 2 कितना है?", explanation: "जोड़ें। 2 + 2 = 4।", options: ["3", "4", "5", "6"], correctIndex: 1 },
    { language: "pa", status: "verified", stem: "2 + 2 ਕਿੰਨਾ ਹੈ?", explanation: "ਜੋੜੋ। 2 + 2 = 4।", options: ["3", "4", "5", "6"], correctIndex: 1 },
  ],
});

// Unedited source: strict reader accepts, revised reader steps aside.
const original = { ...base, nativeReviewSnapshot: snapshot(base) };
assert.ok(readPersistedNativeSnapshot(original));
assert.equal(readRevisedNativeSnapshot(original), null);

// English edited after generation (same identity, new text): strict fails, revised keeps both languages.
const edited = { ...original, text: "What is 2 plus 2?", explanation: "Add the two numbers. 2 + 2 = 4." };
assert.equal(readPersistedNativeSnapshot(edited), null);
const revised = readRevisedNativeSnapshot(edited);
assert.ok(revised);
assert.deepEqual(revised!.variants.map((v) => v.language), ["hi", "pa"]);

// Even a changed answer keeps the translations visible (reviewers own the comparison).
const answerChanged = { ...edited, options: ["3", "4", "5", "7"], correctIndex: 2 };
assert.ok(readRevisedNativeSnapshot(answerChanged));

// A snapshot from a different question must never be accepted.
const otherQuestion = { ...edited, seed: "s2" };
assert.equal(readRevisedNativeSnapshot(otherQuestion), null);

// Malformed snapshots and missing snapshots are rejected.
assert.equal(readRevisedNativeSnapshot({ ...edited, nativeReviewSnapshot: { schemaVersion: 1 } }), null);
assert.equal(readRevisedNativeSnapshot({ ...base }), null);
const dup = { ...edited, nativeReviewSnapshot: { ...snapshot(base), variants: [snapshot(base).variants[0], snapshot(base).variants[0]] } };
assert.equal(readRevisedNativeSnapshot(dup), null);

console.log("revised-native-snapshot tests passed");
