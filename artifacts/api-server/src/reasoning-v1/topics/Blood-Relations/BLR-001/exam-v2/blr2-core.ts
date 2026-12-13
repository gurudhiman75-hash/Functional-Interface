/**
 * BLR-001 exam-v2 core: a small family model, the relation solver and the
 * gender-model enumeration used by every Blood Relations question type.
 *
 * Conventions (the ones SSC and banking papers use):
 * - "X is the son of Y" makes X a child of Y and of Y's spouse.
 * - Siblings share both parents.
 * - A person's gender is known only from a gendered relation word in which
 *   that person is the subject (father, sister, wife, ...) or from being the
 *   spouse of a person of known gender. A name or a letter never gives gender.
 */

export type Gender = "M" | "F";

export interface Person {
  id: string;
  gender: Gender; // true gender in the generated world
  parentUnit: string | null; // the unit (couple or single parent) this person was born into
}

export interface Unit {
  id: string;
  parents: string[]; // 0, 1 or 2 person ids
}

/** Basic stated relations. A fact reads "x is the <rel> of y". */
export type BasicRel =
  | "FATHER" | "MOTHER" | "SON" | "DAUGHTER"
  | "BROTHER" | "SISTER" | "HUSBAND" | "WIFE";

export interface Fact {
  x: string;
  rel: BasicRel;
  y: string;
}

/** Fine relation keys. Side-specific so Hindi and Punjabi can use their own words. */
export const REL_KEYS = [
  "FATHER", "MOTHER", "SON", "DAUGHTER", "BROTHER", "SISTER", "HUSBAND", "WIFE",
  "GF_P", "GM_P", "GF_M", "GM_M",
  "GS_S", "GD_S", "GS_D", "GD_D",
  "GGF_P", "GGM_P", "GGS_S", "GGD_S",
  "UNCLE_FB", "AUNT_FBW", "AUNT_FS", "UNCLE_FSH",
  "UNCLE_MB", "AUNT_MBW", "AUNT_MS", "UNCLE_MSH",
  "NEPHEW_B", "NIECE_B", "NEPHEW_S", "NIECE_S",
  "COUSIN_FB_M", "COUSIN_FB_F", "COUSIN_FS_M", "COUSIN_FS_F",
  "COUSIN_MB_M", "COUSIN_MB_F", "COUSIN_MS_M", "COUSIN_MS_F",
  "FIL", "MIL", "SIL_SON", "DIL",
  "BIL_WB", "BIL_SH", "SIL_WS", "SIL_HS", "SIL_BW",
] as const;
export type RelKey = (typeof REL_KEYS)[number];

export const BASIC_INVERSE: Record<BasicRel, { M: BasicRel; F: BasicRel }> = {
  FATHER: { M: "SON", F: "DAUGHTER" },
  MOTHER: { M: "SON", F: "DAUGHTER" },
  SON: { M: "FATHER", F: "MOTHER" },
  DAUGHTER: { M: "FATHER", F: "MOTHER" },
  BROTHER: { M: "BROTHER", F: "SISTER" },
  SISTER: { M: "BROTHER", F: "SISTER" },
  HUSBAND: { M: "HUSBAND", F: "WIFE" },
  WIFE: { M: "HUSBAND", F: "WIFE" },
};

export const BASIC_GENDER: Record<BasicRel, Gender> = {
  FATHER: "M", SON: "M", BROTHER: "M", HUSBAND: "M",
  MOTHER: "F", DAUGHTER: "F", SISTER: "F", WIFE: "F",
};

/* ------------------------------------------------------------------ rng */

export class Rng {
  private s: number;
  constructor(seed: string | number) {
    let h = 2166136261 >>> 0;
    const text = String(seed);
    for (let i = 0; i < text.length; i += 1) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    this.s = h || 1;
  }
  next(): number {
    // mulberry32
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(n: number): number {
    return Math.floor(this.next() * n);
  }
  pick<T>(items: readonly T[]): T {
    if (!items.length) throw new Error("pick from empty list");
    return items[this.int(items.length)]!;
  }
  chance(p: number): boolean {
    return this.next() < p;
  }
  shuffle<T>(items: readonly T[]): T[] {
    const out = [...items];
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = this.int(i + 1);
      [out[i], out[j]] = [out[j]!, out[i]!];
    }
    return out;
  }
}

/* --------------------------------------------------------------- family */

export class Family {
  persons = new Map<string, Person>();
  units = new Map<string, Unit>();
  spouse = new Map<string, string>();
  private unitCounter = 0;

  clone(): Family {
    const f = new Family();
    for (const [k, v] of this.persons) f.persons.set(k, { ...v });
    for (const [k, v] of this.units) f.units.set(k, { id: v.id, parents: [...v.parents] });
    for (const [k, v] of this.spouse) f.spouse.set(k, v);
    f.unitCounter = this.unitCounter;
    return f;
  }

  ids(): string[] {
    return [...this.persons.keys()];
  }

  gender(id: string): Gender {
    return this.persons.get(id)!.gender;
  }

  private newUnit(parents: string[]): Unit {
    this.unitCounter += 1;
    const unit: Unit = { id: "U" + this.unitCounter, parents: [...parents] };
    this.units.set(unit.id, unit);
    return unit;
  }

  addPerson(id: string, gender: Gender): void {
    if (this.persons.has(id)) throw new Error("duplicate person " + id);
    this.persons.set(id, { id, gender, parentUnit: null });
  }

  /** The unit in which `id` is a parent (creating one with the spouse if needed). */
  unitAsParent(id: string): Unit {
    for (const unit of this.units.values()) if (unit.parents.includes(id)) return unit;
    const sp = this.spouse.get(id);
    return this.newUnit(sp ? [id, sp] : [id]);
  }

  hasUnitAsParent(id: string): Unit | undefined {
    for (const unit of this.units.values()) if (unit.parents.includes(id)) return unit;
    return undefined;
  }

  addChild(parent: string, id: string, gender: Gender): void {
    this.addPerson(id, gender);
    this.persons.get(id)!.parentUnit = this.unitAsParent(parent).id;
  }

  canAddParent(child: string, gender: Gender): boolean {
    const p = this.persons.get(child)!;
    if (!p.parentUnit) return true;
    const unit = this.units.get(p.parentUnit)!;
    if (unit.parents.length >= 2) return false;
    if (unit.parents.length === 1) {
      const other = unit.parents[0]!;
      if (this.gender(other) === gender) return false;
      if (this.spouse.has(other)) return false;
    }
    return true;
  }

  addParent(child: string, id: string, gender: Gender): void {
    if (!this.canAddParent(child, gender)) throw new Error("cannot add parent");
    this.addPerson(id, gender);
    const c = this.persons.get(child)!;
    if (!c.parentUnit) {
      c.parentUnit = this.newUnit([id]).id;
      return;
    }
    const unit = this.units.get(c.parentUnit)!;
    if (unit.parents.length === 1) {
      const other = unit.parents[0]!;
      this.spouse.set(other, id);
      this.spouse.set(id, other);
    }
    unit.parents.push(id);
  }

  addSibling(of: string, id: string, gender: Gender): void {
    this.addPerson(id, gender);
    const o = this.persons.get(of)!;
    if (!o.parentUnit) o.parentUnit = this.newUnit([]).id;
    this.persons.get(id)!.parentUnit = o.parentUnit;
  }

  canAddSpouse(of: string): boolean {
    if (this.spouse.has(of)) return false;
    const unit = this.hasUnitAsParent(of);
    // a single parent whose unit already has two parents cannot happen; a unit
    // with one parent can take the new spouse as the other parent.
    return !unit || unit.parents.length === 1;
  }

  addSpouse(of: string, id: string): void {
    if (!this.canAddSpouse(of)) throw new Error("cannot add spouse");
    const gender: Gender = this.gender(of) === "M" ? "F" : "M";
    this.addPerson(id, gender);
    this.spouse.set(of, id);
    this.spouse.set(id, of);
    const unit = this.hasUnitAsParent(of);
    if (unit) unit.parents.push(id);
  }

  parents(id: string): string[] {
    const p = this.persons.get(id)!;
    return p.parentUnit ? [...this.units.get(p.parentUnit)!.parents] : [];
  }

  children(id: string): string[] {
    const unit = this.hasUnitAsParent(id);
    if (!unit) return [];
    return this.ids().filter((other) => this.persons.get(other)!.parentUnit === unit.id);
  }

  siblings(id: string): string[] {
    const p = this.persons.get(id)!;
    if (!p.parentUnit) return [];
    return this.ids().filter((other) => other !== id && this.persons.get(other)!.parentUnit === p.parentUnit);
  }

  spouseOf(id: string): string | undefined {
    return this.spouse.get(id);
  }

  /** Generation level of every person, 0 = top. Uses parent/child/spouse/sibling links. */
  generations(): Map<string, number> {
    const level = new Map<string, number>();
    const ids = this.ids();
    if (!ids.length) return level;
    const queue: string[] = [ids[0]!];
    level.set(ids[0]!, 0);
    while (queue.length) {
      const cur = queue.shift()!;
      const l = level.get(cur)!;
      const visit = (other: string, d: number) => {
        if (!level.has(other)) {
          level.set(other, l + d);
          queue.push(other);
        }
      };
      for (const p of this.parents(cur)) visit(p, -1);
      for (const c of this.children(cur)) visit(c, 1);
      for (const s of this.siblings(cur)) visit(s, 0);
      const sp = this.spouseOf(cur);
      if (sp) visit(sp, 0);
    }
    const min = Math.min(...level.values());
    for (const [k, v] of level) level.set(k, v - min);
    return level;
  }

  connected(): boolean {
    return this.generations().size === this.persons.size;
  }
}

/* ---------------------------------------------------- relation solver */

export type GenderView = (id: string) => Gender;

/**
 * X's relation to Y ("X is the ___ of Y") in fine form, or null when the
 * relation has no standard single-word name in all three languages.
 */
export function relKey(f: Family, x: string, y: string, g: GenderView = (id) => f.gender(id)): RelKey | null {
  if (x === y) return null;
  const gx = g(x);
  const M = gx === "M";
  if (f.spouseOf(y) === x) return M ? "HUSBAND" : "WIFE";
  const py = f.parents(y);
  if (py.includes(x)) return M ? "FATHER" : "MOTHER";
  const cy = f.children(y);
  if (cy.includes(x)) return M ? "SON" : "DAUGHTER";
  const sy = f.siblings(y);
  if (sy.includes(x)) return M ? "BROTHER" : "SISTER";

  for (const p of py) {
    if (f.parents(p).includes(x)) {
      const paternal = g(p) === "M";
      return paternal ? (M ? "GF_P" : "GM_P") : (M ? "GF_M" : "GM_M");
    }
  }
  for (const c of cy) {
    if (f.children(c).includes(x)) {
      const viaSon = g(c) === "M";
      return viaSon ? (M ? "GS_S" : "GD_S") : (M ? "GS_D" : "GD_D");
    }
  }
  for (const p of py) {
    if (g(p) !== "M") continue;
    for (const q of f.parents(p)) {
      if (g(q) !== "M") continue;
      if (f.parents(q).includes(x)) return M ? "GGF_P" : "GGM_P";
    }
  }
  for (const c of cy) {
    if (g(c) !== "M") continue;
    for (const d of f.children(c)) {
      if (g(d) !== "M") continue;
      if (f.children(d).includes(x)) return M ? "GGS_S" : "GGD_S";
    }
  }
  for (const p of py) {
    const fatherSide = g(p) === "M";
    for (const s of f.siblings(p)) {
      if (s === x) {
        if (fatherSide) return M ? "UNCLE_FB" : "AUNT_FS";
        return M ? "UNCLE_MB" : "AUNT_MS";
      }
      if (f.spouseOf(s) === x) {
        const sMale = g(s) === "M";
        if (fatherSide) return sMale ? "AUNT_FBW" : "UNCLE_FSH";
        return sMale ? "AUNT_MBW" : "UNCLE_MSH";
      }
      if (f.children(s).includes(x)) {
        const side = (fatherSide ? "F" : "M") + (g(s) === "M" ? "B" : "S");
        return ("COUSIN_" + side + "_" + gx) as RelKey;
      }
    }
  }
  for (const s of sy) {
    if (f.children(s).includes(x)) {
      const viaBrother = g(s) === "M";
      return viaBrother ? (M ? "NEPHEW_B" : "NIECE_B") : (M ? "NEPHEW_S" : "NIECE_S");
    }
  }
  const sp = f.spouseOf(y);
  if (sp && f.parents(sp).includes(x)) return M ? "FIL" : "MIL";
  for (const c of cy) {
    if (f.spouseOf(c) === x) return g(c) === "M" ? "DIL" : "SIL_SON";
  }
  if (sp && f.siblings(sp).includes(x)) {
    const yIsHusband = g(y) === "M";
    if (yIsHusband) return M ? "BIL_WB" : "SIL_WS";
    return M ? null : "SIL_HS"; // husband's brother needs an age word in Hindi/Punjabi
  }
  for (const s of sy) {
    if (f.spouseOf(s) === x) return g(s) === "F" ? "BIL_SH" : "SIL_BW";
  }
  return null;
}

/**
 * Plain English words a student could fairly use for x's relation to y
 * even where the exact key has no single word: great-grandparents and
 * great-grandchildren on any side, a spouse's brother's or sister's child
 * as nephew or niece, and a husband's brother as brother-in-law.
 */
export function looseEnglish(fam: Family, x: string, y: string, g: GenderView): string[] {
  const out: string[] = [];
  const M = g(x) === "M";
  const up = (a: string, n: number): string[] => (n === 0 ? [a] : fam.parents(a).flatMap((p) => up(p, n - 1)));
  if (up(y, 3).includes(x)) out.push(M ? "great-grandfather" : "great-grandmother");
  if (up(x, 3).includes(y)) out.push(M ? "great-grandson" : "great-granddaughter");
  const sp = fam.spouseOf(y);
  const sibs = [...fam.siblings(y), ...(sp ? fam.siblings(sp) : [])];
  if (sibs.some((s) => fam.children(s).includes(x))) out.push(M ? "nephew" : "niece");
  if (sp && fam.siblings(sp).includes(x)) out.push(M ? "brother-in-law" : "sister-in-law");
  return out;
}

/** Generation difference: positive when x is above y. */
export function generationGap(f: Family, x: string, y: string): number {
  const gen = f.generations();
  return gen.get(y)! - gen.get(x)!;
}

/* ------------------------------------------------- facts and knowledge */

/** The basic relation that x has to y, or null if they are not directly linked. */
export function basicRel(f: Family, x: string, y: string): BasicRel | null {
  const k = relKey(f, x, y);
  if (!k) return null;
  return (["FATHER", "MOTHER", "SON", "DAUGHTER", "BROTHER", "SISTER", "HUSBAND", "WIFE"] as const)
    .includes(k as BasicRel) ? (k as BasicRel) : null;
}

/** Persons whose gender follows from the stated facts (subject of a gendered word, or spouse). */
export function knownGenders(facts: readonly Fact[], extra: ReadonlyMap<string, Gender> = new Map()): Map<string, Gender> {
  const known = new Map<string, Gender>(extra);
  for (const fact of facts) known.set(fact.x, BASIC_GENDER[fact.rel]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const fact of facts) {
      if (fact.rel === "HUSBAND" && !known.has(fact.y)) { known.set(fact.y, "F"); changed = true; }
      if (fact.rel === "WIFE" && !known.has(fact.y)) { known.set(fact.y, "M"); changed = true; }
    }
  }
  return known;
}

/**
 * Every gender assignment consistent with what the facts reveal. Persons not
 * pinned by a fact may be either gender, except that a married couple must
 * be one man and one woman (and two parents of the same unit likewise).
 */
export function genderModels(f: Family, known: ReadonlyMap<string, Gender>): Map<string, Gender>[] {
  const ids = f.ids();
  const open = ids.filter((id) => !known.has(id));
  const out: Map<string, Gender>[] = [];
  const total = 1 << open.length;
  if (open.length > 10) throw new Error("too many open genders");
  for (let mask = 0; mask < total; mask += 1) {
    const model = new Map<string, Gender>(known);
    open.forEach((id, i) => model.set(id, (mask >> i) & 1 ? "F" : "M"));
    let ok = true;
    for (const [a, b] of f.spouse) if (model.get(a) === model.get(b)) ok = false;
    for (const unit of f.units.values()) {
      if (unit.parents.length === 2 && model.get(unit.parents[0]!) === model.get(unit.parents[1]!)) ok = false;
    }
    if (ok) out.push(model);
  }
  return out;
}

export function relAcross(f: Family, x: string, y: string, models: readonly Map<string, Gender>[]): (RelKey | null)[] {
  return models.map((m) => relKey(f, x, y, (id) => m.get(id)!));
}

export function uniform<T>(values: readonly T[]): T | undefined {
  if (!values.length) return undefined;
  return values.every((v) => v === values[0]) ? values[0] : undefined;
}

/** Shortest path between x and y in the fact graph (undirected). */
export function factPath(facts: readonly Fact[], x: string, y: string): { people: string[]; facts: Fact[] } | null {
  const prev = new Map<string, { from: string; fact: Fact }>();
  const seen = new Set([x]);
  const queue = [x];
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur === y) break;
    for (const fact of facts) {
      const other = fact.x === cur ? fact.y : fact.y === cur ? fact.x : null;
      if (other && !seen.has(other)) {
        seen.add(other);
        prev.set(other, { from: cur, fact });
        queue.push(other);
      }
    }
  }
  if (!seen.has(y)) return null;
  const people = [y];
  const used: Fact[] = [];
  let cur = y;
  while (cur !== x) {
    const step = prev.get(cur)!;
    used.unshift(step.fact);
    cur = step.from;
    people.unshift(cur);
  }
  return { people, facts: used };
}

/** The fact that states a person's relation to its direct neighbour from the true family. */
export function factBetween(f: Family, subject: string, object: string): Fact | null {
  const rel = basicRel(f, subject, object);
  return rel ? { x: subject, rel, y: object } : null;
}
