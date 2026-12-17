import assert from "node:assert/strict";

import { approvalProblems, contentHash, currentApprovals, describeChanges, normalizeStories, renderDeskMarkdown, renderQuizMarkdown } from "./quick-desk-document";

const mcq = { question: "Repo rate?", options: ["1", "2", "3", "4"], answer: 2, explanation: "As noted." };
const stories = normalizeStories([
  { id: "a", title: "RBI keeps [repo] rate", note: "# **Pointer** | x", url: "https://example.org/a_(1)", sourceName: "RBI", mcqs: [mcq], tags: { subject: "General Awareness", exams: ["SBI_PO", "SBI_PO"], relevantOn: "bad" }, editorNote: "check" },
]);
assert.equal(stories[0].title, "RBI keeps (repo) rate");
assert.equal(stories[0].note, "Pointer x");
assert.equal(stories[0].url, "https://example.org/a_%281%29");
assert.deepEqual(stories[0].tags.exams, ["SBI_PO"]);
assert.equal(stories[0].tags.relevantOn, "");
assert.deepEqual(approvalProblems(stories, "en"), []);
assert.equal(approvalProblems(stories, "hi").length, 1);
assert.equal(approvalProblems([], "en").length, 1);

const translated = normalizeStories([{ ...stories[0], translations: { hi: { title: "शीर्षक", note: "नोट", mcqs: [mcq] } } }]);
assert.deepEqual(approvalProblems(translated, "hi"), []);
const wrongAnswer = normalizeStories([{ ...translated[0], translations: { hi: { ...translated[0].translations.hi, mcqs: [{ ...mcq, answer: 0 }] } } }]);
assert.equal(approvalProblems(wrongAnswer, "hi").length, 1);

const approvals = { en: { hash: contentHash(translated, "en"), by: "u", at: "t" }, hi: { hash: contentHash(translated, "hi"), by: "u", at: "t" } };
const internalOnly = [{ ...translated[0], editorNote: "other", assigneeId: "someone" }];
assert.deepEqual(Object.keys(currentApprovals(internalOnly, approvals)), ["en", "hi"]);
const hindiEdit = normalizeStories([{ ...translated[0], translations: { hi: { ...translated[0].translations.hi, title: "नया" } } }]);
assert.deepEqual(Object.keys(currentApprovals(hindiEdit, approvals)), ["en"]);
assert.deepEqual(Object.keys(currentApprovals([{ ...translated[0], title: "Changed" }], approvals)), []);

assert.deepEqual(normalizeStories(translated), translated, "normalising is idempotent");
assert.equal(describeChanges(stories, []), "1 removed");
const markdown = renderDeskMarkdown(translated, "hi");
assert.match(markdown, /## 1\. शीर्षक/);
assert.doesNotMatch(markdown, /उत्तर/, "questions are not part of the article");
const quiz = renderQuizMarkdown(translated, "hi");
assert.match(quiz, /\*\*उत्तर:\*\* \(C\)/);
assert.match(quiz, /\*\*1\.\*\*/);
assert.equal(renderQuizMarkdown([], "en"), "");
assert.doesNotMatch(renderDeskMarkdown(stories, "en"), /check/);
assert.throws(() => normalizeStories([{ title: "x", url: "javascript:alert(1)" }]), /web addresses/);
{
  const topical = normalizeStories([{ ...stories[0], categories: ["economy_banking", "national"] }]);
  assert.match(renderDeskMarkdown(topical, "en"), /\*\*Topics:\*\* \[Economy & Banking\]\(topic:economy_banking\) · \[National\]\(topic:national\)/);
  assert.doesNotMatch(renderDeskMarkdown(normalizeStories([{ ...stories[0], categories: [] }]), "en"), /Topics/);
}
assert.doesNotMatch(renderDeskMarkdown(stories, "en"), /Source:/, "readers do not see the source link for now");

{
  // Pictures: credit is optional, only https links are accepted, and changing the picture voids approvals.
  const base = { ...stories[0] };
  const withCredit = normalizeStories([{ ...base, image: { url: "https://res.cloudinary.com/x/a b.jpg", caption: "New [bridge]", credit: 'Photo "PIB"' } }]);
  assert.deepEqual(withCredit[0]!.image, { url: "https://res.cloudinary.com/x/a%20b.jpg", caption: "New (bridge)", credit: "Photo 'PIB'" });
  assert.match(renderDeskMarkdown(withCredit, "en"), /!\[New \(bridge\)\]\(https:\/\/res\.cloudinary\.com\/x\/a%20b\.jpg "Photo 'PIB'"\)/);
  const noCredit = normalizeStories([{ ...base, image: { url: "https://example.org/p.png" } }]);
  assert.deepEqual(noCredit[0]!.image, { url: "https://example.org/p.png", caption: "", credit: "" });
  assert.match(renderDeskMarkdown(noCredit, "en"), /!\[\]\(https:\/\/example\.org\/p\.png\)/);
  assert.equal(normalizeStories([{ ...base, image: { url: "  " } }])[0]!.image, undefined);
  assert.throws(() => normalizeStories([{ ...base, image: { url: "http://example.org/p.png" } }]), /https/);
  assert.notEqual(contentHash(withCredit, "en"), contentHash(normalizeStories([base]), "en"));
  assert.equal(contentHash(normalizeStories([base]), "en"), contentHash(normalizeStories([{ ...base, image: undefined }]), "en"));
}
console.log("quick desk document: ok");

// Quick facts box
{
  const profile = { name: "Reserve Bank of India", rows: [{ label: "Headquarters:", value: "Mumbai" }, { label: "Governor", value: "A | B" }, { label: "", value: "dropped" }] };
  const withBox = normalizeStories([{ ...stories[0], profile, translations: { hi: { title: "शीर्षक", note: "नोट", profile: { name: "भारतीय रिज़र्व बैंक", rows: [{ label: "मुख्यालय", value: "मुंबई" }, { label: "गवर्नर", value: "ए बी" }] } } } }]);
  assert.deepEqual(withBox[0].profile, { name: "Reserve Bank of India", rows: [{ label: "Headquarters", value: "Mumbai" }, { label: "Governor", value: "A B" }] });
  assert.match(renderDeskMarkdown(withBox, "en"), /> \*\*Quick facts:\*\* Reserve Bank of India\n> Headquarters: Mumbai\n> Governor: A B/);
  assert.match(renderDeskMarkdown(withBox, "hi"), /> \*\*संक्षिप्त जानकारी:\*\* भारतीय रिज़र्व बैंक\n> मुख्यालय: मुंबई/);
  assert.notEqual(contentHash(withBox, "en"), contentHash(translated, "en"));
  // Stories without a box keep their old fingerprint, so earlier approvals stay valid.
  assert.equal(contentHash(translated, "en"), contentHash(normalizeStories([{ ...translated[0], profile: { name: "", rows: [] } }]), "en"));
  assert.doesNotMatch(renderDeskMarkdown(translated, "en"), /Quick facts/);
}


{
  const marked = normalizeStories([{
    ...stories[0],
    keyFacts: [
      "The **River Renewal Scheme** provides **₹100 crore** in **aid**.",
      "An *unmatched marker and a [bracket].",
      "A " + "x".repeat(392) + " **truncated span**",
    ],
    translations: {
      hi: { title: "शीर्षक", note: "सार।", keyFacts: ["**पंजाब** ने योजना शुरू की।"] },
      pa: { title: "ਸਿਰਲੇਖ", note: "ਸਾਰ।", keyFacts: ["**ਪੰਜਾਬ** ਨੇ ਯੋਜਨਾ ਸ਼ੁਰੂ ਕੀਤੀ।"] },
    },
  }]);
  assert.deepEqual(normalizeStories(marked), marked, "paired fact emphasis is idempotent through saves");
  assert.equal(marked[0]!.keyFacts[0], "The **River Renewal Scheme** provides **₹100 crore** in aid.");
  assert.equal(marked[0]!.keyFacts[1], "An unmatched marker and a (bracket).");
  assert.doesNotMatch(marked[0]!.keyFacts[2]!, /\*/);
  assert.match(renderDeskMarkdown(marked, "en"), /- The \*\*River Renewal Scheme\*\*/);
  assert.match(renderDeskMarkdown(marked, "hi"), /- \*\*पंजाब\*\*/);
  assert.match(renderDeskMarkdown(marked, "pa"), /- \*\*ਪੰਜਾਬ\*\*/);
}
