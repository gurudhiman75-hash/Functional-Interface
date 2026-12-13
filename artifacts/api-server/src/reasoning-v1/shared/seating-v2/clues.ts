import { freeFacing, idxOf, lineOf, move, rightSign, seatFacing, stepsTo, type Difficulty, type FacingMode, type Geometry, type ItemId, type Role } from "./model";

// Exam clue forms. Each clue lists the items whose places it needs; it is
// checked as soon as all of them are placed.

export type Dir = "L" | "R";

export type Clue =
  | { t: "END"; x: ItemId } // x sits at an extreme end (of the row x is in)
  | { t: "END_LINE"; x: ItemId; line: number } // two rows: x sits at an extreme end of a named row
  | { t: "NOT_END"; x: ItemId }
  | { t: "NEITHER_END"; x: ItemId; y: ItemId }
  | { t: "EITHER_END"; x: ItemId; y: ItemId } // exactly one of them sits at an extreme end
  | { t: "FROM_END"; x: ItemId; k: number; side: Dir } // north-facing single row only
  | { t: "MIDDLE"; x: ItemId }
  | { t: "REL"; x: ItemId; y: ItemId; k: number; dir: Dir } // x sits k-th to the dir of y
  | { t: "NBR"; x: ItemId; y: ItemId }
  | { t: "NOT_NBR"; x: ItemId; y: ItemId }
  | { t: "BETWEEN"; x: ItemId; y: ItemId; m: number } // rows: exactly m seats between them
  | { t: "BETWEEN_DIR"; x: ItemId; y: ItemId; m: number; dir: Dir } // rings: m between, counted from the dir of x
  | { t: "OPP"; x: ItemId; y: ItemId }
  | { t: "NOT_OPP"; x: ItemId; y: ItemId }
  | { t: "FACE"; x: ItemId; f: number }
  | { t: "SAME_FACE"; x: ItemId; y: ItemId }
  | { t: "DIFF_FACE"; x: ItemId; y: ItemId }
  | { t: "LINE"; x: ItemId; line: number }
  | { t: "SAME_LINE"; x: ItemId; y: ItemId; same: boolean }
  | { t: "ROLE"; x: ItemId; role: Role; neg: boolean }
  | { t: "SAME_SIDE"; x: ItemId; y: ItemId }
  | { t: "ATTR"; x: ItemId; a: ItemId; neg: boolean } // x likes a / does not like a
  | { t: "AREL"; a: ItemId; y: ItemId; k: number; dir: Dir } // the one who likes a sits k-th to the dir of y
  | { t: "ANBR"; a: ItemId; y: ItemId } // the one who likes a is an immediate neighbour of y
  | { t: "AOPP"; a: ItemId; y: ItemId }
  | { t: "AEND"; a: ItemId } // the one who likes a sits at an extreme end
  | { t: "VAC_NEXT"; x: ItemId; dir: Dir } // the seat immediately to the dir of x is vacant
  | { t: "VAC_BETWEEN"; x: ItemId; y: ItemId; m: number }; // exactly m vacant seats between x and y

export type ClueType = Clue["t"];

export interface SeatCtx {
  readonly g: Geometry;
  readonly mode: FacingMode;
  readonly persons: number;
  /** gender of each person when the layout has a gender rule */
  readonly gender?: readonly ("M" | "F")[];
}

export const fid = (p: ItemId): ItemId => `F${p.slice(1)}`;
const isFree = (ctx: SeatCtx) => freeFacing(ctx.mode);

/** Items the clue needs, in the order a student would place them. */
export function clueItems(ctx: SeatCtx, c: Clue): ItemId[] {
  const f = (p: ItemId) => (isFree(ctx) ? [fid(p)] : []);
  switch (c.t) {
    case "END":
    case "END_LINE":
    case "NOT_END":
    case "MIDDLE":
    case "FROM_END":
    case "LINE":
    case "ROLE":
      return [c.x];
    case "NEITHER_END":
    case "EITHER_END":
    case "NBR":
    case "NOT_NBR":
    case "BETWEEN":
    case "OPP":
    case "NOT_OPP":
    case "SAME_LINE":
    case "SAME_SIDE":
    case "VAC_BETWEEN":
      return c.t === "VAC_BETWEEN" ? [c.x, c.y] : [c.x, c.y];
    case "REL":
      return [c.y, ...f(c.y), c.x];
    case "BETWEEN_DIR":
      return [c.x, ...f(c.x), c.y];
    case "FACE":
      return [fid(c.x)];
    case "SAME_FACE":
    case "DIFF_FACE":
      return [fid(c.x), fid(c.y)];
    case "ATTR":
      return [c.x, c.a];
    case "AREL":
      return [c.y, ...f(c.y), c.a];
    case "ANBR":
    case "AOPP":
      return [c.y, c.a];
    case "AEND":
      return [c.a];
    case "VAC_NEXT":
      return [c.x, ...f(c.x)];
  }
}

export function clueKey(c: Clue): string {
  return JSON.stringify(c);
}

export type SeatOf = (id: ItemId) => number;
export type FacingOf = (p: ItemId) => number;

function isEnd(g: Geometry, s: number): boolean {
  const i = idxOf(g, s);
  return i === 0 || i === g.lineLen - 1;
}

function adjacent(g: Geometry, a: number, b: number): boolean {
  if (lineOf(g, a) !== lineOf(g, b)) return false;
  return move(g, a, 1) === b || move(g, a, -1) === b;
}

/** Seat k places to the dir of the person at seat s who faces f (null off the row). */
export function relSeat(g: Geometry, s: number, f: number, k: number, dir: Dir): number | null {
  return move(g, s, k * rightSign(g, f) * (dir === "R" ? 1 : -1));
}

/** Seats strictly between a and b in one row (rows only). */
function seatsBetween(a: number, b: number, g: Geometry): number[] {
  const lo = Math.min(idxOf(g, a), idxOf(g, b));
  const hi = Math.max(idxOf(g, a), idxOf(g, b));
  const line = lineOf(g, a);
  return Array.from({ length: Math.max(0, hi - lo - 1) }, (_, i) => line * g.lineLen + lo + 1 + i);
}

export interface EvalEnv {
  readonly ctx: SeatCtx;
  readonly seat: SeatOf;
  readonly facing: FacingOf;
  /** seats of vacant markers (rows with vacant seats) */
  readonly vacantSeats: () => readonly number[];
}

export function clueTrue(env: EvalEnv, c: Clue): boolean {
  const { g } = env.ctx;
  const S = env.seat;
  switch (c.t) {
    case "END":
      return isEnd(g, S(c.x));
    case "END_LINE":
      return isEnd(g, S(c.x)) && lineOf(g, S(c.x)) === c.line;
    case "NOT_END":
      return !isEnd(g, S(c.x));
    case "NEITHER_END":
      return !isEnd(g, S(c.x)) && !isEnd(g, S(c.y));
    case "EITHER_END":
      return isEnd(g, S(c.x)) !== isEnd(g, S(c.y));
    case "FROM_END":
      return idxOf(g, S(c.x)) === (c.side === "L" ? c.k - 1 : g.lineLen - c.k);
    case "MIDDLE":
      return g.lineLen % 2 === 1 && idxOf(g, S(c.x)) === (g.lineLen - 1) / 2;
    case "REL": {
      const want = relSeat(g, S(c.y), env.facing(c.y), c.k, c.dir);
      return want !== null && want === S(c.x);
    }
    case "NBR":
      return adjacent(g, S(c.x), S(c.y));
    case "NOT_NBR":
      return !adjacent(g, S(c.x), S(c.y));
    case "BETWEEN": {
      const a = S(c.x);
      const b = S(c.y);
      return lineOf(g, a) === lineOf(g, b) && Math.abs(idxOf(g, a) - idxOf(g, b)) - 1 === c.m;
    }
    case "BETWEEN_DIR": {
      const a = S(c.x);
      const b = S(c.y);
      if (lineOf(g, a) !== lineOf(g, b)) return false;
      const sign = rightSign(g, env.facing(c.x)) * (c.dir === "R" ? 1 : -1);
      return stepsTo(g, a, b, sign) === c.m + 1;
    }
    case "OPP":
      return g.oppositeOf[S(c.x)] === S(c.y);
    case "NOT_OPP":
      return g.oppositeOf[S(c.x)] !== S(c.y);
    case "FACE":
      return env.facing(c.x) === c.f;
    case "SAME_FACE":
      return env.facing(c.x) === env.facing(c.y);
    case "DIFF_FACE":
      return env.facing(c.x) !== env.facing(c.y);
    case "LINE":
      return lineOf(g, S(c.x)) === c.line;
    case "SAME_LINE":
      return (lineOf(g, S(c.x)) === lineOf(g, S(c.y))) === c.same;
    case "ROLE":
      return (g.roles![S(c.x)] === c.role) !== c.neg;
    case "SAME_SIDE":
      return g.side![S(c.x)] === g.side![S(c.y)];
    case "ATTR":
      return (S(c.x) === S(c.a)) !== c.neg;
    case "AREL": {
      const want = relSeat(g, S(c.y), env.facing(c.y), c.k, c.dir);
      return want !== null && want === S(c.a);
    }
    case "ANBR":
      return adjacent(g, S(c.a), S(c.y));
    case "AOPP":
      return g.oppositeOf[S(c.a)] === S(c.y);
    case "AEND":
      return isEnd(g, S(c.a));
    case "VAC_NEXT": {
      const s = relSeat(g, S(c.x), env.facing(c.x), 1, c.dir);
      return s !== null && env.vacantSeats().includes(s);
    }
    case "VAC_BETWEEN": {
      const a = S(c.x);
      const b = S(c.y);
      if (lineOf(g, a) !== lineOf(g, b)) return false;
      const vs = new Set(env.vacantSeats());
      return seatsBetween(a, b, g).filter((s) => vs.has(s)).length === c.m;
    }
  }
}

// ---------------------------------------------------------------------------
// Candidate clues true in a hidden solution

export interface Weighted {
  readonly clue: Clue;
  readonly w: number;
}

export interface CandidateInput {
  readonly ctx: SeatCtx;
  readonly persons: readonly ItemId[];
  readonly attrs: readonly ItemId[];
  readonly hasVacant: boolean;
  readonly env: EvalEnv;
  readonly difficulty: Difficulty;
  /** clue types this layout may print, with weights */
  readonly profile: Partial<Record<ClueType, number>>;
}

export function candidateClues(inp: CandidateInput): Weighted[] {
  const { ctx, persons, attrs, env, profile } = inp;
  const g = ctx.g;
  const out: Weighted[] = [];
  const w = (t: ClueType) => profile[t] ?? 0;
  const add = (clue: Clue) => {
    const weight = w(clue.t);
    if (weight > 0 && clueTrue(env, clue)) out.push({ clue, w: weight });
  };
  const maxK = g.cyclic ? Math.min(3, Math.floor(g.lineLen / 2)) : Math.min(4, g.lineLen - 1);
  for (const x of persons) {
    add({ t: "END", x });
    add({ t: "NOT_END", x });
    add({ t: "MIDDLE", x });
    for (let k = 1; k <= Math.min(3, g.lineLen); k += 1) for (const side of ["L", "R"] as const) add({ t: "FROM_END", x, k, side });
    if (isFree(ctx)) add({ t: "FACE", x, f: env.facing(x) });
    if (g.lines === 2) add({ t: "LINE", x, line: lineOf(g, env.seat(x)) });
    if (g.lines === 2 && !g.cyclic) add({ t: "END_LINE", x, line: lineOf(g, env.seat(x)) });
    if (g.roles && g.roles[0] !== "SIDE") {
      const role = g.roles[env.seat(x)]!;
      add({ t: "ROLE", x, role, neg: false });
      const other: Role = role === "CORNER" ? "MIDDLE" : role === "MIDDLE" ? "CORNER" : role === "LONG" ? "SHORT" : "LONG";
      add({ t: "ROLE", x, role: other, neg: true });
    }
    if (inp.hasVacant) for (const dir of ["L", "R"] as const) add({ t: "VAC_NEXT", x, dir });
    for (const y of persons) {
      if (y === x) continue;
      for (let k = 1; k <= maxK; k += 1) for (const dir of ["L", "R"] as const) add({ t: "REL", x, y, k, dir });
      if (x < y) {
        add({ t: "NBR", x, y });
        add({ t: "NOT_NBR", x, y });
        add({ t: "NEITHER_END", x, y });
        add({ t: "EITHER_END", x, y });
        for (let m = 1; m <= 4; m += 1) add({ t: "BETWEEN", x, y, m });
        add({ t: "OPP", x, y });
        add({ t: "NOT_OPP", x, y });
        if (isFree(ctx)) {
          add({ t: "SAME_FACE", x, y });
          add({ t: "DIFF_FACE", x, y });
        }
        if (g.lines === 2) {
          add({ t: "SAME_LINE", x, y, same: true });
          add({ t: "SAME_LINE", x, y, same: false });
        }
        if (g.side) add({ t: "SAME_SIDE", x, y });
        if (inp.hasVacant) for (let m = 1; m <= 2; m += 1) add({ t: "VAC_BETWEEN", x, y, m });
      }
      if (g.cyclic) for (let m = 1; m <= Math.floor(g.lineLen / 2); m += 1) for (const dir of ["L", "R"] as const) add({ t: "BETWEEN_DIR", x, y, m, dir });
    }
    for (const a of attrs) {
      add({ t: "ATTR", x, a, neg: false });
      add({ t: "ATTR", x, a, neg: true });
      for (let k = 1; k <= Math.min(3, maxK); k += 1) for (const dir of ["L", "R"] as const) add({ t: "AREL", a, y: x, k, dir });
      add({ t: "ANBR", a, y: x });
      add({ t: "AOPP", a, y: x });
    }
  }
  for (const a of attrs) add({ t: "AEND", a });
  // an attribute clue about its own owner is a plain ATTR clue
  return out.filter(({ clue }) => {
    if (clue.t === "AREL" || clue.t === "ANBR" || clue.t === "AOPP") return env.seat(clue.a) !== env.seat(clue.y);
    return true;
  });
}

export function defaultProfile(ctx: SeatCtx, d: Difficulty): Partial<Record<ClueType, number>> {
  const g = ctx.g;
  const row = !g.cyclic;
  const p: Partial<Record<ClueType, number>> = {
    REL: 10,
    NBR: 3,
    NOT_NBR: d === "Easy" ? 0 : 2,
    OPP: g.oppositeOf.some((o) => o >= 0) ? 4 : 0,
    NOT_OPP: g.oppositeOf.some((o) => o >= 0) && d !== "Easy" ? 1.5 : 0,
  };
  if (row) {
    p.END = 4;
    p.NOT_END = d === "Easy" ? 0 : 2;
    p.NEITHER_END = d === "Hard" ? 1.5 : 0;
    p.BETWEEN = 5;
    if (g.lines === 2) p.END_LINE = 3;
    p.MIDDLE = g.lineLen % 2 === 1 && g.lines === 1 ? 2 : 0;
    if (ctx.mode === "NORTH" && g.lines === 1) p.FROM_END = d === "Easy" ? 3 : 1.5;
  } else {
    p.BETWEEN_DIR = 4;
  }
  if (freeFacing(ctx.mode)) {
    p.FACE = 3;
    p.SAME_FACE = 2;
    p.DIFF_FACE = 2;
  }
  if (g.lines === 2) {
    p.LINE = 3;
    p.SAME_LINE = 1;
  }
  if (g.roles && g.roles[0] !== "SIDE") p.ROLE = 3;
  if (g.side) p.SAME_SIDE = 2;
  p.ATTR = 4;
  p.AREL = 5;
  p.ANBR = 2;
  p.AOPP = g.oppositeOf.some((o) => o >= 0) ? 2 : 0;
  p.AEND = row ? 1.5 : 0;
  p.VAC_NEXT = 3;
  p.VAC_BETWEEN = 3;
  return p;
}

export { seatFacing };
