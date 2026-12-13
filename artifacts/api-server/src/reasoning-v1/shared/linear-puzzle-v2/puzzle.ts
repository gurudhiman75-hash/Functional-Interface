import { candidateClues, clueItems, clueKey, clueTrue, defaultProfile, type Clue, type ClueProfile, type ClueType, type Weighted } from "./clues.ts";
import { Rng, itemClass, type AttributeDef, type Difficulty, type Frame, type ItemId, type L3 } from "./model.ts";
import { expand, type Case, Universe } from "./solver.ts";

// A puzzle is built so that a student can solve it the way exam books
// teach: start from a fixed clue, keep at most three cases open, rule cases
// out with later clues and fill the last places by elimination.

export interface PuzzleConfig {
  readonly frame: Frame;
  /** person (or box) labels to choose from */
  readonly names: readonly L3[];
  /** 0, 1 or 2 attribute families, one value per person */
  readonly attrDefs: readonly AttributeDef[];
  readonly difficulty: Difficulty;
  /** extra weights merged over the default profile */
  readonly profile?: ClueProfile;
  readonly minClues?: number;
  readonly maxClues?: number;
}

export type StepKind = "PLACE" | "ELIMINATE" | "REST";

export interface Step {
  readonly kind: StepKind;
  readonly clue?: Clue;
  /** items placed in this step */
  readonly items: readonly ItemId[];
  readonly before: readonly Case[];
  readonly after: readonly Case[];
}

export interface Puzzle {
  readonly config: PuzzleConfig;
  readonly frame: Frame;
  readonly universe: Universe;
  readonly persons: readonly ItemId[];
  /** attribute items per family: attrs[0] = A0.., attrs[1] = B0.. */
  readonly attrs: readonly (readonly ItemId[])[];
  readonly vacant: readonly ItemId[];
  readonly labels: ReadonlyMap<ItemId, L3>;
  readonly family: ReadonlyMap<ItemId, AttributeDef>;
  readonly solution: ReadonlyMap<ItemId, number>;
  /** clues in the order printed in the question */
  readonly clues: readonly Clue[];
  readonly steps: readonly Step[];
  readonly seed: string;
}

export function maxCasesFor(d: Difficulty): number {
  return d === "Easy" ? 2 : 3;
}

const ANCHOR_TYPES: ReadonlySet<ClueType> = new Set(["AT", "EXTREME", "VACANT_AT", "GROUP", "SUB", "PARITY_RANGE", "RANGE", "MONTH_DAYS", "PARITY"]);
const AT_CAP: Record<Difficulty, number> = { Easy: 3, Medium: 2, Hard: 1 };

interface State {
  cases: Case[];
  placed: Set<ItemId>;
  used: Clue[];
  steps: Step[];
}

function newItemsOf(u: Universe, clue: Clue, placed: ReadonlySet<ItemId>): ItemId[] {
  const out: ItemId[] = [];
  for (const id of clueItems(clue)) if (!placed.has(id) && !out.includes(id)) out.push(id);
  void u;
  return out;
}

function apply(u: Universe, st: State, clue: Clue, res: Case[]): void {
  const items = newItemsOf(u, clue, st.placed);
  st.steps.push({ kind: items.length ? "PLACE" : "ELIMINATE", clue, items, before: st.cases, after: res });
  for (const id of items) st.placed.add(id);
  st.used.push(clue);
  st.cases = res;
}

function tryClue(u: Universe, st: State, clue: Clue, limit: number): Case[] | null {
  const items = newItemsOf(u, clue, st.placed);
  if (items.length === 0) {
    const pos = (c: Case) => u.posFn(c);
    const res = st.cases.filter((c) => clueTrue(u.frame, clue, pos(c)));
    return res.length < st.cases.length ? res : null;
  }
  const res = expand(u, st.cases, items, [...st.used, clue], limit + 1);
  return res.length <= limit && res.length > 0 ? res : null;
}

/** Items left after the clue steps that may be filled "by elimination". */
function leftoverOk(puz: { persons: readonly ItemId[]; attrs: readonly (readonly ItemId[])[] }, placed: ReadonlySet<ItemId>): boolean {
  if (puz.persons.filter((p) => !placed.has(p)).length > 1) return false;
  for (const fam of puz.attrs) if (fam.filter((a) => !placed.has(a)).length > 1) return false;
  return true;
}

function finish(u: Universe, st: State, puz: { persons: readonly ItemId[]; attrs: readonly (readonly ItemId[])[] }): boolean {
  if (!leftoverOk(puz, st.placed)) return false;
  const rest = u.ids.filter((id) => !st.placed.has(id));
  if (rest.length === 0) return st.cases.length === 1;
  const res = expand(u, st.cases, rest, st.used, 2);
  if (res.length !== 1) return false;
  st.steps.push({ kind: "REST", items: rest, before: st.cases, after: res });
  for (const id of rest) st.placed.add(id);
  st.cases = res;
  return true;
}

/**
 * Order a fixed set of clues into solving steps. Returns null when the set
 * cannot be solved with at most `maxCases` open cases or is not unique.
 */
export function planSteps(
  u: Universe,
  clues: readonly Clue[],
  puz: { persons: readonly ItemId[]; attrs: readonly (readonly ItemId[])[] },
  maxCases: number,
): Step[] | null {
  const st: State = { cases: [u.empty()], placed: new Set(), used: [], steps: [] };
  const unused = new Set(clues.map(clueKey));
  const byKey = new Map(clues.map((c) => [clueKey(c), c] as const));
  while (unused.size > 0) {
    let best: { clue: Clue; res: Case[]; score: number } | null = null;
    for (const key of unused) {
      const clue = byKey.get(key)!;
      const items = newItemsOf(u, clue, st.placed);
      const res = tryClue(u, st, clue, maxCases);
      if (!res) continue;
      const touches = clueItems(clue).some((id) => st.placed.has(id));
      let score = res.length * 10 + items.length;
      if (items.length === 0) score -= 8; // rule cases out as soon as possible
      if (!touches && st.placed.size > 0 && !ANCHOR_TYPES.has(clue.t)) score += 15;
      if (!best || score < best.score) best = { clue, res, score };
    }
    if (!best) {
      // clues that change nothing at this point are redundant
      return null;
    }
    apply(u, st, best.clue, best.res);
    unused.delete(clueKey(best.clue));
  }
  if (!finish(u, st, puz)) return null;
  return st.steps;
}

function buildSolution(cfg: PuzzleConfig, rng: Rng) {
  const f = cfg.frame;
  const n = f.persons;
  const persons = Array.from({ length: n }, (_, i) => `P${i}`);
  const solution = new Map<ItemId, number>();
  let vacant: ItemId[] = [];
  if (f.capacity === 2) {
    const order = rng.shuffle(Array.from({ length: f.size }, (_, i) => i));
    order.push(rng.int(f.size));
    persons.forEach((p, i) => solution.set(p, order[i]!));
  } else {
    const positions = rng.shuffle(Array.from({ length: f.size }, (_, i) => i));
    const taken = positions.slice(0, n);
    persons.forEach((p, i) => solution.set(p, taken[i]!));
    const free = positions.slice(n).sort((a, b) => a - b);
    vacant = free.map((_, i) => `V${i}`);
    vacant.forEach((v, i) => solution.set(v, free[i]!));
  }
  const attrs: ItemId[][] = [];
  const family = new Map<ItemId, AttributeDef>();
  const labels = new Map<ItemId, L3>();
  const names = rng.shuffle(cfg.names).slice(0, n);
  // persons are listed alphabetically in the question, as exams do
  const sortedNames = [...names].sort((a, b) => a.en.localeCompare(b.en));
  persons.forEach((p, i) => labels.set(p, sortedNames[i]!));
  cfg.attrDefs.forEach((def, fi) => {
    const letter = fi === 0 ? "A" : "B";
    const values = rng.shuffle(def.values.map((_, i) => i)).slice(0, n).sort((a, b) => a - b);
    const owners = rng.shuffle(persons);
    const ids = values.map((_, i) => `${letter}${i}`);
    ids.forEach((id, i) => {
      labels.set(id, def.values[values[i]!]!);
      family.set(id, def);
      solution.set(id, solution.get(owners[i]!)!);
    });
    attrs.push(ids);
  });
  return { persons, attrs, vacant, labels, family, solution };
}

function weightedPick(rng: Rng, items: readonly Weighted[]): Weighted {
  let total = 0;
  for (const it of items) total += it.w;
  let r = rng.next() * total;
  for (const it of items) {
    r -= it.w;
    if (r <= 0) return it;
  }
  return items[items.length - 1]!;
}

function difficultyOk(steps: readonly Step[], d: Difficulty): boolean {
  const maxOpen = Math.max(...steps.map((s) => s.after.length));
  const branching = steps.filter((s) => s.after.length > 1).length;
  if (d === "Easy") return maxOpen <= 2 && branching <= 2;
  if (d === "Medium") return maxOpen >= 2;
  return maxOpen >= 2 && branching >= 2;
}

export function generatePuzzle(cfg: PuzzleConfig, seed: string): Puzzle {
  const maxCases = maxCasesFor(cfg.difficulty);
  const profile = { ...defaultProfile(cfg.frame, cfg.difficulty), ...(cfg.profile ?? {}) };
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const rng = new Rng(`${seed}|${attempt}`);
    const sol = buildSolution(cfg, rng);
    const allAttrs = sol.attrs.flat();
    const ids = [...sol.persons, ...allAttrs, ...sol.vacant];
    const u = new Universe(cfg.frame, ids);
    const cands = candidateClues({
      frame: cfg.frame,
      solution: sol.solution,
      persons: sol.persons,
      attrs: allAttrs,
      vacant: sol.vacant,
      profile,
      difficulty: cfg.difficulty,
    });
    const st: State = { cases: [u.empty()], placed: new Set(), used: [], steps: [] };
    const usedKeys = new Set<string>();
    let atCount = 0;
    let ok = false;
    for (let round = 0; round < 40; round += 1) {
      if (leftoverOk(sol, st.placed)) {
        const probe: State = { cases: st.cases, placed: new Set(st.placed), used: st.used, steps: [] };
        if (finish(u, probe, sol)) {
          ok = true;
          break;
        }
      }
      const pool = cands.filter((w) => {
        if (usedKeys.has(clueKey(w.clue))) return false;
        if (w.clue.t === "AT" && atCount >= AT_CAP[cfg.difficulty]) return false;
        if (st.placed.size === 0) return true;
        const items = clueItems(w.clue);
        return items.some((id) => st.placed.has(id)) || ANCHOR_TYPES.has(w.clue.t);
      });
      if (pool.length === 0) break;
      let chosen: { clue: Clue; res: Case[]; w: number } | null = null;
      const tried = new Set<string>();
      const options: { clue: Clue; res: Case[]; w: number }[] = [];
      for (let k = 0; k < 50 && options.length < 6 && tried.size < pool.length; k += 1) {
        const pick = weightedPick(rng, pool);
        const key = clueKey(pick.clue);
        if (tried.has(key)) continue;
        tried.add(key);
        const res = tryClue(u, st, pick.clue, maxCases);
        if (!res) continue;
        const items = newItemsOf(u, pick.clue, st.placed);
        if (items.length > 2) continue;
        // keep a puzzle from collapsing into a ladder of definite clues
        let w = pick.w;
        if (cfg.difficulty !== "Easy" && res.length > 1) w *= 1.6;
        if (res.length === 1 && st.cases.length === 1) w *= cfg.difficulty === "Hard" ? 0.5 : 0.9;
        options.push({ clue: pick.clue, res, w });
      }
      if (options.length === 0) continue;
      const pickedOption = weightedPick(rng, options.map((o) => ({ clue: o.clue, w: o.w })));
      chosen = options.find((o) => o.clue === pickedOption.clue)!;
      apply(u, st, chosen.clue, chosen.res);
      usedKeys.add(clueKey(chosen.clue));
      if (chosen.clue.t === "AT") atCount += 1;
    }
    if (!ok) continue;

    // drop clues the solving path does not need
    let clues = [...st.used];
    let steps = planSteps(u, clues, sol, maxCases);
    if (!steps) continue;
    for (const c of rng.shuffle(clues)) {
      const trial = clues.filter((x) => x !== c);
      const s = planSteps(u, trial, sol, maxCases);
      if (s) {
        clues = trial;
        steps = s;
      }
    }
    // a caselet that is too short reads thin: add true relational clues back
    if (cfg.minClues && clues.length < cfg.minClues) {
      const have = new Set(clues.map(clueKey));
      const extras = rng
        .shuffle(cands.filter((w) => !have.has(clueKey(w.clue)) && w.clue.t !== "AT" && w.clue.t !== "NOT_AT" && clueItems(w.clue).length === 2))
        .sort((a, b) => b.w - a.w);
      for (const e of extras) {
        if (clues.length >= cfg.minClues) break;
        const trial = [...clues, e.clue];
        const s = planSteps(u, trial, sol, maxCases);
        if (s && s.every((step) => step.kind === "REST" || step.after.length > 0)) {
          clues = trial;
          steps = s;
          have.add(clueKey(e.clue));
        }
      }
    }
    if (cfg.minClues && clues.length < cfg.minClues) continue;
    if (cfg.maxClues && clues.length > cfg.maxClues) continue;
    // late attempts accept one step less of branching, so rare frames still build
    const target: Difficulty = attempt < 45 ? cfg.difficulty : cfg.difficulty === "Hard" ? "Medium" : cfg.difficulty;
    if (attempt < 65 && !difficultyOk(steps, target)) continue;
    // final safety: the full clue set has exactly one solution
    const all = expand(u, [u.empty()], solveOrder(u, clues), clues, 2);
    if (all.length !== 1) continue;
    const pos = u.posFn(all[0]!);
    if (!ids.every((id) => pos(id) === sol.solution.get(id))) continue;

    return {
      config: cfg,
      frame: cfg.frame,
      universe: u,
      persons: sol.persons,
      attrs: sol.attrs,
      vacant: sol.vacant,
      labels: sol.labels,
      family: sol.family,
      solution: sol.solution,
      clues: printOrder(clues, steps, rng, cfg.difficulty),
      steps,
      seed,
    };
  }
  throw new Error(`linear-puzzle-v2: no puzzle for ${cfg.frame.kind} ${cfg.difficulty} seed ${seed}`);
}

function solveOrder(u: Universe, clues: readonly Clue[]): ItemId[] {
  const degree = new Map<ItemId, number>();
  for (const c of clues) for (const id of clueItems(c)) degree.set(id, (degree.get(id) ?? 0) + 1);
  return [...u.ids].sort((a, b) => (degree.get(b) ?? 0) - (degree.get(a) ?? 0));
}

/** Exams do not print clues in solving order; easier sets stay closer to it. */
function printOrder(clues: readonly Clue[], steps: readonly Step[], rng: Rng, d: Difficulty): Clue[] {
  const solving = steps.filter((s) => s.clue).map((s) => s.clue!);
  if (d === "Easy") {
    // swap a couple of neighbours
    const out = [...solving];
    for (let i = 0; i + 1 < out.length; i += 2) if (rng.chance(0.4)) [out[i], out[i + 1]] = [out[i + 1]!, out[i]!];
    return out;
  }
  return rng.shuffle(solving);
}

export function itemLabel(puz: Puzzle, id: ItemId): L3 {
  return puz.labels.get(id)!;
}

export function ownerOf(puz: Puzzle, attrId: ItemId): ItemId {
  const p = puz.solution.get(attrId)!;
  return puz.persons.find((x) => puz.solution.get(x) === p)!;
}

export function attrOf(puz: Puzzle, person: ItemId, familyIndex: number): ItemId | undefined {
  const p = puz.solution.get(person)!;
  return puz.attrs[familyIndex]?.find((a) => puz.solution.get(a) === p);
}

export function isPersonId(id: ItemId): boolean {
  return itemClass(id) === "P";
}
