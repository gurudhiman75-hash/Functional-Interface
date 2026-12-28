import assert from "node:assert/strict";
import type { PunjabiDifficulty, PunjabiGeneratedQuestion } from "../../../core/types";

interface Family {
  familyId: string; subtype: string; semanticCapacity: number;
  targetDifficulties: readonly PunjabiDifficulty[];
  generate(seed: number, difficulty: PunjabiDifficulty): PunjabiGeneratedQuestion;
}
/** Generates every ordinal of every family and applies the shared PUN-001 rules. */
export function checkEveryQuestion(cp: string, families: readonly Family[]): PunjabiGeneratedQuestion[] {
  const all: PunjabiGeneratedQuestion[] = [], seen = new Set<string>(), levels = new Set<string>();
  for (const family of families) for (const difficulty of family.targetDifficulties) {
    levels.add(difficulty);
    for (let seed = 1; seed <= family.semanticCapacity; seed++) {
      const q = family.generate(seed, difficulty);
      assert.deepEqual(q, family.generate(seed, difficulty), `${q.id}: not deterministic`);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4, `${q.id}: duplicate options`);
      assert(q.correctIndex >= 0 && q.correctIndex < 4);
      assert.equal(q.metadata.cpId, `PUN-001-${cp}`);
      assert.equal(q.metadata.lifecycle, "REVIEW_ONLY");
      const text = [q.stem, q.explanation, ...q.options].join("\n");
      assert.equal(text, text.normalize("NFC"));
      assert(!/[A-Za-z]|undefined/.test(text), `${q.id}: English text`);
      assert(!seen.has(q.metadata.fingerprint), `${q.id}: repeated question`);
      seen.add(q.metadata.fingerprint);
      all.push(q);
    }
  }
  assert.deepEqual([...levels].sort(), ["Easy", "Hard", "Medium"], `${cp}: every difficulty needs a family`);
  return all;
}
