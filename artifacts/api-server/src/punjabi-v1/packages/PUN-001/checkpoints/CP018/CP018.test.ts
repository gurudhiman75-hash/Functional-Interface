import assert from "node:assert/strict";
import { AUTHORS, BANIS, ENDINGS, GENDER_WORDS, KIND_GROUPS, LINES, PEOPLE, RAAG_COUNTS } from "./CP018-authorities";
import { CP018_CAPACITY, CP018_FAMILIES } from "./engine";
import { checkEveryQuestion } from "../exhaustive-check";

assert.equal(new Set(LINES.map((x) => x.textPa)).size, LINES.length);
assert.equal(new Set(LINES.map((x) => x.id)).size, LINES.length);
assert(!RAAG_COUNTS.some((r) => (r.guruPa as string) === AUTHORS.M4), "papers disagree on this count");
for (const k of KIND_GROUPS) for (const [o] of k.outsiders) assert(!k.kinds.includes(o), `${k.id}: ${o}`);
for (const w of GENDER_WORDS) assert(!w.wrong.includes(w.f), w.m);

const all = checkEveryQuestion("CP018", CP018_FAMILIES);
assert.equal(all.length, CP018_CAPACITY);
const prompts = new Set(all.map((q) => `${q.stem}|${q.options[q.correctIndex]}`));
assert.equal(prompts.size, all.length, "every question needs its own prompt");

const byText = new Map(LINES.map((x) => [`“${x.textPa}”`, x]));
const endingOf = (m: string) => ENDINGS.find((e) => e.pairs.some((p) => p[0] === m))!.id;
for (const q of all) {
  const answer = q.options[q.correctIndex]!, wrong = q.options.filter((o) => o !== answer), f = q.metadata.familyId;
  if (f === "F04") for (const o of q.options) assert((BANIS as readonly string[]).includes(o));
  if (f === "F05") {
    const asked = AUTHORS[byText.get(answer)!.author];
    assert(q.stem.includes(asked));
    for (const o of wrong) assert.notEqual(AUTHORS[byText.get(o)!.author], asked, "a second right answer");
  }
  if (f === "F09") for (const o of wrong) assert.notEqual(endingOf(o), endingOf(answer));
  if (f === "F12") {
    const [subject, object] = answer.split(/ ਨੇ | ਨੂੰ /);
    assert(PEOPLE.some((p) => p.f === subject) && PEOPLE.some((p) => p.m === object));
  }
  if (f === "F13") {
    const asked = [...q.stem.matchAll(/\d\. (.+)/g)].map((m) => RAAG_COUNTS.find((r) => r.guruPa === m[1])!.count);
    assert.equal(answer, asked.join(", "));
  }
  if (f === "F14") {
    const line = LINES.find((x) => q.stem.includes(`“${x.textPa}”`))!;
    const first = q.stem.split("\n")[0]!.includes(AUTHORS[line.author]);
    const second = RAAG_COUNTS.some((r) => q.stem.includes(`ਕਥਨ 2: ${r.guruPa} ਦੀ ਬਾਣੀ ${r.count} `));
    assert.equal(answer, first ? (second ? "ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ" : "ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ") : second ? "ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ" : "ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ");
  }
}
console.log(`CP018 passed: ${all.length} questions in ${CP018_FAMILIES.length} families`);
