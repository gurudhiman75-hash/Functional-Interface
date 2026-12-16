// Exam-standard proof for the seating arrangement builder (seating-v2).
//
// The check does not trust the builder. For every passage it reads the
// printed English question (the setup paragraph and the conditions), turns
// each sentence back into a rule from its wording alone, and searches every
// seating that the setup allows. It then asserts:
//   - exactly one seating satisfies all the printed conditions (a circular or
//     square table is counted once for all its turns, since turning the whole
//     table changes nobody's neighbours);
//   - that seating is the one the builder hid;
//   - for every question, exactly one option is true in that seating, and it
//     is the option marked correct;
//   - SSC passages print four options and banking passages five;
//   - Hindi and Punjabi text uses no English letters, and no text carries
//     LaTeX, braces or broken placeholders.
// Rows with an unknown number of persons (SEA-QL-049, SEA-QL-050) are solved
// the same way, with the length of the row as one more unknown.
//
// Seat numbering used here (written from the wording, not taken from the
// builder): in a row, seat 0 is the west end and numbers grow eastwards, so a
// person facing north has the next seat on their right. Round any table the
// seats are numbered clockwise as seen from above, so a person facing the
// centre has the next seat on their left and a person facing outside has it
// on their right. Two rows or two circles: line 0 is row 1 / the inner circle.

import assert from "node:assert/strict";
import { generateUncertain } from "./uncertain";
import { generateSeaPassage, SEA_QLS, type SeaPassage } from "./families";
import { generateSeatingCaselet, LAYOUTS, type LayoutId } from "./index";
import type { Difficulty } from "./model";
import { facingOf, seatOf } from "./puzzle";
import { generateSeatingQuestionStudioBatchV2, SEA_V2_QL_IDS } from "../../topics/SeatingArrangement/question-studio-v2";

// ---------------------------------------------------------------------------
// Words and numbers as printed

const NUM: Record<string, number> = {
  none: 0, zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
};
function num(word: string): number {
  const w = word.toLowerCase();
  if (/^\d+$/.test(w)) return Number(w);
  const n = NUM[w];
  if (n === undefined) throw new Error(`unknown number word "${word}"`);
  return n;
}
const ORDS = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];
function ordinal(word: string): number {
  const w = word.toLowerCase();
  const m = /^(\d+)(st|nd|rd|th)$/.exec(w);
  if (m) {
    const n = Number(m[1]);
    const suf = n % 100 >= 11 && n % 100 <= 13 ? "th" : n % 10 === 1 ? "st" : n % 10 === 2 ? "nd" : n % 10 === 3 ? "rd" : "th";
    assert.equal(m[2], suf, `ordinal suffix in "${word}"`);
    return n;
  }
  const i = ORDS.indexOf(w);
  if (i < 0) throw new Error(`unknown ordinal "${word}"`);
  return i + 1;
}
function splitList(text: string): string[] {
  return text.split(/, | and /).map((s) => s.trim()).filter(Boolean);
}
const ORD_RE = "(?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth)";
/** "immediately to the left of" / "third to the right of" → { k, dir } */
const REL_RE = `(immediately|${ORD_RE}) to the (left|right)`;
function relOf(word: string, side: string): { k: number; dir: 1 | -1 } {
  return { k: word === "immediately" ? 1 : ordinal(word), dir: side === "right" ? 1 : -1 };
}

// ---------------------------------------------------------------------------
// The world described by the setup paragraph

type Shape = "ROW" | "CIRCLE" | "HEX" | "SQUARE8" | "SQUARE_SIDES" | "SQUARE12" | "RECT6" | "RECT8" | "PARALLEL" | "RINGS";
/** 0 = north / the centre, 1 = south / outside */
type Facing = "NORTH" | "SOUTH" | "CENTRE" | "OUTSIDE" | "ROLE_RECT" | "ROLE_SQUARE" | "FACE_TO_FACE" | "RINGS" | "FREE" | "RINGS_MIXED";

interface World {
  readonly shape: Shape;
  readonly len: number;
  readonly lines: number;
  readonly cyclic: boolean;
  readonly seats: number;
  readonly names: readonly string[];
  readonly facing: Facing;
  /** FREE facing: how many face north / the centre */
  readonly zeroCount?: number;
  readonly gender?: readonly ("M" | "F")[];
  readonly alternate?: boolean;
  readonly noTwoWomen?: boolean;
  readonly couples?: readonly (readonly [number, number])[];
  readonly fixedLine?: readonly (number | undefined)[];
  readonly families: readonly (readonly string[])[];
  /** how a family's value is said: likes / from / plays / is */
  readonly famVerb: readonly string[];
}

function parseSetup(setup: string): World {
  const head = /^(\w+) persons, (.+?), sit (.*)$/s.exec(setup);
  assert.ok(head, `setup opening: ${setup}`);
  const names = splitList(head[2]!);
  const N = num(head[1]!);
  assert.equal(names.length, N, "names listed match the count");
  const rest = head[3]!;
  let shape: Shape;
  let len = N;
  let lines = 1;
  let facing: Facing | undefined;
  let m: RegExpExecArray | null;
  if ((m = /^in a straight row of (\w+) seats facing (north|south)\. (\w+) of the seats (?:is|are) vacant\. Places to the left or right are counted seat by seat, so a vacant seat is also counted\./.exec(rest))) {
    shape = "ROW";
    len = num(m[1]!);
    facing = m[2] === "north" ? "NORTH" : "SOUTH";
    assert.equal(len - N, num(m[3]!), "vacant seats");
  } else if ((m = /^in a straight row facing (north|south)\./.exec(rest))) {
    shape = "ROW";
    facing = m[1] === "north" ? "NORTH" : "SOUTH";
  } else if (/^in a straight row\./.test(rest)) {
    shape = "ROW";
  } else if (/^around a hexagonal table, one on each side/.test(rest)) {
    shape = "HEX";
  } else if (/^around a circular table/.test(rest)) {
    shape = "CIRCLE";
  } else if (/^around a square table; four of them sit at the four corners and four sit at the middle of the four sides\./.test(rest)) {
    shape = "SQUARE8";
  } else if (/^around a square table, two on each side\./.test(rest)) {
    shape = "SQUARE_SIDES";
  } else if (/^around a square table; one sits at each corner and two sit on each side between the corners\. A person on a side sits opposite the person directly across the table, and persons at diagonally opposite corners sit opposite each other\./.test(rest)) {
    shape = "SQUARE12";
  } else if (/^around a rectangular table; two sit on each longer side and one sits on each shorter side\./.test(rest)) {
    shape = "RECT6";
  } else if (/^around a rectangular table; three sit on each longer side and one sits on each shorter side\./.test(rest)) {
    shape = "RECT8";
  } else if ((m = /^in two parallel rows of (\w+) (persons|seats) each\. Row 1 is to the north of row 2, and (?:persons|the seats) at the same position in the two rows (?:sit|are) opposite each other\./.exec(rest))) {
    shape = "PARALLEL";
    len = num(m[1]!);
    lines = 2;
    if (m[2] === "seats") assert.ok(new RegExp(`${["", "One", "Two", "Three"][len * 2 - N]} of the seats (is|are) vacant\\. Places to the left or right are counted seat by seat`).test(rest), "parallel vacant seats");
    else assert.equal(len * 2, N);
  } else if ((m = /^in two concentric circles, (\w+) in the inner circle and (\w+) in the outer circle\. Each person in the inner circle sits directly opposite one person in the outer circle\./.exec(rest))) {
    shape = "RINGS";
    len = num(m[1]!);
    lines = 2;
    assert.equal(num(m[2]!), len);
    assert.equal(len * 2, N);
  } else throw new Error(`unknown setup: ${setup}`);
  const cyclic = shape !== "ROW" && shape !== "PARALLEL";
  if (shape === "HEX") assert.equal(N, 6);
  if (shape === "SQUARE8" || shape === "SQUARE_SIDES" || shape === "RECT8") assert.equal(N, 8);
  if (shape === "SQUARE12") assert.equal(N, 12);
  if (shape === "RECT6") assert.equal(N, 6);

  let zeroCount: number | undefined;
  if (facing === undefined) {
    if (/sit around (?:a hexagonal table, one on each side|a circular table), facing the centre\./.test(setup) || /All of them face the centre\./.test(setup)) facing = "CENTRE";
    else if (/sit around (?:a hexagonal table, one on each side|a circular table), facing outside\./.test(setup) || /All of them face outside\./.test(setup)) facing = "OUTSIDE";
    else if (/Those on the shorter sides face the centre and those on the longer sides face outside\./.test(setup)) facing = "ROLE_RECT";
    else if (/Those at the corners face the centre and those at the middle of the sides face outside\./.test(setup)) facing = "ROLE_SQUARE";
    else if (/Persons in row 1 face south and persons in row 2 face north/.test(setup)) facing = "FACE_TO_FACE";
    else if (/Persons in the inner circle face outside and persons in the outer circle face the centre, so each person faces the person opposite\./.test(setup)) facing = "RINGS";
    else if (/Persons in the inner circle face outside; in the outer circle some face the centre and the others face outside\./.test(setup)) facing = "RINGS_MIXED";
    else if ((m = /Exactly (\w+) face (north|the centre)\. The rest face (south|outside)\./.exec(setup))) {
      facing = "FREE";
      zeroCount = num(m[1]!);
      assert.equal(m[3], cyclic ? "outside" : "south");
      assert.equal(m[2] === "north", !cyclic, "north/south only for rows");
    } else throw new Error(`no facing rule: ${setup}`);
  }

  let gender: ("M" | "F")[] | undefined;
  if ((m = /\. ([^.]+?) are men and ([^.]+?) are women\./.exec(setup))) {
    const men = splitList(m[1]!);
    const women = splitList(m[2]!);
    gender = names.map((n) => (men.includes(n) ? "M" : women.includes(n) ? "F" : assert.fail(`no gender for ${n}`)));
  }
  const alternate = /Men and women sit alternately\./.test(setup);
  const noTwoWomen = /No two women sit next to each other\./.test(setup);
  if (alternate || noTwoWomen) assert.ok(gender, "gender rule needs the men and women listed");

  let couples: [number, number][] | undefined;
  if ((m = /There are (\w+) married couples among them: ([^.]+)\. Each couple sits side by side\./.exec(setup))) {
    couples = m[2]!.split("; ").map((pair) => {
      const [a, b] = pair.split(" and ");
      return [names.indexOf(a!), names.indexOf(b!)] as [number, number];
    });
    assert.equal(couples.length, num(m[1]!));
    for (const [a, b] of couples) assert.ok(a >= 0 && b >= 0, "couple names");
  }

  let fixedLine: (number | undefined)[] | undefined;
  if ((m = /\. ([^.]+?) sit in (row 1|the inner circle), and ([^.]+?) sit in (row 2|the outer circle)\./.exec(setup))) {
    const a = splitList(m[1]!);
    const b = splitList(m[3]!);
    fixedLine = names.map((n) => (a.includes(n) ? 0 : b.includes(n) ? 1 : undefined));
    assert.ok(fixedLine.every((x) => x !== undefined), "every person has a fixed line");
  }

  const families: string[][] = [];
  const famVerb: string[] = [];
  const famRe = /Each of them (likes a different colour|is from a different city|likes a different subject|plays a different game|has a different profession): ([^.]+)\./g;
  for (const f of setup.matchAll(famRe)) {
    const values = splitList(f[2]!);
    assert.equal(values.length, N, "one value for each person");
    families.push(values);
    famVerb.push(f[1]!.startsWith("likes") ? "likes" : f[1]!.startsWith("is from") ? "from" : f[1]!.startsWith("plays") ? "plays" : "is");
  }
  assert.ok(/They are not necessarily seated in the same order\.$/.test(setup), "setup ends with the order note");
  return { shape, len, lines, cyclic, seats: len * lines, names, facing, zeroCount, gender, alternate, noTwoWomen, couples, fixedLine, families, famVerb };
}

// ---------------------------------------------------------------------------
// Geometry, from the wording of the setup

const lineOf = (w: World, s: number) => Math.floor(s / w.len);
const idxOf = (w: World, s: number) => s % w.len;
function move(w: World, s: number, d: number): number {
  const i = idxOf(w, s) + d;
  if (w.cyclic) return lineOf(w, s) * w.len + (((i % w.len) + w.len) % w.len);
  if (i < 0 || i >= w.len) return -1;
  return lineOf(w, s) * w.len + i;
}
function role(w: World, s: number): "CORNER" | "MIDDLE" | "LONG" | "SHORT" | undefined {
  switch (w.shape) {
    case "SQUARE8":
      return s % 2 === 0 ? "CORNER" : "MIDDLE";
    case "SQUARE12":
      return s % 3 === 0 ? "CORNER" : "MIDDLE";
    case "RECT6":
      return s % 3 === 0 ? "SHORT" : "LONG";
    case "RECT8":
      return s % 4 === 0 ? "SHORT" : "LONG";
    default:
      return undefined;
  }
}
/** Seat directly across. Square, two on each side: side k holds seats 2k, 2k+1 clockwise, so the first seat of a side faces the second seat of the far side. */
function opposite(w: World, s: number): number {
  switch (w.shape) {
    case "ROW":
      return -1;
    case "PARALLEL":
    case "RINGS":
      return (s + w.len) % (2 * w.len);
    case "CIRCLE":
    case "HEX":
    case "SQUARE8":
      return w.len % 2 === 0 ? (s + w.len / 2) % w.len : -1;
    case "SQUARE_SIDES": {
      const side = Math.floor(s / 2);
      const far = (side + 2) % 4;
      return far * 2 + (1 - (s % 2));
    }
    case "SQUARE12": {
      // corners 0, 3, 6, 9 clockwise; between corner c and c + 3 sit c + 1 and c + 2
      if (s % 3 === 0) return (s + 6) % 12;
      const corner = s - (s % 3);
      const farCorner = (corner + 6) % 12;
      return farCorner + (3 - (s % 3));
    }
    case "RECT6":
      // 0 short side; 1, 2 one long side; 3 short side; 4, 5 the other long side
      return s % 3 === 0 ? (s + 3) % 6 : s === 1 ? 5 : s === 2 ? 4 : s === 4 ? 2 : 1;
    case "RECT8":
      return s % 4 === 0 ? (s + 4) % 8 : 8 - s;
  }
}
function fixedFacing(w: World, s: number): number | undefined {
  switch (w.facing) {
    case "NORTH":
    case "CENTRE":
      return 0;
    case "SOUTH":
    case "OUTSIDE":
      return 1;
    case "ROLE_RECT":
      return role(w, s) === "SHORT" ? 0 : 1;
    case "ROLE_SQUARE":
      return role(w, s) === "CORNER" ? 0 : 1;
    case "FACE_TO_FACE":
      return lineOf(w, s) === 0 ? 1 : 0;
    case "RINGS":
      return lineOf(w, s) === 0 ? 1 : 0;
    case "RINGS_MIXED":
      return lineOf(w, s) === 0 ? 1 : undefined;
    case "FREE":
      return undefined;
  }
}
/** +1 when a person facing f has the next higher seat on their right. */
function rightSign(w: World, f: number): number {
  if (!w.cyclic) return f === 0 ? 1 : -1;
  return f === 0 ? -1 : 1;
}
/** Turns of the table that change nobody's place relative to the table. */
function step(w: World): number {
  switch (w.shape) {
    case "CIRCLE":
    case "HEX":
    case "RINGS":
      return 1;
    case "SQUARE8":
    case "SQUARE_SIDES":
      return 2;
    case "SQUARE12":
    case "RECT6":
      return 3;
    case "RECT8":
      return 4;
    default:
      return w.len;
  }
}
const freeFace = (w: World) => w.facing === "FREE" || w.facing === "RINGS_MIXED";

// ---------------------------------------------------------------------------
// Search state

class St {
  readonly seat: Int16Array;
  readonly occ: Int16Array;
  readonly face: Int8Array;
  readonly owner: Int16Array[];
  readonly valueOf: Int16Array[];
  miss: string | null = null;
  constructor(readonly w: World) {
    this.seat = new Int16Array(w.names.length).fill(-1);
    this.occ = new Int16Array(w.seats).fill(-1);
    this.face = new Int8Array(w.names.length).fill(-1);
    this.owner = w.families.map((f) => new Int16Array(f.length).fill(-1));
    this.valueOf = w.families.map(() => new Int16Array(w.names.length).fill(-1));
  }
  S(p: number): number {
    const s = this.seat[p]!;
    if (s < 0) {
      this.miss ??= `s${p}`;
      return 0;
    }
    return s;
  }
  F(p: number): number {
    const s = this.seat[p]!;
    if (s >= 0) {
      const f = fixedFacing(this.w, s);
      if (f !== undefined) return f;
    } else if (!freeFace(this.w)) {
      this.miss ??= `s${p}`;
      return 0;
    }
    const f = this.face[p]!;
    if (f < 0) {
      this.miss ??= `f${p}`;
      return 0;
    }
    return f;
  }
  O(fam: number, v: number): number {
    const p = this.owner[fam]![v]!;
    if (p < 0) {
      this.miss ??= `o${fam}:${v}`;
      return 0;
    }
    return p;
  }
  at(s: number): number {
    return s < 0 ? -1 : this.occ[s]!;
  }
}

/** Who a sentence is about: a person by name, or "the one who likes Red". */
type Who = { p: number } | { fam: number; v: number };
const whoP = (st: St, x: Who) => ("p" in x ? x.p : st.O(x.fam, x.v));

interface Rule {
  readonly text: string;
  /** true / false, or undefined while a needed seat is open (st.miss says which) */
  readonly holds: (st: St) => boolean | undefined;
  /** rules over everyone: they may say false early but never name a missing seat */
  readonly global?: boolean;
}

// ---------------------------------------------------------------------------
// Reading the conditions

class Reader {
  readonly P: string;
  readonly V: string;
  constructor(readonly w: World) {
    const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    this.P = `(${[...w.names].sort((a, b) => b.length - a.length).map(esc).join("|")})`;
    const vals = w.families.flat();
    this.V = vals.length ? `(${[...vals].sort((a, b) => b.length - a.length).map(esc).join("|")})` : "(\\b\\B)";
  }
  p(name: string): number {
    const i = this.w.names.indexOf(name);
    assert.ok(i >= 0, `unknown person ${name}`);
    return i;
  }
  value(v: string): { fam: number; v: number } {
    for (let f = 0; f < this.w.families.length; f += 1) {
      const i = this.w.families[f]!.indexOf(v);
      if (i >= 0) return { fam: f, v: i };
    }
    throw new Error(`unknown value ${v}`);
  }
  /** "Aman", "The one who likes Red", "the one from Pune", "The Doctor" */
  who(text: string): Who {
    if (this.w.names.includes(text)) return { p: this.p(text) };
    const m = /^[Tt]he (?:one who likes|one from|one who plays) (.+)$/.exec(text) ?? /^[Tt]he (.+)$/.exec(text);
    assert.ok(m, `unknown subject "${text}"`);
    const val = this.value(m[1]!);
    const verb = this.w.famVerb[val.fam];
    const expect = verb === "likes" ? "one who likes " : verb === "from" ? "one from " : verb === "plays" ? "one who plays " : "";
    assert.ok(text.slice(4).startsWith(expect), `subject "${text}" matches its family`);
    return val;
  }
  get WHO(): string {
    return `(${this.P.slice(1, -1)}|[Tt]he (?:one who likes |one from |one who plays )?(?:${this.V.slice(1, -1)}))`;
  }

  rule(sentence: string): Rule {
    const w = this.w;
    const P = this.P;
    const V = this.V;
    const W = this.WHO;
    const s = sentence.replace(/\.$/, "");
    const R = (re: string) => new RegExp(`^${re}$`).exec(s);
    const mk = (holds: Rule["holds"], global = false): Rule => ({ text: sentence, holds, global });
    const isEnd = (st: St, p: number) => {
      const i = idxOf(w, st.S(p));
      return i === 0 || i === w.len - 1;
    };
    const adjacent = (a: number, b: number) => a !== b && lineOf(w, a) === lineOf(w, b) && (move(w, a, 1) === b || move(w, a, -1) === b);
    let m: RegExpExecArray | null;

    if ((m = R(`${W} sits at one of the extreme ends of (the row|a row)`))) {
      assert.equal(m[2] === "a row", w.shape === "PARALLEL");
      assert.ok(!w.cyclic);
      const x = this.who(m[1]!);
      return mk((st) => isEnd(st, whoP(st, x)));
    }
    if ((m = R(`${P} sits at an extreme end of row (1|2)`))) {
      const x = this.p(m[1]!);
      const line = Number(m[2]) - 1;
      return mk((st) => isEnd(st, x) && lineOf(w, st.S(x)) === line);
    }
    if ((m = R(`${P} does not sit at an extreme end( of a row)?`))) {
      const x = this.p(m[1]!);
      return mk((st) => !isEnd(st, x));
    }
    if ((m = R(`Neither ${P} nor ${P} sits at an extreme end`))) {
      const [x, y] = [this.p(m[1]!), this.p(m[2]!)];
      return mk((st) => !isEnd(st, x) && !isEnd(st, y));
    }
    if ((m = R(`Only one of ${P} and ${P} sits at an extreme end`))) {
      const [x, y] = [this.p(m[1]!), this.p(m[2]!)];
      return mk((st) => isEnd(st, x) !== isEnd(st, y));
    }
    if ((m = R(`${P} sits at the extreme (left|right) end of the row`)) || (m = R(`${P} sits (${ORD_RE}) from the (left|right) end of the row`))) {
      const x = this.p(m[1]!);
      const k = m.length === 3 ? 1 : ordinal(m[2]!);
      const side = m[m.length - 1]!;
      // everyone faces one way, so the row's left end is their left end
      assert.ok(w.facing === "NORTH" || w.facing === "SOUTH", "left end needs one facing");
      const west = (side === "left") === (w.facing === "NORTH");
      return mk((st) => idxOf(w, st.S(x)) === (west ? k - 1 : w.len - k));
    }
    if ((m = R(`${P} sits exactly in the middle of the row`))) {
      const x = this.p(m[1]!);
      assert.equal(w.len % 2, 1);
      return mk((st) => idxOf(w, st.S(x)) === (w.len - 1) / 2);
    }
    if ((m = R(`${W} sits ${REL_RE} of ${P}`))) {
      const x = this.who(m[1]!);
      const { k, dir } = relOf(m[2]!, m[3]!);
      const y = this.p(m[4]!);
      if (w.cyclic) assert.ok(2 * k <= w.len, `a place round a table is named the short way (${k} of ${w.len})`);
      return mk((st) => {
        const target = move(w, st.S(y), k * dir * rightSign(w, st.F(y)));
        return target >= 0 && st.S(whoP(st, x)) === target;
      });
    }
    if ((m = R(`${W} is (not )?an immediate neighbour of ${P}`))) {
      const x = this.who(m[1]!);
      const neg = !!m[2];
      const y = this.p(m[3]!);
      return mk((st) => adjacent(st.S(whoP(st, x)), st.S(y)) !== neg);
    }
    if ((m = R(`Only (\\w+) persons? sits? between ${P} and ${P} when counted from the (left|right) of ${P}`))) {
      const n = num(m[1]!);
      const [x, y] = [this.p(m[2]!), this.p(m[3]!)];
      assert.equal(m[5], m[2], "counted from the first person");
      assert.ok(w.cyclic);
      const dir = m[4] === "right" ? 1 : -1;
      return mk((st) => {
        const a = st.S(x);
        const b = st.S(y);
        if (lineOf(w, a) !== lineOf(w, b)) return false;
        const sgn = dir * rightSign(w, st.F(x));
        for (let i = 1; i <= w.len; i += 1) if (move(w, a, sgn * i) === b) return i - 1 === n;
        return false;
      });
    }
    if ((m = R(`Only (\\w+) persons? sits? between ${P} and ${P}`)) || (m = R(`There (?:is|are) only (\\w+) seats? between ${P} and ${P}`))) {
      // in a row the gap is one way only; a vacant seat counts as a place
      assert.ok(!w.cyclic, "round a table the count needs a direction");
      const n = num(m[1]!);
      const seats = s.startsWith("There");
      assert.equal(seats, w.seats > w.names.length, "seats counted only when some are vacant");
      const [x, y] = [this.p(m[2]!), this.p(m[3]!)];
      return mk((st) => lineOf(w, st.S(x)) === lineOf(w, st.S(y)) && Math.abs(idxOf(w, st.S(x)) - idxOf(w, st.S(y))) - 1 === n);
    }
    if ((m = R(`${W} (sits|does not sit) opposite ${P}`)) || (m = R(`${W} (faces|does not face) ${P}`))) {
      const x = this.who(m[1]!);
      const neg = m[2]!.startsWith("does not");
      if (m[2]!.includes("face")) assert.ok(w.facing === "FACE_TO_FACE" || w.facing === "RINGS", "only persons who face each other face the person opposite");
      const y = this.p(m[3]!);
      assert.ok(w.shape !== "ROW");
      return mk((st) => (opposite(w, st.S(whoP(st, x))) === st.S(y)) !== neg);
    }
    if ((m = R(`${P} (faces|does not face) (north|south|the centre|outside)`))) {
      const x = this.p(m[1]!);
      const neg = m[2] === "does not face";
      const f = m[3] === "north" || m[3] === "the centre" ? 0 : 1;
      assert.equal(m[3] === "north" || m[3] === "south", !w.cyclic);
      return mk((st) => (st.F(x) === f) !== neg);
    }
    if ((m = R(`${P} and ${P} face (the same direction|opposite directions)`))) {
      const [x, y] = [this.p(m[1]!), this.p(m[2]!)];
      const same = m[3] === "the same direction";
      return mk((st) => (st.F(x) === st.F(y)) === same);
    }
    if ((m = R(`${P} sits in (row 1|row 2|the inner circle|the outer circle)`))) {
      const x = this.p(m[1]!);
      const line = m[2] === "row 1" || m[2] === "the inner circle" ? 0 : 1;
      assert.equal(m[2]!.startsWith("row"), w.shape === "PARALLEL");
      return mk((st) => lineOf(w, st.S(x)) === line);
    }
    if ((m = R(`${P} and ${P} sit in (the same row|different rows|the same circle|different circles)`))) {
      const [x, y] = [this.p(m[1]!), this.p(m[2]!)];
      const same = m[3]!.startsWith("the same");
      assert.equal(/row/.test(m[3]!), w.shape === "PARALLEL");
      return mk((st) => (lineOf(w, st.S(x)) === lineOf(w, st.S(y))) === same);
    }
    if ((m = R(`${P} (sits|does not sit) (at a corner|at the middle of a side|on a longer side|on a shorter side)`))) {
      const x = this.p(m[1]!);
      const neg = m[2] === "does not sit";
      const want = m[3] === "at a corner" ? "CORNER" : m[3] === "at the middle of a side" ? "MIDDLE" : m[3] === "on a longer side" ? "LONG" : "SHORT";
      assert.ok(role(w, 0) !== undefined, "places at a table with corners or sides");
      return mk((st) => (role(w, st.S(x)) === want) !== neg);
    }
    if ((m = R(`${P} and ${P} sit on the same side of the table`))) {
      assert.equal(w.shape, "SQUARE_SIDES");
      const [x, y] = [this.p(m[1]!), this.p(m[2]!)];
      return mk((st) => Math.floor(st.S(x) / 2) === Math.floor(st.S(y) / 2));
    }
    if ((m = R(`${P} (likes|does not like|is from|is not from|plays|does not play|is an?|is not an?) ${V}`))) {
      const x = this.p(m[1]!);
      const val = this.value(m[3]!);
      const verb = m[2]!;
      const neg = /not/.test(verb);
      const kind = /like/.test(verb) ? "likes" : /from/.test(verb) ? "from" : /play/.test(verb) ? "plays" : "is";
      assert.equal(kind, w.famVerb[val.fam], `"${verb}" fits the family of ${m[3]}`);
      if (kind === "is") assert.equal(/ an$/.test(verb), /^[AEIOU]/.test(m[3]!), "a / an");
      return mk((st) => (st.O(val.fam, val.v) === x) !== neg);
    }
    if ((m = R(`The seat immediately to the (left|right) of ${P} is vacant`))) {
      const dir = m[1] === "right" ? 1 : -1;
      const x = this.p(m[2]!);
      return mk((st) => {
        const t = move(w, st.S(x), dir * rightSign(w, st.F(x)));
        if (t < 0) return false;
        // the seat is vacant only once everyone is seated elsewhere
        for (let p = 0; p < w.names.length; p += 1) if (st.S(p) === t) return false;
        return true;
      });
    }
    if ((m = R(`Exactly (one vacant seat is|\\w+ vacant seats are) between ${P} and ${P}`))) {
      const n = m[1] === "one vacant seat is" ? 1 : num(m[1]!.split(" ")[0]!);
      const [x, y] = [this.p(m[2]!), this.p(m[3]!)];
      return mk((st) => {
        const a = st.S(x);
        const b = st.S(y);
        if (lineOf(w, a) !== lineOf(w, b)) return false;
        let vac = 0;
        for (let i = Math.min(a, b) + 1; i < Math.max(a, b); i += 1) {
          let taken = false;
          for (let p = 0; p < w.names.length; p += 1) if (st.S(p) === i) taken = true;
          if (!taken) vac += 1;
        }
        return vac === n;
      });
    }
    throw new Error(`unread condition: ${sentence}`);
  }

  /** Rules the setup itself states. */
  setupRules(): Rule[] {
    const w = this.w;
    const out: Rule[] = [];
    const N = w.names.length;
    if (w.facing === "FREE") {
      const z = w.zeroCount!;
      out.push({
        text: "facing count",
        global: true,
        holds: (st) => {
          let zero = 0;
          let one = 0;
          for (let p = 0; p < N; p += 1) {
            if (st.face[p] === 0) zero += 1;
            if (st.face[p] === 1) one += 1;
          }
          if (zero > z || one > N - z) return false;
          return zero + one === N ? true : undefined;
        },
      });
    }
    if (w.facing === "RINGS_MIXED") {
      out.push({
        text: "inner circle faces outside; outer circle has both",
        global: true,
        holds: (st) => {
          let open = false;
          let zero = 0;
          let one = 0;
          for (let p = 0; p < N; p += 1) {
            const s = st.seat[p]!;
            const f = st.face[p]!;
            if (s < 0 || f < 0) {
              open = true;
              continue;
            }
            if (lineOf(w, s) === 0 && f !== 1) return false;
            if (lineOf(w, s) === 1) f === 0 ? (zero += 1) : (one += 1);
          }
          if (open) return undefined;
          return zero > 0 && one > 0;
        },
      });
    }
    if (w.facing === "FREE" && w.shape !== "ROW") {
      // nothing more: every person may face either way
    }
    if (w.gender && (w.alternate || w.noTwoWomen)) {
      const g = w.gender;
      out.push({
        text: w.alternate ? "men and women alternate" : "no two women together",
        global: true,
        holds: (st) => {
          let open = false;
          for (let s = 0; s < w.seats; s += 1) {
            const a = st.occ[s]!;
            const t = move(w, s, 1);
            if (t < 0 || t === s) continue;
            const b = st.occ[t]!;
            if (a < 0 || b < 0) {
              open = true;
              continue;
            }
            if (w.alternate && g[a] === g[b]) return false;
            if (w.noTwoWomen && g[a] === "F" && g[b] === "F") return false;
          }
          for (let p = 0; p < N; p += 1) if (st.seat[p]! < 0) open = true;
          return open ? undefined : true;
        },
      });
    }
    for (const [a, b] of w.couples ?? []) {
      out.push({
        text: `${w.names[a]} and ${w.names[b]} side by side`,
        holds: (st) => {
          const x = st.S(a);
          const y = st.S(b);
          return lineOf(w, x) === lineOf(w, y) && (move(w, x, 1) === y || move(w, x, -1) === y);
        },
      });
    }
    return out;
  }
}

// ---------------------------------------------------------------------------
// The search

interface Solution {
  readonly seat: readonly number[];
  readonly face: readonly number[];
  readonly owner: readonly (readonly number[])[];
}

function solve(w: World, rules: readonly Rule[], limit = 2, budget = 2_000_000): Solution[] {
  const st = new St(w);
  const N = w.names.length;
  const out: Solution[] = [];
  let nodes = 0;
  let seated = 0;
  const allVars: string[] = [];
  for (let p = 0; p < N; p += 1) allVars.push(`s${p}`);
  if (freeFace(w)) for (let p = 0; p < N; p += 1) allVars.push(`f${p}`);
  w.families.forEach((f, fi) => f.forEach((_, v) => allVars.push(`o${fi}:${v}`)));
  const assigned = new Set<string>();
  const counts = new Map<string, number>();

  const effectiveFace = (p: number) => {
    const f = fixedFacing(w, st.seat[p]!);
    return f ?? st.face[p]!;
  };

  function go(): void {
    nodes += 1;
    assert.ok(nodes < budget, "search budget");
    counts.clear();
    for (const r of rules) {
      st.miss = null;
      const v = r.holds(st);
      if (r.global) {
        if (v === false) return;
        continue;
      }
      if (st.miss !== null) {
        counts.set(st.miss, (counts.get(st.miss) ?? 0) + 1);
        continue;
      }
      if (v === false) return;
    }
    if (assigned.size === allVars.length) {
      out.push({ seat: Array.from(st.seat), face: Array.from({ length: N }, (_, p) => effectiveFace(p)), owner: st.owner.map((o) => Array.from(o)) });
      return;
    }
    let pick: string | undefined;
    let best = -1;
    for (const [k, c] of counts) if (c > best && !assigned.has(k)) (best = c), (pick = k);
    pick ??= allVars.find((v) => !assigned.has(v))!;
    assigned.add(pick);
    const kind = pick[0];
    if (kind === "s") {
      const p = Number(pick.slice(1));
      for (let s = 0; s < w.seats && out.length < limit; s += 1) {
        if (st.occ[s]! >= 0) continue;
        if (w.fixedLine && w.fixedLine[p] !== lineOf(w, s)) continue;
        // turning the table: the first person seated takes one of the first seats of a turn
        if (seated === 0 && idxOf(w, s) >= step(w)) continue;
        st.seat[p] = s;
        st.occ[s] = p;
        seated += 1;
        go();
        seated -= 1;
        st.occ[s] = -1;
        st.seat[p] = -1;
      }
    } else if (kind === "f") {
      const p = Number(pick.slice(1));
      for (const f of [0, 1]) {
        if (out.length >= limit) break;
        st.face[p] = f;
        go();
      }
      st.face[p] = -1;
    } else {
      const [fs, vs] = pick.slice(1).split(":");
      const fam = Number(fs);
      const v = Number(vs);
      for (let p = 0; p < N && out.length < limit; p += 1) {
        if (st.valueOf[fam]![p]! >= 0) continue;
        st.owner[fam]![v] = p;
        st.valueOf[fam]![p] = v;
        go();
        st.valueOf[fam]![p] = -1;
        st.owner[fam]![v] = -1;
      }
    }
    assigned.delete(pick);
  }
  go();
  return out;
}

/** A state holding one full solution, for reading the questions. */
function stateOf(w: World, sol: Solution): St {
  const st = new St(w);
  sol.seat.forEach((s, p) => {
    st.seat[p] = s;
    if (s >= 0) st.occ[s] = p;
  });
  if (freeFace(w)) sol.face.forEach((f, p) => (st.face[p] = f));
  sol.owner.forEach((o, fam) =>
    o.forEach((p, v) => {
      st.owner[fam]![v] = p;
      st.valueOf[fam]![p] = v;
    }),
  );
  return st;
}

/** Seats turned so the first named person sits in the first seats of a turn. */
function canonical(w: World, seats: readonly number[]): number[] {
  const k = step(w);
  if (k >= w.len) return [...seats];
  const r = ((-(idxOf(w, seats[0]!) - (idxOf(w, seats[0]!) % k))) % w.len + w.len) % w.len;
  return seats.map((s) => lineOf(w, s) * w.len + ((idxOf(w, s) + r) % w.len));
}

// ---------------------------------------------------------------------------
// Reading the questions

function evalQuestion(rd: Reader, st: St, stem: string, options: readonly string[]): boolean[] {
  const w = rd.w;
  const P = rd.P;
  const N = w.names.length;
  const name = (p: number) => w.names[p]!;
  const relTarget = (p: number, k: number, dir: number) => st.at(move(w, st.seat[p]!, k * dir * rightSign(w, st.F(p))));
  const isName = (o: string, p: number) => p >= 0 && o === name(p);
  const countWord = (o: string) => (o === "None" ? 0 : num(o));
  const pairIs = (o: string, a: number, b: number) => {
    const [x, y] = o.split(" and ");
    const want = [name(a), name(b)].sort();
    return a >= 0 && b >= 0 && [x, y].sort().join("|") === want.join("|");
  };
  const none = (truth: boolean[]) => {
    const i = options.indexOf("None of these");
    if (i >= 0) {
      assert.equal(i, options.length - 1, '"None of these" is the last option');
      truth[i] = truth.every((t, j) => j === i || !t);
    }
    return truth;
  };
  // "the person who sits second to the left of Aman" / "Aman"
  const subjectRe = `(?:the person who sits ${REL_RE} of ${P}|${P})`;
  const subject = (m: RegExpExecArray, at: number): number => {
    if (m[at + 3]) return rd.p(m[at + 3]!);
    const { k, dir } = relOf(m[at]!, m[at + 1]!);
    return relTarget(rd.p(m[at + 2]!), k, dir);
  };
  let m: RegExpExecArray | null;
  const R = (re: string) => new RegExp(`^${re}$`).exec(stem);

  if ((m = R(`Who sits ${REL_RE} of ${subjectRe}\\?`))) {
    const { k, dir } = relOf(m[1]!, m[2]!);
    const base = subject(m, 3);
    assert.ok(base >= 0, "the chain's first person exists");
    const y = relTarget(base, k, dir);
    assert.ok(y >= 0, "someone sits there");
    return options.map((o) => isName(o, y));
  }
  if ((m = R(`Who sits ${REL_RE} of ${rd.WHO}\\?`))) {
    const { k, dir } = relOf(m[1]!, m[2]!);
    const x = whoP(st, rd.who(m[3]!));
    const y = relTarget(x, k, dir);
    assert.ok(y >= 0);
    return options.map((o) => isName(o, y));
  }
  if (R("Which two people occupy the ends of the row\\?")) {
    assert.equal(w.shape, "ROW");
    return options.map((o) => pairIs(o, st.at(0), st.at(w.len - 1)));
  }
  if ((m = R(`How many (persons|men|women) sit between ${P} and ${P}(?: when counted from the (left|right) of ${P})?\\?`))) {
    const [x, y] = [rd.p(m[2]!), rd.p(m[3]!)];
    const a = st.seat[x]!;
    const b = st.seat[y]!;
    assert.equal(lineOf(w, a), lineOf(w, b));
    const mid: number[] = [];
    if (m[4]) {
      assert.ok(w.cyclic);
      assert.equal(m[5], m[2]);
      const sgn = (m[4] === "right" ? 1 : -1) * rightSign(w, st.F(x));
      for (let s = move(w, a, sgn); s !== b; s = move(w, s, sgn)) mid.push(s);
    } else {
      assert.ok(!w.cyclic, "a count round a table needs a direction");
      for (let s = Math.min(a, b) + 1; s < Math.max(a, b); s += 1) mid.push(s);
    }
    const who = mid.map((s) => st.occ[s]!).filter((p) => p >= 0);
    const n = m[1] === "persons" ? who.length : who.filter((p) => w.gender![p] === (m![1] === "men" ? "M" : "F")).length;
    return options.map((o) => countWord(o) === n);
  }
  if ((m = R(`Where does ${P} sit relative to ${P}\\?`))) {
    const [x, y] = [rd.p(m[1]!), rd.p(m[2]!)];
    return options.map((o) => {
      const mm = /^(Immediately|First|Second|Third|Fourth|Fifth|Sixth|Seventh|Eighth|Ninth|Tenth|Eleventh) to the (left|right)$/.exec(o);
      assert.ok(mm, `position option "${o}"`);
      const { k, dir } = relOf(mm[1]!.toLowerCase(), mm[2]!);
      return relTarget(y, k, dir) === x;
    });
  }
  if ((m = R(`What is the position of ${P} from the (left|right) end of the row\\?`))) {
    const x = rd.p(m[1]!);
    assert.ok(w.facing === "NORTH" || w.facing === "SOUTH");
    const west = (m[2] === "left") === (w.facing === "NORTH");
    const i = idxOf(w, st.seat[x]!);
    const k = west ? i + 1 : w.len - i;
    return options.map((o) => ordinal(o) === k);
  }
  if ((m = R(`Which two people sit immediately on either side of ${P}\\?`))) {
    const x = rd.p(m[1]!);
    const s = st.seat[x]!;
    return options.map((o) => pairIs(o, st.at(move(w, s, -1)), st.at(move(w, s, 1))));
  }
  if ((m = R(`How many persons sit to the (left|right) of ${P}\\?`))) {
    assert.equal(w.shape, "ROW");
    const x = rd.p(m[2]!);
    const sgn = (m[1] === "right" ? 1 : -1) * rightSign(w, st.F(x));
    let n = 0;
    for (let s = move(w, st.seat[x]!, sgn); s >= 0; s = move(w, s, sgn)) if (st.occ[s]! >= 0) n += 1;
    return options.map((o) => countWord(o) === n);
  }
  if ((m = R("Who among the following faces (north|south|the centre|outside)\\?"))) {
    const f = m[1] === "north" || m[1] === "the centre" ? 0 : 1;
    return none(options.map((o) => o !== "None of these" && st.F(rd.p(o)) === f));
  }
  if ((m = R(`Who among the following faces the same direction as ${P}\\?`))) {
    const x = rd.p(m[1]!);
    return none(options.map((o) => o !== "None of these" && rd.p(o) !== x && st.F(rd.p(o)) === st.F(x)));
  }
  if ((m = R(`Who (sits opposite|faces) ${P}\\?`))) {
    const x = rd.p(m[2]!);
    if (m[1] === "faces") assert.ok(w.facing === "FACE_TO_FACE" || w.facing === "RINGS");
    return options.map((o) => isName(o, st.at(opposite(w, st.seat[x]!))));
  }
  if ((m = R(`Who is seated diagonally opposite ${P}\\?`))) {
    assert.equal(w.shape, "PARALLEL");
    const s = st.seat[rd.p(m[1]!)]!;
    const i = idxOf(w, s);
    assert.ok(i === 0 || i === w.len - 1, "diagonally opposite is asked of a person at an end");
    return options.map((o) => isName(o, st.at((1 - lineOf(w, s)) * w.len + (w.len - 1 - i))));
  }
  if ((m = R("Which statement is (true|NOT true) of the final arrangement\\?"))) {
    const want = m[1] === "true";
    return options.map((o) => {
      const r = rd.rule(`${o}.`);
      st.miss = null;
      const v = r.holds(st);
      assert.equal(st.miss, null);
      return v === want;
    });
  }
  if ((m = R("(\\w+) of these (\\w+) pairs follow the same seating pattern\\. Which pair is the exception\\?"))) {
    assert.equal(num(m[2]!), options.length);
    assert.equal(num(m[1]!), options.length - 1);
    const keys = options.map((o) => {
      const [a, b] = o.split(" – ").map((x) => rd.p(x));
      const sa = st.seat[a!]!;
      const sb = st.seat[b!]!;
      if (lineOf(w, sa) !== lineOf(w, sb)) return "apart";
      const d = (idxOf(w, sb) - idxOf(w, sa)) * rightSign(w, st.F(a!));
      return String(w.cyclic ? ((d % w.len) + w.len) % w.len : d);
    });
    const byKey = new Map<string, number>();
    for (const k of keys) byKey.set(k, (byKey.get(k) ?? 0) + 1);
    const group = [...byKey].find(([, c]) => c === options.length - 1);
    assert.ok(group, `a group of ${options.length - 1} alike pairs: ${keys.join(",")}`);
    return keys.map((k) => k !== group[0]);
  }
  if ((m = R("Who among the following sits (at a corner|at the middle of a side|on a shorter side|on a longer side)(?: of the table)?\\?"))) {
    const want = m[1] === "at a corner" ? "CORNER" : m[1] === "at the middle of a side" ? "MIDDLE" : m[1] === "on a shorter side" ? "SHORT" : "LONG";
    return options.map((o) => role(w, st.seat[rd.p(o)]!) === want);
  }
  if ((m = R("Who among the following sits in (row 1|row 2|the inner circle|the outer circle)\\?"))) {
    const line = m[1] === "row 1" || m[1] === "the inner circle" ? 0 : 1;
    return options.map((o) => lineOf(w, st.seat[rd.p(o)]!) === line);
  }
  if ((m = R("If all the persons are rearranged in alphabetical order of their names (from the left end to the right end of the row|in the clockwise direction, starting from (\\w+)'s seat), how many persons will remain in their original seats\\?"))) {
    const sorted = w.names.map((_, p) => p).sort((a, b) => name(a).localeCompare(name(b)));
    let order: number[];
    if (w.shape === "ROW") {
      assert.ok(m[1]!.startsWith("from the left"));
      assert.ok(w.facing === "NORTH" || w.facing === "SOUTH");
      order = Array.from({ length: w.len }, (_, i) => (w.facing === "NORTH" ? i : w.len - 1 - i));
    } else {
      assert.ok(w.cyclic && w.lines === 1);
      assert.equal(m[2], name(sorted[0]!), "the first name in order keeps its seat");
      const s0 = st.seat[sorted[0]!]!;
      order = Array.from({ length: w.len }, (_, i) => move(w, s0, i));
    }
    const same = sorted.filter((p, i) => st.seat[p] === order[i]).length;
    return options.map((o) => countWord(o) === same);
  }
  if ((m = R(`If ${P} and ${P} exchange seats, who will be sitting ${REL_RE} of ${P}\\?`))) {
    assert.ok(!freeFace(w), "a person's facing follows the seat");
    const [x, y] = [rd.p(m[1]!), rd.p(m[2]!)];
    const { k, dir } = relOf(m[3]!, m[4]!);
    const z = rd.p(m[5]!);
    const seatAfter = (p: number) => (p === x ? st.seat[y]! : p === y ? st.seat[x]! : st.seat[p]!);
    const zs = seatAfter(z);
    const target = move(w, zs, k * dir * rightSign(w, fixedFacing(w, zs)!));
    const who = w.names.findIndex((_, p) => seatAfter(p) === target);
    assert.ok(who >= 0);
    return options.map((o) => isName(o, who));
  }
  const famOf = (noun: string) => {
    const verb = noun === "colour" || noun === "subject" ? "likes" : noun === "city" ? "from" : noun === "game" ? "plays" : "is";
    const fams = w.famVerb.map((v, i) => [v, i] as const).filter(([v, i]) => v === verb && (verb !== "likes" || (noun === "colour") === isColourFamily(w.families[i]!)));
    assert.equal(fams.length, 1, `one ${noun} family`);
    return fams[0]![1];
  };
  if ((m = R(`Which (colour|subject) does ${subjectRe} like\\?`)) || (m = R(`Which (city) is ${subjectRe} from\\?`)) || (m = R(`Which (game) does ${subjectRe} play\\?`)) || (m = R(`What is the (profession) of ${subjectRe}\\?`))) {
    const fam = famOf(m[1]!);
    const x = subject(m, 2);
    assert.ok(x >= 0);
    const v = st.valueOf[fam]![x]!;
    return options.map((o) => o === w.families[fam]![v]);
  }
  if ((m = R(`Who is ${rd.WHO}\\?`))) {
    const x = whoP(st, rd.who(m[1]!));
    return options.map((o) => isName(o, x));
  }
  if ((m = R("Which pairing of a person with a (colour|subject|city|game|profession) is correct\\?"))) {
    const fam = famOf(m[1]!);
    return options.map((o) => {
      const [a, b] = o.split(" – ");
      return st.valueOf[fam]![rd.p(a!)] === w.families[fam]!.indexOf(b!);
    });
  }
  if ((m = R(`How many seats are vacant between ${P} and ${P}\\?`))) {
    const [a, b] = [st.seat[rd.p(m[1]!)]!, st.seat[rd.p(m[2]!)]!];
    assert.equal(lineOf(w, a), lineOf(w, b));
    let n = 0;
    for (let s = Math.min(a, b) + 1; s < Math.max(a, b); s += 1) if (st.occ[s]! < 0) n += 1;
    return options.map((o) => countWord(o) === n);
  }
  if (R("Who occupies the middle seat in the row\\?")) {
    assert.equal(w.len % 2, 1);
    return options.map((o) => isName(o, st.at((w.len - 1) / 2)));
  }
  throw new Error(`unread question: ${stem}`);
  void N;
}

function isColourFamily(values: readonly string[]): boolean {
  return values.some((v) => ["Red", "Blue", "Green", "Yellow", "White", "Black", "Pink", "Orange", "Purple", "Brown", "Grey", "Violet"].includes(v));
}

// ---------------------------------------------------------------------------
// Unknown row length (SEA-QL-049 / SEA-QL-050)

function checkUncertain(p: SeaPassage, label: string): void {
  const setup = p.setup.en;
  assert.equal(setup, "A group of people sit in a row facing north. The clues name only some of them.");
  const names: string[] = [];
  const seen = (n: string) => {
    if (!names.includes(n)) names.push(n);
    return names.indexOf(n);
  };
  type U = (pos: readonly number[], total: number) => boolean;
  const rules: { vars: number[]; holds: U }[] = [];
  const NAME = "([A-Z][a-z]+)";
  for (const c of p.conditions) {
    const s = c.en.replace(/\.$/, "");
    let m: RegExpExecArray | null;
    const R = (re: string) => new RegExp(`^${re}$`).exec(s);
    if ((m = R(`${NAME} sits at the extreme (left|right) end of the row`)) || (m = R(`${NAME} sits (${ORD_RE}) from the (left|right) end of the row`))) {
      const x = seen(m[1]!);
      const k = m.length === 3 ? 1 : ordinal(m[2]!);
      const left = m[m.length - 1] === "left"; // all face north: left end is the west end
      rules.push({ vars: [x], holds: (pos, t) => (left ? pos[x] === k : t - pos[x]! + 1 === k) });
    } else if ((m = R(`${NAME} sits ${REL_RE} of ${NAME}`))) {
      const x = seen(m[1]!);
      const { k, dir } = relOf(m[2]!, m[3]!);
      const y = seen(m[4]!);
      rules.push({ vars: [x, y], holds: (pos) => pos[x]! - pos[y]! === k * dir });
    } else if ((m = R(`${NAME} sits next to ${NAME}`))) {
      const [x, y] = [seen(m[1]!), seen(m[2]!)];
      rules.push({ vars: [x, y], holds: (pos) => Math.abs(pos[x]! - pos[y]!) === 1 });
    } else if ((m = R(`Only (\\w+) persons? sits? between ${NAME} and ${NAME}`))) {
      const n = num(m[1]!);
      const [x, y] = [seen(m[2]!), seen(m[3]!)];
      rules.push({ vars: [x, y], holds: (pos) => Math.abs(pos[x]! - pos[y]!) === n + 1 });
    } else if ((m = R(`${NAME} sits somewhere to the (left|right) of ${NAME}`))) {
      const x = seen(m[1]!);
      const right = m[2] === "right";
      const y = seen(m[3]!);
      rules.push({ vars: [x, y], holds: (pos) => (right ? pos[x]! > pos[y]! : pos[x]! < pos[y]!) });
    } else if ((m = R(`${NAME} sits exactly in the middle of the row`))) {
      const x = seen(m[1]!);
      rules.push({ vars: [x], holds: (pos, t) => t % 2 === 1 && pos[x] === (t + 1) / 2 });
    } else if ((m = R(`Only (\\w+) persons? sits? to the (left|right) of ${NAME}`))) {
      const n = num(m[1]!);
      const right = m[2] === "right";
      const x = seen(m[3]!);
      rules.push({ vars: [x], holds: (pos, t) => (right ? t - pos[x]! === n : pos[x]! - 1 === n) });
    } else throw new Error(`${label}: unread condition ${c.en}`);
  }
  // order the persons so each one is tied to someone placed before
  const order: number[] = [];
  const linked = (a: number, b: number) => rules.some((r) => r.vars.includes(a) && r.vars.includes(b));
  const single = (a: number) => rules.some((r) => r.vars.length === 1 && r.vars[0] === a);
  while (order.length < names.length) {
    const rest = names.map((_, i) => i).filter((i) => !order.includes(i));
    const next = rest.find((i) => order.some((j) => linked(i, j))) ?? rest.find(single) ?? rest[0]!;
    order.push(next);
  }
  const sols: { pos: number[]; total: number }[] = [];
  // every named seat lies within the sum of the printed numbers from the left anchor, so no
  // row longer than twice that sum can fit a middle or right-end clue
  const printedSum = p.conditions.reduce((a, c) => a + [...c.en.matchAll(/\d+/g)].reduce((b, x) => b + Number(x[0]) + 1, 0), names.length);
  for (let total = names.length; total <= 2 * printedSum + 1 && sols.length < 2; total += 1) {
    const pos = new Array<number>(names.length).fill(0);
    const placed = new Set<number>();
    const ok = () => rules.every((r) => !r.vars.every((v) => placed.has(v)) || r.holds(pos, total));
    const go = (i: number) => {
      if (sols.length >= 2) return;
      if (i === order.length) {
        sols.push({ pos: [...pos], total });
        return;
      }
      const x = order[i]!;
      for (let v = 1; v <= total; v += 1) {
        if (order.slice(0, i).some((y) => pos[y] === v)) continue;
        pos[x] = v;
        placed.add(x);
        if (ok()) go(i + 1);
        placed.delete(x);
      }
    };
    go(0);
  }
  assert.equal(sols.length, 1, `${label}: exactly one row fits the conditions`);
  const sol = sols[0]!;
  assert.equal(sol.total, p.assignment.total, `${label}: the row length is the hidden one`);
  names.forEach((n, i) => assert.equal(sol.pos[i], p.assignment[n], `${label}: ${n} sits where the builder put them`));
  const posOf = (n: string) => {
    const i = names.indexOf(n);
    assert.ok(i >= 0, `${label}: ${n} is named in the conditions`);
    return sol.pos[i]!;
  };
  for (const [qi, q] of p.questions.entries()) {
    const stem = q.question.en;
    const opts = q.options.map((o) => o.en);
    let truth: boolean[];
    let m: RegExpExecArray | null;
    if (stem === "How many people are seated in the entire row?") truth = opts.map((o) => Number(o) === sol.total);
    else if ((m = new RegExp(`^How many persons sit between ${NAME} and ${NAME}\\?$`).exec(stem))) {
      const n = Math.abs(posOf(m[1]!) - posOf(m[2]!)) - 1;
      truth = opts.map((o) => Number(o) === n);
    } else if ((m = new RegExp(`^What is the position of ${NAME} from the right end of the row\\?$`).exec(stem))) {
      const k = sol.total - posOf(m[1]!) + 1;
      truth = opts.map((o) => ordinal(o) === k);
    } else if ((m = new RegExp(`^How many persons sit to the right of ${NAME}\\?$`).exec(stem))) {
      const n = sol.total - posOf(m[1]!);
      truth = opts.map((o) => Number(o) === n);
    } else throw new Error(`${label}: unread question ${stem}`);
    assert.equal(truth.filter(Boolean).length, 1, `${label} Q${qi + 1}: exactly one true option (${stem} ${opts.join(" | ")})`);
    assert.equal(truth.indexOf(true), q.correctIndex, `${label} Q${qi + 1}: the marked option is the true one`);
  }
}

// ---------------------------------------------------------------------------
// Text checks

const LATIN = /[A-Za-z]/;
const BROKEN = /undefined|NaN|null|\[object|\$|\\\(|\\\[|\{|\}|\s{3,}| ,|\.\./;
function textChecks(label: string, parts: { en: string; hi: string; pa: string }[]): void {
  for (const t of parts) {
    for (const lang of ["en", "hi", "pa"] as const) {
      assert.ok(t[lang].trim().length > 0, `${label}: empty ${lang} text`);
      assert.ok(!BROKEN.test(t[lang].replace(/\n\n/g, "\n")), `${label}: broken ${lang} text: ${t[lang].slice(0, 200)}`);
    }
    assert.ok(!LATIN.test(t.hi), `${label}: English letters in Hindi: ${t.hi.slice(0, 300)}`);
    assert.ok(!LATIN.test(t.pa), `${label}: English letters in Punjabi: ${t.pa.slice(0, 300)}`);
  }
}

// ---------------------------------------------------------------------------
// One passage

interface Stats {
  passages: number;
  questions: number;
  maxMs: number;
  slowest: string;
}

function checkCaselet(
  label: string,
  setup: { en: string; hi: string; pa: string },
  conditions: readonly { en: string; hi: string; pa: string }[],
  questions: readonly { question: { en: string; hi: string; pa: string }; options: readonly { en: string; hi: string; pa: string }[]; correctIndex: number; text: { en: string; hi: string; pa: string }; explanation: { en: string; hi: string; pa: string } }[],
  hidden: { seat: (name: string) => number; facing: (name: string) => number } | undefined,
  optionCount: number,
  stats: Stats,
): void {
  const t0 = Date.now();
  textChecks(label, [setup, ...conditions, ...questions.flatMap((q) => [q.question, q.text, q.explanation, ...q.options])]);
  const w = parseSetup(setup.en);
  const rd = new Reader(w);
  const rules = [...rd.setupRules(), ...conditions.map((c) => rd.rule(c.en))];
  const sols = solve(w, rules);
  assert.equal(sols.length, 1, `${label}: exactly one seating fits (${sols.length} found)`);
  const sol = sols[0]!;
  if (hidden) {
    const mine = canonical(w, sol.seat);
    const theirs = canonical(w, w.names.map((n) => hidden.seat(n)));
    assert.deepEqual(mine, theirs, `${label}: the seating found is the hidden one`);
    if (freeFace(w) && hidden.facing(w.names[0]!) >= 0) assert.deepEqual(sol.face, w.names.map((n) => hidden.facing(n)), `${label}: facings are the hidden ones`);
  }
  const st = stateOf(w, sol);
  for (const [qi, q] of questions.entries()) {
    const opts = q.options.map((o) => o.en);
    assert.equal(opts.length, optionCount, `${label} Q${qi + 1}: ${optionCount} options`);
    assert.equal(new Set(opts).size, opts.length, `${label} Q${qi + 1}: options differ`);
    for (const lang of ["hi", "pa"] as const) assert.equal(new Set(q.options.map((o) => o[lang])).size, opts.length, `${label} Q${qi + 1}: ${lang} options differ`);
    const truth = evalQuestion(rd, st, q.question.en, opts);
    assert.equal(truth.filter(Boolean).length, 1, `${label} Q${qi + 1}: exactly one true option\n${q.question.en}\n${opts.join(" | ")}`);
    assert.equal(truth.indexOf(true), q.correctIndex, `${label} Q${qi + 1}: the marked option is the true one`);
    assert.ok(q.text.en.endsWith(q.question.en), `${label} Q${qi + 1}: printed text ends with the question`);
    assert.ok(q.text.en.includes(conditions[0]!.en), `${label} Q${qi + 1}: printed text carries the conditions`);
    stats.questions += 1;
  }
  stats.passages += 1;
  const ms = Date.now() - t0;
  if (ms > stats.maxMs) {
    stats.maxMs = ms;
    stats.slowest = label;
  }
}

// ---------------------------------------------------------------------------
// Run

const SEEDS = Number(process.env.SEATING_SEEDS ?? "4");
const DIFFS: Difficulty[] = ["Easy", "Medium", "Hard"];
const stats: Stats = { passages: 0, questions: 0, maxMs: 0, slowest: "" };
const failures: string[] = [];
const attempt = (label: string, f: () => void) => {
  try {
    f();
  } catch (e) {
    failures.push(`${label}: ${(e as Error).message.split("\n").slice(0, 4).join(" / ")}`);
  }
};

// Check the complete calculation, including both subtractions in an endpoint
// count and the addition followed by subtraction in a two-ended rank sum.
function checkCalculations(text: { en: string; hi: string; pa: string }, label: string): void {
  const sums = (value: string) => Array.from(value.matchAll(/(\d+(?: [−+] \d+)+) = (-?\d+)/g), match => {
    const terms = match[1]!.split(" ");
    let actual = Number(terms[0]);
    for (let i = 1; i < terms.length; i += 2) actual += (terms[i] === "+" ? 1 : -1) * Number(terms[i + 1]);
    assert.equal(actual, Number(match[2]), label + " " + match[0]);
    return match[0];
  });
  const expected = sums(text.en);
  assert.deepEqual(sums(text.hi), expected, label + " Hindi seat calculations");
  assert.deepEqual(sums(text.pa), expected, label + " Punjabi seat calculations");
}
assert.throws(() => checkCalculations({ en: "5 − 1 − 1 = 4", hi: "", pa: "" }, "invalid"), /invalid 5/);

// The known seat is Om's. Work back to Manav before eliminating the second case.
const demo = generateSeatingCaselet("ROW_MIXED", "Easy", "review", { focus: ["ENDS", "POS_FROM_END"], optionCount: 5 });
for (const language of ["en", "hi", "pa"] as const) {
  const solution = demo.solution[language];
  const calculations = ["1 + 3 = 4", "2 + 3 = 5", "4 + 2 = 6", "5 + 2 = 7", "6 − 3 = 3"];
  let previous = -1;
  for (const equation of calculations) {
    const at = solution.indexOf(equation);
    assert.ok(at > previous, language + " must derive the seats in order: " + equation);
    previous = at;
  }
  assert.ok(!solution.includes("6 − 2 = 4"), "avoid circular explanation");
}
assert.match(demo.solution.en, /If Kavya faced south.*outside the row.*Kavya faces north/);
assert.match(demo.solution.en, /exactly two facing north.*Manav faces south/);
assert.match(demo.solution.en, /5 \+ 2 = 7.*Only seats 1 to 6 exist/);

// These seeds cover rejected branches that previously only repeated the clue.
const complexExamples = [
  ["CIRCLE_IN", "Medium", 5, /Neha at 1 \/ 7.*only available position is 4/],
  ["ROW_GENDER", "Hard", 0, /Heena.*Simran.*two women together.*Continue with Case 2.*Heena is 1/],
  ["ROW_ATTR", "Medium", 2, /History at 4 \/ 5.*Continue with Case 3/],
  ["PAR_FIXED", "Medium", 5, /opposite each other, which the clue forbids/],
  ["ROW_MIXED", "Medium", 3, /allow only north \/ north/],
] as const;
for (const [layout, level, seed, proof] of complexExamples) {
  const worked = generateSeatingCaselet(layout, level, `audit-${seed}`).solution;
  assert.match(worked.en, proof, layout);
  assert.match(worked.hi, /अब स्थिति/);
  assert.match(worked.pa, /ਹੁਣ ਸਥਿਤੀ/);
}
const middleRow = generateUncertain("MIDDLE", "Hard", "s").steps[0]!;
assert.match(middleRow.en, /Uma is at 3, to the left of Eshan at 8.*opposite side/);
assert.match(middleRow.en, /Keep Case 2/);
assert.match(middleRow.hi, /स्थिति 2 को रखिए/);
assert.match(middleRow.pa, /ਸਥਿਤੀ 2 ਰੱਖੋ/);

// 1. Every layout, every level, five options (the most a passage prints)
for (const layout of Object.keys(LAYOUTS) as LayoutId[]) {
  for (const d of DIFFS) {
    for (let s = 0; s < SEEDS; s += 1) {
      const label = `${layout} ${d} seed ${s}`;
      attempt(label, () => {
        const c = generateSeatingCaselet(layout, d, `proof-${s}`, { count: 5, optionCount: s % 2 === 0 ? 5 : 4 });
        const puz = c.puzzle;
        checkCalculations(c.solution, label);
        if (puz.config.strictDifficulty && d === "Hard") {
          assert.ok(puz.steps.filter(step => step.after.length > 1).length >= 2, label + " requires two branching steps");
        }
        const byName = new Map(puz.persons.map((p) => [puz.labels.get(p)!.en, p]));
        checkCaselet(
          label,
          c.setup,
          c.conditions,
          c.questions,
          { seat: (n) => seatOf(puz, byName.get(n)!), facing: (n) => facingOf(puz, byName.get(n)!) },
          s % 2 === 0 ? 5 : 4,
          stats,
        );
        // the layout's own question forms are asked
        const own = new Set(LAYOUTS[layout].queries);
        assert.ok(c.questions.some((q) => own.has(q.kind)), `${label}: asks at least one of the layout's own forms`);
      });
    }
  }
}

// 2. Every SEA QL as Question Studio asks for it, SSC and banking
for (const ql of SEA_QLS) {
  for (const d of DIFFS) {
    for (const exam of ["SSC CGL", "IBPS PO"]) {
      for (let s = 0; s < Math.max(1, Math.ceil(SEEDS / 2)); s += 1) {
        const label = `${ql.qlId} ${d} ${exam} seed ${s}`;
        attempt(label, () => {
          const p = generateSeaPassage({ qlId: ql.qlId, difficulty: d, seed: `ql-${s}`, exam });
          const m = exam === "IBPS PO" ? 5 : 4;
          const natural = d === "Easy" ? 3 : d === "Medium" ? 4 : 5;
          assert.ok(p.questions.length === natural, `${label}: ${p.questions.length} linked questions`);
          for (const q of p.questions) assert.equal(q.options.length, m, `${label}: ${m} options`);
          if (ql.uncertain) {
            textChecks(label, [p.setup, ...p.conditions, ...p.questions.flatMap((q) => [q.question, q.text, q.explanation, ...q.options])]);
            for (const q of p.questions) checkCalculations(q.explanation, label);
            checkUncertain(p, label);
            stats.passages += 1;
            stats.questions += p.questions.length;
            return;
          }
          checkCaselet(label, p.setup, p.conditions, p.questions, { seat: (n) => Number(p.assignment[n]), facing: () => -1 }, m, stats);
          // the QL's own question forms lead the passage
          assert.ok(ql.focus.some((k) => p.questions.some((q) => q.kind === k)), `${label}: asks the QL's own form (${ql.focus.join(", ")})`);
        });
      }
    }
  }
}

// 3. Question Studio hands out every QL as review-only passages in all three languages
for (const qlId of SEA_V2_QL_IDS) {
  let reference: unknown;
  for (const language of ["en", "hi", "pa"]) {
    const label = `Question Studio ${qlId} ${language}`;
    try {
      const batch = (await generateSeatingQuestionStudioBatchV2({ canonicalProblemId: qlId, language, difficulty: "Medium", count: 6, seed: "proof", exam: "IBPS PO" })) as {
        generationContext: Record<string, unknown>;
        questions: Record<string, unknown>[];
      };
      assert.equal(batch.questions.length, 6, `${label}: six questions`);
      assert.deepEqual(batch.questions.map((q) => q.passageQuestionCount), [3, 3, 3, 3, 3, 3], label);
      assert.deepEqual(batch.questions.map((q) => q.passageQuestionNumber), [1, 2, 3, 1, 2, 3], label);
      const signature = batch.questions.map((q) => [q.questionId, q.cpId, q.correctIndex, q.difficulty]);
      if (language === "en") reference = signature;
      else assert.deepEqual(signature, reference, label + " matches English IDs, CPs, keys and difficulty");
      for (const ctx of [batch.generationContext, ...batch.questions]) {
        assert.equal(ctx.lifecycleStatus, "REVIEW_ONLY", `${label}: review only`);
        for (const flag of ["questionBankWritable", "testEligible", "mockTestEligible", "publiclyPublishable", "automaticStudentPublication"]) assert.equal(ctx[flag], false, `${label}: ${flag} stays off`);
      }
      assert.equal(batch.questions[0]!.qlId, qlId, `${label}: the first passage leads with the QL asked for`);
      for (const q of batch.questions) {
        const options = q.options as string[];
        const explanation = String(q.explanation);
        const start = language === "en" ? "Step 1." : language === "hi" ? "चरण 1." : "ਕਦਮ 1.";
        const end = language === "en" ? "Answer: " : language === "hi" ? "उत्तर: " : "ਉੱਤਰ: ";
        assert.ok(explanation.includes(start), label + " has a worked solution");
        assert.ok(explanation.endsWith(end + q.answer), label + " finishes with the exact option");
        if (qlId === "SEA-QL-049" || qlId === "SEA-QL-050") assert.match(explanation, /\d+ \+ \d+ − 1 = \d+/);
        assert.equal(options.length, 5, `${label}: banking passages print five options`);
        assert.equal(q.answer, options[q.correctIndex as number], `${label}: answer matches the marked option`);
        if (language !== "en") assert.ok(!LATIN.test(String(q.text)) && !LATIN.test(options.join(" ")), `${label}: no English letters in ${language}`);
      }
    } catch (e) {
      failures.push(`${label}: ${(e as Error).message.split("\n")[0]}`);
    }
  }
}

for (const request of [
  { packageId: "SEA-001", cpId: "SEA-CP-019" },
  { packageId: "SEA-002", canonicalProblemId: "SEA-QL-001" },
  { cpId: "SEA-CP-003", canonicalProblemId: "SEA-QL-001" },
]) await assert.rejects(generateSeatingQuestionStudioBatchV2(request), /do not match/);

// Exercise preview counts, a five-question unknown row, and larger mixed batches.
for (const count of [1, 2, 5, 7, 8, 11, 50]) {
  const batch = await generateSeatingQuestionStudioBatchV2({
    canonicalProblemId: "SEA-QL-050", count, difficulty: count === 5 ? "Easy" : "Mixed", seed: "boundaries",
  });
  const rows: readonly Record<string, unknown>[] = batch.questions;
  assert.equal(rows.length, count);
  for (let i = 0; i < count;) {
    const size = Number(rows[i]!.passageQuestionCount);
    assert.ok(size >= Math.min(count, 3) && size <= 5 && i + size <= count);
    for (let j = 0; j < size; j++) {
      assert.equal(rows[i + j]!.passageId, rows[i]!.passageId);
      assert.equal(rows[i + j]!.passageQuestionNumber, j + 1);
    }
    i += size;
  }
}

if (failures.length) {
  console.error(`seating-v2 exam standard: ${failures.length} failure(s)`);
  for (const f of failures.slice(0, 40)) console.error(" -", f);
  process.exit(1);
}
console.log(`seating-v2 exam standard: ${stats.passages} passages, ${stats.questions} questions re-solved from their printed text; slowest ${stats.maxMs} ms (${stats.slowest})`);
