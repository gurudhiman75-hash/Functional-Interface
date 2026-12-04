import assert from "node:assert/strict";

import { hiddenReason, splitByRelevance } from "./quick-desk-relevance";

const hide = (title: string, sourceType = "newspaper") => hiddenReason({ title, sourceType });
assert.ok(hide("Man shot dead outside Ludhiana dhaba"));
assert.ok(hide("Youth stabbed over parking dispute in Jalandhar"));
assert.ok(hide("Bollywood actor's new trailer goes viral"));
assert.ok(hide("Road accident on Amritsar highway leaves two injured"));
assert.ok(hide("Gold rate today: check city-wise prices"));
// Exam-relevant headlines stay, even when they mention a crime word.
assert.equal(hide("Supreme Court upholds life term in murder case, clarifies Section 302 reading"), null);
assert.equal(hide("Parliament passes Bill to tighten rape laws"), null);
assert.equal(hide("RBI keeps repo rate unchanged at 5.5%"), null);
assert.equal(hide("Cabinet approves new scheme for farmers"), null);
// Official sources are never hidden.
assert.equal(hide("Police arrest man for robbery", "state_government"), null);
// Ordinary news is untouched.
assert.equal(hide("India and Japan sign defence pact"), null);
const { visible, hidden } = splitByRelevance([
  { title: "India launches new satellite", sourceType: "newspaper" },
  { title: "Man shot dead in Patiala", sourceType: "newspaper" },
]);
assert.equal(visible.length, 1);
assert.equal(hidden[0]?.hiddenReason, "Crime or violence involving individuals");
console.log("quick desk relevance: ok");
