/**
 * Shared building blocks for the BLR-001 exam-v2 question types: trilingual
 * text, option sets, family walks, building a family from stated facts and
 * the step-by-step chain explanation.
 */

import {
  BASIC_GENDER,
  BASIC_INVERSE,
  Family,
  REL_KEYS,
  type BasicRel,
  type Fact,
  type Gender,
  type RelKey,
  Rng,
  factBetween,
  factPath,
  genderModels,
  knownGenders,
  relAcross,
  relKey,
  uniform,
} from "./blr2-core";
import { LABELS, type Lang, poss, relLabel, relWord } from "./blr2-lexicon";

export type Diff = "Easy" | "Medium" | "Hard";
export type T = Record<Lang, string>;
export const LANGS: readonly Lang[] = ["en", "hi", "pa"];

export function t(en: string, hi: string, pa: string): T {
  return { en, hi, pa };
}

export function same(text: string): T {
  return { en: text, hi: text, pa: text };
}

export function mapT(f: (lang: Lang) => string): T {
  return { en: f("en"), hi: f("hi"), pa: f("pa") };
}

export function joinT(parts: readonly T[], sep = " "): T {
  return mapT((l) => parts.map((p) => p[l]).filter(Boolean).join(sep));
}

/** A finished question before it is turned into a Question Studio record. */
export interface Built {
  stem: T;
  options: T[];
  correct: number;
  explanation: T[];
  /** Structured facts the independent test re-solves from the printed English. */
  check: Record<string, unknown>;
}

export class Reject extends Error {
  constructor(reason: string) {
    super(reason);
  }
}

export function need(cond: unknown, reason: string): asserts cond {
  if (!cond) throw new Reject(reason);
}

/* ------------------------------------------------------------ names */

export type Names = Map<string, T>;

export const LETTER_SETS: readonly (readonly string[])[] = [
  ["A", "B", "C", "D", "E", "F", "G", "H"],
  ["P", "Q", "R", "S", "T", "U", "V", "W"],
  ["J", "K", "L", "M", "N", "P", "Q", "R"],
];

export function letterNames(ids: readonly string[], rng: Rng): Names {
  const set = rng.pick(LETTER_SETS);
  const names: Names = new Map();
  ids.forEach((id, i) => names.set(id, same(set[i]!)));
  return names;
}

/* ---------------------------------------------------- options helpers */

/** True when two option texts differ in every language. */
export function distinctEverywhere(a: T, b: T): boolean {
  return LANGS.every((l) => a[l] !== b[l]);
}

export function labelT(key: RelKey, precise = false): T {
  return mapT((l) => relLabel(key, l, precise));
}

export function wordT(key: RelKey, precise = false): T {
  return mapT((l) => relWord(key, l, precise));
}

const KEY_GEN: Record<RelKey, number> = Object.fromEntries(REL_KEYS.map((k) => [k, 0])) as Record<RelKey, number>;
for (const k of ["FATHER", "MOTHER", "UNCLE_FB", "AUNT_FBW", "AUNT_FS", "UNCLE_FSH", "UNCLE_MB", "AUNT_MBW", "AUNT_MS", "UNCLE_MSH", "FIL", "MIL"] as const) KEY_GEN[k] = 1;
for (const k of ["SON", "DAUGHTER", "NEPHEW_B", "NIECE_B", "NEPHEW_S", "NIECE_S", "SIL_SON", "DIL"] as const) KEY_GEN[k] = -1;
for (const k of ["GF_P", "GM_P", "GF_M", "GM_M"] as const) KEY_GEN[k] = 2;
for (const k of ["GS_S", "GD_S", "GS_D", "GD_D"] as const) KEY_GEN[k] = -2;
for (const k of ["GGF_P", "GGM_P"] as const) KEY_GEN[k] = 3;
for (const k of ["GGS_S", "GGD_S"] as const) KEY_GEN[k] = -3;

export function keyGender(key: RelKey): Gender {
  return LABELS[key].hiG === "m" ? "M" : "F";
}

/** Choose `n` wrong relation keys that look plausible next to the answer. */
export function relationDistractors(
  rng: Rng,
  answer: RelKey,
  precise: boolean,
  n: number,
  preferred: readonly (RelKey | null)[] = [],
  avoid: readonly RelKey[] = [],
): RelKey[] {
  const chosen: RelKey[] = [];
  const answerT = labelT(answer, precise);
  const ok = (k: RelKey) =>
    k !== answer
    && !avoid.includes(k)
    && distinctEverywhere(labelT(k, precise), answerT)
    && chosen.every((c) => distinctEverywhere(labelT(k, precise), labelT(c, precise)))
    && avoid.every((a) => distinctEverywhere(labelT(k, precise), labelT(a, precise)));
  for (const p of preferred) {
    if (chosen.length >= n) break;
    if (p && ok(p)) chosen.push(p);
  }
  const g = keyGender(answer);
  const gen = KEY_GEN[answer];
  const near = rng.shuffle(REL_KEYS.filter((k) => Math.abs(KEY_GEN[k] - gen) <= 1));
  const sameGender = near.filter((k) => keyGender(k) === g);
  for (const k of [...sameGender, ...near, ...rng.shuffle(REL_KEYS)]) {
    if (chosen.length >= n) break;
    if (ok(k)) chosen.push(k);
  }
  need(chosen.length === n, "not enough distractors");
  return chosen;
}

/** Shuffle a correct option among distractors; returns options and the index. */
export function placeOptions(rng: Rng, correct: T, wrong: readonly T[]): { options: T[]; correct: number } {
  const all = [correct, ...wrong];
  for (let i = 0; i < all.length; i += 1) {
    for (let j = i + 1; j < all.length; j += 1) {
      need(distinctEverywhere(all[i]!, all[j]!), "duplicate option text");
    }
  }
  const order = rng.shuffle(all.map((_, i) => i));
  return { options: order.map((i) => all[i]!), correct: order.indexOf(0) };
}

/* -------------------------------------------------------------- walks */

export type WalkOp = "parent" | "child" | "sibling" | "spouse";

export interface WalkOptions {
  ops?: readonly WalkOp[];
  forward?: boolean; // facts always read "previous is the <rel> of next"
}

let idCounter = 0;
export function freshId(): string {
  idCounter += 1;
  return "x" + idCounter;
}

/** Add one new relative of `cur`; returns the new id or null if impossible. */
export function addRelative(fam: Family, rng: Rng, cur: string, op: WalkOp, gender?: Gender): string | null {
  const g: Gender = gender ?? (rng.chance(0.5) ? "M" : "F");
  const id = freshId();
  if (op === "parent") {
    if (!fam.canAddParent(cur, g)) return null;
    fam.addParent(cur, id, g);
  } else if (op === "child") {
    if (fam.children(cur).length >= 3) return null;
    fam.addChild(cur, id, g);
  } else if (op === "sibling") {
    if (fam.siblings(cur).length >= 3) return null;
    fam.addSibling(cur, id, g);
  } else {
    if (!fam.canAddSpouse(cur)) return null;
    fam.addSpouse(cur, id);
  }
  return id;
}

/** Walk `steps` links from `start`, adding a new person at each step. */
export function walk(fam: Family, rng: Rng, start: string, steps: number, opts: WalkOptions = {}): { path: string[]; facts: Fact[] } {
  const ops = opts.ops ?? ["parent", "child", "sibling", "spouse"];
  const path = [start];
  const facts: Fact[] = [];
  let cur = start;
  let lastOp: WalkOp | null = null;
  for (let s = 0; s < steps; s += 1) {
    let next: string | null = null;
    let op: WalkOp = "child";
    for (let tries = 0; tries < 12 && !next; tries += 1) {
      op = rng.pick(ops);
      if (op === "spouse" && lastOp === "spouse") continue;
      next = addRelative(fam, rng, cur, op);
    }
    need(next, "walk stuck");
    const forward = opts.forward ?? rng.chance(0.5);
    const fact = forward ? factBetween(fam, cur, next) : factBetween(fam, next, cur);
    need(fact, "no basic fact");
    facts.push(fact);
    path.push(next);
    cur = next;
    lastOp = op;
  }
  return { path, facts };
}

/* -------------------------------------------- family from stated facts */

/**
 * Rebuild the family described by facts (each fact must bring in at most one
 * new person). Unknown genders get a placeholder that keeps the structure
 * valid; callers enumerate gender models afterwards. Returns null when the
 * facts contradict each other.
 */
export function familyFromFacts(facts: readonly Fact[]): Family | null {
  const known = knownGenders(facts);
  // gender conflicts: a person called both "father" and "sister", or a wife called "brother"
  for (const fact of facts) {
    if (known.get(fact.x) !== BASIC_GENDER[fact.rel]) return null;
    if (fact.rel === "HUSBAND" && known.get(fact.y) === "M") return null;
    if (fact.rel === "WIFE" && known.get(fact.y) === "F") return null;
  }
  const people = [...new Set(facts.flatMap((f) => [f.x, f.y]))];
  const open = people.filter((p) => !known.has(p));
  for (let mask = 0; mask < 1 << open.length; mask += 1) {
    const gender = new Map(known);
    open.forEach((p, i) => gender.set(p, (mask >> i) & 1 ? "F" : "M"));
    const fam = tryBuild(facts, gender);
    if (fam) return fam;
  }
  return null;
}

function tryBuild(facts: readonly Fact[], gender: Map<string, Gender>): Family | null {
  const fam = new Family();
  const pending = [...facts];
  try {
    let guard = 0;
    while (pending.length && guard < 200) {
      guard += 1;
      const i = pending.findIndex((f) => fam.persons.size === 0 || fam.persons.has(f.x) || fam.persons.has(f.y));
      if (i < 0) return null; // disconnected
      const f = pending.splice(i, 1)[0]!;
      if (fam.persons.size === 0) fam.addPerson(f.x, gender.get(f.x)!);
      const hasX = fam.persons.has(f.x);
      const hasY = fam.persons.has(f.y);
      if (hasX && hasY) {
        // both present: the fact must already hold
        if (relKey(fam, f.x, f.y, (id) => gender.get(id)!) !== f.rel) return null;
        continue;
      }
      const subj = f.x;
      const obj = f.y;
      if (hasX) {
        // add obj relative to subj: subj is <rel> of obj
        const g = gender.get(obj)!;
        switch (f.rel) {
          case "FATHER": case "MOTHER": fam.addChild(subj, obj, g); break;
          case "SON": case "DAUGHTER":
            if (!fam.canAddParent(subj, g)) return null;
            fam.addParent(subj, obj, g); break;
          case "BROTHER": case "SISTER": fam.addSibling(subj, obj, g); break;
          case "HUSBAND": case "WIFE":
            if (!fam.canAddSpouse(subj)) return null;
            fam.addSpouse(subj, obj);
            if (fam.gender(obj) !== g) return null;
            break;
        }
      } else {
        // add subj relative to obj
        const g = gender.get(subj)!;
        switch (f.rel) {
          case "FATHER": case "MOTHER":
            if (!fam.canAddParent(obj, g)) return null;
            fam.addParent(obj, subj, g); break;
          case "SON": case "DAUGHTER": fam.addChild(obj, subj, g); break;
          case "BROTHER": case "SISTER": fam.addSibling(obj, subj, g); break;
          case "HUSBAND": case "WIFE":
            if (!fam.canAddSpouse(obj)) return null;
            fam.addSpouse(obj, subj);
            if (fam.gender(subj) !== g) return null;
            break;
        }
      }
      // keep placeholder genders in sync with the build
      for (const [id] of fam.persons) gender.set(id, fam.gender(id));
    }
    if (pending.length) return null;
    // every fact must hold in the finished family
    for (const f of facts) {
      if (relKey(fam, f.x, f.y, (id) => fam.gender(id)) !== f.rel) return null;
    }
    return fam;
  } catch {
    return null;
  }
}

/** Relation of x to y over every gender model the facts allow. */
export function solve(fam: Family, facts: readonly Fact[], x: string, y: string): { keys: (RelKey | null)[]; key: RelKey | null | undefined } {
  const models = genderModels(fam, knownGenders(facts));
  const keys = relAcross(fam, x, y, models);
  return { keys, key: uniform(keys) };
}

/* ------------------------------------------------- chain explanation */

/** "A is the father of B." with the possessive in the right gender. */
export function factT(f: Fact, names: Names): T {
  const x = names.get(f.x)!;
  const y = names.get(f.y)!;
  return mapT((l) => {
    const w = relWord(f.rel, l);
    if (l === "hi") return `${x.hi}, ${y.hi} ${poss(f.rel, l)} ${w} है।`;
    if (l === "pa") return `${x.pa}, ${y.pa} ${poss(f.rel, l)} ${w} ਹੈ।`;
    return `${x.en} is the ${w} of ${y.en}.`;
  });
}

/** "B's sister" style possessive phrase. */
export function possT(owner: T, key: RelKey, precise = false): T {
  return mapT((l) => {
    const w = relWord(key, l, precise);
    if (l === "en") return `${owner.en}'s ${w}`;
    return `${owner[l]} ${poss(key, l)} ${w}`;
  });
}

/** Oblique possessive used inside a longer phrase: "C की बहन का पिता". */
export function chainOf(owner: T, mid: RelKey, head: RelKey, preciseHead = false): T {
  return mapT((l) => {
    if (l === "en") return `the ${relWord(head, l, preciseHead)} of ${owner.en}'s ${relWord(mid, l)}`;
    const midPoss = l === "hi"
      ? (LABELS[mid].hiG === "m" ? "के" : "की")
      : (LABELS[mid].paG === "m" ? "ਦੇ" : "ਦੀ");
    return `${owner[l]} ${midPoss} ${relWord(mid, l)} ${poss(head, l)} ${relWord(head, l, preciseHead)}`;
  });
}

/**
 * Walk the facts from x to y one person at a time. Each step repeats the
 * stated fact and says what x now is to the next person:
 * "C is the brother of B. So A, who is B's father, is C's father."
 * `g` must be a gender view in which every step is settled.
 */
export function chainExplanation(
  fam: Family,
  facts: readonly Fact[],
  x: string,
  y: string,
  names: Names,
  g: (id: string) => Gender = (id) => fam.gender(id),
  precise = false,
): T[] {
  const path = factPath(facts, x, y);
  need(path, "no path");
  const X = names.get(x)!;
  const lines: T[] = [];
  let prevKey: RelKey | null = null;
  for (let i = 1; i < path.people.length; i += 1) {
    const prev = path.people[i - 1]!;
    const cur = path.people[i]!;
    const P = names.get(prev)!;
    const C = names.get(cur)!;
    const key = relKey(fam, x, cur, g);
    need(key, "unnamed intermediate relation");
    const last = i === path.people.length - 1;
    const pr = last && precise;
    const stated = factT(path.facts[i - 1]!, names);
    let derive: T;
    if (i === 1) {
      derive = path.facts[0]!.x === x
        ? same("")
        : mapT((l) => {
          const w = relWord(key, l, pr);
          if (l === "hi") return `अतः ${X.hi}, ${C.hi} ${poss(key, l)} ${w} है।`;
          if (l === "pa") return `ਇਸ ਲਈ ${X.pa}, ${C.pa} ${poss(key, l)} ${w} ਹੈ।`;
          return `So ${X.en} is the ${w} of ${C.en}.`;
        });
    } else {
      const pk = prevKey!;
      derive = mapT((l) => {
        const pw = relWord(pk, l);
        const w = relWord(key, l, pr);
        if (l === "hi") {
          const verb = pk === key ? "भी है" : "है";
          return `अतः ${X.hi}, जो ${P.hi} ${poss(pk, l)} ${pw} है, ${C.hi} ${poss(key, l)} ${w} ${verb}।`;
        }
        if (l === "pa") {
          const verb = pk === key ? "ਵੀ ਹੈ" : "ਹੈ";
          return `ਇਸ ਲਈ ${X.pa}, ਜੋ ${P.pa} ${poss(pk, l)} ${pw} ਹੈ, ${C.pa} ${poss(key, l)} ${w} ${verb}।`;
        }
        return pk === key
          ? `So ${X.en}, who is the ${pw} of ${P.en}, is also the ${w} of ${C.en}.`
          : `So ${X.en}, who is the ${pw} of ${P.en}, is the ${w} of ${C.en}.`;
      });
    }
    lines.push(mapT((l) => [stated[l], derive[l]].filter(Boolean).join(" ")));
    prevKey = key;
  }
  return lines;
}

export function answerLine(answer: T): T {
  return mapT((l) => (l === "hi" ? `उत्तर: ${answer.hi}` : l === "pa" ? `ਉੱਤਰ: ${answer.pa}` : `Answer: ${answer.en}`));
}

/** Lineage note for paternal / maternal answers. */
export function sideNote(fam: Family, x: string, y: string, key: RelKey, names: Names): T | null {
  const Y = names.get(y)!;
  const paternal = ["GF_P", "GM_P", "UNCLE_FB", "AUNT_FBW", "AUNT_FS", "UNCLE_FSH", "COUSIN_FB_M", "COUSIN_FB_F", "COUSIN_FS_M", "COUSIN_FS_F"].includes(key);
  const maternal = ["GF_M", "GM_M", "UNCLE_MB", "AUNT_MBW", "AUNT_MS", "UNCLE_MSH", "COUSIN_MB_M", "COUSIN_MB_F", "COUSIN_MS_M", "COUSIN_MS_F"].includes(key);
  if (!paternal && !maternal) return null;
  void fam; void x;
  return paternal
    ? t(`The link reaches ${Y.en} through ${Y.en}'s father, so it is the paternal side.`,
      `संबंध ${Y.hi} के पिता के रास्ते से जुड़ता है, इसलिए यह पिता की ओर का संबंध है।`,
      `ਰਿਸ਼ਤਾ ${Y.pa} ਦੇ ਪਿਤਾ ਰਾਹੀਂ ਜੁੜਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਪਿਤਾ ਵਾਲੇ ਪਾਸੇ ਦਾ ਰਿਸ਼ਤਾ ਹੈ।`)
    : t(`The link reaches ${Y.en} through ${Y.en}'s mother, so it is the maternal side.`,
      `संबंध ${Y.hi} की माता के रास्ते से जुड़ता है, इसलिए यह माता की ओर का संबंध है।`,
      `ਰਿਸ਼ਤਾ ${Y.pa} ਦੀ ਮਾਤਾ ਰਾਹੀਂ ਜੁੜਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਮਾਤਾ ਵਾਲੇ ਪਾਸੇ ਦਾ ਰਿਸ਼ਤਾ ਹੈ।`);
}

/** Where a person's gender comes from, as a sentence. */
export function genderSource(person: string, facts: readonly Fact[], names: Names): T | null {
  const P = names.get(person)!;
  const own = facts.find((f) => f.x === person);
  if (own) {
    const g = BASIC_GENDER[own.rel];
    return joinT([factT(own, names), genderIs(P, g)]);
  }
  const sp = facts.find((f) => f.y === person && (f.rel === "HUSBAND" || f.rel === "WIFE"));
  if (sp) {
    const g: Gender = sp.rel === "HUSBAND" ? "F" : "M";
    return joinT([factT(sp, names), genderIs(P, g)]);
  }
  // the other parent of the same child: a child's two parents are a man and a woman
  const parentsOf = (child: string) => [
    ...facts.filter((f) => f.x === child && (f.rel === "SON" || f.rel === "DAUGHTER")).map((f) => f.y),
    ...facts.filter((f) => f.y === child && (f.rel === "FATHER" || f.rel === "MOTHER")).map((f) => f.x),
  ];
  const children = [
    ...facts.filter((f) => f.y === person && (f.rel === "SON" || f.rel === "DAUGHTER")).map((f) => f.x),
    ...facts.filter((f) => f.x === person && (f.rel === "FATHER" || f.rel === "MOTHER")).map((f) => f.y),
  ];
  for (const child of children) {
    for (const other of parentsOf(child)) {
      if (other === person) continue;
      const own2 = facts.find((f) => f.x === other);
      if (!own2) continue;
      const og = BASIC_GENDER[own2.rel];
      const g: Gender = og === "M" ? "F" : "M";
      const O = names.get(other)!;
      const C = names.get(child)!;
      return joinT([
        factT(own2, names),
        mapT((l) => {
          if (l === "hi") return `${O.hi} और ${P.hi} दोनों ${C.hi} के माता-पिता हैं। ${O.hi} ${og === "M" ? "पुरुष" : "महिला"} है, इसलिए ${P.hi} ${g === "M" ? "पुरुष" : "महिला"} है।`;
          if (l === "pa") return `${O.pa} ਅਤੇ ${P.pa} ਦੋਵੇਂ ${C.pa} ਦੇ ਮਾਤਾ-ਪਿਤਾ ਹਨ। ${O.pa} ${og === "M" ? "ਪੁਰਸ਼" : "ਇਸਤਰੀ"} ਹੈ, ਇਸ ਲਈ ${P.pa} ${g === "M" ? "ਪੁਰਸ਼" : "ਇਸਤਰੀ"} ਹੈ।`;
          return `${O.en} and ${P.en} are both parents of ${C.en}. ${O.en} is ${og === "M" ? "male" : "female"}, so ${P.en} is ${g === "M" ? "male" : "female"}.`;
        }),
      ]);
    }
  }
  return null;
}

export function genderIs(P: T, g: Gender): T {
  return mapT((l) => {
    if (l === "hi") return `अतः ${P.hi} ${g === "M" ? "पुरुष" : "महिला"} है।`;
    if (l === "pa") return `ਇਸ ਲਈ ${P.pa} ${g === "M" ? "ਪੁਰਸ਼" : "ਇਸਤਰੀ"} ਹੈ।`;
    return `So ${P.en} is ${g === "M" ? "male" : "female"}.`;
  });
}

export function genderUnknownLine(P: T): T {
  return t(
    `No statement calls ${P.en} a father, son, brother, husband, mother, daughter, sister or wife, so ${P.en}'s gender is not known.`,
    `किसी भी कथन में ${P.hi} को पिता, पुत्र, भाई, पति, माता, पुत्री, बहन या पत्नी नहीं कहा गया है, इसलिए ${P.hi} का लिंग ज्ञात नहीं है।`,
    `ਕਿਸੇ ਵੀ ਕਥਨ ਵਿੱਚ ${P.pa} ਨੂੰ ਪਿਤਾ, ਪੁੱਤਰ, ਭਰਾ, ਪਤੀ, ਮਾਤਾ, ਧੀ, ਭੈਣ ਜਾਂ ਪਤਨੀ ਨਹੀਂ ਕਿਹਾ ਗਿਆ, ਇਸ ਲਈ ${P.pa} ਦਾ ਲਿੰਗ ਪਤਾ ਨਹੀਂ ਹੈ।`,
  );
}

export function inverseOf(rel: BasicRel, gender: Gender): BasicRel {
  return BASIC_INVERSE[rel][gender];
}

/* ----------------------------------------------- family tree for review */

/**
 * The family behind the question being built, kept so the runtime can show
 * reviewers a tree. Builders record it; the runtime takes it after each call.
 */
export interface TreeRecord {
  fam: Family;
  names: Names;
  /** genders the reader can work out; others are shown as unknown */
  known: (id: string) => Gender | null;
}

let lastTree: TreeRecord | null = null;

export function recordTree(tree: TreeRecord): void {
  lastTree = tree;
}

export function takeTree(): TreeRecord | null {
  const tree = lastTree;
  lastTree = null;
  return tree;
}
