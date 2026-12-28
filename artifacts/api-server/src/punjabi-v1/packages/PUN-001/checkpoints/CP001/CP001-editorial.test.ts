import assert from "node:assert/strict";
import test from "node:test";
import { CP001_FAMILIES, getCP001BreadthReport } from "./generator";
import { CP001_WORD_AUTHORITIES } from "./CP001-word-corpus";
import { CP001_LAGAAN, CP001_LAGAKHARS, CP001_LETTERS, CP001_ARTICULATION } from "./CP001-authorities";

test("CP001 word labels have visible evidence in their spelling", () => {
  for (const row of CP001_WORD_AUTHORITIES) {
    if (row.targetSymbol === "∅") assert.doesNotMatch(row.word, /[ਾਿੀੁੂੇੈੋੌ]/u);
    else assert.ok(row.word.includes(row.targetSymbol), row.id);
  }
});

const words = new Map(CP001_WORD_AUTHORITIES.map(w => [w.word.normalize("NFC"), w]));
const letters = CP001_LETTERS.map(x => x.letter.normalize("NFC"));
const group = (letter: string) => CP001_LETTERS[letters.indexOf(letter)]!.groupPa;
const capacities = getCP001BreadthReport().capacities;
for (const family of CP001_FAMILIES) {
  const id = family.familyId;
  const capacity = capacities[id as keyof typeof capacities];
  const count = id === "F11" ? 51250 : capacity;
  test(`CP001 ${id} — ${count} distinct prompts and valid choices`, () => {
    const ids = new Set<string>();
    const stems = new Set<string>();
    const positions = new Set<number>();
    for (let i = 0; i < count; i++) {
      const seed = 1 + Math.floor(i * (capacity - 1) / (count - 1));
      const q = family.generate(seed, family.targetDifficulties[0]!);
      const correct = q.options[q.correctIndex]!;
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options.map(s => s.normalize("NFC").trim())).size, 4);
      assert.ok(correct && q.explanation && q.stem);
      assert.equal(q.metadata.lifecycle, "REVIEW_ONLY");
      assert.doesNotMatch([q.stem, q.explanation, ...q.options].join(" "), /undefined|NaN|[{}]|∅|\uFFFD/);
      assert.ok(!stems.has(q.stem), `${id} seed ${seed}`);
      stems.add(q.stem);
      assert.ok(!ids.has(q.id), `Duplicate question ID at ${id} seed ${seed}`);
      ids.add(q.id);
      positions.add(q.correctIndex);
      if (id <= "F06" || id === "F12") {
        const quoted = Array.from(q.stem.matchAll(/‘([^’]+)’/gu), m => m[1]!);
        const first = quoted[0]!;
        if (id === "F01") {
          const offset = q.stem.includes("ਪਹਿਲਾਂ") ? -1 : 1;
          assert.equal(correct, letters[letters.indexOf(first) + offset]);
        }
        if (id === "F02") assert.equal(correct, group(first));
        if (id === "F03") assert.equal(correct, CP001_ARTICULATION.find(x => x.letter === first)!.placePa);
        if (id === "F04" || id === "F12") {
          const vowel = quoted[id === "F04" ? 0 : 1]!;
          const sign = CP001_LAGAAN.find(x => x.independentVowel === vowel)!;
          const answer = sign.carrier + " + " + sign.namePa;
          if (id === "F04") assert.equal(correct, answer);
          else assert.deepEqual(correct.split("; ").slice(0,2), [first+" — "+group(first), vowel+" — "+answer]);
        }
        if (id === "F05") {
          const sign = CP001_LAGAAN.find(x => q.stem.includes(x.namePa))!;
          assert.equal(correct, q.stem.includes("ਸੁਤੰਤਰ") ? sign.independentVowel :
            q.stem.includes("ਲੰਬਾਈ") ? sign.positionPa+" — "+sign.lengthPa :
              "ਕ"+(sign.symbol === "∅" ? "" : sign.symbol));
        }
        if (id === "F06") {
          const base = quoted[1]!;
          assert.ok(first.includes(base));
          const next = first[first.indexOf(base)+base.length];
          assert.equal(correct, CP001_LAGAAN.find(x => x.symbol === next)?.namePa ?? "ਮੁਕਤਾ");
        }
      }
      if (id === "F07") {
        const word = q.stem.split("‘")[1]!.split("’")[0]!;
        const laga = correct;
        const mark = CP001_LAGAKHARS.find(x=>q.stem.includes(x.namePa))!.namePa;
        const symbol = CP001_LAGAKHARS.find(x => x.namePa === mark)!.symbol;
        const j = word.indexOf(symbol);
        assert.ok(j > 0);
        assert.equal(CP001_LAGAAN.find(x => x.symbol === word[j-1])?.namePa ?? "ਮੁਕਤਾ", laga);
      }
      if (["F10","F11","F12"].includes(id)) {
        const matches = correct.split("; ");
        for (const pair of id === "F12" ? matches.slice(2) : matches) {
          const [word,label] = pair.split(" — ");
          const row = words.get(word!)!;
          assert.equal(row.targetNamePa,label);
          assert.ok(q.stem.includes(word!));
          if (row.kind === "LAGA") {
            const index = row.targetSymbol === "∅" ? 0 : row.word.indexOf(row.targetSymbol)-1;
            const consonant = row.word.slice(row.word[index] === "਼" ? index-1 : index,index+1);
            const prefix = word==="ਵੇਰਵਾ" || word==="ਮੌਸਮ" ? "ਪਹਿਲੇ " : "";
            assert.ok(q.stem.includes(`‘${word}’ ਵਿੱਚ ${prefix}‘${consonant}’`));
          }
        }
        for (const [index, pair] of matches.entries()) {
          assert.equal(new Set(q.options.map(opt => opt.split("; ")[index])).size, 2);
          assert.equal(q.options.filter(opt => opt.split("; ")[index] === pair).length, 2);
        }
      }
    }
    assert.equal(positions.size, 4);
  });
}
