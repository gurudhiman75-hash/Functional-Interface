import { explanationLines } from "./explain";
import { BOX_LETTERS, CITIES, COLOURS, LANGS, PERSON_NAMES, Rng, SPORTS, SUBJECTS, type AttributeDef, type Difficulty, type Frame, type L3, type Lang } from "./model";
import { boxFrame, dayFrame, daySlotFrame, flatFrame, floorFrame, monthDateFrame, monthFrame, yearFrame } from "./frames";
import { generatePuzzle, type Puzzle } from "./puzzle";
import { buildQuerySet, type Query, type QueryKind } from "./queries";
import { L3of, clueSentence, cluesHeading, setupText } from "./text";

// One arrangement (a caselet) with four questions on it, written in
// English, Hindi and Punjabi. Used by the floor puzzle chapter (FLR) and the
// arrangement families of the logic puzzle chapter (LP).

export type LayoutKey =
  | "FLOOR" // one person per floor
  | "FLOOR_ATTR" // one person per floor, one attribute each
  | "FLOOR_TWO_ATTR" // one person per floor, two attributes each
  | "FLOOR_VACANT" // more floors than persons
  | "FLOOR_SHARED" // one floor has two persons
  | "FLAT_TWO" // two flats on each floor
  | "FLAT_THREE" // three flats on each floor
  | "FLAT_SHARED" // two flats on each floor, one flat has two persons
  | "BOX" // boxes stacked
  | "BOX_COLOUR" // boxes stacked, each of a colour
  | "DAY" // meetings on days of a week
  | "DAY_ATTR"
  | "DAY_CITY" // meetings on days, each person goes to a different city
  | "DAY_SLOT" // morning and evening meetings
  | "MONTH" // birthdays in months
  | "MONTH_DATE" // birthdays on two dates of each month
  | "YEAR"; // years of birth and ages

export interface LayoutSpec {
  frame: (rng: Rng, d: Difficulty) => Frame;
  attrs: (rng: Rng, d: Difficulty) => AttributeDef[];
  names: "PERSONS" | "BOXES";
  queries: readonly QueryKind[];
  /** fewest conditions a caselet may print (default: half the persons, plus one, at least four) */
  minClues?: number;
}

const PERSON_ATTRS = [COLOURS, CITIES, SUBJECTS, SPORTS];
const oneAttr = (rng: Rng) => [rng.pick(PERSON_ATTRS)];
const twoAttrs = (rng: Rng) => rng.shuffle(PERSON_ATTRS).slice(0, 2);
const none = () => [];
const bySize = (d: Difficulty, easy: number, medium: number, hard: number) => (d === "Easy" ? easy : d === "Medium" ? medium : hard);

export const LAYOUTS: Record<LayoutKey, LayoutSpec> = {
  FLOOR: { frame: (_r, d) => floorFrame(bySize(d, 6, 7, 8)), attrs: none, names: "PERSONS", queries: ["WHO_AT", "BETWEEN_COUNT", "ODD_PAIR", "NEIGHBOR", "POS_OF"] },
  FLOOR_ATTR: { frame: (_r, d) => floorFrame(bySize(d, 6, 7, 8)), attrs: oneAttr, names: "PERSONS", queries: ["WHO_AT", "ATTR_OF", "COMBINATION", "BETWEEN_COUNT", "TRUE_STATEMENT"] },
  FLOOR_TWO_ATTR: { frame: (_r, d) => floorFrame(bySize(d, 5, 6, 7)), attrs: twoAttrs, names: "PERSONS", queries: ["COMBINATION", "ATTR_OF", "WHO_ATTR", "ODD_PAIR", "TRUE_STATEMENT"] },
  FLOOR_VACANT: { frame: (_r, d) => floorFrame(bySize(d, 7, 8, 9), bySize(d, 5, 6, 6)), attrs: none, names: "PERSONS", queries: ["VACANT_FLOOR", "WHO_AT", "BETWEEN_COUNT", "POS_OF", "TRUE_STATEMENT"] },
  FLOOR_SHARED: { frame: (_r, d) => floorFrame(bySize(d, 5, 6, 7), bySize(d, 6, 7, 8), 2), attrs: none, names: "PERSONS", queries: ["SHARED_PAIR", "POS_OF", "WHO_AT", "BETWEEN_COUNT", "TRUE_STATEMENT"] },
  FLAT_TWO: { frame: (_r, d) => flatFrame(bySize(d, 3, 4, 4), 2), attrs: (r, d) => (d === "Easy" ? [] : oneAttr(r)), names: "PERSONS", queries: ["POS_OF", "NEIGHBOR", "WHO_AT", "COMBINATION", "ATTR_OF"] },
  FLAT_SHARED: { frame: (_r, d) => flatFrame(bySize(d, 3, 3, 4), 2, bySize(d, 7, 7, 9), 2), attrs: none, names: "PERSONS", queries: ["SHARED_PAIR", "POS_OF", "WHO_AT", "TRUE_STATEMENT", "COMBINATION"] },
  FLAT_THREE: { frame: (_r, d) => flatFrame(3, 3, bySize(d, 9, 9, 9)), attrs: none, names: "PERSONS", queries: ["POS_OF", "NEIGHBOR", "WHO_AT", "TRUE_STATEMENT"] },
  BOX: { frame: (_r, d) => boxFrame(bySize(d, 6, 7, 8)), attrs: none, names: "BOXES", queries: ["WHO_AT", "BETWEEN_COUNT", "NEIGHBOR", "ODD_PAIR", "POS_OF"] },
  BOX_COLOUR: { frame: (_r, d) => boxFrame(bySize(d, 6, 7, 7)), attrs: () => [COLOURS], names: "BOXES", queries: ["POS_OF", "ATTR_OF", "WHO_ATTR", "BETWEEN_COUNT", "COMBINATION"] },
  DAY: { frame: (_r, d) => dayFrame(bySize(d, 6, 7, 7)), attrs: none, names: "PERSONS", queries: ["POS_OF", "WHO_AT", "BETWEEN_COUNT", "ODD_PAIR", "NEIGHBOR"] },
  DAY_ATTR: { frame: (_r, d) => dayFrame(bySize(d, 5, 6, 7)), attrs: oneAttr, names: "PERSONS", queries: ["POS_OF", "ATTR_OF", "WHO_ATTR", "COMBINATION", "BETWEEN_COUNT"] },
  DAY_CITY: { frame: (_r, d) => dayFrame(bySize(d, 5, 6, 7)), attrs: () => [CITIES], names: "PERSONS", queries: ["POS_OF", "ATTR_OF", "WHO_AT", "COMBINATION", "WHO_ATTR"] },
  DAY_SLOT: { frame: (_r, d) => daySlotFrame(bySize(d, 3, 4, 4)), attrs: none, names: "PERSONS", queries: ["POS_OF", "WHO_AT", "NEIGHBOR", "BETWEEN_COUNT", "TRUE_STATEMENT"] },
  MONTH: { frame: (r, d) => monthFrame(r, bySize(d, 6, 7, 7)), attrs: none, names: "PERSONS", queries: ["POS_OF", "WHO_AT", "BETWEEN_COUNT", "ODD_PAIR", "NEIGHBOR"] },
  MONTH_DATE: { frame: (r, d) => monthDateFrame(r, bySize(d, 3, 4, 4)), attrs: none, names: "PERSONS", queries: ["POS_OF", "WHO_AT", "COMBINATION", "BETWEEN_COUNT", "NEIGHBOR"] },
  YEAR: { frame: (r, d) => yearFrame(r, bySize(d, 5, 6, 7)), attrs: none, names: "PERSONS", queries: ["AGE", "RANK", "POS_OF", "BETWEEN_COUNT", "WHO_AT"], minClues: 4 },
};

const BOX_NAMES: readonly L3[] = BOX_LETTERS.map((s) => ({ en: s, hi: s, pa: s }));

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

export interface Caselet {
  readonly layout: LayoutKey;
  readonly difficulty: Difficulty;
  readonly seed: string;
  readonly puzzle: Puzzle;
  readonly setup: L3;
  readonly conditions: readonly L3[];
  readonly solution: L3;
  readonly questions: readonly CaseletQuestion[];
}

const each = (f: (lang: Lang) => string): L3 => ({ en: f("en"), hi: f("hi"), pa: f("pa") });

export function generateCaselet(layout: LayoutKey, difficulty: Difficulty, seed: string, options: { queries?: readonly QueryKind[]; count?: number } = {}): Caselet {
  const spec = LAYOUTS[layout];
  const rng = new Rng(`${seed}:${layout}:${difficulty}:frame`);
  const frame = spec.frame(rng, difficulty);
  const attrDefs = spec.attrs(rng, difficulty);
  const names = spec.names === "BOXES" ? BOX_NAMES : PERSON_NAMES;
  const puzzle = generatePuzzle({ frame, names, attrDefs, difficulty, minClues: spec.minClues ?? Math.max(4, Math.ceil(frame.persons / 2) + 1) }, `${seed}:${layout}`);
  const setup = each((lang) => setupText(puzzle, lang));
  const conditions = puzzle.clues.map((c) => each((lang) => clueSentence(puzzle, c, lang)));
  const solution = each((lang) => explanationLines(puzzle, lang).join("\n"));
  const queries: Query[] = buildQuerySet(puzzle, options.queries ?? spec.queries, seed, options.count ?? 4);
  const head = each((lang) => `${setup[lang]}\n\n${cluesHeading(lang)}\n${conditions.map((c) => `- ${c[lang]}`).join("\n")}`);
  const questions = queries.map((q): CaseletQuestion => ({
    kind: q.kind,
    text: each((lang) => `${head[lang]}\n\n${q.stem[lang]}`),
    question: q.stem,
    options: q.options,
    correctIndex: q.correctIndex,
    answerLine: q.answer,
    explanation: each((lang) => `${solution[lang]}\n\n${L3of(lang, "Answer: ", "उत्तर: ", "ਉੱਤਰ: ")}${q.answer[lang]}`),
  }));
  return { layout, difficulty, seed, puzzle, setup, conditions, solution, questions };
}

export { LANGS };
export type { Query, QueryKind };
