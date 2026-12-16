import { candidateClues, clueItems, clueKey, clueTrue, defaultProfile, type Clue, type ClueType, type SeatCtx, type Weighted } from "./clues";
import { LETTERS, NAMES, Rng, freeFacing, idxOf, lineOf, move, type AttributeDef, type Difficulty, type FacingMode, type Geometry, type ItemId, type L3, type PersonName } from "./model";
import { Universe, expand, solveAll, type Case, type Rules } from "./solver";

// A puzzle is built so that a student can solve it the way exam books teach:
// start from a clue that fixes someone, keep at most three cases open, rule
// cases out with later clues and fill the last seat by elimination.

export interface SeatConfig {
  readonly geo: Geometry;
  readonly mode: FacingMode;
  /** persons seated (fewer than the seats when some seats are vacant) */
  readonly persons: number;
  readonly attrDefs: readonly AttributeDef[];
  readonly names: "NAMES" | "LETTERS";
  readonly gender?: "ALTERNATE" | "NO_TWO_WOMEN" | "COUPLES";
  readonly difficulty: Difficulty;
  readonly profile?: Partial<Record<ClueType, number>>;
  readonly minClues?: number;
  readonly maxClues?: number;
  readonly strictDifficulty?: boolean;
  /** clue types that must appear at least once (for the checkpoint the caselet stands for) */
  readonly mustUse?: readonly ClueType[];
  /** two-line layouts: the setup names who sits in each row / circle */
  readonly fixedLines?: boolean;
}

export type StepKind = "PLACE" | "ELIMINATE" | "REST";

export interface Step {
  readonly kind: StepKind;
  readonly clue?: Clue;
  readonly items: readonly ItemId[];
  readonly before: readonly Case[];
  readonly after: readonly Case[];
}

export interface Puzzle {
  readonly config: SeatConfig;
  readonly ctx: SeatCtx;
  readonly universe: Universe;
  readonly persons: readonly ItemId[];
  readonly attrs: readonly (readonly ItemId[])[];
  readonly vacant: readonly ItemId[];
  readonly labels: ReadonlyMap<ItemId, L3>;
  readonly gender: readonly ("M" | "F")[];
  readonly family: ReadonlyMap<ItemId, AttributeDef>;
  readonly rules: Rules;
  /** the solved arrangement */
  readonly solution: Case;
  readonly clues: readonly Clue[];
  readonly steps: readonly Step[];
  readonly seed: string;
}

export function maxCasesFor(d: Difficulty): number {
  return d === "Easy" ? 2 : 3;
}

const ANCHOR_TYPES: ReadonlySet<ClueType> = new Set(["END", "END_LINE", "FROM_END", "MIDDLE", "LINE", "ROLE", "AEND", "FACE", "EITHER_END"]);

interface State {
  cases: Case[];
  placed: Set<ItemId>;
  used: Clue[];
  steps: Step[];
}

function newItemsOf(u: Universe, clue: Clue, placed: ReadonlySet<ItemId>): ItemId[] {
  const out: ItemId[] = [];
  for (const id of clueItems(u.ctx, clue)) if (!placed.has(id) && !out.includes(id)) out.push(id);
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
    const res = st.cases.filter((c) => clueTrue(u.env(c), clue));
    return res.length < st.cases.length && res.length > 0 ? res : null;
  }
  const res = expand(u, st.cases, items, [...st.used, clue], limit + 1);
  return res.length <= limit && res.length > 0 ? res : null;
}

interface SolParts {
  readonly persons: readonly ItemId[];
  readonly facings: readonly ItemId[];
  readonly attrs: readonly (readonly ItemId[])[];
}

function leftoverOk(sol: SolParts, placed: ReadonlySet<ItemId>): boolean {
  if (sol.persons.filter((p) => !placed.has(p)).length > 1) return false;
  if (sol.facings.filter((f) => !placed.has(f)).length > 1) return false;
  for (const fam of sol.attrs) if (fam.filter((a) => !placed.has(a)).length > 1) return false;
  return true;
}

function finish(u: Universe, st: State, sol: SolParts): boolean {
  if (!leftoverOk(sol, st.placed)) return false;
  const rest = u.ids.filter((id) => !st.placed.has(id));
  if (rest.length === 0) return st.cases.length === 1;
  const res = expand(u, st.cases, rest, st.used, 2);
  if (res.length !== 1) return false;
  st.steps.push({ kind: "REST", items: rest, before: st.cases, after: res });
  for (const id of rest) st.placed.add(id);
  st.cases = res;
  return true;
}

/** Order a fixed set of clues into solving steps; null when it needs more than maxCases open cases or is not unique. */
export function planSteps(u: Universe, clues: readonly Clue[], sol: SolParts, maxCases: number): Step[] | null {
  const st: State = { cases: [u.empty()], placed: new Set(), used: [], steps: [] };
  const unused = new Map(clues.map((c) => [clueKey(c), c] as const));
  while (unused.size > 0) {
    let best: { key: string; clue: Clue; res: Case[]; score: number } | null = null;
    for (const [key, clue] of unused) {
      const items = newItemsOf(u, clue, st.placed);
      const res = tryClue(u, st, clue, maxCases);
      if (!res) continue;
      const touches = clueItems(u.ctx, clue).some((id) => st.placed.has(id));
      let score = res.length * 10 + items.length;
      if (items.length === 0) score -= 8;
      if (!touches && st.placed.size > 0 && !ANCHOR_TYPES.has(clue.t)) score += 15;
      if (st.placed.size === 0 && !ANCHOR_TYPES.has(clue.t) && !u.ctx.g.cyclic) score += 6;
      if (!best || score < best.score) best = { key, clue, res, score };
    }
    if (!best) return null;
    apply(u, st, best.clue, best.res);
    unused.delete(best.key);
  }
  if (!finish(u, st, sol)) return null;
  return st.steps;
}

function weightedPick<T extends { w: number }>(rng: Rng, items: readonly T[]): T {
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

function pickGenders(cfg: SeatConfig, seats: readonly number[], rng: Rng): ("M" | "F")[] {
  const g = cfg.geo;
  const n = seats.length;
  if (cfg.gender === "ALTERNATE") {
    const start = rng.chance(0.5) ? 0 : 1;
    return seats.map((s) => ((idxOf(g, s) + start) % 2 === 0 ? "M" : "F"));
  }
  if (cfg.gender === "COUPLES") {
    // seats are paired with a neighbour; each pair is one man and one woman
    const out: ("M" | "F")[] = seats.map(() => "M");
    for (const [a, b] of couplePairs(cfg)) {
      const woman = rng.chance(0.5) ? a : b;
      out[seats.indexOf(woman)] = "F";
    }
    return out;
  }
  if (cfg.gender === "NO_TWO_WOMEN") {
    const women = new Set<number>();
    const target = Math.max(2, Math.floor(n / 2) - 1);
    for (const s of rng.shuffle(seats)) {
      if (women.size >= target) break;
      const l = move(g, s, -1);
      const r = move(g, s, 1);
      if ((l !== null && women.has(l)) || (r !== null && women.has(r))) continue;
      women.add(s);
    }
    return seats.map((s) => (women.has(s) ? "F" : "M"));
  }
  return seats.map(() => (rng.chance(0.5) ? "M" : "F"));
}

/** Pairs of neighbouring seats used for married couples: (0,1), (2,3), ... */
function couplePairs(cfg: SeatConfig): [number, number][] {
  const out: [number, number][] = [];
  for (let s = 0; s + 1 < cfg.persons; s += 2) out.push([s, s + 1]);
  return out;
}

function buildSolution(cfg: SeatConfig, rng: Rng) {
  const g = cfg.geo;
  const n = cfg.persons;
  const allSeats = rng.shuffle(Array.from({ length: g.seats }, (_, s) => s));
  const personSeats = cfg.gender === "COUPLES" ? rng.shuffle(Array.from({ length: n }, (_, s) => s)) : allSeats.slice(0, n);
  const free = allSeats.filter((s) => !personSeats.includes(s)).sort((a, b) => a - b);
  const genders = pickGenders(cfg, personSeats, rng);
  // names: pick by gender, then list persons alphabetically as exams do
  let pairs: { seat: number; name: L3; g: "M" | "F" }[];
  if (cfg.names === "LETTERS") {
    const letters = rng.shuffle(LETTERS.slice(0, Math.max(n + 2, 8))).slice(0, n).sort();
    const order = rng.shuffle(personSeats);
    pairs = letters.map((l, i) => ({ seat: order[i]!, name: { en: l, hi: l, pa: l }, g: genders[personSeats.indexOf(order[i]!)]! }));
  } else {
    const men = rng.shuffle(NAMES.filter((x) => x.g === "M"));
    const women = rng.shuffle(NAMES.filter((x) => x.g === "F"));
    pairs = personSeats.map((seat, i) => {
      const want = cfg.gender ? genders[i]! : rng.chance(0.5) ? "M" : "F";
      const pool: PersonName[] = want === "M" ? (men.length ? men : women) : women.length ? women : men;
      const name = pool.shift()!;
      return { seat, name, g: name.g };
    });
    // first letters must differ so a student can write initials
    const firsts = new Set(pairs.map((p) => p.name.en[0]));
    if (firsts.size !== pairs.length) return null;
  }
  pairs.sort((a, b) => a.name.en.localeCompare(b.name.en));
  const persons = pairs.map((_, i) => `P${i}`);
  const facings = freeFacing(cfg.mode) ? persons.map((p) => `F${p.slice(1)}`) : [];
  const vacant = free.map((_, i) => `V${i}`);
  const labels = new Map<ItemId, L3>();
  pairs.forEach((p, i) => labels.set(persons[i]!, p.name));
  const gender = pairs.map((p) => p.g);
  const value = new Map<ItemId, number>();
  pairs.forEach((p, i) => value.set(persons[i]!, p.seat));
  vacant.forEach((v, i) => value.set(v, free[i]!));
  if (facings.length) {
    let zeros = 0;
    for (const f of facings) {
      const v = rng.chance(0.5) ? 0 : 1;
      zeros += v === 0 ? 1 : 0;
      value.set(f, v);
    }
    if (cfg.mode === "RINGS_MIXED") {
      // inner circle always faces outside
      for (let i = 0; i < persons.length; i += 1) if (lineOf(g, value.get(persons[i]!)!) === 0) value.set(facings[i]!, 1);
    }
    zeros = facings.filter((f) => value.get(f) === 0).length;
    if (zeros < 2 || zeros > facings.length - 2) return null;
    if (cfg.mode === "RINGS_MIXED") {
      // the setup says some in the outer circle face the centre and the others face outside
      const outer = persons.map((p, i) => (lineOf(g, value.get(p)!) === 1 ? value.get(facings[i]!)! : -1)).filter((v) => v >= 0);
      if (!outer.includes(0) || !outer.includes(1)) return null;
    }
  }
  const attrs: ItemId[][] = [];
  const family = new Map<ItemId, AttributeDef>();
  cfg.attrDefs.forEach((def, fi) => {
    const letter = fi === 0 ? "A" : "B";
    const values = rng.shuffle(def.values.map((_, i) => i)).slice(0, n).sort((a, b) => a - b);
    const owners = rng.shuffle(persons);
    const ids = values.map((_, i) => `${letter}${i}`);
    ids.forEach((id, i) => {
      labels.set(id, def.values[values[i]!]!);
      family.set(id, def);
      value.set(id, value.get(owners[i]!)!);
    });
    attrs.push(ids);
  });
  const couples: [number, number][] = [];
  if (cfg.gender === "COUPLES") {
    for (const [a, b] of couplePairs(cfg)) {
      const pa = pairs.findIndex((p) => p.seat === a);
      const pb = pairs.findIndex((p) => p.seat === b);
      couples.push(gender[pa] === "M" ? [pa, pb] : [pb, pa]);
    }
  }
  return { persons, facings, attrs, vacant, labels, gender, family, value, couples };
}

export function generatePuzzle(cfg: SeatConfig, seed: string): Puzzle {
  const maxCases = maxCasesFor(cfg.difficulty);
  for (let attempt = 0; attempt < 120; attempt += 1) {
    const rng = new Rng(`${seed}|${attempt}`);
    const sol = buildSolution(cfg, rng);
    if (!sol) continue;
    const zeroCount = sol.facings.length ? sol.facings.filter((f) => sol.value.get(f) === 0).length : undefined;
    const rules: Rules = {
      facingZeroCount: cfg.mode === "RINGS_MIXED" ? undefined : zeroCount,
      alternate: cfg.gender === "ALTERNATE",
      noTwoWomen: cfg.gender === "NO_TWO_WOMEN",
      couples: cfg.gender === "COUPLES" ? sol.couples : undefined,
      lineOfPerson: cfg.fixedLines && cfg.geo.lines === 2 ? sol.persons.map((p) => lineOf(cfg.geo, sol.value.get(p)!)) : undefined,
    };
    const ctx: SeatCtx = { g: cfg.geo, mode: cfg.mode, persons: cfg.persons, gender: sol.gender };
    const ids = [...sol.persons, ...sol.facings, ...sol.attrs.flat(), ...sol.vacant];
    const u = new Universe(ctx, ids, rules);
    const hidden = u.empty();
    ids.forEach((id, i) => (hidden[i] = sol.value.get(id)!));
    const profile = { ...defaultProfile(ctx, cfg.difficulty), ...(cfg.profile ?? {}), ...(rules.lineOfPerson ? { LINE: 0, SAME_LINE: 0 } : {}) };
    const cands: Weighted[] = candidateClues({ ctx, persons: sol.persons, attrs: sol.attrs.flat(), hasVacant: sol.vacant.length > 0, env: u.env(hidden), difficulty: cfg.difficulty, profile });
    const st: State = { cases: [u.empty()], placed: new Set(), used: [], steps: [] };
    const usedKeys = new Set<string>();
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
        if (st.placed.size === 0) return cfg.geo.cyclic || ANCHOR_TYPES.has(w.clue.t) || w.clue.t === "REL";
        return clueItems(ctx, w.clue).some((id) => st.placed.has(id)) || ANCHOR_TYPES.has(w.clue.t);
      });
      if (pool.length === 0) break;
      const tried = new Set<string>();
      const options: { clue: Clue; res: Case[]; w: number }[] = [];
      for (let k = 0; k < 60 && options.length < 6 && tried.size < pool.length; k += 1) {
        const pick = weightedPick(rng, pool);
        const key = clueKey(pick.clue);
        if (tried.has(key)) continue;
        tried.add(key);
        const res = tryClue(u, st, pick.clue, maxCases);
        if (!res) continue;
        const items = newItemsOf(u, pick.clue, st.placed);
        if (items.filter((id) => id[0] !== "F").length > 2) continue;
        let w = pick.w;
        if (cfg.difficulty !== "Easy" && res.length > 1) w *= 1.6;
        if (res.length === 1 && st.cases.length === 1) w *= cfg.difficulty === "Hard" ? 0.5 : 0.9;
        if (cfg.mustUse?.includes(pick.clue.t) && !st.used.some((c) => c.t === pick.clue.t)) w *= 4;
        options.push({ clue: pick.clue, res, w });
      }
      if (options.length === 0) continue;
      const chosen = weightedPick(rng, options);
      apply(u, st, chosen.clue, chosen.res);
      usedKeys.add(clueKey(chosen.clue));
    }
    if (!ok) continue;

    // drop clues the solving path does not need
    let clues = [...st.used];
    let steps = planSteps(u, clues, sol, maxCases);
    if (!steps) continue;
    for (const c of rng.shuffle(clues)) {
      if (cfg.mustUse?.includes(c.t) && clues.filter((x) => x.t === c.t).length === 1) continue;
      const trial = clues.filter((x) => x !== c);
      const s = planSteps(u, trial, sol, maxCases);
      if (s) {
        clues = trial;
        steps = s;
      }
    }
    if (cfg.mustUse && !cfg.mustUse.every((t) => clues.some((c) => c.t === t))) continue;
    const minClues = cfg.minClues ?? Math.max(4, Math.ceil(cfg.persons / 2) + 1);
    if (clues.length < minClues) {
      const have = new Set(clues.map(clueKey));
      const extras = rng
        .shuffle(cands.filter((w) => !have.has(clueKey(w.clue)) && clueItems(ctx, w.clue).filter((id) => id[0] !== "F").length === 2))
        .sort((a, b) => b.w - a.w);
      for (const e of extras) {
        if (clues.length >= minClues) break;
        const trial = [...clues, e.clue];
        const s = planSteps(u, trial, sol, maxCases);
        if (s) {
          clues = trial;
          steps = s;
          have.add(clueKey(e.clue));
        }
      }
    }
    if (clues.length < minClues) continue;
    if (cfg.maxClues && clues.length > cfg.maxClues) continue;
    const target: Difficulty = attempt < 60 ? cfg.difficulty : cfg.difficulty === "Hard" ? "Medium" : cfg.difficulty;
    if (cfg.strictDifficulty ? !difficultyOk(steps, cfg.difficulty) : attempt < 95 && !difficultyOk(steps, target)) continue;
    // final safety: the clue set has exactly one solution (up to turning the table)
    const all = solveAll(u, clues, 2);
    if (all.length !== 1) continue;
    const final = steps[steps.length - 1]!.after[0]!;
    if (!all[0]!.every((v, i) => v === final[i])) continue;

    return {
      config: cfg,
      ctx,
      universe: u,
      persons: sol.persons,
      attrs: sol.attrs,
      vacant: sol.vacant,
      labels: sol.labels,
      gender: sol.gender,
      family: sol.family,
      rules,
      solution: final,
      clues: printOrder(steps, rng, cfg.difficulty),
      steps,
      seed,
    };
  }
  throw new Error(`seating-v2: no puzzle for ${cfg.geo.kind}/${cfg.mode} ${cfg.difficulty} seed ${seed}`);
}

/** Exams do not print clues in solving order; easier sets stay closer to it. */
function printOrder(steps: readonly Step[], rng: Rng, d: Difficulty): Clue[] {
  const solving = steps.filter((s) => s.clue).map((s) => s.clue!);
  if (d === "Easy") {
    const out = [...solving];
    for (let i = 0; i + 1 < out.length; i += 2) if (rng.chance(0.4)) [out[i], out[i + 1]] = [out[i + 1]!, out[i]!];
    return out;
  }
  return rng.shuffle(solving);
}

export function seatOf(puz: Puzzle, id: ItemId): number {
  return puz.solution[puz.universe.index.get(id)!]!;
}

export function facingOf(puz: Puzzle, p: ItemId): number {
  return puz.universe.env(puz.solution).facing(p);
}

export function personAt(puz: Puzzle, s: number): ItemId | undefined {
  return puz.persons.find((p) => seatOf(puz, p) === s);
}

export function attrOf(puz: Puzzle, p: ItemId, fam: number): ItemId | undefined {
  return puz.attrs[fam]?.find((a) => seatOf(puz, a) === seatOf(puz, p));
}
