import { clueItems, clueTrue, type Clue } from "./clues.ts";
import { itemClass, type Frame, type ItemId } from "./model.ts";

/** A (partial) placement: position per item index, -1 when not placed. */
export type Case = Int16Array;

export class Universe {
  readonly ids: readonly ItemId[];
  readonly index: ReadonlyMap<ItemId, number>;
  /** occupancy group of each item: 0 = persons and vacant markers, 1 = first attribute, 2 = second attribute */
  readonly occGroup: readonly number[];
  readonly groupSize: readonly number[];
  readonly vacantIdx: readonly number[];

  constructor(readonly frame: Frame, ids: readonly ItemId[]) {
    this.ids = ids;
    const index = new Map<ItemId, number>();
    ids.forEach((id, i) => index.set(id, i));
    this.index = index;
    this.occGroup = ids.map((id) => {
      const c = itemClass(id);
      return c === "A" ? 1 : c === "B" ? 2 : 0;
    });
    const sizes = [0, 0, 0];
    for (const g of this.occGroup) sizes[g]! += 1;
    this.groupSize = sizes;
    this.vacantIdx = ids.map((id, i) => (id[0] === "V" ? i : -1)).filter((i) => i >= 0);
  }

  empty(): Case {
    return new Int16Array(this.ids.length).fill(-1);
  }

  capacityOf(item: number): number {
    return this.occGroup[item] === 0 && this.ids[item]![0] === "P" ? this.frame.capacity : 1;
  }

  /** Can item be put at q in case c (occupancy, vacant-marker order)? */
  canPlace(c: Case, item: number, q: number): boolean {
    const g = this.occGroup[item]!;
    let here = 0;
    let vacantHere = false;
    for (let j = 0; j < c.length; j += 1) {
      if (c[j] === q && this.occGroup[j] === g) {
        here += 1;
        if (this.ids[j]![0] === "V") vacantHere = true;
      }
    }
    const isVacant = this.ids[item]![0] === "V";
    if (isVacant && here > 0) return false;
    if (!isVacant && vacantHere) return false;
    if (here >= this.capacityOf(item)) return false;
    if (isVacant) {
      for (const j of this.vacantIdx) {
        if (j === item || c[j]! < 0) continue;
        if (j < item && !(c[j]! < q)) return false;
        if (j > item && !(c[j]! > q)) return false;
      }
    }
    return true;
  }

  /** After a placement: can the rest of each occupancy group still fill the empty positions? */
  feasible(c: Case): boolean {
    const size = this.frame.size;
    for (let g = 0; g < 3; g += 1) {
      if (this.groupSize[g] === 0) continue;
      const filled = new Uint8Array(size);
      let placed = 0;
      for (let j = 0; j < c.length; j += 1) {
        if (this.occGroup[j] === g && c[j]! >= 0) {
          filled[c[j]!] = 1;
          placed += 1;
        }
      }
      let emptyCount = 0;
      for (let q = 0; q < size; q += 1) if (!filled[q]) emptyCount += 1;
      const spare = Math.max(0, size - this.groupSize[g]!); // positions this group may leave empty
      if (emptyCount - spare > this.groupSize[g]! - placed) return false;
      // attributes must sit where a person (not a vacant marker) can be
      if (g > 0) {
        for (let j = 0; j < c.length; j += 1) {
          if (this.occGroup[j] === g && c[j]! >= 0) {
            for (const v of this.vacantIdx) if (c[v] === c[j]) return false;
          }
        }
      }
    }
    return true;
  }

  posFn(c: Case): (id: ItemId) => number {
    return (id: ItemId) => {
      const i = this.index.get(id);
      if (i == null) throw new Error("Unknown item " + id);
      const p = c[i]!;
      if (p < 0) throw new Error("Item not placed " + id);
      return p;
    };
  }
}

interface PreparedClue {
  clue: Clue;
  items: number[];
}

function prepare(u: Universe, clues: readonly Clue[]): PreparedClue[] {
  return clues.map((clue) => ({ clue, items: clueItems(clue).map((id) => u.index.get(id)!) }));
}

/**
 * Place `newItems` (in that order) in every way that keeps all `clues`
 * whose items are placed true. Returns the extended cases.
 */
export function expand(
  u: Universe,
  cases: readonly Case[],
  newItems: readonly ItemId[],
  clues: readonly Clue[],
  limit = Infinity,
): Case[] {
  const prepared = prepare(u, clues);
  const order = newItems.map((id) => u.index.get(id)!);
  const byItem = new Map<number, PreparedClue[]>();
  for (const pc of prepared) for (const i of pc.items) {
    if (!byItem.has(i)) byItem.set(i, []);
    byItem.get(i)!.push(pc);
  }
  const out: Case[] = [];
  const size = u.frame.size;

  const check = (c: Case, item: number): boolean => {
    const list = byItem.get(item);
    if (!list) return true;
    const pos = u.posFn(c);
    for (const pc of list) {
      if (pc.items.some((j) => c[j]! < 0)) continue;
      if (!clueTrue(u.frame, pc.clue, pos)) return false;
    }
    return true;
  };

  const rec = (c: Case, k: number): void => {
    if (out.length >= limit) return;
    if (k === order.length) {
      out.push(c.slice() as Case);
      return;
    }
    const item = order[k]!;
    if (c[item]! >= 0) {
      rec(c, k + 1);
      return;
    }
    for (let q = 0; q < size; q += 1) {
      if (!u.canPlace(c, item, q)) continue;
      c[item] = q;
      if (u.feasible(c) && check(c, item)) rec(c, k + 1);
      c[item] = -1;
      if (out.length >= limit) return;
    }
  };

  for (const start of cases) {
    // clues among already placed items must hold too
    const c = start.slice() as Case;
    const pos = u.posFn(c);
    const ok = prepared.every((pc) => pc.items.some((j) => c[j]! < 0) || clueTrue(u.frame, pc.clue, pos));
    if (!ok) continue;
    rec(c, 0);
    if (out.length >= limit) break;
  }
  return out;
}

/** Number of complete solutions (stops at `limit`). */
export function countSolutions(u: Universe, clues: readonly Clue[], limit = 2): number {
  // place the most constrained items first
  const degree = new Map<ItemId, number>();
  for (const c of clues) for (const id of clueItems(c)) degree.set(id, (degree.get(id) ?? 0) + 1);
  const order = [...u.ids].sort((a, b) => (degree.get(b) ?? 0) - (degree.get(a) ?? 0));
  return expand(u, [u.empty()], order, clues, limit).length;
}

export function solveAll(u: Universe, clues: readonly Clue[], limit = 3): Case[] {
  const degree = new Map<ItemId, number>();
  for (const c of clues) for (const id of clueItems(c)) degree.set(id, (degree.get(id) ?? 0) + 1);
  const order = [...u.ids].sort((a, b) => (degree.get(b) ?? 0) - (degree.get(a) ?? 0));
  return expand(u, [u.empty()], order, clues, limit);
}

/** Distinct cases after restricting to the given items (others reset to -1). */
export function project(u: Universe, cases: readonly Case[], keep: ReadonlySet<ItemId>): Case[] {
  const seen = new Set<string>();
  const out: Case[] = [];
  for (const c of cases) {
    const p = c.slice() as Case;
    for (let i = 0; i < p.length; i += 1) if (!keep.has(u.ids[i]!)) p[i] = -1;
    const key = p.join(",");
    if (!seen.has(key)) {
      seen.add(key);
      out.push(p);
    }
  }
  return out;
}

export function caseKey(c: Case): string {
  return c.join(",");
}
