import { related } from "../../../../core/related";
import type { PunjabiQuestionFamilyDefinition } from "../../../../core/types";
import { semanticHash } from "../../../../core/semantic-hash";
import { createRng } from "../../../../core/deterministic-rng";
import { facts } from "./authorities";
import { exercises } from "./practice";

const cpId = "PUN-001-CP020";
export const CP020_AUTHORITY_COUNT = facts.length;
export const CP020_FAMILIES = exercises.map(({ rows, name, difficulty }, index) => {
  const familyId = "F" + String(index + 1).padStart(2, "0");
  const subtype =
    ["WORD_ORIGIN_RECOGNITION", "WORD_ORIGIN_APPLICATION", "WORD_ORIGIN_PAIRED"][index] ??
    "WORD_ORIGIN_" + familyId;
  const initial = index < 22 ? (index === 3 ? 8 : 32) : rows.length;
  const positions = [
    ...createRng(cpId + familyId).shuffle(rows.slice(0, initial).map((_, i) => i % 4)),
    ...createRng(cpId + familyId + "-extra").shuffle(rows.slice(initial).map((_, i) => i % 4)),
  ];
  const family: PunjabiQuestionFamilyDefinition = {
    familyId,
    name,
    subtype,
    targetDifficulties: [difficulty],
    generate(seed, requested) {
      if (requested !== difficulty || !Number.isSafeInteger(seed) || seed < 1)
        throw Error("Unsupported CP020 request");
      const i = (seed - 1) % rows.length;
      const { stem, choices, explanation, sources } = rows[i]!;
      const correctIndex = positions[i]!;
      const options = createRng(cpId + familyId + i).shuffle(related(choices[0]!, stem, choices.slice(1)));
      options.splice(correctIndex, 0, choices[0]!);
      const fingerprint = semanticHash([cpId, familyId, stem, choices[0]!]);
      return {
        id: cpId + "-" + familyId + "-" + fingerprint,
        stem,
        options,
        correctIndex,
        explanation,
        difficulty,
        metadata: {
          engine: "punjabi-v1",
          packageId: "PUN-001",
          cpId,
          familyId,
          subtype,
          difficulty,
          language: "pa-Guru",
          seed,
          authorityIds: sources.map((x) => x.id),
          generatorRevision: "2.2.1-origin",
          fingerprint,
          lifecycle: "REVIEW_ONLY",
        },
      };
    },
  };
  return { ...family, semanticCapacity: rows.length };
});
export const CP020_CAPACITY = CP020_FAMILIES.reduce((n, f) => n + f.semanticCapacity, 0);
