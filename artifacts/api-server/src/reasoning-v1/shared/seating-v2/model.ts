// Seating arrangement puzzles in exam form: one row, a circle, square,
// rectangular and hexagonal tables, two parallel rows and two concentric
// circles. A person's left and right always follow the way that person faces.
//
// Seats are numbered inside one "line" (a row or a ring):
//   rows:  index 0 is the west end; the index grows towards the east, so a
//          person facing north has the higher index on the right;
//   rings: the index grows clockwise (seen from above), so a person facing
//          the centre has the next clockwise seat on the left.
// Two-line layouts (parallel rows, two rings) keep line 0 first (row 1 /
// the inner circle) and line 1 second (row 2 / the outer circle).

import { CITIES, COLOURS, Rng, SPORTS, SUBJECTS, hash, numWord as baseNumWord, type AttributeDef, type L3, type Lang } from "../linear-puzzle-v2/model";

export { CITIES, COLOURS, Rng, SPORTS, SUBJECTS, hash };

/** Number words; seating tables go up to twelve persons. */
export function numWord(n: number, lang: Lang): string {
  if (n === 12) return lang === "en" ? "twelve" : lang === "hi" ? "बारह" : "ਬਾਰਾਂ";
  return baseNumWord(n, lang);
}
export type { AttributeDef, L3, Lang };
export type Difficulty = "Easy" | "Medium" | "Hard";
export const LANGS: readonly Lang[] = ["en", "hi", "pa"];

export type GeoKind =
  | "ROW" // one straight row
  | "CIRCLE" // round table
  | "SQUARE8" // square table, 4 at the corners and 4 at the middle of the sides
  | "SQUARE_SIDES" // square table, two persons on each side
  | "SQUARE12" // square table, 4 at the corners and two more on each side
  | "RECT6" // rectangular table, two on each longer side and one on each shorter side
  | "RECT8" // rectangular table, three on each longer side and one on each shorter side
  | "HEX" // hexagonal table, one person on each side
  | "PARALLEL" // two parallel rows
  | "RINGS"; // two concentric circles

/**
 * How persons face.
 *  NORTH / SOUTH: everyone in the row faces that way;
 *  ROW_MIXED: each person in a row faces north or south;
 *  IN / OUT: everyone faces the centre / away from it;
 *  RING_MIXED: each person faces the centre or away from it;
 *  ROLE: corner seats face the centre, the others face outside (square, rectangle);
 *  FACE_TO_FACE: row 1 faces south, row 2 faces north (parallel rows);
 *  PAR_MIXED: each person in the two rows faces north or south;
 *  RINGS: inner circle faces outside, outer circle faces the centre;
 *  RINGS_MIXED: inner circle faces outside, each outer person faces in or out.
 */
export type FacingMode = "NORTH" | "SOUTH" | "ROW_MIXED" | "IN" | "OUT" | "RING_MIXED" | "ROLE" | "FACE_TO_FACE" | "PAR_MIXED" | "RINGS" | "RINGS_MIXED";

export type Role = "CORNER" | "MIDDLE" | "LONG" | "SHORT" | "SIDE";

export interface Geometry {
  readonly kind: GeoKind;
  readonly seats: number;
  readonly lineLen: number;
  readonly lines: number;
  readonly cyclic: boolean;
  /** rotations that map the table onto itself (in seats); 0 when none */
  readonly period: number;
  readonly roles?: readonly Role[];
  /** side number of each seat on a square with two persons per side */
  readonly side?: readonly number[];
  readonly oppositeOf: readonly number[]; // -1 when a seat has no opposite
}

export function lineOf(g: Geometry, s: number): number {
  return Math.floor(s / g.lineLen);
}
export function idxOf(g: Geometry, s: number): number {
  return s % g.lineLen;
}

/** Seat reached by moving d steps along the line of seat s (null when it runs off a row). */
export function move(g: Geometry, s: number, d: number): number | null {
  const line = lineOf(g, s);
  const i = idxOf(g, s) + d;
  if (g.cyclic) return line * g.lineLen + (((i % g.lineLen) + g.lineLen) % g.lineLen);
  if (i < 0 || i >= g.lineLen) return null;
  return line * g.lineLen + i;
}

/** Number of steps from seat a to seat b going in direction sign (cyclic lines only, same line). */
export function stepsTo(g: Geometry, a: number, b: number, sign: number): number {
  const d = (idxOf(g, b) - idxOf(g, a)) * sign;
  return ((d % g.lineLen) + g.lineLen) % g.lineLen;
}

function ringOpp(n: number): number[] {
  return Array.from({ length: n }, (_, s) => (n % 2 === 0 ? (s + n / 2) % n : -1));
}

export function geometry(kind: GeoKind, size: number): Geometry {
  switch (kind) {
    case "ROW":
      return { kind, seats: size, lineLen: size, lines: 1, cyclic: false, period: 0, oppositeOf: Array(size).fill(-1) };
    case "CIRCLE":
      return { kind, seats: size, lineLen: size, lines: 1, cyclic: true, period: 1, oppositeOf: ringOpp(size) };
    case "HEX":
      return { kind, seats: 6, lineLen: 6, lines: 1, cyclic: true, period: 1, oppositeOf: ringOpp(6) };
    case "SQUARE8":
      return { kind, seats: 8, lineLen: 8, lines: 1, cyclic: true, period: 2, oppositeOf: ringOpp(8), roles: Array.from({ length: 8 }, (_, s) => (s % 2 === 0 ? "CORNER" : "MIDDLE")) };
    case "SQUARE_SIDES":
      return { kind, seats: 8, lineLen: 8, lines: 1, cyclic: true, period: 2, oppositeOf: [5, 4, 7, 6, 1, 0, 3, 2], roles: Array(8).fill("SIDE"), side: [0, 0, 1, 1, 2, 2, 3, 3] };
    case "SQUARE12":
      return { kind, seats: 12, lineLen: 12, lines: 1, cyclic: true, period: 3, oppositeOf: [6, 8, 7, 9, 11, 10, 0, 2, 1, 3, 5, 4], roles: Array.from({ length: 12 }, (_, s) => (s % 3 === 0 ? "CORNER" : "MIDDLE")) };
    case "RECT6":
      // 0 short (west), 1 2 long (north), 3 short (east), 4 5 long (south)
      return { kind, seats: 6, lineLen: 6, lines: 1, cyclic: true, period: 3, oppositeOf: [3, 5, 4, 0, 2, 1], roles: ["SHORT", "LONG", "LONG", "SHORT", "LONG", "LONG"] };
    case "RECT8":
      // 0 short (west), 1 2 3 long (north), 4 short (east), 5 6 7 long (south)
      return { kind, seats: 8, lineLen: 8, lines: 1, cyclic: true, period: 4, oppositeOf: [4, 7, 6, 5, 0, 3, 2, 1], roles: ["SHORT", "LONG", "LONG", "LONG", "SHORT", "LONG", "LONG", "LONG"] };
    case "PARALLEL":
      return { kind, seats: size * 2, lineLen: size, lines: 2, cyclic: false, period: 0, oppositeOf: Array.from({ length: size * 2 }, (_, s) => (s < size ? s + size : s - size)) };
    case "RINGS":
      return { kind, seats: size * 2, lineLen: size, lines: 2, cyclic: true, period: 1, oppositeOf: Array.from({ length: size * 2 }, (_, s) => (s < size ? s + size : s - size)) };
  }
}

/** Facing modes where each person's facing is not fixed by the seat. */
export function freeFacing(mode: FacingMode): boolean {
  return mode === "ROW_MIXED" || mode === "RING_MIXED" || mode === "PAR_MIXED" || mode === "RINGS_MIXED";
}

/** Facing value: 0 = north / the centre, 1 = south / outside. */
export function seatFacing(g: Geometry, mode: FacingMode, s: number): number {
  switch (mode) {
    case "NORTH":
    case "IN":
      return 0;
    case "SOUTH":
    case "OUT":
      return 1;
    case "ROLE":
      return g.roles![s] === "CORNER" || g.roles![s] === "SHORT" ? 0 : 1;
    case "FACE_TO_FACE":
      return lineOf(g, s) === 0 ? 1 : 0;
    case "RINGS":
      return lineOf(g, s) === 0 ? 1 : 0;
    default:
      return -1;
  }
}

/** Step sign for a person's right hand side. */
export function rightSign(g: Geometry, facing: number): number {
  if (g.cyclic) return facing === 0 ? -1 : 1; // facing the centre: right is anticlockwise
  return facing === 0 ? 1 : -1; // facing north: right is east
}

/** Persons named in exam style. Hindi and Punjabi are written in their own script. */
export interface PersonName extends L3 {
  readonly g: "M" | "F";
}

export const NAMES: readonly PersonName[] = Object.freeze([
  { en: "Aman", hi: "अमन", pa: "ਅਮਨ", g: "M" },
  { en: "Bhavna", hi: "भावना", pa: "ਭਾਵਨਾ", g: "F" },
  { en: "Chetan", hi: "चेतन", pa: "ਚੇਤਨ", g: "M" },
  { en: "Divya", hi: "दिव्या", pa: "ਦਿਵਿਆ", g: "F" },
  { en: "Eshan", hi: "ईशान", pa: "ਈਸ਼ਾਨ", g: "M" },
  { en: "Farah", hi: "फ़राह", pa: "ਫ਼ਰਾਹ", g: "F" },
  { en: "Gagan", hi: "गगन", pa: "ਗਗਨ", g: "M" },
  { en: "Heena", hi: "हीना", pa: "ਹੀਨਾ", g: "F" },
  { en: "Ishaan", hi: "इशान", pa: "ਇਸ਼ਾਨ", g: "M" },
  { en: "Jyoti", hi: "ज्योति", pa: "ਜੋਤੀ", g: "F" },
  { en: "Kunal", hi: "कुणाल", pa: "ਕੁਨਾਲ", g: "M" },
  { en: "Lata", hi: "लता", pa: "ਲਤਾ", g: "F" },
  { en: "Manav", hi: "मानव", pa: "ਮਾਨਵ", g: "M" },
  { en: "Neha", hi: "नेहा", pa: "ਨੇਹਾ", g: "F" },
  { en: "Om", hi: "ओम", pa: "ਓਮ", g: "M" },
  { en: "Pooja", hi: "पूजा", pa: "ਪੂਜਾ", g: "F" },
  { en: "Rahul", hi: "राहुल", pa: "ਰਾਹੁਲ", g: "M" },
  { en: "Simran", hi: "सिमरन", pa: "ਸਿਮਰਨ", g: "F" },
  { en: "Tarun", hi: "तरुण", pa: "ਤਰੁਣ", g: "M" },
  { en: "Uma", hi: "उमा", pa: "ਉਮਾ", g: "F" },
  { en: "Varun", hi: "वरुण", pa: "ਵਰੁਣ", g: "M" },
  { en: "Yamini", hi: "यामिनी", pa: "ਯਾਮਿਨੀ", g: "F" },
  { en: "Gurpreet", hi: "गुरप्रीत", pa: "ਗੁਰਪ੍ਰੀਤ", g: "M" },
  { en: "Kavya", hi: "काव्या", pa: "ਕਾਵਿਆ", g: "F" },
]);

/** Capital letters, as banking papers often use; the same in every language. */
export const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "P", "Q", "R", "S"] as const;

export const PROFESSIONS: AttributeDef = {
  key: "PROFESSION",
  values: [
    { en: "Doctor", hi: "डॉक्टर", pa: "ਡਾਕਟਰ" },
    { en: "Engineer", hi: "इंजीनियर", pa: "ਇੰਜੀਨੀਅਰ" },
    { en: "Teacher", hi: "शिक्षक", pa: "ਅਧਿਆਪਕ" },
    { en: "Lawyer", hi: "वकील", pa: "ਵਕੀਲ" },
    { en: "Banker", hi: "बैंकर", pa: "ਬੈਂਕਰ" },
    { en: "Pilot", hi: "पायलट", pa: "ਪਾਇਲਟ" },
    { en: "Architect", hi: "वास्तुकार", pa: "ਆਰਕੀਟੈਕਟ" },
    { en: "Journalist", hi: "पत्रकार", pa: "ਪੱਤਰਕਾਰ" },
    { en: "Chef", hi: "रसोइया", pa: "ਰਸੋਈਆ" },
  ],
};

export const ATTRIBUTE_POOLS: readonly AttributeDef[] = [COLOURS, CITIES, SUBJECTS, SPORTS, PROFESSIONS];

export type ItemId = string; // P0 persons, F0 facings, A0 / B0 attribute values, V0 vacant seats

export function cap(s: string): string {
  return s ? s[0]!.toUpperCase() + s.slice(1) : s;
}

export function L(lang: Lang, en: string, hi: string, pa: string): string {
  return lang === "en" ? en : lang === "hi" ? hi : pa;
}

export const each = (f: (lang: Lang) => string): L3 => ({ en: f("en"), hi: f("hi"), pa: f("pa") });
