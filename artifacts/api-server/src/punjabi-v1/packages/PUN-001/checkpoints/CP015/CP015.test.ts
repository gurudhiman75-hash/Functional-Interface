import assert from "node:assert/strict";
import { DESI_MONTHS, NUMBER_WORDS, SPELLINGS } from "./CP015-authorities";
import { CP015_CAPACITY, CP015_FAMILIES, fractionWord } from "./engine";
import { checkEveryQuestion } from "../exhaustive-check";

assert.equal(NUMBER_WORDS.length, 101);
assert.equal(new Set(NUMBER_WORDS).size, 101, "number words must be distinct");
// Known answers from PSSSB papers.
for (const [n, w] of [[19, "ਉੱਨੀ"], [50, "ਪੰਜਾਹ"], [69, "ਉਣ੍ਹੱਤਰ"], [79, "ਉਣਾਸੀ"], [89, "ਉਣਾਨਵੇਂ"], [92, "ਬਾਨਵੇਂ"], [95, "ਪਚਾਨਵੇਂ"]] as const)
  assert.equal(NUMBER_WORDS[n], w.normalize("NFC"));
assert.equal(fractionWord(5, 2), "ਪੌਣੇ ਛੇ");
assert.equal(fractionWord(3, 0), "ਸਵਾ ਤਿੰਨ");
assert.equal(fractionWord(1, 1), "ਡੇਢ");
assert.equal(fractionWord(2, 1), "ਢਾਈ");
assert.equal(DESI_MONTHS[4]!.name, "ਸਾਉਣ");
DESI_MONTHS.forEach((m, i) => assert.equal(m.to, DESI_MONTHS[(i + 1) % 12]!.from));
for (const s of SPELLINGS) assert(!(s.incorrect as readonly string[]).includes(s.correct), s.id);

// Accepted alternatives must never be marked wrong.
const accepted = ["ਪੰਝੀ", "ਬਿਆਲੀ", "ਉਨਾਹਠ", "ਉਨਾਹਟ", "ਸ਼ਨੀਵਾਰ", "ਸਾਵਣ", "ਵਿਸਾਖ", "ਭਾਦਰੋਂ", "ਅਪ੍ਰੈਲ", "ਹਾੜ੍ਹ"].map((x) => x.normalize("NFC"));
const all = checkEveryQuestion("CP015", CP015_FAMILIES);
assert.equal(all.length, CP015_CAPACITY);
for (const q of all) q.options.forEach((o) => assert(!accepted.includes(o), `${q.id}: ${o}`));

// Independent answer checks.
const digits = (s: string) => Number(s.replace(/[੦-੯]/g, (d) => String("੦੧੨੩੪੫੬੭੮੯".indexOf(d))));
for (const q of all) {
  const a = q.options[q.correctIndex]!;
  if (q.metadata.familyId === "F11") {
    const n = NUMBER_WORDS.indexOf(q.stem.match(/‘([^’]+)’/)![1]!);
    assert.equal(n + NUMBER_WORDS.indexOf(a), 100, q.stem);
  }
  if (q.metadata.familyId === "F12") {
    const [x, y] = q.stem.match(/[੦-੯]+/g)!.map(digits) as [number, number];
    assert.equal(digits(a), q.stem.includes("ਜੋੜ") ? x + y : x - y, q.stem);
  }
  if (q.metadata.familyId === "F10") {
    const at = a.split(", ").map((m) => DESI_MONTHS.findIndex((x) => x.name === m));
    assert(at.every((v, i) => i === 0 || v > at[i - 1]!), a);
  }
  if (q.metadata.familyId === "F09") {
    const right = q.options.filter((o) => { const [n, w] = o.split(" — "); return NUMBER_WORDS[Number(n)] === w; });
    assert.deepEqual(right, [a]);
  }
}
console.log(`CP015 passed: ${all.length} questions in ${CP015_FAMILIES.length} families`);
