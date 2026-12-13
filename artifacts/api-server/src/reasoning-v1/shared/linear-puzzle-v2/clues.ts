import {
  MONTH_DAYS,
  bijective,
  groupCount,
  groupOf,
  itemClass,
  subOf,
  type Difficulty,
  type Frame,
  type ItemId,
} from "./model.ts";

// Positions are indices 0..size-1. Linear frames: 0 is the bottom / the
// earliest. FLAT frames: group = floor (0 = floor 1), sub = flat (0 = west).
// YEAR frames: positions sorted by year, so 0 is the oldest person.

export type Clue =
  | Readonly<{ t: "AT"; x: ItemId; p: number }>
  | Readonly<{ t: "NOT_AT"; x: ItemId; p: number }>
  | Readonly<{ t: "GROUP"; x: ItemId; g: number }>
  | Readonly<{ t: "NOT_GROUP"; x: ItemId; g: number }>
  | Readonly<{ t: "SUB"; x: ItemId; s: number }>
  | Readonly<{ t: "NOT_SUB"; x: ItemId; s: number }>
  | Readonly<{ t: "PARITY"; x: ItemId; even: boolean }>
  | Readonly<{ t: "RANGE"; x: ItemId; dir: 1 | -1; k: number }>
  | Readonly<{ t: "PARITY_RANGE"; x: ItemId; even: boolean; dir: 1 | -1; k: number }>
  | Readonly<{ t: "EXTREME"; x: ItemId }>
  | Readonly<{ t: "DIST"; x: ItemId; y: ItemId; d: number }>
  | Readonly<{ t: "FLOOR_DIST"; x: ItemId; y: ItemId; d: number }>
  | Readonly<{ t: "GAP"; x: ItemId; y: ItemId; g: number }>
  | Readonly<{ t: "ORDER"; x: ItemId; y: ItemId }>
  | Readonly<{ t: "NOT_ADJ"; x: ItemId; y: ItemId }>
  | Readonly<{ t: "COUNT_EQ"; x: ItemId; y: ItemId }>
  | Readonly<{ t: "SAME_GROUP"; x: ItemId; y: ItemId }>
  | Readonly<{ t: "EAST"; x: ItemId; y: ItemId }>
  | Readonly<{ t: "SAME_SUB"; x: ItemId; y: ItemId }>
  | Readonly<{ t: "LINK"; x: ItemId; y: ItemId }>
  | Readonly<{ t: "NOT_LINK"; x: ItemId; y: ItemId }>
  | Readonly<{ t: "MONTH_DAYS"; x: ItemId; days: 30 | 31 }>
  | Readonly<{ t: "AGE_DIFF"; x: ItemId; y: ItemId; d: number }>
  | Readonly<{ t: "AGE_SUM"; x: ItemId; y: ItemId; s: number }>
  | Readonly<{ t: "VACANT_NEXT"; x: ItemId; dir: 1 | -1; v: readonly ItemId[] }>
  | Readonly<{ t: "VACANT_AT"; p: number; v: readonly ItemId[] }>;

export type ClueType = Clue["t"];

export function clueItems(c: Clue): ItemId[] {
  switch (c.t) {
    case "VACANT_AT":
      return [...c.v];
    case "VACANT_NEXT":
      return [c.x, ...c.v];
    case "DIST":
    case "FLOOR_DIST":
    case "GAP":
    case "ORDER":
    case "NOT_ADJ":
    case "COUNT_EQ":
    case "SAME_GROUP":
    case "EAST":
    case "SAME_SUB":
    case "LINK":
    case "NOT_LINK":
    case "AGE_DIFF":
    case "AGE_SUM":
      return [c.x, c.y];
    default:
      return [c.x];
  }
}

export function clueKey(c: Clue): string {
  return JSON.stringify(c);
}

/** 1-based number of the floor / position used in parity and range clues. */
function level(frame: Frame, p: number): number {
  return frame.kind === "FLAT" ? groupOf(frame, p) : p;
}
function topLevel(frame: Frame): number {
  return frame.kind === "FLAT" ? groupCount(frame) - 1 : frame.size - 1;
}

export function yearAt(frame: Frame, p: number): number {
  return frame.values![p]!;
}
export function ageAt(frame: Frame, p: number): number {
  return frame.referenceYear! - yearAt(frame, p);
}
export function monthAt(frame: Frame, p: number): number {
  // month number 1..12 of the group
  return frame.values![groupOf(frame, p)]!;
}

/** Truth of a clue when every item it mentions is placed. */
export function clueTrue(frame: Frame, c: Clue, pos: (id: ItemId) => number, occupied?: (p: number) => boolean): boolean {
  switch (c.t) {
    case "AT":
      return pos(c.x) === c.p;
    case "NOT_AT":
      return pos(c.x) !== c.p;
    case "GROUP":
      return groupOf(frame, pos(c.x)) === c.g;
    case "NOT_GROUP":
      return groupOf(frame, pos(c.x)) !== c.g;
    case "SUB":
      return subOf(frame, pos(c.x)) === c.s;
    case "NOT_SUB":
      return subOf(frame, pos(c.x)) !== c.s;
    case "PARITY":
      return ((level(frame, pos(c.x)) + 1) % 2 === 0) === c.even;
    case "RANGE":
      return c.dir === 1 ? level(frame, pos(c.x)) > c.k : level(frame, pos(c.x)) < c.k;
    case "PARITY_RANGE": {
      const l = level(frame, pos(c.x));
      return ((l + 1) % 2 === 0) === c.even && (c.dir === 1 ? l > c.k : l < c.k);
    }
    case "EXTREME": {
      const l = level(frame, pos(c.x));
      return l === 0 || l === topLevel(frame);
    }
    case "DIST": {
      const a = pos(c.x), b = pos(c.y);
      if (frame.kind === "FLAT") return subOf(frame, a) === subOf(frame, b) && groupOf(frame, a) - groupOf(frame, b) === c.d;
      return a - b === c.d;
    }
    case "FLOOR_DIST":
      return groupOf(frame, pos(c.x)) - groupOf(frame, pos(c.y)) === c.d;
    case "GAP":
      return Math.abs(pos(c.x) - pos(c.y)) === c.g + 1;
    case "ORDER":
      return level(frame, pos(c.x)) > level(frame, pos(c.y));
    case "NOT_ADJ":
      return Math.abs(pos(c.x) - pos(c.y)) !== 1;
    case "COUNT_EQ":
      return frame.size - 1 - pos(c.x) === pos(c.y);
    case "SAME_GROUP":
      return groupOf(frame, pos(c.x)) === groupOf(frame, pos(c.y));
    case "EAST": {
      const a = pos(c.x), b = pos(c.y);
      return groupOf(frame, a) === groupOf(frame, b) && subOf(frame, a) === subOf(frame, b) + 1;
    }
    case "SAME_SUB":
      return subOf(frame, pos(c.x)) === subOf(frame, pos(c.y));
    case "LINK":
      return pos(c.x) === pos(c.y);
    case "NOT_LINK":
      return pos(c.x) !== pos(c.y);
    case "MONTH_DAYS":
      return MONTH_DAYS[monthAt(frame, pos(c.x)) - 1] === c.days;
    case "AGE_DIFF":
      return yearAt(frame, pos(c.y)) - yearAt(frame, pos(c.x)) === c.d;
    case "AGE_SUM":
      return ageAt(frame, pos(c.x)) + ageAt(frame, pos(c.y)) === c.s;
    case "VACANT_AT":
      return c.v.some((v) => pos(v) === c.p);
    case "VACANT_NEXT": {
      const q = pos(c.x) + c.dir;
      return q >= 0 && q < frame.size && c.v.some((v) => pos(v) === q);
    }
  }
  void occupied;
  return false;
}

// ---------------------------------------------------------------------------
// Candidate clues true in the hidden solution

export type Weighted = { clue: Clue; w: number };

export type ClueProfile = Readonly<Partial<Record<ClueType, number>>>;

/** Default weights per difficulty; frames switch off what does not apply. */
export function defaultProfile(frame: Frame, difficulty: Difficulty): ClueProfile {
  const easy = difficulty === "Easy";
  const hard = difficulty === "Hard";
  const base: Record<string, number> = {
    AT: easy ? 5 : hard ? 0.5 : 1.5,
    NOT_AT: hard ? 1.5 : 0.6,
    GROUP: easy ? 3 : hard ? 1 : 2,
    NOT_GROUP: hard ? 1.2 : 0.6,
    SUB: easy ? 2 : 1.5,
    NOT_SUB: 0.6,
    PARITY: easy ? 1 : 1.2,
    RANGE: easy ? 1 : 2,
    PARITY_RANGE: easy ? 0.5 : hard ? 3 : 2,
    EXTREME: hard ? 2 : 1,
    DIST: easy ? 4 : 3,
    FLOOR_DIST: 2,
    GAP: easy ? 2 : 3,
    ORDER: easy ? 0.6 : 1,
    NOT_ADJ: hard ? 1.2 : 0.4,
    COUNT_EQ: hard ? 1.5 : easy ? 0 : 0.6,
    SAME_GROUP: 2,
    EAST: 3,
    SAME_SUB: 1,
    LINK: easy ? 3 : hard ? 1.2 : 2,
    NOT_LINK: hard ? 1.2 : 0.5,
    MONTH_DAYS: hard ? 2.5 : 1.5,
    AGE_DIFF: easy ? 3 : 3,
    AGE_SUM: hard ? 1.5 : 0.5,
    VACANT_NEXT: 1.5,
    VACANT_AT: 0.8,
  };
  return base as ClueProfile;
}

export interface CandidateInput {
  readonly frame: Frame;
  readonly solution: ReadonlyMap<ItemId, number>;
  readonly persons: readonly ItemId[];
  readonly attrs: readonly ItemId[];
  readonly vacant: readonly ItemId[];
  readonly profile: ClueProfile;
  readonly difficulty: Difficulty;
}

export function candidateClues(input: CandidateInput): Weighted[] {
  const { frame, solution, persons, attrs, vacant, profile } = input;
  const out: Weighted[] = [];
  const P = (id: ItemId) => solution.get(id)!;
  const add = (clue: Clue, w: number) => {
    if (!(w > 0)) return;
    if (!clueTrue(frame, clue, P)) throw new Error("internal: candidate clue false " + clueKey(clue));
    out.push({ clue, w });
  };
  const wt = (t: ClueType) => profile[t] ?? 0;
  const refs = [...persons, ...attrs];
  const sameOwner = (a: ItemId, b: ItemId) => P(a) === P(b) && (itemClass(a) !== "P" || itemClass(b) !== "P");
  const kind = frame.kind;
  const linear = kind !== "FLAT";
  const top = linear ? frame.size - 1 : groupCount(frame) - 1;
  const lvl = (id: ItemId) => (linear ? P(id) : groupOf(frame, P(id)));

  for (const x of refs) {
    const attr = itemClass(x) !== "P";
    const aw = attr ? 0.7 : 1; // fewer single-item clues about attributes
    const p = P(x);
    if (kind !== "MONTH_DATE" && kind !== "DAY_SLOT") add({ t: "AT", x, p }, wt("AT") * aw / (kind === "FLAT" ? 2 : 1));
    if (kind === "MONTH_DATE" || kind === "DAY_SLOT") add({ t: "AT", x, p }, wt("AT") * aw * 0.6);
    for (let q = 0; q < frame.size; q += 1) {
      if (q !== p && (linear || kind === "FLAT")) {
        if (kind === "FLAT") continue;
        add({ t: "NOT_AT", x, p: q }, (wt("NOT_AT") * aw) / Math.max(1, frame.size / 3));
      }
    }
    if (frame.perGroup > 1) {
      const g = groupOf(frame, p);
      add({ t: "GROUP", x, g }, wt("GROUP") * aw);
      for (let h = 0; h < groupCount(frame); h += 1) if (h !== g) add({ t: "NOT_GROUP", x, g: h }, (wt("NOT_GROUP") * aw) / groupCount(frame));
      if (kind !== "FLAT" || frame.perGroup > 1) {
        add({ t: "SUB", x, s: subOf(frame, p) }, wt("SUB") * aw * (kind === "FLAT" ? 0.8 : 1));
        if (frame.perGroup > 2) for (let s = 0; s < frame.perGroup; s += 1) if (s !== subOf(frame, p)) add({ t: "NOT_SUB", x, s }, wt("NOT_SUB") * aw / frame.perGroup);
      }
    }
    if (kind === "FLOOR" || kind === "BOX" || kind === "FLAT") {
      const even = (lvl(x) + 1) % 2 === 0;
      add({ t: "PARITY", x, even }, wt("PARITY") * aw);
      for (let k = 1; k < top; k += 1) {
        if (lvl(x) > k) {
          add({ t: "RANGE", x, dir: 1, k }, (wt("RANGE") * aw) / top);
          add({ t: "PARITY_RANGE", x, even, dir: 1, k }, (wt("PARITY_RANGE") * aw) / top);
        }
        if (lvl(x) < k) {
          add({ t: "RANGE", x, dir: -1, k }, (wt("RANGE") * aw) / top);
          add({ t: "PARITY_RANGE", x, even, dir: -1, k }, (wt("PARITY_RANGE") * aw) / top);
        }
      }
    }
    if (kind === "DAY" || kind === "MONTH") {
      for (let k = 1; k < top; k += 1) {
        if (p > k) add({ t: "RANGE", x, dir: 1, k }, (wt("RANGE") * aw) / top);
        if (p < k) add({ t: "RANGE", x, dir: -1, k }, (wt("RANGE") * aw) / top);
      }
    }
    if ((kind === "FLOOR" || kind === "BOX" || kind === "DAY" || kind === "FLAT") && (lvl(x) === 0 || lvl(x) === top)) {
      add({ t: "EXTREME", x }, wt("EXTREME") * aw);
    }
    if (kind === "MONTH" || kind === "MONTH_DATE") {
      const days = MONTH_DAYS[monthAt(frame, p) - 1];
      if (days === 30 || days === 31) add({ t: "MONTH_DAYS", x, days }, wt("MONTH_DAYS") * aw);
    }
    if (kind === "YEAR" && (p === 0 || p === frame.size - 1)) add({ t: "AT", x, p }, wt("AT") * aw * 1.5);
    if (vacant.length > 0 && itemClass(x) === "P" && (kind === "FLOOR" || kind === "BOX")) {
      for (const dir of [1, -1] as const) {
        const q = p + dir;
        if (q >= 0 && q < frame.size && vacant.some((v) => P(v) === q)) add({ t: "VACANT_NEXT", x, dir, v: vacant }, wt("VACANT_NEXT"));
      }
    }
  }

  if (vacant.length > 0 && (kind === "FLOOR" || kind === "BOX")) {
    for (const v of vacant) add({ t: "VACANT_AT", p: P(v), v: vacant }, wt("VACANT_AT"));
  }

  for (const x of refs) {
    for (const y of refs) {
      if (x === y || sameOwner(x, y)) continue;
      const bothAttr = itemClass(x) !== "P" && itemClass(y) !== "P";
      const pw = bothAttr ? 0.4 : 1;
      const a = P(x), b = P(y);
      if (kind === "FLAT") {
        const ga = groupOf(frame, a), gb = groupOf(frame, b);
        const sa = subOf(frame, a), sb = subOf(frame, b);
        if (sa === sb && ga > gb) add({ t: "DIST", x, y, d: ga - gb }, (wt("DIST") * pw) / (ga - gb));
        if (sa !== sb && ga > gb) add({ t: "FLOOR_DIST", x, y, d: ga - gb }, (wt("FLOOR_DIST") * pw) / (ga - gb));
        if (ga === gb && sa === sb + 1) add({ t: "EAST", x, y }, wt("EAST") * pw);
        if (ga === gb && x < y) add({ t: "SAME_GROUP", x, y }, wt("SAME_GROUP") * pw * 0.7);
        if (sa === sb && ga !== gb && x < y) add({ t: "SAME_SUB", x, y }, wt("SAME_SUB") * pw * 0.5);
        if (ga > gb) add({ t: "ORDER", x, y }, wt("ORDER") * pw * 0.5);
        continue;
      }
      if (kind === "YEAR") {
        if (b > a) add({ t: "AGE_DIFF", x, y, d: frame.values![b]! - frame.values![a]! }, wt("AGE_DIFF") * pw);
        if (b > a) add({ t: "ORDER", x: y, y: x }, wt("ORDER") * pw * 0.6);
        if (x < y) add({ t: "AGE_SUM", x, y, s: (frame.referenceYear! - frame.values![a]!) + (frame.referenceYear! - frame.values![b]!) }, wt("AGE_SUM") * pw);
        if (x < y && Math.abs(a - b) > 1 && bijective(frame)) add({ t: "GAP", x, y, g: Math.abs(a - b) - 1 }, wt("GAP") * pw * 0.6);
        continue;
      }
      const delta = a - b;
      if (delta > 0) {
        if (kind === "MONTH" || kind === "MONTH_DATE" || kind === "DAY_SLOT") {
          if (delta === 1) add({ t: "DIST", x, y, d: 1 }, wt("DIST") * pw);
        } else if (delta <= 3) {
          add({ t: "DIST", x, y, d: delta }, (wt("DIST") * pw) / delta);
        }
        add({ t: "ORDER", x, y }, wt("ORDER") * pw);
      }
      if (x < y) {
        const gap = Math.abs(delta) - 1;
        if (gap >= 1 && gap <= 4) {
          if (bijective(frame) || vacant.length > 0 || frame.capacity === 2) add({ t: "GAP", x, y, g: gap }, (wt("GAP") * pw) / (1 + gap * 0.2));
        }
        if (Math.abs(delta) > 1) add({ t: "NOT_ADJ", x, y }, wt("NOT_ADJ") * pw * 0.5);
        if ((frame.perGroup > 1 || frame.capacity === 2) && groupOf(frame, a) === groupOf(frame, b)) add({ t: "SAME_GROUP", x, y }, wt("SAME_GROUP") * pw * (frame.capacity === 2 ? 2 : 1));
      }
      if (frame.size - 1 - a === b && bijective(frame) && a !== b && (kind === "FLOOR" || kind === "BOX" || kind === "DAY")) {
        add({ t: "COUNT_EQ", x, y }, wt("COUNT_EQ") * pw);
      }
    }
  }

  for (const x of persons) {
    for (const y of attrs) {
      if (P(x) === P(y)) add({ t: "LINK", x, y }, wt("LINK"));
      else add({ t: "NOT_LINK", x, y }, wt("NOT_LINK") / Math.max(1, attrs.length / 4));
    }
  }
  return out;
}
