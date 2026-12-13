// Question forms for the exam-standard Syllogism generator (exam-v2).
//
// Every question is built from a seed: statements over everyday nouns,
// conclusions chosen to reach a target answer, and an explanation made from
// the shortest proof of each verdict. The structure is the same in every
// language; only the wording changes.
import {
  consistent,
  contradictory,
  derive,
  factsOf,
  sameFact,
  statusOf,
  type Fact,
  type Kind,
  type Stmt,
  type StmtKind,
} from "./syl-logic";
import { answerLine, conclusionLines, eitherLine, proofLines, type ProofContext } from "./syl-explain";
import { proofFor, proofSteps } from "./syl-logic";
import {
  CONCLUSIONS,
  NOUNS,
  ROMAN,
  STATEMENTS,
  concText,
  intro,
  missingIntro,
  noneOfThese,
  outcomeKey,
  outcomeLabel,
  reverseIntro,
  sentence,
  singleIntro,
  stop,
  t,
  type Conc,
  type Lang,
  type Noun,
  type Outcome,
} from "./syl-text";

export type Difficulty = "Easy" | "Medium" | "Hard";
export type Profile = "SSC" | "BANKING";
export type QlId = `SYL-QL-${string}`;
type FormKind = "COMBO2" | "COMBO3" | "SINGLE" | "REVERSE" | "MISSING";
/** What a conclusion slot may hold: a plain conclusion, a possibility, or either. */
type Slot = "plain" | "poss" | "any";

// ---------------------------------------------------------------------------
// Random stream

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function rng(seed: string) {
  let a = hash(seed) || 1;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  const int = (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1));
  const pick = <T,>(xs: readonly T[]): T => xs[Math.floor(next() * xs.length)]!;
  const shuffle = <T,>(xs: readonly T[]): T[] => {
    const out = [...xs];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [out[i], out[j]] = [out[j]!, out[i]!];
    }
    return out;
  };
  const weighted = <T,>(items: readonly (readonly [T, number])[]): T => {
    const total = items.reduce((s, [, w]) => s + w, 0);
    let r = next() * total;
    for (const [v, w] of items) {
      r -= w;
      if (r < 0) return v;
    }
    return items[items.length - 1]![0];
  };
  return { next, int, pick, shuffle, weighted };
}
type Rng = ReturnType<typeof rng>;

// ---------------------------------------------------------------------------
// Question language (QL) table

interface QlSpec {
  cp: string;
  title: string;
  form: FormKind;
  profile: Profile;
  slots: readonly Slot[];
  /** Statement forms one of which must appear (and how many such statements). */
  need?: readonly StmtKind[];
  needCount?: Partial<Record<Difficulty, number>>;
  /** Either-or answers: weight against each other answer (0 = never the answer). */
  eitherWeight: number;
  /** Every question prints an opposite pair (either-or checkpoint). */
  pairAlways?: boolean;
  allowSpecial?: boolean;
}

const C2 = ["plain", "plain"] as const;
const C3 = ["plain", "plain", "plain"] as const;

export const SYL_EXAM_QLS: Readonly<Record<string, QlSpec>> = {
  "SYL-QL-001": { cp: "SYL-CP-001", title: "Two conclusions from two statements", form: "COMBO2", profile: "SSC", slots: C2, eitherWeight: 0 },
  "SYL-QL-002": { cp: "SYL-CP-001", title: "Which conclusion follows", form: "SINGLE", profile: "SSC", slots: C2, eitherWeight: 0 },
  "SYL-QL-003": { cp: "SYL-CP-002", title: "Three statements, two conclusions", form: "COMBO2", profile: "SSC", slots: C2, eitherWeight: 0 },
  "SYL-QL-004": { cp: "SYL-CP-002", title: "Three conclusions", form: "COMBO3", profile: "SSC", slots: C3, eitherWeight: 0 },
  "SYL-QL-005": { cp: "SYL-CP-003", title: "Possibility conclusions", form: "COMBO2", profile: "BANKING", slots: ["poss", "poss"], eitherWeight: 0 },
  "SYL-QL-006": { cp: "SYL-CP-003", title: "Definite and possibility conclusions together", form: "COMBO2", profile: "BANKING", slots: ["plain", "poss"], eitherWeight: 0 },
  "SYL-QL-007": { cp: "SYL-CP-003", title: "Three conclusions with possibilities", form: "COMBO3", profile: "BANKING", slots: ["any", "poss", "any"], eitherWeight: 0 },
  "SYL-QL-008": { cp: "SYL-CP-004", title: "Either-or with two conclusions", form: "COMBO2", profile: "BANKING", slots: C2, eitherWeight: 3, pairAlways: true },
  "SYL-QL-009": { cp: "SYL-CP-004", title: "Either-or with three conclusions", form: "COMBO3", profile: "BANKING", slots: C3, eitherWeight: 3, pairAlways: true },
  "SYL-QL-010": { cp: "SYL-CP-005", title: "'Only' statements, two conclusions", form: "COMBO2", profile: "BANKING", slots: C2, need: ["ONLY"], eitherWeight: 1 },
  "SYL-QL-011": { cp: "SYL-CP-005", title: "'Only' statements with possibilities", form: "COMBO2", profile: "BANKING", slots: ["any", "poss"], need: ["ONLY"], eitherWeight: 0 },
  "SYL-QL-012": { cp: "SYL-CP-005", title: "'Only' statements, three conclusions", form: "COMBO3", profile: "BANKING", slots: ["plain", "any", "plain"], need: ["ONLY"], eitherWeight: 1 },
  "SYL-QL-013": { cp: "SYL-CP-006", title: "'Only a few' statements", form: "COMBO2", profile: "BANKING", slots: C2, need: ["FEW"], eitherWeight: 1 },
  "SYL-QL-014": { cp: "SYL-CP-006", title: "'Only a few' with possibilities", form: "COMBO2", profile: "BANKING", slots: ["poss", "any"], need: ["FEW"], eitherWeight: 0 },
  "SYL-QL-015": { cp: "SYL-CP-006", title: "'Not all' statements", form: "COMBO2", profile: "BANKING", slots: ["plain", "any"], need: ["NOTALL"], eitherWeight: 1 },
  "SYL-QL-016": { cp: "SYL-CP-007", title: "Mixed statement forms, two conclusions", form: "COMBO2", profile: "BANKING", slots: ["any", "any"], need: ["ONLY", "FEW", "NOTALL"], needCount: { Hard: 2 }, eitherWeight: 1 },
  "SYL-QL-017": { cp: "SYL-CP-007", title: "Mixed statement forms, three conclusions", form: "COMBO3", profile: "BANKING", slots: ["any", "any", "plain"], need: ["ONLY", "FEW", "NOTALL"], needCount: { Hard: 2 }, eitherWeight: 1 },
  "SYL-QL-018": { cp: "SYL-CP-007", title: "Which conclusion follows (mixed forms)", form: "SINGLE", profile: "BANKING", slots: C2, need: ["ONLY", "FEW", "NOTALL"], eitherWeight: 0 },
  "SYL-QL-019": { cp: "SYL-CP-008", title: "Reverse syllogism: pick the statements", form: "REVERSE", profile: "BANKING", slots: C2, eitherWeight: 0 },
  "SYL-QL-020": { cp: "SYL-CP-008", title: "Missing statement", form: "MISSING", profile: "BANKING", slots: C2, eitherWeight: 0 },
};

export const SYL_EXAM_QL_IDS = Object.keys(SYL_EXAM_QLS) as QlId[];
export const SYL_EXAM_CP_TITLES: Readonly<Record<string, string>> = {
  "SYL-CP-001": "Definite conclusions",
  "SYL-CP-002": "Three statements and three conclusions",
  "SYL-CP-003": "Possibility conclusions",
  "SYL-CP-004": "Either-or pairs",
  "SYL-CP-005": "'Only' statements",
  "SYL-CP-006": "'Only a few' and 'Not all' statements",
  "SYL-CP-007": "Mixed statement forms",
  "SYL-CP-008": "Reverse syllogism and missing statement",
};
export const SYL_EXAM_CP_IDS = Object.keys(SYL_EXAM_CP_TITLES);

// ---------------------------------------------------------------------------
// Statements

/** How many classes and statements each difficulty uses. */
function shape(ql: QlSpec, d: Difficulty, r: Rng): { terms: number; stmts: number } {
  const three = ql.form === "COMBO3";
  if (ql.form === "COMBO2" && ql.cp === "SYL-CP-002") return d === "Hard" ? { terms: 5, stmts: 4 } : { terms: 4, stmts: 3 };
  if (d === "Easy") return three ? { terms: 4, stmts: 3 } : { terms: 3, stmts: 2 };
  if (d === "Medium") return three || ql.form === "MISSING" || ql.form === "REVERSE" || ql.form === "SINGLE" ? { terms: 4, stmts: 3 } : r.next() < 0.5 ? { terms: 3, stmts: 2 } : { terms: 4, stmts: 3 };
  return r.next() < 0.5 && ql.form !== "MISSING" ? { terms: 5, stmts: 4 } : { terms: 4, stmts: 3 };
}

function kindWeights(d: Difficulty): (readonly [StmtKind, number])[] {
  if (d === "Easy") return [["A", 5], ["I", 4], ["E", 2]];
  if (d === "Medium") return [["A", 4], ["I", 4], ["E", 3], ["O", 1]];
  return [["A", 4], ["I", 3], ["E", 3], ["O", 1]];
}

function buildStatements(ql: QlSpec, d: Difficulty, size: { terms: number; stmts: number }, r: Rng): Stmt[] | undefined {
  // A path of classes, sometimes with one branch, as papers use.
  const edges: [number, number][] = [];
  for (let i = 1; i < size.terms; i++) {
    const parent = i >= 2 && r.next() < (d === "Hard" ? 0.3 : 0.15) ? r.int(0, i - 2) : i - 1;
    edges.push([parent, i]);
  }
  const weights = kindWeights(d);
  const stmts: Stmt[] = edges.map(([a, b]) => {
    const k = r.weighted(weights);
    return r.next() < 0.5 ? { k, x: a, y: b } : { k, x: b, y: a };
  });
  if (ql.need) {
    const count = Math.min(ql.needCount?.[d] ?? 1, stmts.length);
    const slots = r.shuffle(stmts.map((_, i) => i)).slice(0, count);
    for (const i of slots) stmts[i] = { ...stmts[i]!, k: r.pick(ql.need) };
  }
  if (!consistent(size.terms, stmts.flatMap(factsOf))) return undefined;
  return stmts;
}

// ---------------------------------------------------------------------------
// Conclusions

interface Candidate {
  c: Conc;
  follows: boolean;
  status: ReturnType<typeof statusOf>;
}

const PLAIN_KINDS: readonly Kind[] = ["A", "E", "I", "O"];
const POSS_KINDS: readonly Kind[] = ["A", "I", "O"];

function candidates(n: number, stmts: readonly Stmt[]): Candidate[] {
  const out: Candidate[] = [];
  const printed = stmts.filter((s) => s.k === "A" || s.k === "E" || s.k === "I" || s.k === "O") as Fact[];
  for (let x = 0; x < n; x++)
    for (let y = 0; y < n; y++) {
      if (x === y) continue;
      for (const k of PLAIN_KINDS) {
        const fact = { k, x, y };
        const status = statusOf(n, stmts, fact);
        // A conclusion that repeats a printed statement word for word is never asked.
        if (printed.some((p) => p.k === k && p.x === x && p.y === y)) continue;
        out.push({ c: { fact, poss: false }, follows: status === "FOLLOWS", status });
        // Possibility conclusions are only asked when the fact is open (follows) or impossible (does not).
        if (POSS_KINDS.includes(k) && status !== "FOLLOWS") out.push({ c: { fact, poss: true }, follows: status === "OPEN", status });
      }
    }
  return out;
}

const sameConc = (a: Conc, b: Conc) => a.poss === b.poss && sameFact(a.fact, b.fact);
const pairOf = (a: Fact, b: Fact) => (a.x === b.x && a.y === b.y) || (a.x === b.y && a.y === b.x);

/** The answer the printed conclusions give: those that follow, plus an either-or pair. */
export function outcomeOf(n: number, stmts: readonly Stmt[], concs: readonly Conc[]): Outcome {
  const follow: number[] = [];
  const open: number[] = [];
  concs.forEach((c, i) => {
    const s = statusOf(n, stmts, c.fact);
    if (c.poss ? s === "OPEN" : s === "FOLLOWS") follow.push(i);
    if (!c.poss && s === "OPEN") open.push(i);
  });
  for (let i = 0; i < open.length; i++)
    for (let j = i + 1; j < open.length; j++) {
      const a = concs[open[i]!]!;
      const b = concs[open[j]!]!;
      if (contradictory(a.fact, b.fact)) return { follow, either: [open[i]!, open[j]!] };
    }
  return { follow };
}

/** Printed proof length, and how many statements the proof uses. */
function proofInfo(n: number, stmts: readonly Stmt[], c: Candidate): { lines: number; uses: number } {
  if (c.status === "OPEN") return { lines: 1, uses: 0 };
  const list = derive(stmts);
  const terms = NOUNS.slice(0, n);
  const ctx: ProofContext = { stmts, terms, list, l: "en", glossed: new Set() };
  const target = proofFor(list, c.c.fact, c.status);
  const lines = proofLines(ctx, target);
  if (!lines) return { lines: 99, uses: 0 };
  const uses = new Set(proofSteps(list, target).filter((i) => list[i]!.rule === "STATEMENT").map((i) => list[i]!.stmt)).size;
  return { lines: lines.length, uses };
}

/**
 * Prefers conclusions that combine statements, as papers do: a one-statement
 * conversion now and then, chains most of the time, more so at higher difficulty.
 */
function pickCandidate(pool: Candidate[], d: Difficulty, n: number, stmts: readonly Stmt[], r: Rng): Candidate | undefined {
  if (pool.length === 0) return undefined;
  const scored = pool.map((c) => {
    const { lines, uses } = proofInfo(n, stmts, c);
    if (lines > 4) return [c, 0] as const;
    let w = 1;
    if (c.status !== "OPEN") w = uses >= 2 ? (d === "Easy" ? 2 : 4) : d === "Hard" ? 0.5 : 1;
    if (c.status === "IMPOSSIBLE") w *= d === "Easy" ? 1 : 1.5;
    return [c, w] as const;
  });
  if (scored.every(([, w]) => w === 0)) return undefined;
  return r.weighted(scored.filter(([, w]) => w > 0));
}

/** For the 'only', 'only a few' and 'not all' checkpoints: dropping the special statement must change an answer. */
function specialMatters(ql: QlSpec, n: number, stmts: readonly Stmt[], concs: readonly Conc[]): boolean {
  if (!ql.need) return true;
  return stmts.some((s, i) => {
    if (!ql.need!.includes(s.k)) return false;
    const rest = stmts.filter((_, j) => j !== i);
    return concs.some((c) => statusOf(n, rest, c.fact) !== statusOf(n, stmts, c.fact));
  });
}

function slotPool(all: Candidate[], slot: Slot, follows: boolean): Candidate[] {
  return all.filter((c) => c.follows === follows && (slot === "any" || (slot === "poss") === c.c.poss));
}

/** Target answers for a conclusion-combination question. */
function targets(ql: QlSpec, total: number): { o: Outcome; w: number }[] {
  const out: { o: Outcome; w: number }[] = [];
  for (let mask = 0; mask < 1 << total; mask++) {
    const follow = [...Array(total).keys()].filter((i) => (mask >> i) & 1);
    out.push({ o: { follow }, w: ql.pairAlways ? 1 : total === 3 && (follow.length === 0 || follow.length === 3) ? 0.6 : 1 });
  }
  if (ql.eitherWeight > 0) {
    if (total === 2) out.push({ o: { follow: [], either: [0, 1] }, w: ql.eitherWeight });
    else
      for (const [a, b, c] of [
        [0, 1, 2],
        [0, 2, 1],
        [1, 2, 0],
      ] as const) {
        out.push({ o: { follow: [], either: [a, b] }, w: ql.eitherWeight / 3 });
        out.push({ o: { follow: [c], either: [a, b] }, w: ql.eitherWeight / 3 });
      }
  }
  return out;
}

function chooseConclusions(ql: QlSpec, d: Difficulty, n: number, stmts: readonly Stmt[], target: Outcome, r: Rng): Conc[] | undefined {
  const all = candidates(n, stmts);
  const total = ql.slots.length;
  const chosen: (Conc | undefined)[] = Array(total).fill(undefined);
  let pair: readonly [number, number] | undefined = target.either;
  // The either-or checkpoint always prints an opposite pair; when the answer is not either-or, one half follows.
  if (!pair && ql.pairAlways) {
    const f = target.follow;
    if (total === 2 && f.length !== 1) return undefined;
    const half = total === 2 ? f[0]! : f.length >= 1 ? f[0]! : r.int(0, total - 1);
    const other = r.pick([...Array(total).keys()].filter((i) => i !== half && !f.includes(i)));
    if (other === undefined) return undefined;
    const sure = pickCandidate(all.filter((c) => !c.c.poss && c.status === "FOLLOWS"), d, n, stmts, r);
    if (!sure) return undefined;
    chosen[half] = sure.c;
    chosen[other] = { fact: { k: ({ A: "O", O: "A", E: "I", I: "E" } as const)[sure.c.fact.k], x: sure.c.fact.x, y: sure.c.fact.y }, poss: false };
  }
  if (pair) {
    const [a, b] = pair;
    const opens = all.filter((c) => !c.c.poss && c.status === "OPEN" && (c.c.fact.k === "A" || c.c.fact.k === "I"));
    const first = pickCandidate(opens, d, n, stmts, r);
    if (!first) return undefined;
    const f = first.c.fact;
    let opposite: Fact = f.k === "A" ? { k: "O", x: f.x, y: f.y } : { k: "E", x: f.x, y: f.y };
    if (opposite.k === "E" && r.next() < 0.5) opposite = { k: "E", x: f.y, y: f.x };
    const ordered = r.next() < 0.5 ? [first.c, { fact: opposite, poss: false }] : [{ fact: opposite, poss: false }, first.c];
    chosen[a] = ordered[0];
    chosen[b] = ordered[1];
  }
  for (let i = 0; i < total; i++) {
    if (chosen[i]) continue;
    const follows = target.follow.includes(i);
    let pool = slotPool(all, ql.slots[i]!, follows).filter((c) => !chosen.some((x) => x && (sameConc(x, c.c) || pairOf(x.fact, c.c.fact))));
    // Two open plain conclusions that are exact opposites would make an either-or answer.
    pool = pool.filter((c) => c.c.poss || c.status !== "OPEN" || !chosen.some((x) => x && !x.poss && contradictory(x.fact, c.c.fact)));
    const pick = pickCandidate(pool, d, n, stmts, r);
    if (!pick) return undefined;
    chosen[i] = pick.c;
  }
  const concs = chosen as Conc[];
  // A possibility slot of "any" must still show at least one possibility in the possibility checkpoints.
  if (ql.slots.includes("poss") && !concs.some((c) => c.poss)) return undefined;
  const got = outcomeOf(n, stmts, concs);
  if (outcomeKey(got) !== outcomeKey(target)) return undefined;
  return concs;
}

// ---------------------------------------------------------------------------
// Built question

export interface SylBuilt {
  ql: QlId;
  cp: string;
  form: FormKind;
  difficulty: Difficulty;
  profile: Profile;
  terms: readonly Noun[];
  /** Statements as printed (for MISSING, with the blank at blankIndex). */
  stmts: readonly Stmt[];
  conclusions: readonly Conc[];
  blankIndex?: number;
  /** REVERSE: statement sets; MISSING: candidate statements; SINGLE: conclusions. */
  optionSets?: readonly (readonly Stmt[])[];
  optionStmts?: readonly Stmt[];
  optionConcs?: readonly Conc[];
  /** COMBO: outcome for each option; the correct one is at correct. */
  optionOutcomes?: readonly Outcome[];
  /** SINGLE (banking): the last option is "None of the given conclusions follows". */
  noneOption?: boolean;
  correct: number;
}

export interface SylPrinted {
  stem: string;
  options: string[];
  explanation: string;
  explanationSteps: string[];
}

const letters = ["A", "B", "C", "D", "E"];

function optionCount(p: Profile) {
  return p === "SSC" ? 4 : 5;
}

function comboOptions(ql: QlSpec, total: number, correct: Outcome, profile: Profile, pairPrinted: readonly [number, number] | undefined, r: Rng) {
  const k = optionCount(profile);
  if (total === 2 && profile === "BANKING") {
    // IBPS and SBI print these five in this order.
    const fixed: Outcome[] = [{ follow: [0] }, { follow: [1] }, { follow: [], either: [0, 1] }, { follow: [] }, { follow: [0, 1] }];
    return { outcomes: fixed, correct: fixed.findIndex((o) => outcomeKey(o) === outcomeKey(correct)) };
  }
  const universe: Outcome[] = [];
  for (let mask = 0; mask < 1 << total; mask++) universe.push({ follow: [...Array(total).keys()].filter((i) => (mask >> i) & 1) });
  const eitherPairs: [number, number][] = total === 2 ? [[0, 1]] : pairPrinted ? [[pairPrinted[0], pairPrinted[1]]] : [];
  if (ql.eitherWeight > 0 || correct.either || pairPrinted)
    for (const [a, b] of eitherPairs) {
      universe.push({ follow: [], either: [a, b] });
      if (total === 3) {
        const c = [0, 1, 2].find((i) => i !== a && i !== b)!;
        universe.push({ follow: [c], either: [a, b] });
      }
    }
  const ck = outcomeKey(correct);
  const others = universe.filter((o) => outcomeKey(o) !== ck);
  const near = (o: Outcome) => {
    const a = new Set(o.follow);
    const b = new Set(correct.follow);
    let diff = 0;
    for (let i = 0; i < total; i++) if (a.has(i) !== b.has(i)) diff++;
    return diff + (o.either ? 0.5 : 0);
  };
  const picked: Outcome[] = [];
  const pool = [...others];
  while (picked.length < k - 1 && pool.length > 0) {
    const w = pool.map((o) => [o, 1 / (0.5 + near(o))] as const);
    const o = r.weighted(w);
    picked.push(o);
    pool.splice(pool.indexOf(o), 1);
  }
  const outcomes = r.shuffle([correct, ...picked]);
  return { outcomes, correct: outcomes.findIndex((o) => outcomeKey(o) === ck) };
}

export function buildSylQuestion(qlId: QlId, difficulty: Difficulty, profileWanted: Profile | undefined, seed: string): SylBuilt {
  const ql = SYL_EXAM_QLS[qlId];
  if (!ql) throw new Error("Unknown SYL-001 QL " + qlId);
  const profile = profileWanted ?? ql.profile;
  const r = rng(`${seed}|${qlId}|${difficulty}|${profile}`);
  for (let attempt = 0; attempt < 400; attempt++) {
    const built = tryBuild(ql, qlId, difficulty, profile, r);
    if (built) return built;
  }
  throw new Error(`SYL-001 could not build ${qlId} ${difficulty} for seed ${seed}`);
}

function pickTerms(n: number, r: Rng): Noun[] {
  return r.shuffle(NOUNS).slice(0, n);
}

function tryBuild(ql: QlSpec, qlId: QlId, d: Difficulty, profile: Profile, r: Rng): SylBuilt | undefined {
  const size = shape(ql, d, r);
  const stmts = buildStatements(ql, d, size, r);
  if (!stmts) return undefined;
  const n = size.terms;
  const terms = pickTerms(n, r);
  const shown = d !== "Easy" && r.next() < 0.4 ? r.shuffle(stmts) : stmts;
  const base = { ql: qlId, cp: ql.cp, form: ql.form, difficulty: d, profile, terms } as const;

  if (ql.form === "COMBO2" || ql.form === "COMBO3") {
    const total = ql.slots.length;
    const target = r.weighted(targets(ql, total).map(({ o, w }) => [o, w] as const));
    const concs = chooseConclusions(ql, d, n, shown, target, r);
    if (!concs) return undefined;
    const outcome = outcomeOf(n, shown, concs);
    if (!specialMatters(ql, n, shown, concs)) return undefined;
    if (!explainable(shown, terms, concs, outcome)) return undefined;
    const { outcomes, correct } = comboOptions(ql, total, outcome, profile, outcome.either, r);
    if (correct < 0) return undefined;
    return { ...base, stmts: shown, conclusions: concs, optionOutcomes: outcomes, correct };
  }

  if (ql.form === "SINGLE") {
    const all = candidates(n, shown).filter((c) => !c.c.poss);
    const k = optionCount(profile);
    const shownConcs = profile === "BANKING" ? 4 : k;
    const none = profile === "BANKING" && r.next() < 0.2;
    const right = none ? undefined : pickCandidate(all.filter((c) => c.follows), d, n, shown, r);
    if (!none && !right) return undefined;
    const wrong: Conc[] = [];
    const wrongPool = all.filter((c) => !c.follows);
    for (let i = 0; i < 40 && wrong.length < shownConcs - (right ? 1 : 0); i++) {
      const w = pickCandidate(wrongPool, d, n, shown, r);
      if (!w) break;
      if ([...wrong, ...(right ? [right.c] : [])].some((x) => sameConc(x, w.c) || sameFact(x.fact, w.c.fact))) continue;
      wrong.push(w.c);
    }
    if (wrong.length < shownConcs - (right ? 1 : 0)) return undefined;
    const optionConcs = r.shuffle(right ? [right.c, ...wrong] : wrong);
    if (!specialMatters(ql, n, shown, optionConcs)) return undefined;
    if (!explainable(shown, terms, optionConcs, outcomeOf(n, shown, optionConcs))) return undefined;
    const correct = right ? optionConcs.findIndex((c) => sameConc(c, right.c)) : shownConcs;
    return { ...base, stmts: shown, conclusions: [], optionConcs, noneOption: profile === "BANKING", correct };
  }

  if (ql.form === "REVERSE") return buildReverse(base, ql, d, n, shown, profile, r);
  return buildMissing(base, ql, d, n, shown, profile, r);
}

/** Every verdict must have a short, printable proof. */
function explainable(stmts: readonly Stmt[], terms: readonly Noun[], concs: readonly Conc[], o: Outcome): boolean {
  const ctx: ProofContext = { stmts, terms, list: derive(stmts), l: "en", glossed: new Set() };
  return concs.every((c, i) => {
    const out = conclusionLines(ctx, c, i, o.either?.includes(i));
    return out !== undefined && out.lines.length <= 7;
  });
}

const VARIANTS = (x: number, y: number): Stmt[] => [
  { k: "A", x, y },
  { k: "A", x: y, y: x },
  { k: "I", x, y },
  { k: "E", x, y },
  { k: "O", x, y },
  { k: "O", x: y, y: x },
];

const equivalentStmt = (a: Stmt, b: Stmt) => {
  const fa = factsOf(a);
  const fb = factsOf(b);
  return fa.length === fb.length && fa.every((f) => fb.some((g) => sameFact(f, g)));
};

function bothFollow(n: number, stmts: readonly Stmt[], concs: readonly Conc[]) {
  return consistent(n, stmts.flatMap(factsOf)) && concs.every((c) => statusOf(n, stmts, c.fact) === "FOLLOWS");
}

function twoFollowing(n: number, stmts: readonly Stmt[], d: Difficulty, r: Rng): Conc[] | undefined {
  const all = candidates(n, stmts).filter((c) => !c.c.poss && c.follows);
  // Prefer conclusions that need every statement: drop one statement and check.
  const needs = (c: Candidate) =>
    stmts.every((_, i) => statusOf(n, stmts.filter((__, j) => j !== i), c.c.fact) !== "FOLLOWS" || stmts.length === 1);
  const strong = all.filter((c) => !stmts.some((s) => equivalentStmt(s, c.c.fact)));
  const first = pickCandidate(strong.filter(needs).length ? strong.filter(needs) : strong, d, n, stmts, r);
  if (!first) return undefined;
  const second = pickCandidate(strong.filter((c) => !sameFact(c.c.fact, first.c.fact) && !pairOf(c.c.fact, first.c.fact)), d, n, stmts, r);
  if (!second) return undefined;
  return [first.c, second.c];
}

function buildReverse(base: Omit<SylBuilt, "stmts" | "conclusions" | "correct">, ql: QlSpec, d: Difficulty, n: number, stmts: Stmt[], profile: Profile, r: Rng): SylBuilt | undefined {
  const concs = twoFollowing(n, stmts, d, r);
  if (!concs) return undefined;
  // Every statement in the right set must matter.
  for (let i = 0; i < stmts.length; i++) if (bothFollow(n, stmts.filter((_, j) => j !== i), concs)) return undefined;
  const k = optionCount(profile);
  const sets: Stmt[][] = [];
  const keyOf = (s: readonly Stmt[]) => s.map((x) => `${x.k}${x.x}${x.y}`).join(",");
  const seen = new Set([keyOf(stmts)]);
  for (let tries = 0; tries < 80 && sets.length < k - 1; tries++) {
    const j = r.int(0, stmts.length - 1);
    const s = stmts[j]!;
    const variant = r.pick(VARIANTS(s.x, s.y).filter((v) => !equivalentStmt(v, s)));
    const set = stmts.map((x, i) => (i === j ? variant : x));
    if (tries > 40 && sets.length < k - 1) {
      const j2 = (j + 1) % stmts.length;
      const s2 = stmts[j2]!;
      set[j2] = r.pick(VARIANTS(s2.x, s2.y).filter((v) => !equivalentStmt(v, s2)));
    }
    const key = keyOf(set);
    if (seen.has(key)) continue;
    if (!consistent(n, set.flatMap(factsOf))) continue;
    if (bothFollow(n, set, concs)) continue;
    seen.add(key);
    sets.push(set);
  }
  if (sets.length < k - 1) return undefined;
  const optionSets = r.shuffle([stmts, ...sets]);
  const correct = optionSets.indexOf(stmts);
  // The proof of each conclusion in the right set must be printable.
  if (!explainable(stmts, base.terms, concs, { follow: [0, 1] })) return undefined;
  return { ...base, stmts: [], conclusions: concs, optionSets, correct };
}

function buildMissing(base: Omit<SylBuilt, "stmts" | "conclusions" | "correct">, ql: QlSpec, d: Difficulty, n: number, stmts: Stmt[], profile: Profile, r: Rng): SylBuilt | undefined {
  if (stmts.some((s) => s.k !== "A" && s.k !== "E" && s.k !== "I" && s.k !== "O")) return undefined;
  const concs = twoFollowing(n, stmts, d, r);
  if (!concs) return undefined;
  if (!explainable(stmts, base.terms, concs, { follow: [0, 1] })) return undefined;
  const blankIndex = r.int(0, stmts.length - 1);
  const right = stmts[blankIndex]!;
  if (bothFollow(n, stmts.filter((_, j) => j !== blankIndex), concs)) return undefined;
  const k = optionCount(profile);
  const wrong = r
    .shuffle(VARIANTS(right.x, right.y))
    .filter((v) => !equivalentStmt(v, right))
    .filter((v) => {
      const set = stmts.map((x, i) => (i === blankIndex ? v : x));
      return !bothFollow(n, set, concs);
    });
  // Keep at most one statement of each meaning.
  const distinct: Stmt[] = [];
  for (const w of wrong) if (!distinct.some((x) => equivalentStmt(x, w))) distinct.push(w);
  if (distinct.length < k - 1) return undefined;
  const optionStmts = r.shuffle([right, ...distinct.slice(0, k - 1)]);
  return { ...base, stmts, conclusions: concs, blankIndex, optionStmts, correct: optionStmts.indexOf(right) };
}

// ---------------------------------------------------------------------------
// Printing

function statementBlock(stmts: readonly Stmt[], terms: readonly Noun[], l: Lang, blank?: number) {
  return [STATEMENTS(l), ...stmts.map((s, i) => `${i + 1}. ${i === blank ? "________" : sentence(s, terms, l) + stop(l)}`)].join("\n");
}
function conclusionBlock(concs: readonly Conc[], terms: readonly Noun[], l: Lang) {
  return [CONCLUSIONS(l), ...concs.map((c, i) => `${ROMAN[i]}. ${concText(c, terms, l)}`)].join("\n");
}
const setText = (set: readonly Stmt[], terms: readonly Noun[], l: Lang) => set.map((s) => sentence(s, terms, l) + stop(l)).join(" ");

export function printSyl(b: SylBuilt, l: Lang): SylPrinted {
  const { terms } = b;
  let stem = "";
  let options: string[] = [];
  const steps: string[] = [];

  if (b.form === "COMBO2" || b.form === "COMBO3") {
    stem = [intro(l, b.profile), statementBlock(b.stmts, terms, l), conclusionBlock(b.conclusions, terms, l)].join("\n\n");
    options = b.optionOutcomes!.map((o) => outcomeLabel(o, b.conclusions.length, l));
    const outcome = b.optionOutcomes![b.correct]!;
    const ctx: ProofContext = { stmts: b.stmts, terms, list: derive(b.stmts), l, glossed: new Set() };
    b.conclusions.forEach((c, i) => steps.push(conclusionLines(ctx, c, i, outcome.either?.includes(i))!.lines.join(" ")));
    if (outcome.either) steps.push(eitherLine(outcome.either[0], outcome.either[1], l));
    steps.push(answerLine(options[b.correct]!, l));
  } else if (b.form === "SINGLE") {
    stem = [singleIntro(l), statementBlock(b.stmts, terms, l)].join("\n\n");
    options = b.optionConcs!.map((c) => concText(c, terms, l).slice(0, -1));
    if (b.noneOption) options.push(noneOfThese(l));
    const ctx: ProofContext = { stmts: b.stmts, terms, list: derive(b.stmts), l, glossed: new Set() };
    b.optionConcs!.forEach((c, i) => {
      const name = t(l, `Option ${letters[i]}`, `विकल्प ${letters[i]}`, `ਵਿਕਲਪ ${letters[i]}`);
      steps.push(conclusionLines(ctx, c, i, false, name)!.lines.join(" "));
    });
    steps.push(
      b.correct === b.optionConcs!.length
        ? t(l, `So, none of the given conclusions follows (option ${letters[b.correct]}).`, `अतः दिए गए निष्कर्षों में से कोई भी अनुसरण नहीं करता (विकल्प ${letters[b.correct]})।`, `ਇਸ ਲਈ, ਦਿੱਤੇ ਗਏ ਸਿੱਟਿਆਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਨਹੀਂ ਨਿਕਲਦਾ (ਵਿਕਲਪ ${letters[b.correct]})।`)
        : t(l, `So, the answer is option ${letters[b.correct]}.`, `अतः सही उत्तर विकल्प ${letters[b.correct]} है।`, `ਇਸ ਲਈ, ਸਹੀ ਉੱਤਰ ਵਿਕਲਪ ${letters[b.correct]} ਹੈ।`),
    );
  } else if (b.form === "REVERSE") {
    stem = [reverseIntro(l), conclusionBlock(b.conclusions, terms, l)].join("\n\n");
    options = b.optionSets!.map((set) => setText(set, terms, l));
    const right = b.optionSets![b.correct]!;
    const ctx: ProofContext = { stmts: right, terms, list: derive(right), l, glossed: new Set(), noTags: true };
    steps.push(t(l, `Check option ${letters[b.correct]}.`, `विकल्प ${letters[b.correct]} की जाँच कीजिए।`, `ਵਿਕਲਪ ${letters[b.correct]} ਦੀ ਜਾਂਚ ਕਰੋ।`));
    b.conclusions.forEach((c, i) => steps.push(conclusionLines(ctx, c, i)!.lines.join(" ")));
    b.optionSets!.forEach((set, j) => {
      if (j === b.correct) return;
      const n = terms.length;
      const failing = b.conclusions.findIndex((c) => statusOf(n, set, c.fact) !== "FOLLOWS");
      const st = statusOf(n, set, b.conclusions[failing]!.fact);
      const r = ROMAN[failing];
      steps.push(
        st === "IMPOSSIBLE"
          ? t(l, `In option ${letters[j]}, conclusion ${r} does not follow, as those statements make it false.`, `विकल्प ${letters[j]} में निष्कर्ष ${r} अनुसरण नहीं करता, क्योंकि उन कथनों से यह असत्य हो जाता है।`, `ਵਿਕਲਪ ${letters[j]} ਵਿੱਚ ਸਿੱਟਾ ${r} ਨਹੀਂ ਨਿਕਲਦਾ, ਕਿਉਂਕਿ ਉਨ੍ਹਾਂ ਕਥਨਾਂ ਨਾਲ ਇਹ ਗ਼ਲਤ ਹੋ ਜਾਂਦਾ ਹੈ।`)
          : t(l, `In option ${letters[j]}, conclusion ${r} does not follow, as those statements leave it uncertain.`, `विकल्प ${letters[j]} में निष्कर्ष ${r} अनुसरण नहीं करता, क्योंकि उन कथनों से यह निश्चित नहीं होता।`, `ਵਿਕਲਪ ${letters[j]} ਵਿੱਚ ਸਿੱਟਾ ${r} ਨਹੀਂ ਨਿਕਲਦਾ, ਕਿਉਂਕਿ ਉਨ੍ਹਾਂ ਕਥਨਾਂ ਤੋਂ ਇਹ ਪੱਕਾ ਨਹੀਂ ਹੁੰਦਾ।`),
      );
    });
    steps.push(t(l, `So, the answer is option ${letters[b.correct]}.`, `अतः सही उत्तर विकल्प ${letters[b.correct]} है।`, `ਇਸ ਲਈ, ਸਹੀ ਉੱਤਰ ਵਿਕਲਪ ${letters[b.correct]} ਹੈ।`));
  } else {
    stem = [missingIntro(l), statementBlock(b.stmts, terms, l, b.blankIndex), conclusionBlock(b.conclusions, terms, l)].join("\n\n");
    options = b.optionStmts!.map((s) => sentence(s, terms, l));
    const ctx: ProofContext = { stmts: b.stmts, terms, list: derive(b.stmts), l, glossed: new Set() };
    const blank = b.blankIndex! + 1;
    steps.push(
      t(
        l,
        `Put option ${letters[b.correct]}, “${options[b.correct]}”, in the blank as statement ${blank}.`,
        `रिक्त स्थान में कथन ${blank} के रूप में विकल्प ${letters[b.correct]}, “${options[b.correct]}”, रखिए।`,
        `ਖਾਲੀ ਥਾਂ ਵਿੱਚ ਕਥਨ ${blank} ਵਜੋਂ ਵਿਕਲਪ ${letters[b.correct]}, “${options[b.correct]}”, ਰੱਖੋ।`,
      ),
    );
    b.conclusions.forEach((c, i) => steps.push(conclusionLines(ctx, c, i)!.lines.join(" ")));
    b.optionStmts!.forEach((s, j) => {
      if (j === b.correct) return;
      const set = b.stmts.map((x, i) => (i === b.blankIndex ? s : x));
      const failing = b.conclusions.findIndex((c) => statusOf(terms.length, set, c.fact) !== "FOLLOWS");
      const r = ROMAN[failing];
      steps.push(t(l, `With option ${letters[j]} in the blank, conclusion ${r} does not follow.`, `विकल्प ${letters[j]} रखने पर निष्कर्ष ${r} अनुसरण नहीं करता।`, `ਵਿਕਲਪ ${letters[j]} ਰੱਖਣ ਨਾਲ ਸਿੱਟਾ ${r} ਨਹੀਂ ਨਿਕਲਦਾ।`));
    });
    steps.push(t(l, `So, the answer is option ${letters[b.correct]}.`, `अतः सही उत्तर विकल्प ${letters[b.correct]} है।`, `ਇਸ ਲਈ, ਸਹੀ ਉੱਤਰ ਵਿਕਲਪ ${letters[b.correct]} ਹੈ।`));
  }
  return { stem, options, explanation: steps.join("\n\n"), explanationSteps: steps };
}
