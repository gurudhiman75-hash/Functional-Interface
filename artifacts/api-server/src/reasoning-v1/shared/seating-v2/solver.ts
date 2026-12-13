import { clueItems, clueTrue, type Clue, type EvalEnv, type SeatCtx } from "./clues";
import { freeFacing, idxOf, lineOf, move, seatFacing, type ItemId } from "./model";

/** A (partial) arrangement: seat (or facing value for F items) per item, -1 when open. */
export type Case = Int16Array;

export interface Rules {
  /** persons facing north / the centre, when each person's facing is free */
  readonly facingZeroCount?: number;
  /** men and women sit alternately */
  readonly alternate?: boolean;
  /** no two women sit next to each other */
  readonly noTwoWomen?: boolean;
  /** married couples (person indices) who sit side by side */
  readonly couples?: readonly (readonly [number, number])[];
  /** row / circle of each person (by person index) when the setup states who sits where */
  readonly lineOfPerson?: readonly number[];
}

export class Universe {
  readonly ids: readonly ItemId[];
  readonly index: ReadonlyMap<ItemId, number>;
  readonly persons: readonly number[];
  readonly facings: readonly number[];
  readonly vacants: readonly number[];
  /** attribute families as item-index lists */
  readonly families: readonly (readonly number[])[];

  constructor(
    readonly ctx: SeatCtx,
    ids: readonly ItemId[],
    readonly rules: Rules,
  ) {
    this.ids = ids;
    this.index = new Map(ids.map((id, i) => [id, i] as const));
    const of = (c: string) => ids.map((id, i) => (id[0] === c ? i : -1)).filter((i) => i >= 0);
    this.persons = of("P");
    this.facings = of("F");
    this.vacants = of("V");
    this.families = [of("A"), of("B")].filter((f) => f.length > 0);
  }

  empty(): Case {
    return new Int16Array(this.ids.length).fill(-1);
  }

  isSeatItem(i: number): boolean {
    return this.ids[i]![0] !== "F";
  }

  env(c: Case): EvalEnv {
    const g = this.ctx.g;
    const mode = this.ctx.mode;
    const seat = (id: ItemId) => c[this.index.get(id)!]!;
    const facing = (p: ItemId) => (freeFacing(mode) ? c[this.index.get(`F${p.slice(1)}`)!]! : seatFacing(g, mode, seat(p)));
    const vacantSeats = () => this.vacants.map((i) => c[i]!).filter((s) => s >= 0);
    return { ctx: this.ctx, seat, facing, vacantSeats };
  }

  private anySeatPlaced(c: Case): boolean {
    for (let i = 0; i < c.length; i += 1) if (c[i]! >= 0 && this.isSeatItem(i)) return true;
    return false;
  }

  /** Values item i may take in case c. */
  domain(c: Case, i: number): number[] {
    const id = this.ids[i]!;
    const g = this.ctx.g;
    if (id[0] === "F") return [0, 1];
    const seats = Array.from({ length: g.seats }, (_, s) => s);
    const symmetric = g.period > 0 && !this.anySeatPlaced(c);
    const base = symmetric ? seats.filter((s) => idxOf(g, s) < g.period) : seats;
    if (id[0] === "P" || id[0] === "V") {
      const used = new Set<number>();
      for (const j of [...this.persons, ...this.vacants]) if (c[j]! >= 0) used.add(c[j]!);
      let out = base.filter((s) => !used.has(s));
      const fixed = this.rules.lineOfPerson;
      if (fixed && id[0] === "P") {
        const line = fixed[this.persons.indexOf(i)]!;
        out = out.filter((s) => lineOf(g, s) === line);
      }
      if (id[0] === "V") {
        // vacant markers are kept in seat order so each layout is counted once
        for (const j of this.vacants) {
          if (j === i || c[j]! < 0) continue;
          out = out.filter((s) => (j < i ? c[j]! < s : c[j]! > s));
        }
      }
      // a seat already holding an attribute value is a person's seat
      return out;
    }
    const fam = this.families.find((f) => f.includes(i))!;
    const used = new Set(fam.map((j) => c[j]!).filter((s) => s >= 0));
    const vac = new Set(this.vacants.map((j) => c[j]!).filter((s) => s >= 0));
    return base.filter((s) => !used.has(s) && !vac.has(s));
  }

  /** Global rules that can be checked on a partial case. */
  globalOk(c: Case): boolean {
    const g = this.ctx.g;
    // attribute values may not sit on a vacant seat; a person's seat may not hold a vacant marker
    if (this.vacants.length) {
      const vac = new Set(this.vacants.map((j) => c[j]!).filter((s) => s >= 0));
      for (const fam of this.families) for (const j of fam) if (c[j]! >= 0 && vac.has(c[j]!)) return false;
      // seats left for persons must still exist for every attribute seat chosen
      const personSeats = new Set(this.persons.map((j) => c[j]!).filter((s) => s >= 0));
      const freePersons = this.persons.filter((j) => c[j]! < 0).length;
      for (const fam of this.families) {
        const orphan = fam.filter((j) => c[j]! >= 0 && !personSeats.has(c[j]!)).length;
        if (orphan > freePersons) return false;
      }
    }
    if (this.rules.facingZeroCount !== undefined) {
      let zero = 0;
      let one = 0;
      for (const j of this.facings) {
        if (c[j] === 0) zero += 1;
        else if (c[j] === 1) one += 1;
      }
      if (zero > this.rules.facingZeroCount || one > this.facings.length - this.rules.facingZeroCount) return false;
    }
    if (this.rules.alternate || this.rules.noTwoWomen) {
      const gender = this.ctx.gender!;
      const at = new Map<number, number>();
      this.persons.forEach((j, k) => {
        if (c[j]! >= 0) at.set(c[j]!, k);
      });
      for (const [s, k] of at) {
        const nxt = move(g, s, 1);
        if (nxt === null || lineOf(g, nxt) !== lineOf(g, s)) continue;
        const other = at.get(nxt);
        if (other === undefined) continue;
        if (this.rules.alternate && gender[k] === gender[other]) return false;
        if (this.rules.noTwoWomen && gender[k] === "F" && gender[other] === "F") return false;
      }
    }
    if (this.rules.couples) {
      for (const [a, b] of this.rules.couples) {
        const sa = c[this.persons[a]!]!;
        const sb = c[this.persons[b]!]!;
        if (sa < 0 || sb < 0) continue;
        if (lineOf(g, sa) !== lineOf(g, sb) || (move(g, sa, 1) !== sb && move(g, sa, -1) !== sb)) return false;
      }
    }
    return true;
  }

  /** Every item placed and every attribute on a person's seat. */
  completeOk(c: Case): boolean {
    for (let i = 0; i < c.length; i += 1) if (c[i]! < 0) return false;
    const personSeats = new Set(this.persons.map((j) => c[j]!));
    for (const fam of this.families) for (const j of fam) if (!personSeats.has(c[j]!)) return false;
    return true;
  }
}

/**
 * Extend each case by placing `items` in every way allowed by `clues` and the
 * global rules. Stops after `limit` results.
 */
export function expand(u: Universe, cases: readonly Case[], items: readonly ItemId[], clues: readonly Clue[], limit: number): Case[] {
  const idx = items.map((id) => u.index.get(id)!);
  const clueIdx = clues.map((cl) => clueItems(u.ctx, cl).map((id) => u.index.get(id)!));
  const out: Case[] = [];
  const check = (c: Case, item: number): boolean => {
    if (!u.globalOk(c)) return false;
    const env = u.env(c);
    for (let k = 0; k < clues.length; k += 1) {
      const need = clueIdx[k]!;
      if (!need.includes(item)) continue;
      if (need.some((j) => c[j]! < 0)) continue;
      if (!clueTrue(env, clues[k]!)) return false;
    }
    return true;
  };
  const rec = (c: Case, k: number): void => {
    if (out.length >= limit) return;
    if (k === idx.length) {
      if (c.every((v) => v >= 0) && !u.completeOk(c)) return;
      out.push(c.slice());
      return;
    }
    const i = idx[k]!;
    if (c[i]! >= 0) {
      rec(c, k + 1);
      return;
    }
    for (const v of u.domain(c, i)) {
      c[i] = v;
      if (check(c, i)) rec(c, k + 1);
      c[i] = -1;
      if (out.length >= limit) return;
    }
  };
  for (const base of cases) {
    rec(base.slice(), 0);
    if (out.length >= limit) break;
  }
  return out;
}

/** Count complete solutions of a clue set (up to the table's rotations), at most `limit`. */
export function solveAll(u: Universe, clues: readonly Clue[], limit: number): Case[] {
  const degree = new Map<ItemId, number>();
  for (const c of clues) for (const id of clueItems(u.ctx, c)) degree.set(id, (degree.get(id) ?? 0) + 1);
  const order = [...u.ids].sort((a, b) => (degree.get(b) ?? 0) - (degree.get(a) ?? 0));
  return expand(u, [u.empty()], order, clues, limit);
}
