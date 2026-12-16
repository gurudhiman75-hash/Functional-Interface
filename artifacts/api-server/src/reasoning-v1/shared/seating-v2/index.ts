/**
 * Seating arrangement v2: exam-style linked caselets.
 *
 * One arrangement (setup + conditions) carries three to five questions, the way SSC and banking papers
 * print seating puzzles. Every caselet is solved by the planner in at most three open cases, checked for a
 * single solution, and explained step by step with case tables in English, Hindi and Punjabi.
 */
import type { ClueType } from "./clues";
import { explanationLines, readAnswer } from "./explain";
import { COLOURS, CITIES, PROFESSIONS, Rng, SPORTS, SUBJECTS, geometry, type AttributeDef, type Difficulty, type FacingMode, type GeoKind, type L3, type Lang } from "./model";
import { generatePuzzle, type Puzzle, type SeatConfig } from "./puzzle";
import { ALL_QUERY_KINDS, buildQuerySet, type Query, type QueryKind } from "./queries";
import { clueSentence, cluesHeading, setupText } from "./text";

export type LayoutId =
  | "ROW_N"
  | "ROW_S"
  | "ROW_MIXED"
  | "CIRCLE_IN"
  | "CIRCLE_OUT"
  | "CIRCLE_MIXED"
  | "PAR_FIXED"
  | "PAR_FACE"
  | "PAR_OPP_CHAIN"
  | "PAR_MIXED"
  | "SQ8_ROLE"
  | "SQ_SIDES_IN"
  | "SQ_SIDES_MIXED"
  | "SQ8_IN"
  | "SQ8_MIXED"
  | "RECT6_IN"
  | "SQ12_IN"
  | "RECT8_IN"
  | "RECT8_ROLE"
  | "HEX_IN"
  | "HEX_MIXED"
  | "RINGS_FIXED"
  | "RINGS"
  | "RINGS_MIXED"
  | "ROW_ATTR"
  | "CIRCLE_ATTR"
  | "PAR_VACANT"
  | "ROW_VACANT"
  | "ROW_EITHER"
  | "ROW_NEGATIVE"
  | "CIRCLE_NEGATIVE"
  | "ROW_GENDER"
  | "CIRCLE_GENDER"
  | "ROW_COUPLES"
  | "CIRCLE_COUPLES"
  | "ROW_TWO_ATTR"
  | "CIRCLE_TWO_ATTR";

export interface LayoutSpec {
  readonly kind: GeoKind;
  readonly mode: FacingMode;
  /** seats in the row / circle, or per row (parallel rows) / per circle (concentric circles) */
  readonly size: (d: Difficulty, rng: Rng) => number;
  /** persons seated; fewer than the seats leaves vacant seats */
  readonly persons?: (d: Difficulty, seats: number) => number;
  /** attribute families attached to the persons */
  readonly attrs?: (d: Difficulty) => number;
  readonly gender?: SeatConfig["gender"];
  readonly fixedLines?: boolean;
  readonly mustUse?: readonly ClueType[];
  readonly profile?: SeatConfig["profile"];
  /** question forms this layout is best at; the rest of the passage is filled from all forms */
  readonly queries: readonly QueryKind[];
}

const by = (e: number, m: number, h: number) => (d: Difficulty) => (d === "Easy" ? e : d === "Medium" ? m : h);
const fixed = (n: number) => () => n;
const rowSize = (d: Difficulty, rng: Rng) => (d === "Easy" ? rng.pick([5, 6]) : d === "Medium" ? rng.pick([7, 8]) : rng.pick([8, 9]));
const circleSize = (d: Difficulty, rng: Rng) => (d === "Easy" ? 6 : d === "Medium" ? 8 : rng.pick([8, 10]));
const parSize = (d: Difficulty) => (d === "Easy" ? 4 : d === "Medium" ? 5 : 6);

const ROW_Q: QueryKind[] = ["WHO_REL", "ENDS", "BETWEEN_COUNT", "REL_OF", "NEIGHBOURS", "COUNT_SIDE", "CHAIN"];
const CIRCLE_Q: QueryKind[] = ["WHO_REL", "OPPOSITE", "BETWEEN_COUNT", "NEIGHBOURS", "CHAIN", "REL_OF", "ODD_ONE"];

export const LAYOUTS: Record<LayoutId, LayoutSpec> = {
  ROW_N: { kind: "ROW", mode: "NORTH", size: rowSize, queries: ROW_Q },
  ROW_S: { kind: "ROW", mode: "SOUTH", size: rowSize, queries: ROW_Q },
  ROW_MIXED: { kind: "ROW", mode: "ROW_MIXED", size: (d, rng) => (d === "Easy" ? 6 : rng.pick([7, 8])), queries: ["WHO_FACES", "SAME_FACE", "WHO_REL", "CHAIN", "ENDS", "NEIGHBOURS"] },
  CIRCLE_IN: { kind: "CIRCLE", mode: "IN", size: circleSize, queries: CIRCLE_Q },
  CIRCLE_OUT: { kind: "CIRCLE", mode: "OUT", size: circleSize, queries: CIRCLE_Q },
  CIRCLE_MIXED: { kind: "CIRCLE", mode: "RING_MIXED", size: (d) => (d === "Easy" ? 6 : 8), queries: ["WHO_FACES", "SAME_FACE", "WHO_REL", "CHAIN", "OPPOSITE", "NEIGHBOURS"] },
  PAR_FIXED: { kind: "PARALLEL", mode: "FACE_TO_FACE", size: parSize, fixedLines: true, queries: ["OPPOSITE", "WHO_REL", "ENDS", "DIAGONAL", "NEIGHBOURS"] },
  PAR_FACE: { kind: "PARALLEL", mode: "FACE_TO_FACE", size: parSize, queries: ["OPPOSITE", "LINE_Q", "WHO_REL", "DIAGONAL", "ENDS"] },
  PAR_OPP_CHAIN: { kind: "PARALLEL", mode: "FACE_TO_FACE", size: parSize, profile: { OPP: 9, AOPP: 4 }, mustUse: ["OPP"], queries: ["CHAIN", "OPPOSITE", "WHO_REL", "DIAGONAL"] },
  PAR_MIXED: { kind: "PARALLEL", mode: "PAR_MIXED", size: by(4, 5, 5), queries: ["WHO_FACES", "SAME_FACE", "OPPOSITE", "WHO_REL", "LINE_Q"] },
  SQ8_ROLE: { kind: "SQUARE8", mode: "ROLE", size: fixed(8), queries: ["ROLE_Q", "WHO_REL", "OPPOSITE", "CHAIN", "NEIGHBOURS"] },
  SQ_SIDES_IN: { kind: "SQUARE_SIDES", mode: "IN", size: fixed(8), queries: ["WHO_REL", "OPPOSITE", "NEIGHBOURS", "CHAIN", "BETWEEN_COUNT"] },
  SQ_SIDES_MIXED: { kind: "SQUARE_SIDES", mode: "RING_MIXED", size: fixed(8), queries: ["WHO_FACES", "SAME_FACE", "WHO_REL", "OPPOSITE"] },
  SQ8_IN: { kind: "SQUARE8", mode: "IN", size: fixed(8), queries: ["ROLE_Q", "WHO_REL", "OPPOSITE", "NEIGHBOURS", "CHAIN"] },
  SQ8_MIXED: { kind: "SQUARE8", mode: "RING_MIXED", size: fixed(8), queries: ["WHO_FACES", "ROLE_Q", "SAME_FACE", "WHO_REL", "OPPOSITE"] },
  RECT6_IN: { kind: "RECT6", mode: "IN", size: fixed(6), queries: ["ROLE_Q", "OPPOSITE", "WHO_REL", "NEIGHBOURS"] },
  SQ12_IN: { kind: "SQUARE12", mode: "IN", size: fixed(12), queries: ["ROLE_Q", "WHO_REL", "OPPOSITE", "BETWEEN_COUNT", "CHAIN"] },
  RECT8_IN: { kind: "RECT8", mode: "IN", size: fixed(8), queries: ["ROLE_Q", "OPPOSITE", "WHO_REL", "NEIGHBOURS", "CHAIN"] },
  RECT8_ROLE: { kind: "RECT8", mode: "ROLE", size: fixed(8), queries: ["ROLE_Q", "WHO_REL", "OPPOSITE", "CHAIN"] },
  HEX_IN: { kind: "HEX", mode: "IN", size: fixed(6), queries: ["OPPOSITE", "WHO_REL", "NEIGHBOURS", "BETWEEN_COUNT"] },
  HEX_MIXED: { kind: "HEX", mode: "RING_MIXED", size: fixed(6), queries: ["WHO_FACES", "SAME_FACE", "WHO_REL", "OPPOSITE"] },
  RINGS_FIXED: { kind: "RINGS", mode: "RINGS", size: by(3, 4, 4), fixedLines: true, queries: ["OPPOSITE", "WHO_REL", "NEIGHBOURS", "CHAIN"] },
  RINGS: { kind: "RINGS", mode: "RINGS", size: by(3, 4, 4), queries: ["LINE_Q", "OPPOSITE", "WHO_REL", "NEIGHBOURS"] },
  RINGS_MIXED: { kind: "RINGS", mode: "RINGS_MIXED", size: by(3, 4, 4), queries: ["WHO_FACES", "SAME_FACE", "LINE_Q", "OPPOSITE", "WHO_REL"] },
  ROW_ATTR: { kind: "ROW", mode: "NORTH", size: (d) => (d === "Easy" ? 5 : d === "Medium" ? 6 : 7), attrs: fixed(1), queries: ["ATTR_REL", "WHO_REL_ATTR", "COMBINATION", "WHO_ATTR", "ENDS"] },
  CIRCLE_ATTR: { kind: "CIRCLE", mode: "IN", size: (d) => (d === "Easy" ? 6 : 8), attrs: fixed(1), queries: ["ATTR_REL", "WHO_REL_ATTR", "COMBINATION", "OPPOSITE", "WHO_ATTR"] },
  PAR_VACANT: { kind: "PARALLEL", mode: "FACE_TO_FACE", size: by(4, 5, 5), persons: (_, seats) => seats - 1, queries: ["OPPOSITE", "WHO_REL", "VACANT_BETWEEN", "LINE_Q"] },
  ROW_VACANT: { kind: "ROW", mode: "NORTH", size: by(7, 9, 10), persons: (d, seats) => seats - (d === "Easy" ? 1 : 2), queries: ["VACANT_BETWEEN", "WHO_REL", "BETWEEN_COUNT", "ENDS"] },
  ROW_EITHER: { kind: "ROW", mode: "NORTH", size: rowSize, mustUse: ["EITHER_END"], profile: { EITHER_END: 5 }, queries: ["ENDS", "WHO_REL", "BETWEEN_COUNT", "REL_OF"] },
  ROW_NEGATIVE: { kind: "ROW", mode: "NORTH", size: (d) => (d === "Easy" ? 6 : 7), mustUse: ["NOT_NBR", "NEITHER_END"], profile: { NOT_NBR: 5, NEITHER_END: 4, NOT_END: 3 }, queries: ["TRUE_STATEMENT", "FALSE_STATEMENT", "WHO_REL", "ENDS"] },
  CIRCLE_NEGATIVE: { kind: "CIRCLE", mode: "IN", size: fixed(8), mustUse: ["NOT_NBR"], profile: { NOT_NBR: 5, NOT_OPP: 4 }, queries: ["TRUE_STATEMENT", "FALSE_STATEMENT", "OPPOSITE", "WHO_REL"] },
  ROW_GENDER: { kind: "ROW", mode: "NORTH", size: (d) => (d === "Easy" ? 6 : 8), gender: "ALTERNATE", queries: ["GENDER_BETWEEN", "WHO_REL", "ENDS", "NEIGHBOURS"] },
  CIRCLE_GENDER: { kind: "CIRCLE", mode: "IN", size: fixed(8), gender: "ALTERNATE", queries: ["GENDER_BETWEEN", "WHO_REL", "OPPOSITE", "NEIGHBOURS"] },
  ROW_COUPLES: { kind: "ROW", mode: "NORTH", size: (d) => (d === "Easy" ? 6 : 8), gender: "COUPLES", queries: ["NEIGHBOURS", "WHO_REL", "ENDS", "BETWEEN_COUNT"] },
  CIRCLE_COUPLES: { kind: "CIRCLE", mode: "IN", size: fixed(8), gender: "COUPLES", queries: ["NEIGHBOURS", "OPPOSITE", "WHO_REL", "CHAIN"] },
  ROW_TWO_ATTR: { kind: "ROW", mode: "NORTH", size: (d) => (d === "Easy" ? 5 : 6), attrs: fixed(2), queries: ["COMBINATION", "ATTR_REL", "WHO_REL_ATTR", "ATTR_OF", "WHO_ATTR"] },
  CIRCLE_TWO_ATTR: { kind: "CIRCLE", mode: "IN", size: (d) => (d === "Easy" ? 6 : 8), attrs: by(1, 2, 2), queries: ["COMBINATION", "ATTR_REL", "WHO_REL_ATTR", "OPPOSITE", "WHO_ATTR"] },
};

const ATTR_CHOICES: readonly AttributeDef[] = [COLOURS, CITIES, SUBJECTS, SPORTS, PROFESSIONS];

/** SSC papers print four options, banking papers five. */
export type ExamProfile = "SSC" | "BANKING";

export function examProfileOf(text: string | undefined | null, difficulty: Difficulty): ExamProfile {
  const t = (text ?? "").toLowerCase();
  if (/bank|ibps|sbi|rbi|\bpo\b|clerk|2x5|3x5|4x5|five/.test(t)) return "BANKING";
  if (/ssc|cgl|chsl|cpo|mts|railway|rrb|ntpc|punjab|psssb|ppsc|police|2x4|four/.test(t)) return "SSC";
  return difficulty === "Hard" ? "BANKING" : "SSC";
}

export const optionCountFor = (p: ExamProfile) => (p === "BANKING" ? 5 : 4);

export interface CaseletQuestion {
  readonly kind: QueryKind;
  /** full printed question: arrangement, conditions and the question */
  readonly text: L3;
  readonly question: L3;
  readonly options: readonly L3[];
  readonly correctIndex: number;
  /** worked solution followed by the reason for this answer */
  readonly explanation: L3;
  readonly answerLine: L3;
}

export interface SeatingCaselet {
  readonly layout: LayoutId;
  readonly difficulty: Difficulty;
  readonly seed: string;
  readonly puzzle: Puzzle;
  readonly setup: L3;
  readonly conditions: readonly L3[];
  readonly solution: L3;
  readonly questions: readonly CaseletQuestion[];
}

const each = (f: (lang: Lang) => string): L3 => ({ en: f("en"), hi: f("hi"), pa: f("pa") });
const answerWord = (lang: Lang) => (lang === "en" ? "Answer: " : lang === "hi" ? "उत्तर: " : "ਉੱਤਰ: ");

export function layoutConfig(layout: LayoutId, difficulty: Difficulty, seed: string): SeatConfig {
  const spec = LAYOUTS[layout];
  const rng = new Rng(`${seed}:${layout}:${difficulty}:frame`);
  const size = spec.size(difficulty, rng);
  const geo = geometry(spec.kind, size);
  const persons = spec.persons ? spec.persons(difficulty, geo.seats) : geo.seats;
  const attrDefs = rng.shuffle(ATTR_CHOICES).slice(0, spec.attrs?.(difficulty) ?? 0);
  const strictDifficulty = ["ROW_N", "ROW_S", "ROW_MIXED", "CIRCLE_IN", "CIRCLE_OUT", "CIRCLE_MIXED"].includes(layout);
  return { geo, strictDifficulty, mode: spec.mode, persons, attrDefs, names: "NAMES", gender: spec.gender, difficulty, profile: spec.profile, mustUse: spec.mustUse, fixedLines: spec.fixedLines };
}

/** A few fresh seeds first; then the same layout without its must-use clue types, so a request never fails. */
function makePuzzle(layout: LayoutId, difficulty: Difficulty, seed: string): Puzzle {
  let last: unknown;
  for (let i = 0; i < 8; i += 1) {
    const s = i === 0 ? seed : `${seed}~${i}`;
    try {
      return generatePuzzle(layoutConfig(layout, difficulty, s), `${s}:${layout}`);
    } catch (e) {
      last = e;
    }
  }
  const cfg = layoutConfig(layout, difficulty, seed);
  if (cfg.mustUse) {
    try {
      return generatePuzzle({ ...cfg, mustUse: undefined }, `${seed}:${layout}:relaxed`);
    } catch (e) {
      last = e;
    }
  }
  throw last;
}

export interface CaseletOptions {
  /** question forms to lead with (the checkpoint's own forms) */
  readonly focus?: readonly QueryKind[];
  /** questions in the passage; 3 (Easy), 4 (Medium) or 5 (Hard) by default */
  readonly count?: number;
  readonly optionCount?: number;
}

export function generateSeatingCaselet(layout: LayoutId, difficulty: Difficulty, seed: string, options: CaseletOptions = {}): SeatingCaselet {
  // a passage made for a question type must ask it: some arrangements cannot (an even row has no
  // middle seat), so try the next arrangement from the same seed until one can
  for (let attempt = 0; ; attempt += 1) {
    const c = buildCaselet(layout, difficulty, seed, attempt === 0 ? seed : `${seed}#${attempt}`, options);
    if (!options.focus?.length || attempt >= 24 || c.questions.some((q) => options.focus!.includes(q.kind))) return c;
  }
}

function buildCaselet(layout: LayoutId, difficulty: Difficulty, seed: string, puzzleSeed: string, options: CaseletOptions): SeatingCaselet {
  const spec = LAYOUTS[layout];
  const puzzle = makePuzzle(layout, difficulty, puzzleSeed);
  const setup = each((lang) => setupText(puzzle, lang));
  const conditions = puzzle.clues.map((c) => each((lang) => clueSentence(puzzle, c, lang)));
  const solution = each((lang) => explanationLines(puzzle, lang).join("\n"));
  const count = options.count ?? (difficulty === "Easy" ? 3 : difficulty === "Medium" ? 4 : 5);
  const optionCount = options.optionCount ?? optionCountFor(examProfileOf(undefined, difficulty));
  const rng = new Rng(`${puzzleSeed}:${layout}:queries`);
  const preferred = [...rng.shuffle([...(options.focus ?? [])]), ...rng.shuffle(spec.queries).filter((k) => !(options.focus ?? []).includes(k))];
  const fallback = rng.shuffle(ALL_QUERY_KINDS);
  const queries: Query[] = buildQuerySet(puzzle, preferred, puzzleSeed, count, optionCount, fallback);
  const head = each((lang) => `${setup[lang]}\n\n${cluesHeading(lang)}\n${conditions.map((c) => `- ${c[lang]}`).join("\n")}`);
  const questions = queries.map(
    (q): CaseletQuestion => ({
      kind: q.kind,
      text: each((lang) => `${head[lang]}\n\n${q.stem[lang]}`),
      question: q.stem,
      options: q.options,
      correctIndex: q.correctIndex,
      answerLine: q.options[q.correctIndex]!,
      explanation: each((lang) => `${solution[lang]}\n\n${readAnswer(puzzle, q, lang)}\n\n${answerWord(lang)}${q.options[q.correctIndex]![lang]}`),
    }),
  );
  return { layout, difficulty, seed, puzzle, setup, conditions, solution, questions };
}

export type { Query, QueryKind };
