// Shared helpers for the DIR-001 learner layer (stems + explanations in en / hi / pa).
// Everything here recomputes geometry from the English structuredPrompt; nothing is copied
// from the generator's own explanation text.
import { directionHi, nameHi } from "../localization/hindi-foundation";
import { directionPa, namePa, personGenderPa } from "../localization/punjabi-foundation";

export type Lang = "en" | "hi" | "pa";
export type R = Record<string, any>;
export type Pt = { x: number; y: number };
export type Gender = "M" | "F";

export const ANGLE: Readonly<Record<string, number>> = {
  NORTH: 0, NORTH_EAST: 45, EAST: 90, SOUTH_EAST: 135,
  SOUTH: 180, SOUTH_WEST: 225, WEST: 270, NORTH_WEST: 315,
};

const EN_DIR: Readonly<Record<string, string>> = {
  NORTH: "North", NORTH_EAST: "North-East", EAST: "East", SOUTH_EAST: "South-East",
  SOUTH: "South", SOUTH_WEST: "South-West", WEST: "West", NORTH_WEST: "North-West",
};

export function t(lang: Lang, en: string, hi: string, pa: string): string {
  return lang === "hi" ? hi : lang === "pa" ? pa : en;
}

export function norm(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

export function dirFromAngle(angle: number): string {
  const a = norm(angle);
  const hit = Object.entries(ANGLE).find(([, value]) => value === a);
  if (!hit) throw new Error(`DIR learner: ${angle} is not a compass angle`);
  return hit[0];
}

export function angleOf(direction: unknown): number {
  const a = ANGLE[String(direction)];
  if (a == null) throw new Error(`DIR learner: unknown direction ${String(direction)}`);
  return a;
}

export function opposite(direction: string): string {
  return dirFromAngle(angleOf(direction) + 180);
}

export function unit(direction: unknown): Pt {
  switch (String(direction)) {
    case "NORTH": return { x: 0, y: 1 };
    case "NORTH_EAST": return { x: 1, y: 1 };
    case "EAST": return { x: 1, y: 0 };
    case "SOUTH_EAST": return { x: 1, y: -1 };
    case "SOUTH": return { x: 0, y: -1 };
    case "SOUTH_WEST": return { x: -1, y: -1 };
    case "WEST": return { x: -1, y: 0 };
    case "NORTH_WEST": return { x: -1, y: 1 };
    default: throw new Error(`DIR learner: unknown direction ${String(direction)}`);
  }
}

export const P0: Pt = { x: 0, y: 0 };
export const pt = (value: unknown): Pt => ({ x: Number((value as R)?.x ?? 0), y: Number((value as R)?.y ?? 0) });
export const add = (a: Pt, b: Pt): Pt => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
export const scale = (a: Pt, k: number): Pt => ({ x: a.x * k, y: a.y * k });
export const same = (a: Pt, b: Pt): boolean => a.x === b.x && a.y === b.y;
export const sq = (v: Pt): number => v.x * v.x + v.y * v.y;

/** 8-way direction of a vector by the signs of its parts (exam convention: "North-East" = up and right). */
export function dir8(v: Pt): string | null {
  const sx = Math.sign(v.x), sy = Math.sign(v.y);
  if (sx === 0 && sy === 0) return null;
  const ns = sy > 0 ? "NORTH" : sy < 0 ? "SOUTH" : "";
  const ew = sx > 0 ? "EAST" : sx < 0 ? "WEST" : "";
  return ns && ew ? `${ns}_${ew}` : ns || ew;
}

export function dirName(lang: Lang, direction: unknown): string {
  const d = String(direction);
  if (lang === "hi") return directionHi(d);
  if (lang === "pa") return directionPa(d);
  return EN_DIR[d] ?? d;
}

export function name(lang: Lang, value: unknown): string {
  const raw = value && typeof value === "object" && "name" in (value as R) ? String((value as R).name) : String(value);
  if (lang === "hi") return nameHi(raw);
  if (lang === "pa") return namePa(raw);
  return raw;
}

export function rawName(value: unknown): string {
  return value && typeof value === "object" && "name" in (value as R) ? String((value as R).name) : String(value);
}

export function gender(person: unknown): Gender {
  return personGenderPa(person);
}

/** Pick masculine / feminine form. */
export function g(person: unknown, masculine: string, feminine: string): string {
  return gender(person) === "F" ? feminine : masculine;
}

export function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Math.round(n * 10) / 10);
}

export function metres(lang: Lang, n: number): string {
  return t(lang, `${fmt(n)} ${n === 1 ? "metre" : "metres"}`, `${fmt(n)} मीटर`, `${fmt(n)} ਮੀਟਰ`);
}

/** "12 metres South and 5 metres West" style offset (no reference name). Empty string for zero. */
export function offset(lang: Lang, v: Pt): string {
  const parts: string[] = [];
  if (v.y !== 0) parts.push(`${metres(lang, Math.abs(v.y))} ${dirName(lang, v.y > 0 ? "NORTH" : "SOUTH")}`);
  if (v.x !== 0) parts.push(`${metres(lang, Math.abs(v.x))} ${dirName(lang, v.x > 0 ? "EAST" : "WEST")}`);
  return parts.join(t(lang, " and ", " और ", " ਅਤੇ "));
}

/** "<offset> of <ref>" / "<ref> से <offset>" / "<ref> ਤੋਂ <offset>"; ref is already localized. */
export function offsetFrom(lang: Lang, v: Pt, ref: string): string {
  if (v.x === 0 && v.y === 0) return t(lang, `at ${ref}`, `${ref} पर ही`, `${ref} ਉੱਤੇ ਹੀ`);
  const o = offset(lang, v);
  return t(lang, `${o} of ${ref}`, `${ref} से ${o}`, `${ref} ਤੋਂ ${o}`);
}

export function radical(n: number): { outer: number; inner: number } {
  let outer = 1, inner = n;
  for (let k = 2; k * k <= inner; k += 1) {
    while (inner % (k * k) === 0) { inner /= k * k; outer *= k; }
  }
  return { outer, inner };
}

/** Distance working: "√(5² + 12²) = √169 = 13". Returns the working and the plain value text (no unit). */
export function pythagoras(v: Pt, mode: "INTEGER" | "RADICAL" | "DECIMAL_1" = "INTEGER"): { working: string; value: string; exact: number } {
  const a = Math.abs(v.x), b = Math.abs(v.y);
  const s = a * a + b * b;
  const root = Math.sqrt(s);
  if (a === 0 || b === 0) return { working: "", value: fmt(a + b), exact: a + b };
  let value: string;
  if (Number.isInteger(root)) value = String(root);
  else if (mode === "DECIMAL_1") value = (Math.round(root * 10) / 10).toFixed(1);
  else {
    const r = radical(s);
    value = r.outer === 1 ? `√${r.inner}` : `${r.outer}√${r.inner}`;
  }
  const chain = [`√(${a}² + ${b}²)`, `√(${a * a} + ${b * b})`, `√${s}`];
  if (!Number.isInteger(root)) {
    const r = radical(s);
    if (mode !== "DECIMAL_1" && r.outer !== 1) chain.push(`√(${r.outer * r.outer} × ${r.inner})`, value);
    if (mode === "DECIMAL_1") chain.push(`≈ ${value}`);
  } else chain.push(value);
  return { working: chain.join(" = ").replace("= ≈", "≈"), value, exact: root };
}

export function joinList(lang: Lang, items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  const last = items[items.length - 1];
  const head = items.slice(0, -1).join(", ");
  return `${head}${t(lang, " and ", " और ", " ਅਤੇ ")}${last}`;
}

export function numbered(lines: readonly string[]): string[] {
  return lines.map((line, index) => `${index + 1}) ${line}`);
}
