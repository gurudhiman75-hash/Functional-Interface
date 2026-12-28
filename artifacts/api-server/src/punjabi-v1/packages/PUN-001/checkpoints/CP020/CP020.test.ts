import assert from "node:assert/strict";
import { checkEveryQuestion } from "../exhaustive-check";
import { facts, inherited, loans, morePairs } from "./authorities";
import { CP020_CAPACITY, CP020_FAMILIES } from "./index";

const questions = checkEveryQuestion("CP020", CP020_FAMILIES);
assert.equal(CP020_CAPACITY, 3340);
assert.equal(CP020_FAMILIES.length, 28);
assert.equal(new Set(facts.map((x) => x.word)).size, 806);
const seen = new Set<string>(),
  used = new Set<string>();
for (const q of questions) {
  const key = q.stem.normalize("NFC").replace(/[^\p{L}\p{M}\p{N}]/gu, "");
  assert(!seen.has(key), q.stem);
  seen.add(key);
  assert.equal(q.metadata.lifecycle, "REVIEW_ONLY");
  assert(!/[a-z]/i.test([q.stem, ...q.options, q.explanation].join("")));
  for (const id of q.metadata.authorityIds) {
    assert(facts.some((x) => x.id === id && x.ref.startsWith("https://")));
    used.add(id);
  }
  const f = CP020_FAMILIES.find((x) => x.familyId === q.metadata.familyId)!;
  const seed = q.metadata.seed + f.semanticCapacity;
  assert.deepEqual(f.generate(seed, q.difficulty), { ...q, metadata: { ...q.metadata, seed } });
  const answer = q.options[q.correctIndex];
  const i = q.metadata.seed - 1;
  if (f.familyId === "F08") assert.equal(answer, inherited[i]!.word);
  if (f.familyId === "F09") assert.equal(answer, inherited[i]!.origin);
  if (f.familyId === "F11")
    assert.equal(answer, loans.flat().find((x) => q.stem.includes("‘" + x.word + "’"))!.origin);
}
assert.equal(used.size, facts.length);
for (const f of CP020_FAMILIES) {
  const rows = questions.filter((q) => q.metadata.familyId === f.familyId);
  for (let j = 0; j < 4; j++) assert.equal(rows.filter((q) => q.correctIndex === j).length, rows.length / 4);
}

// Reconstruct keys from the words visible to students, independently of row order.
const word = (w: string) => facts.find((f) => f.word === w)!;
const root = (s: string) => inherited.find((f) => f.origin === s)!;
for (const q of questions) {
  const { stem, options } = q;
  const family = Number(q.metadata.familyId.slice(1));
  const quoted = Array.from(stem.matchAll(/‘([^’]+)’/gu), (m) => m[1]!);
  const field = family >= 11 ? "origin" : "kind";
  const attr = (w: string) => word(w)[field];
  const answer = options[q.correctIndex]!;
  let valid: string[];
  switch (family) {
    case 23: {
      const x = word(quoted.at(-1)!);
      valid = [quoted.length === 2 ? x.origin : x.kind];
      break;
    }
    case 24:
      valid = options.filter((w) => word(w).kind === word(quoted[0]!).kind);
      break;
    case 25:
      valid = [quoted.map((w) => word(w).kind).join(" / ")];
      break;
    case 27:
      valid = [morePairs.find((x) => x.origin === quoted[0])!.word];
      break;
    case 28:
      valid = [morePairs.find((x) => x.word === quoted[0])!.origin];
      break;
    case 1:
      valid = [word(quoted.at(-1)!).kind];
      break;
    case 2:
    case 16:
    case 17:
      valid = options.filter((o) => {
        const [w, k] = o.split(" — ");
        assert(stem.includes(w!));
        return (attr(w!) === k) !== (family === 17);
      });
      break;
    case 3:
    case 15:
    case 18:
    case 19:
      valid = [quoted.map(attr).join(" / ")];
      break;
    case 4:
      valid = [["ਤਤਸਮ", "ਤਦਭਵ", "ਦੇਸੀ", "ਵਿਦੇਸ਼ੀ", "ਤਦਭਵ", "ਵਿਦੇਸ਼ੀ", "ਦੇਸੀ", "ਤਤਸਮ"][q.metadata.seed - 1]!];
      break;
    case 5:
    case 12:
      valid = options.filter((w) => attr(w) === attr(quoted[0]!));
      break;
    case 6:
    case 13:
      valid = quoted.filter((w) => quoted.filter((z) => attr(z) === attr(w)).length === 1);
      break;
    case 7:
    case 14: {
      const task = stem.split("ਵਿੱਚੋਂ")[1]!;
      valid = [["ਕੋਈ ਨਹੀਂ", "ਇੱਕ", "ਦੋ", "ਤਿੰਨ"][quoted.filter((w) => task.includes(attr(w))).length]!];
      break;
    }
    case 8:
      valid = [root(quoted[0]!).word];
      break;
    case 9:
    case 11:
      valid = [word(quoted[0]!).origin];
      break;
    case 10:
      valid = [quoted.map((v) => root(v.split(" — ")[0]!).word).join(" / ")];
      break;
    default: {
      const [a, b] = stem
        .split("\n")
        .slice(0, 2)
        .map((line) => {
          const [w, v] = Array.from(line.matchAll(/‘([^’]+)’/gu), (m) => m[1]!);
          if (family === 21) return root(w!).word === v;
          return line.includes(word(w!).kind) || line.includes(word(w!).origin);
        });
      valid = [a ? (b ? "ਦੋਵੇਂ ਸਹੀ" : "ਕੇਵਲ ਪਹਿਲਾ ਸਹੀ") : b ? "ਕੇਵਲ ਦੂਜਾ ਸਹੀ" : "ਦੋਵੇਂ ਗ਼ਲਤ"];
    }
  }
  assert.deepEqual(valid, [answer], stem);
}

assert.equal(new Set([...inherited, ...morePairs].map((f) => f.origin)).size, 112);
assert.equal(new Set([...inherited, ...morePairs].map((f) => f.word)).size, 112);
for (const pair of morePairs) {
  assert.equal(word(pair.word).kind, "ਤਦਭਵ");
  assert(pair.ref.includes("#Punjabi") || pair.ref.includes(".pdf"));
}
const direct = new Set(
  questions.filter((q) => q.metadata.familyId === "F23").map((q) => q.metadata.authorityIds[0]),
);
assert.equal(direct.size, 640);
for (const f of facts.slice(166)) assert(direct.has(f.id));
