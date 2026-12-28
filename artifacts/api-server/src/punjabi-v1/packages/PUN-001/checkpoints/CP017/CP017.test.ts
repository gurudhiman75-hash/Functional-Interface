import assert from "node:assert/strict";
import { DIALECT_FACTS, DIALECTS, LONG_VOWELS, SHORT_VOWELS, SOUND_ROWS, TERMS } from "./CP017-authorities";
import { CP017_CAPACITY, CP017_FAMILIES } from "./engine";
import { checkEveryQuestion } from "../exhaustive-check";

assert.equal(new Set(SOUND_ROWS.flatMap((r) => r.letters)).size, 25);
assert.equal(SHORT_VOWELS.length + LONG_VOWELS.length, 10);
const places = DIALECTS.flatMap((d) => d.places);
assert.equal(new Set(places).size, places.length, "a place belongs to one dialect");
const mixed = ["ਪਟਿਆਲਾ", "ਸੰਗਰੂਰ", "ਲੁਧਿਆਣਾ"];
assert(!places.some((p) => mixed.includes(p)));
for (const t of TERMS) for (const n of t.near ?? []) assert(TERMS.some((x) => x.id === n), `${t.id}: ${n}`);

const all = checkEveryQuestion("CP017", CP017_FAMILIES);
assert.equal(all.length, CP017_CAPACITY);
const prompts = new Set(all.map((q) => `${q.stem}|${q.options[q.correctIndex]}`));
assert.equal(prompts.size, all.length, "every question needs its own prompt");

const placeOf = (letter: string) => SOUND_ROWS.find((r) => (r.letters as readonly string[]).includes(letter))!.placePa;
const speech = (place: string) => DIALECTS.find((d) => d.places.includes(place))!.namePa;
for (const q of all) {
  const answer = q.options[q.correctIndex]!, wrong = q.options.filter((o) => o !== answer), f = q.metadata.familyId;
  if (f === "F04") {
    const asked = q.stem.match(/ਧੁਨੀ (\S+) ਨਹੀਂ/)![1]!;
    assert.notEqual(placeOf(answer), asked);
    for (const o of wrong) assert.equal(placeOf(o), asked);
    for (const o of q.options) assert(q.stem.includes(o), q.stem);
  }
  if (f === "F05" || f === "F06") {
    const nasal = SOUND_ROWS.map((r) => r.letters[4]);
    if (f === "F05" && answer === "ਨਾਸਿਕੀ") assert(!q.options.includes("ਸਘੋਸ਼ ਅਲਪ-ਪ੍ਰਾਣ"), q.stem);
    if (f === "F06" && q.stem.includes("ਸਘੋਸ਼")) assert(!q.options.some((o) => nasal.includes(o)), q.stem);
  }
  if (f === "F14") assert(!/‘[ਙਞਣਨਮ]’ ਸਘੋਸ਼/u.test(q.stem), "a true statement was marked wrong");
  if (f === "F08") {
    const short = q.stem.includes("ਲਘੂ");
    for (const o of q.options) {
      assert.equal((SHORT_VOWELS as readonly string[]).includes(o) === short, o === answer, q.stem);
      assert(q.stem.includes(o), q.stem);
    }
  }
  if (f === "F11") {
    const kinds = (o: string) => new Set(o.split(", ").map(speech));
    assert.equal(kinds(answer).size, 1);
    for (const o of wrong) assert.equal(kinds(o).size, 2, `${q.id}: ${o}`);
  }
  if (f === "F12") {
    const fact = DIALECT_FACTS.find((x) => x.id === q.metadata.authorityIds[0])!;
    for (const id of fact.avoid ?? []) assert(!q.options.includes(DIALECTS.find((d) => d.id === id)!.namePa), fact.id);
  }
  if (f === "F13") {
    const asked = [...q.stem.matchAll(/\d\. (\S+)/g)].map((m) => speech(m[1]!));
    assert.equal(answer, asked.join(", "));
  }
}
console.log(`CP017 passed: ${all.length} questions in ${CP017_FAMILIES.length} families`);
