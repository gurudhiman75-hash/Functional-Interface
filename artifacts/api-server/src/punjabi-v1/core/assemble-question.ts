import { related } from "./related";
import { createRng } from "./deterministic-rng";
import { semanticHash } from "./semantic-hash";
import type { PunjabiDifficulty, PunjabiGeneratedQuestion } from "./types";

export interface QuestionDraft {
  seed: number;
  difficulty: PunjabiDifficulty;
  familyId: string;
  subtype: string;
  stem: string;
  correctAnswer: string;
  distractors: readonly string[];
  explanation: string;
  authorityIds: readonly string[];
}

const norm = (value: string) => value.normalize("NFC").trim();

/** Zero-based position of a one-based seed inside a family's capacity. */
export function ordinal(seed: number, capacity: number): number {
  const n = Math.trunc(seed) - 1;
  return ((n % capacity) + capacity) % capacity;
}

export function requireDifficulty(
  actual: PunjabiDifficulty,
  allowed: PunjabiDifficulty,
  label: string,
) {
  if (actual !== allowed) throw new Error(`${label} does not support ${actual}`);
}

/** Pick three distractors, shuffle and fingerprint. Same seed, same question. */
export function assembleQuestion(cp: string, revision: string, draft: QuestionDraft): PunjabiGeneratedQuestion {
  const rng = createRng(`${cp}:${draft.familyId}:${draft.seed}`);
  const correct = norm(draft.correctAnswer);
  const pool = [...new Set(draft.distractors.map(norm))].filter((x) => x && x !== correct);
  if (pool.length < 3) throw new Error(`${cp} ${draft.familyId}: fewer than three distractors`);
  const selected = related(correct, draft.stem, rng.shuffle(pool));
  const options = rng.shuffle([correct, ...selected]);
  const stem = norm(draft.stem);
  const parts = [draft.familyId, draft.subtype, draft.difficulty, stem, correct,
    [...selected].sort().join("|"), draft.authorityIds.join(",")];
  const fingerprint = `${cp}-${semanticHash(parts)}${semanticHash(["SECONDARY", ...parts].reverse())}`;
  return {
    id: `PUN-001-${cp}-${draft.familyId}-${fingerprint}`,
    stem,
    options,
    correctIndex: options.indexOf(correct),
    explanation: norm(draft.explanation),
    difficulty: draft.difficulty,
    metadata: {
      engine: "punjabi-v1",
      packageId: "PUN-001",
      cpId: `PUN-001-${cp}`,
      familyId: draft.familyId,
      subtype: draft.subtype,
      difficulty: draft.difficulty,
      language: "pa-Guru",
      seed: draft.seed,
      authorityIds: draft.authorityIds,
      generatorRevision: revision,
      fingerprint,
      lifecycle: "REVIEW_ONLY",
    },
  };
}
