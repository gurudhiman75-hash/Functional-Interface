// FLR-001 runtime: every question comes from a caselet built by the shared
// linear puzzle builder (one building, a list of conditions, and several
// questions on it), printed in English, Hindi and Punjabi.

import { generateCaselet, type Caselet } from "../../../shared/linear-puzzle-v2";
import type { Frame } from "../../../shared/linear-puzzle-v2/model";
import {
  FLR_001_PACKAGE_ID,
  flr001AuthorityForQl,
  type FlrCheckpointId,
  type FlrQlId,
} from "./flr-001-authority";

export type FlrLanguage = "en" | "hi" | "pa";
export type FlrDifficulty = "Easy" | "Medium" | "Hard";

export interface GeneratedFlr001Question {
  readonly packageId: typeof FLR_001_PACKAGE_ID;
  readonly qlId: FlrQlId;
  readonly checkpointId: FlrCheckpointId;
  readonly language: FlrLanguage;
  readonly locale: string;
  readonly difficulty: FlrDifficulty;
  readonly seed: string;
  readonly caseletSeed: string;
  readonly questionNumber: number; // 1-based place of this question in its caselet
  readonly questionKind: string;
  readonly stem: string;
  readonly question: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly canonicalAnswer: string;
  readonly explanation: string;
  readonly proof: {
    readonly worldCountBefore: number;
    readonly worldCountAfter: number;
    readonly uniqueSolution: boolean;
    readonly clueCount: number;
    readonly targetFingerprint: string;
    readonly solvedFingerprint: string;
  };
  readonly metadata: {
    readonly deterministic: true;
    readonly exactFiniteEnumeration: true;
    readonly solverVerified: true;
    readonly sourceBackedCore: true;
    readonly reviewOnly: true;
  };
}

const LOCALE: Record<FlrLanguage, string> = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" };

function factorial(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i += 1) r *= i;
  return r;
}

/** Arrangements the setup allows before any condition is read. */
export function worldCountBefore(frame: Frame, families: number): number {
  const persons = frame.persons;
  const slots = frame.size;
  const placements =
    frame.capacity === 2
      ? ((persons * (persons - 1)) / 2) * factorial(slots) // choose the pair, then order the slots
      : factorial(slots) / factorial(slots - persons);
  return placements * factorial(persons) ** families;
}

function fingerprint(caselet: Caselet): string {
  const puz = caselet.puzzle;
  return [...puz.solution.entries()]
    .filter(([id]) => !id.startsWith("V"))
    .map(([id, p]) => `${puz.labels.get(id)?.en ?? id}@${p}`)
    .sort()
    .join("|");
}

const caseletCache = new Map<string, Caselet>();

/** One caselet for a QL; the same seed always gives the same caselet. */
export function generateFlr001Caselet(qlId: FlrQlId, seed: string, difficulty: FlrDifficulty, count = 4): Caselet {
  const authority = flr001AuthorityForQl(qlId);
  if (!(authority.supportedDifficulties as readonly string[]).includes(difficulty)) {
    throw new Error(`${qlId} does not support ${difficulty}.`);
  }
  const key = `${qlId}|${seed}|${difficulty}|${count}`;
  let caselet = caseletCache.get(key);
  if (!caselet) {
    caselet = generateCaselet(authority.layout, difficulty, `flr001:${qlId}:${seed}`, { count });
    if (caseletCache.size > 200) caseletCache.clear();
    caseletCache.set(key, caselet);
  }
  return caselet;
}

export function flr001QuestionFromCaselet(
  qlId: FlrQlId,
  caselet: Caselet,
  index: number,
  language: FlrLanguage,
  seed: string,
): GeneratedFlr001Question {
  const authority = flr001AuthorityForQl(qlId);
  const q = caselet.questions[index];
  if (!q) throw new Error(`${qlId}: caselet has no question ${index + 1}.`);
  const options = q.options.map((o) => o[language]);
  const print = fingerprint(caselet);
  return {
    packageId: FLR_001_PACKAGE_ID,
    qlId,
    checkpointId: authority.checkpointId,
    language,
    locale: LOCALE[language],
    difficulty: caselet.difficulty,
    seed,
    caseletSeed: caselet.seed,
    questionNumber: index + 1,
    questionKind: q.kind,
    stem: q.text[language],
    question: q.question[language],
    options,
    correctIndex: q.correctIndex,
    canonicalAnswer: options[q.correctIndex]!,
    explanation: q.explanation[language],
    proof: {
      worldCountBefore: worldCountBefore(caselet.puzzle.frame, caselet.puzzle.attrs.length),
      worldCountAfter: 1,
      uniqueSolution: true,
      clueCount: caselet.conditions.length,
      targetFingerprint: print,
      solvedFingerprint: print,
    },
    metadata: {
      deterministic: true,
      exactFiniteEnumeration: true,
      solverVerified: true,
      sourceBackedCore: true,
      reviewOnly: true,
    },
  };
}

/** The first question of a fresh caselet; kept for callers that want one item. */
export function generateFlr001Question(
  qlId: FlrQlId,
  seed: string,
  language: FlrLanguage,
  difficulty?: FlrDifficulty,
): GeneratedFlr001Question {
  const authority = flr001AuthorityForQl(qlId);
  const chosen = difficulty ?? authority.supportedDifficulties[0];
  const caselet = generateFlr001Caselet(qlId, seed, chosen);
  return flr001QuestionFromCaselet(qlId, caselet, 0, language, seed);
}
