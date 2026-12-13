/**
 * Chain statements with letters (CP-001 named relations and CP-005
 * possibility and uncertainty).
 *
 * "A is the father of B. C is the sister of B. D is the husband of C.
 *  How is A related to D?"
 */

import {
  Family,
  type Fact,
  type Gender,
  type RelKey,
  Rng,
  factPath,
  genderModels,
  knownGenders,
  looseEnglish,
  relKey,
  uniform,
} from "./blr2-core";
import { LABELS, cannotDetermine, listJoin, poss, relWord, type Lang } from "./blr2-lexicon";
import {
  type Built,
  type Diff,
  type Names,
  type T,
  addRelative,
  chainExplanation,
  distinctEverywhere,
  factT,
  familyFromFacts,
  genderIs,
  genderSource,
  genderUnknownLine,
  joinT,
  labelT,
  letterNames,
  mapT,
  need,
  placeOptions,
  relationDistractors,
  same,
  sideNote,
  t,
  recordTree,
  walk,
} from "./blr2-util";

export interface ChainCase {
  fam: Family; // rebuilt from the printed facts
  facts: Fact[];
  names: Names;
  people: string[];
  models: Map<string, Gender>[];
  path: string[]; // the walk, start to end
  intro?: T; // printed instead of the plain statements (coded questions)
}

export const STEPS: Record<Diff, number> = { Easy: 2, Medium: 3, Hard: 4 };

export type Maker = (rng: Rng, diff: Diff, opts?: { extra?: number }) => ChainCase;

export function buildChain(rng: Rng, diff: Diff, opts: { extra?: number; openGender?: boolean } = {}): ChainCase {
  const truth = new Family();
  const start = "p0";
  truth.addPerson(start, rng.chance(0.5) ? "M" : "F");
  const { path, facts } = walk(truth, rng, start, STEPS[diff]);
  const extra = opts.extra ?? (diff === "Hard" ? 1 : 0);
  for (let e = 0; e < extra; e += 1) {
    const anchor = rng.pick(path.slice(1, -1).length ? path.slice(1, -1) : path);
    let added: string | null = null;
    for (let tries = 0; tries < 8 && !added; tries += 1) {
      added = addRelative(truth, rng, anchor, rng.pick(["child", "sibling", "spouse"] as const));
    }
    need(added, "no side branch");
    const forward = rng.chance(0.5);
    const rel = relKey(truth, forward ? added : anchor, forward ? anchor : added);
    need(rel && ["FATHER", "MOTHER", "SON", "DAUGHTER", "BROTHER", "SISTER", "HUSBAND", "WIFE"].includes(rel), "side fact");
    facts.push({ x: forward ? added : anchor, rel: rel as Fact["rel"], y: forward ? anchor : added });
  }
  const printed = diff === "Easy" ? facts : rng.shuffle(facts);
  const fam = familyFromFacts(printed);
  need(fam, "facts do not build a family");
  const people = [...new Set(printed.flatMap((f) => [f.x, f.y]))];
  const models = genderModels(fam, knownGenders(printed));
  need(models.length > 0, "no gender model");
  const names = letterNames(rng.shuffle(people), rng);
  recordTree({ fam, names, known: (id) => uniform(models.map((m) => m.get(id)!)) ?? null });
  return { fam, facts: printed, names, people, models, path };
}

/** Relation of x to y in every gender model. */
export function keysOf(c: ChainCase, x: string, y: string): (RelKey | null)[] {
  return c.models.map((m) => relKey(c.fam, x, y, (id) => m.get(id)!));
}

/** The relation when every model agrees on it, else null. */
export function fixedKey(c: ChainCase, x: string, y: string): RelKey | null {
  const keys = keysOf(c, x, y);
  return keys.every((k) => k !== null && k === keys[0]) ? keys[0]! : null;
}

/** True when each step of the walk from x to y is settled. */
export function settledChain(c: ChainCase, x: string, y: string): boolean {
  const path = factPath(c.facts, x, y);
  if (!path) return false;
  return path.people.slice(1).every((p) => fixedKey(c, x, p) !== null);
}

export function genderOpen(c: ChainCase, id: string): boolean {
  return new Set(c.models.map((m) => m.get(id))).size > 1;
}

export function fixedGender(c: ChainCase, id: string): Gender | null {
  return genderOpen(c, id) ? null : c.models[0]!.get(id)!;
}

export function factsT(c: ChainCase): T {
  if (c.intro) return c.intro;
  return joinT(c.facts.map((f) => factT(f, c.names)));
}

export function nameOf(c: ChainCase, id: string): T {
  return c.names.get(id)!;
}

/** A model view used for writing explanations. */
export function view(c: ChainCase, model = 0): (id: string) => Gender {
  const m = c.models[model]!;
  return (id) => m.get(id)!;
}

export function howRelated(X: T, Y: T): T {
  return t(
    `How is ${X.en} related to ${Y.en}?`,
    `${X.hi}, ${Y.hi} से किस प्रकार संबंधित है?`,
    `${X.pa}, ${Y.pa} ਨਾਲ ਕਿਵੇਂ ਸੰਬੰਧਿਤ ਹੈ?`,
  );
}

export function stem(intro: T, question: T): T {
  return mapT((l) => `${intro[l]}\n${question[l]}`);
}

export function statementT(X: T, key: RelKey, Y: T, precise = false): T {
  return mapT((l) => {
    const w = relWord(key, l, precise);
    if (l === "hi") return `${X.hi}, ${Y.hi} ${poss(key, l)} ${w} है।`;
    if (l === "pa") return `${X.pa}, ${Y.pa} ${poss(key, l)} ${w} ਹੈ।`;
    return `${X.en} is the ${w} of ${Y.en}.`;
  });
}

function conclusion(X: T, key: RelKey, Y: T, precise = false): T {
  const s = statementT(X, key, Y, precise);
  return mapT((l) => (l === "hi" ? `अतः ${s.hi}` : l === "pa" ? `ਇਸ ਲਈ ${s.pa}` : `Hence, ${s.en}`));
}

/** Pick a start and end on the walk whose relation is settled and named. */
function pickPair(c: ChainCase, rng: Rng, minGap = 2): { x: string; y: string; key: RelKey } {
  const ends = rng.chance(0.5) ? [c.path[0]!, c.path[c.path.length - 1]!] : [c.path[c.path.length - 1]!, c.path[0]!];
  const candidates: [string, string][] = [[ends[0]!, ends[1]!]];
  for (let i = 0; i < c.path.length; i += 1) {
    for (let j = 0; j < c.path.length; j += 1) {
      if (Math.abs(i - j) >= minGap) candidates.push([c.path[i]!, c.path[j]!]);
    }
  }
  for (const [x, y] of candidates) {
    const key = fixedKey(c, x, y);
    if (key && settledChain(c, x, y)) return { x, y, key };
  }
  throw new (class extends Error {})("no settled pair");
}

/* ============================================================ CP-001 */

/** QL-001: How is A related to E? */
export function ql001(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff);
  const { x, y, key } = pickPairSafe(c, rng, diff === "Easy" ? 2 : 3);
  const X = nameOf(c, x);
  const Y = nameOf(c, y);
  const answer = labelT(key);
  const wrong = relationDistractors(rng, key, false, 3).map((k) => labelT(k));
  const { options, correct } = placeOptions(rng, answer, wrong);
  return {
    stem: stem(factsT(c), howRelated(X, Y)),
    options,
    correct,
    explanation: [...chainExplanation(c.fam, c.facts, x, y, c.names, view(c)), conclusion(X, key, Y)],
    check: { kind: "relation", x: X.en, y: Y.en, answer: answer.en },
  };
}

function pickPairSafe(c: ChainCase, rng: Rng, minGap: number) {
  try {
    return pickPair(c, rng, minGap);
  } catch {
    need(false, "no settled pair");
    throw new Error("unreachable");
  }
}

/** QL-002: Who is the uncle of E? */
export function ql002(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff, { extra: diff === "Easy" ? 2 : diff === "Medium" ? 1 : 2 });
  const { x, y, key } = pickPairSafe(c, rng, 2);
  const target = labelT(key);
  // nobody else may be (or possibly be) the same relation in any language
  for (const p of c.people) {
    if (p === x || p === y) continue;
    for (const k of keysOf(c, p, y)) if (k && !distinctEverywhere(labelT(k), target)) need(false, "second match");
    // a husband's brother, a spouse's sister's child or a great-grandparent on
    // another side has no exact key but a student could still use the plain word
    if (c.models.some((m) => looseEnglish(c.fam, p, y, (id) => m.get(id)!).includes(relWord(key, "en")))) need(false, "loose match");
  }
  const others = rng.shuffle(c.people.filter((p) => p !== x && p !== y));
  need(others.length >= 3, "few people");
  const X = nameOf(c, x);
  const Y = nameOf(c, y);
  const { options, correct } = placeOptions(rng, X, others.slice(0, 3).map((p) => nameOf(c, p)));
  const question = mapT((l) => {
    const w = relWord(key, l);
    if (l === "hi") return `${Y.hi} ${poss(key, l)} ${w} कौन है?`;
    if (l === "pa") return `${Y.pa} ${poss(key, l)} ${w} ਕੌਣ ਹੈ?`;
    return `Who is the ${w} of ${Y.en}?`;
  });
  return {
    stem: stem(factsT(c), question),
    options,
    correct,
    explanation: [...chainExplanation(c.fam, c.facts, x, y, c.names, view(c)), conclusion(X, key, Y)],
    check: { kind: "who", rel: relWord(key, "en"), y: Y.en, answer: X.en },
  };
}

/** QL-003: Who among the following is definitely female / male? */
export function ql003(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff, { extra: 1 });
  const want: Gender = rng.chance(0.5) ? "F" : "M";
  const fits = c.people.filter((p) => fixedGender(c, p) === want && genderSource(p, c.facts, c.names));
  const rest = c.people.filter((p) => fixedGender(c, p) !== want);
  need(fits.length >= 1 && rest.length >= 3, "gender spread");
  const ans = rng.pick(fits);
  // in the harder levels at least one wrong option has an unknown gender
  const pool = rng.shuffle(rest);
  const open = pool.filter((p) => genderOpen(c, p));
  if (diff !== "Easy") need(open.length >= 1, "no open gender");
  const wrongIds = [...open.slice(0, diff === "Easy" ? 0 : 1), ...pool.filter((p) => !open.slice(0, 1).includes(p) || diff === "Easy")]
    .filter((p, i, arr) => arr.indexOf(p) === i)
    .slice(0, 3);
  need(wrongIds.length === 3, "few options");
  const { options, correct } = placeOptions(rng, nameOf(c, ans), wrongIds.map((p) => nameOf(c, p)));
  const question = want === "F"
    ? t("Who among the following is definitely a female?", "निम्नलिखित में से कौन निश्चित रूप से महिला है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕੌਣ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ਇਸਤਰੀ ਹੈ?")
    : t("Who among the following is definitely a male?", "निम्नलिखित में से कौन निश्चित रूप से पुरुष है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕੌਣ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ਪੁਰਸ਼ ਹੈ?");
  const explanation: T[] = [genderSource(ans, c.facts, c.names) ?? need(false, "no source") as never];
  for (const p of wrongIds) {
    const g = fixedGender(c, p);
    if (g) explanation.push(genderSource(p, c.facts, c.names) ?? genderIs(nameOf(c, p), g));
    else explanation.push(genderUnknownLine(nameOf(c, p)));
  }
  const A = nameOf(c, ans);
  explanation.push(mapT((l) => {
    if (l === "hi") return `अतः केवल ${A.hi} निश्चित रूप से ${want === "F" ? "महिला" : "पुरुष"} है।`;
    if (l === "pa") return `ਇਸ ਲਈ ਸਿਰਫ਼ ${A.pa} ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ${want === "F" ? "ਇਸਤਰੀ" : "ਪੁਰਸ਼"} ਹੈ।`;
    return `Hence, only ${A.en} is definitely ${want === "F" ? "a female" : "a male"}.`;
  }));
  return {
    stem: stem(factsT(c), question),
    options,
    correct,
    explanation,
    check: { kind: "definiteGender", gender: want, answer: A.en },
  };
}

function pairT(a: T, b: T): T {
  return mapT((l) => `${a[l]}, ${b[l]}`);
}

/** QL-004: In which pair is the first person the grandmother of the second? */
export function ql004(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff);
  const { x, y, key } = pickPairSafe(c, rng, 2);
  const target = labelT(key);
  const wrongPairs: [string, string][] = [];
  const candidates = rng.shuffle(c.people.flatMap((a) => c.people.filter((b) => b !== a).map((b) => [a, b] as [string, string])));
  for (const [a, b] of candidates) {
    if (wrongPairs.length >= 3) break;
    if (a === x && b === y) continue;
    const keys = keysOf(c, a, b);
    if (keys.some((k) => k && !distinctEverywhere(labelT(k), target))) continue;
    // prefer the reversed pair as a trap
    wrongPairs.push([a, b]);
  }
  const rev = keysOf(c, y, x);
  if (rev.every((k) => !k || distinctEverywhere(labelT(k), target)) && !wrongPairs.some(([a, b]) => a === y && b === x)) {
    wrongPairs[0] = [y, x];
  }
  need(wrongPairs.length === 3, "few pairs");
  const X = nameOf(c, x);
  const Y = nameOf(c, y);
  const { options, correct } = placeOptions(rng, pairT(X, Y), wrongPairs.map(([a, b]) => pairT(nameOf(c, a), nameOf(c, b))));
  const question = mapT((l) => {
    const w = relWord(key, l);
    if (l === "hi") return `किस युग्म में पहला व्यक्ति दूसरे व्यक्ति ${poss(key, l)} ${w} है?`;
    if (l === "pa") return `ਕਿਸ ਜੋੜੇ ਵਿੱਚ ਪਹਿਲਾ ਵਿਅਕਤੀ ਦੂਜੇ ਵਿਅਕਤੀ ${poss(key, l)} ${w} ਹੈ?`;
    return `In which pair is the first person the ${w} of the second person?`;
  });
  return {
    stem: stem(factsT(c), question),
    options,
    correct,
    explanation: [...chainExplanation(c.fam, c.facts, x, y, c.names, view(c)), conclusion(X, key, Y)],
    check: { kind: "pair", rel: relWord(key, "en"), answer: `${X.en}, ${Y.en}` },
  };
}

/** Statements that are true in every model, and ones that are false in every model. */
function statementPools(c: ChainCase, rng: Rng, precise = false) {
  const trues: { x: string; y: string; key: RelKey }[] = [];
  const falses: { x: string; y: string; key: RelKey }[] = [];
  for (const a of rng.shuffle(c.people)) {
    for (const b of rng.shuffle(c.people)) {
      if (a === b) continue;
      const keys = keysOf(c, a, b);
      const fixed = keys.every((k) => k && k === keys[0]) ? keys[0]! : null;
      if (fixed && settledChain(c, a, b) && factPath(c.facts, a, b)!.facts.length >= 2) {
        trues.push({ x: a, y: b, key: fixed });
      }
      // a false statement: a relation word that no model gives, in any language
      if (keys.every((k) => k !== null) && fixed) {
        const ga = c.models[0]!.get(a)!;
        const near = relationDistractors(rng, fixed, precise, 2).filter((k) => {
          if (!fixedGender(c, a)) return false;
          return (LABELS[k].hiG === "m" ? "M" : "F") === ga || rng.chance(0.3);
        });
        for (const k of near) {
          if (keys.every((m) => !m || distinctEverywhere(labelT(m, precise), labelT(k, precise)))) {
            falses.push({ x: a, y: b, key: k });
          }
        }
      }
    }
  }
  return { trues, falses };
}

/** QL-005: Which statement is true (or, at the hard level, not true)? */
export function ql005(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff);
  const { trues, falses } = statementPools(c, rng);
  const negative = diff === "Hard";
  const pickDistinct = <V extends { x: string; y: string }>(pool: V[], n: number, avoid: { x: string; y: string }[]) => {
    const out: V[] = [];
    for (const s of pool) {
      if (out.length >= n) break;
      if ([...out, ...avoid].some((o) => o.x === s.x && o.y === s.y)) continue;
      out.push(s);
    }
    return out;
  };
  const right = negative ? pickDistinct(falses, 1, []) : pickDistinct(trues, 1, []);
  need(right.length === 1, "no statement");
  const wrong = negative ? pickDistinct(trues, 3, right) : pickDistinct(falses, 3, right);
  need(wrong.length === 3, "few statements");
  const render = (s: { x: string; y: string; key: RelKey }) => statementT(nameOf(c, s.x), s.key, nameOf(c, s.y));
  const { options, correct } = placeOptions(rng, render(right[0]!), wrong.map(render));
  const question = negative
    ? t("Which of the following statements is NOT true?", "निम्नलिखित में से कौन-सा कथन सत्य नहीं है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਸੱਚ ਨਹੀਂ ਹੈ?")
    : t("Which of the following statements is true?", "निम्नलिखित में से कौन-सा कथन सत्य है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਸੱਚ ਹੈ?");
  const s = right[0]!;
  const explanation: T[] = [];
  if (negative) {
    const realKey = fixedKey(c, s.x, s.y)!;
    explanation.push(...chainExplanation(c.fam, c.facts, s.x, s.y, c.names, view(c)));
    const X = nameOf(c, s.x);
    const Y = nameOf(c, s.y);
    const said = labelT(s.key);
    const real = labelT(realKey);
    explanation.push(mapT((l) => {
      if (l === "hi") return `अतः ${X.hi}, ${Y.hi} ${poss(realKey, l)} ${real.hi} है, ${said.hi} नहीं। बाकी तीनों कथन दिए गए संबंधों से सही निकलते हैं।`;
      if (l === "pa") return `ਇਸ ਲਈ ${X.pa}, ${Y.pa} ${poss(realKey, l)} ${real.pa} ਹੈ, ${said.pa} ਨਹੀਂ। ਬਾਕੀ ਤਿੰਨੇ ਕਥਨ ਦਿੱਤੇ ਗਏ ਸੰਬੰਧਾਂ ਤੋਂ ਸਹੀ ਨਿਕਲਦੇ ਹਨ।`;
      return `So ${X.en} is the ${real.en.toLowerCase()} of ${Y.en}, not the ${said.en.toLowerCase()}. The other three statements follow from the given facts.`;
    }));
  } else {
    explanation.push(...chainExplanation(c.fam, c.facts, s.x, s.y, c.names, view(c)));
    explanation.push(conclusion(nameOf(c, s.x), s.key, nameOf(c, s.y)));
    explanation.push(t(
      "Each of the other statements names a different relation from the one the facts give.",
      "बाकी कथनों में दिया गया संबंध तथ्यों से मेल नहीं खाता।",
      "ਬਾਕੀ ਕਥਨਾਂ ਵਿੱਚ ਦਿੱਤਾ ਸੰਬੰਧ ਤੱਥਾਂ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ।",
    ));
  }
  return {
    stem: stem(factsT(c), question),
    options,
    correct,
    explanation,
    check: {
      kind: "statement",
      negative,
      statements: options.map((o) => o.en),
      answer: options[correct]!.en,
    },
  };
}

/** QL-006: Who belongs to the same generation as E / is one generation above E? */
export function ql006(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff, { extra: diff === "Easy" ? 2 : 1 });
  const gen = c.fam.generations();
  const ref = rng.pick(c.people);
  const offsets = diff === "Easy" ? [0] : diff === "Medium" ? [0, 1, -1] : [2, -2, 1, -1];
  const fitting = offsets.filter((o) => c.people.filter((p) => p !== ref && gen.get(p)! === gen.get(ref)! - o).length === 1);
  need(fitting.length > 0, "no generation fit");
  const shift = rng.pick(fitting);
  const fits = c.people.filter((p) => p !== ref && gen.get(p)! === gen.get(ref)! - shift);
  need(fits.length === 1, "generation not unique");
  const ans = fits[0]!;
  const rest = rng.shuffle(c.people.filter((p) => p !== ref && p !== ans));
  need(rest.length >= 3, "few people");
  const R = nameOf(c, ref);
  const { options, correct } = placeOptions(rng, nameOf(c, ans), rest.slice(0, 3).map((p) => nameOf(c, p)));
  const question = shift === 0
    ? t(`Who among the following belongs to the same generation as ${R.en}?`,
      `निम्नलिखित में से कौन ${R.hi} की पीढ़ी का है?`,
      `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕੌਣ ${R.pa} ਦੀ ਪੀੜ੍ਹੀ ਦਾ ਹੈ?`)
    : shift > 0
      ? t(`Who among the following belongs to the generation ${shift === 1 ? "just above" : "two levels above"} ${R.en}?`,
        `निम्नलिखित में से कौन ${R.hi} से ${shift === 1 ? "एक" : "दो"} पीढ़ी ऊपर है?`,
        `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕੌਣ ${R.pa} ਤੋਂ ${shift === 1 ? "ਇੱਕ" : "ਦੋ"} ਪੀੜ੍ਹੀ ਉੱਪਰ ਹੈ?`)
      : t(`Who among the following belongs to the generation ${shift === -1 ? "just below" : "two levels below"} ${R.en}?`,
        `निम्नलिखित में से कौन ${R.hi} से ${shift === -1 ? "एक" : "दो"} पीढ़ी नीचे है?`,
        `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕੌਣ ${R.pa} ਤੋਂ ${shift === -1 ? "ਇੱਕ" : "ਦੋ"} ਪੀੜ੍ਹੀ ਹੇਠਾਂ ਹੈ?`);
  // explanation: generation of each person, top first
  const levels = [...new Set(c.people.map((p) => gen.get(p)!))].sort((a, b) => a - b);
  const explanation: T[] = [t(
    "Put the persons in generations. Parent and child are one generation apart; brothers, sisters and married couples are in the same generation.",
    "सभी व्यक्तियों को पीढ़ियों में रखें। माता-पिता और संतान में एक पीढ़ी का अंतर होता है; भाई-बहन और पति-पत्नी एक ही पीढ़ी में होते हैं।",
    "ਸਾਰੇ ਵਿਅਕਤੀਆਂ ਨੂੰ ਪੀੜ੍ਹੀਆਂ ਵਿੱਚ ਰੱਖੋ। ਮਾਪੇ ਅਤੇ ਸੰਤਾਨ ਵਿੱਚ ਇੱਕ ਪੀੜ੍ਹੀ ਦਾ ਫ਼ਰਕ ਹੁੰਦਾ ਹੈ; ਭੈਣ-ਭਰਾ ਅਤੇ ਪਤੀ-ਪਤਨੀ ਇੱਕੋ ਪੀੜ੍ਹੀ ਵਿੱਚ ਹੁੰਦੇ ਹਨ।",
  )];
  levels.forEach((lv, i) => {
    const members = c.people.filter((p) => gen.get(p) === lv).map((p) => nameOf(c, p));
    explanation.push(mapT((l) => {
      const list = listJoin(members.map((m) => m[l]), l);
      if (l === "hi") return `पीढ़ी ${i + 1}: ${list}`;
      if (l === "pa") return `ਪੀੜ੍ਹੀ ${i + 1}: ${list}`;
      return `Generation ${i + 1}: ${list}`;
    }));
  });
  const A = nameOf(c, ans);
  explanation.push(mapT((l) => (l === "hi" ? `अतः उत्तर ${A.hi} है।` : l === "pa" ? `ਇਸ ਲਈ ਉੱਤਰ ${A.pa} ਹੈ।` : `Hence, the answer is ${A.en}.`)));
  return {
    stem: stem(factsT(c), question),
    options,
    correct,
    explanation,
    check: { kind: "generation", ref: R.en, shift, answer: A.en },
  };
}

const SIDED: readonly RelKey[] = [
  "GF_P", "GM_P", "GF_M", "GM_M", "UNCLE_FB", "AUNT_FBW", "AUNT_FS", "UNCLE_FSH",
  "UNCLE_MB", "AUNT_MBW", "AUNT_MS", "UNCLE_MSH",
  "COUSIN_FB_M", "COUSIN_FB_F", "COUSIN_FS_M", "COUSIN_FS_F", "COUSIN_MB_M", "COUSIN_MB_F", "COUSIN_MS_M", "COUSIN_MS_F",
];

const MIRROR: Partial<Record<RelKey, RelKey>> = {
  GF_P: "GF_M", GF_M: "GF_P", GM_P: "GM_M", GM_M: "GM_P",
  UNCLE_FB: "UNCLE_MB", UNCLE_MB: "UNCLE_FB", UNCLE_FSH: "UNCLE_MSH", UNCLE_MSH: "UNCLE_FSH",
  AUNT_FS: "AUNT_MS", AUNT_MS: "AUNT_FS", AUNT_FBW: "AUNT_MBW", AUNT_MBW: "AUNT_FBW",
  COUSIN_FB_M: "COUSIN_MB_M", COUSIN_MB_M: "COUSIN_FB_M", COUSIN_FB_F: "COUSIN_MB_F", COUSIN_MB_F: "COUSIN_FB_F",
  COUSIN_FS_M: "COUSIN_MS_M", COUSIN_MS_M: "COUSIN_FS_M", COUSIN_FS_F: "COUSIN_MS_F", COUSIN_MS_F: "COUSIN_FS_F",
};

/** QL-007: exact lineage, "paternal" or "maternal". */
export function ql007(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff === "Easy" ? "Medium" : diff, { extra: diff === "Hard" ? 1 : 0 });
  let found: { x: string; y: string; key: RelKey } | null = null;
  for (const x of rng.shuffle(c.people)) {
    for (const y of rng.shuffle(c.people)) {
      if (x === y || found) continue;
      const key = fixedKey(c, x, y);
      if (key && SIDED.includes(key) && settledChain(c, x, y)) found = { x, y, key };
    }
  }
  need(found, "no lineage pair");
  const { x, y, key } = found;
  const X = nameOf(c, x);
  const Y = nameOf(c, y);
  const answer = labelT(key, true);
  const wrong = relationDistractors(rng, key, true, 3, [MIRROR[key] ?? null]).map((k) => labelT(k, true));
  const { options, correct } = placeOptions(rng, answer, wrong);
  const note = sideNote(c.fam, x, y, key, c.names);
  return {
    stem: stem(factsT(c), howRelated(X, Y)),
    options,
    correct,
    explanation: [
      ...chainExplanation(c.fam, c.facts, x, y, c.names, view(c), true),
      ...(note ? [note] : []),
      conclusion(X, key, Y, true),
    ],
    check: { kind: "relation", precise: true, x: X.en, y: Y.en, answer: answer.en },
  };
}

/* ============================================================ CP-005 */

const CBD: T = { en: cannotDetermine("en"), hi: cannotDetermine("hi"), pa: cannotDetermine("pa") };

function openOnPath(c: ChainCase, x: string, y: string): string[] {
  const path = factPath(c.facts, x, y);
  return path ? path.people.filter((p) => genderOpen(c, p)) : [];
}

function unknownNote(c: ChainCase, ids: string[]): T {
  const list = ids.map((p) => nameOf(c, p));
  return mapT((l) => {
    const names = listJoin(list.map((n) => n[l]), l);
    if (l === "hi") return `${names} का लिंग ज्ञात नहीं है, पर इससे उत्तर नहीं बदलता।`;
    if (l === "pa") return `${names} ਦਾ ਲਿੰਗ ਪਤਾ ਨਹੀਂ ਹੈ, ਪਰ ਇਸ ਨਾਲ ਉੱਤਰ ਨਹੀਂ ਬਦਲਦਾ।`;
    return `The gender of ${names} is not known, but it does not change the answer.`;
  });
}

/** QL-018: the relation is fixed even though a gender on the way is unknown. */
export function ql018(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff, { extra: diff === "Hard" ? 1 : 0 });
  let found: { x: string; y: string; key: RelKey } | null = null;
  for (const x of rng.shuffle(c.people)) {
    for (const y of rng.shuffle(c.people)) {
      if (x === y || found) continue;
      const key = fixedKey(c, x, y);
      if (!key || !settledChain(c, x, y)) continue;
      const path = factPath(c.facts, x, y)!;
      if (path.facts.length < 2) continue;
      const open = path.people.slice(1, -1).filter((p) => genderOpen(c, p));
      if (open.length) found = { x, y, key };
    }
  }
  need(found, "no invariant pair");
  const { x, y, key } = found;
  const X = nameOf(c, x);
  const Y = nameOf(c, y);
  const answer = labelT(key);
  const wrong = [...relationDistractors(rng, key, false, 2).map((k) => labelT(k)), CBD];
  const { options, correct } = placeOptions(rng, answer, wrong);
  return {
    stem: stem(factsT(c), howRelated(X, Y)),
    options,
    correct,
    explanation: [
      ...chainExplanation(c.fam, c.facts, x, y, c.names, view(c)),
      unknownNote(c, openOnPath(c, x, y).filter((p) => p !== x && p !== y)),
      conclusion(X, key, Y),
    ],
    check: { kind: "relation", x: X.en, y: Y.en, answer: answer.en },
  };
}

/** Two gender models that disagree on the relation, in every language. */
function splitModels(c: ChainCase, x: string, y: string) {
  const keys = keysOf(c, x, y);
  if (keys.some((k) => k === null)) return null;
  for (let i = 0; i < keys.length; i += 1) {
    for (let j = i + 1; j < keys.length; j += 1) {
      if (distinctEverywhere(labelT(keys[i]!), labelT(keys[j]!))) return { a: i, b: j, ka: keys[i]!, kb: keys[j]! };
    }
  }
  return null;
}

function caseLines(c: ChainCase, x: string, y: string, split: { a: number; b: number; ka: RelKey; kb: RelKey }): T[] {
  const X = nameOf(c, x);
  const Y = nameOf(c, y);
  const ma = c.models[split.a]!;
  const mb = c.models[split.b]!;
  const differ = c.people.filter((p) => ma.get(p) !== mb.get(p));
  const line = (m: Map<string, Gender>, k: RelKey) => mapT((l) => {
    const conds = differ.map((p) => {
      const P = nameOf(c, p);
      const male = m.get(p) === "M";
      if (l === "hi") return `${P.hi} ${male ? "पुरुष" : "महिला"}`;
      if (l === "pa") return `${P.pa} ${male ? "ਪੁਰਸ਼" : "ਇਸਤਰੀ"}`;
      return `${P.en} is ${male ? "male" : "female"}`;
    });
    const w = relWord(k, l);
    if (l === "hi") return `यदि ${listJoin(conds, l)} है, तो ${X.hi}, ${Y.hi} ${poss(k, l)} ${w} ${LABELS[k].hiG === "f" ? "होगी" : "होगा"}।`;
    if (l === "pa") return `ਜੇਕਰ ${listJoin(conds, l)} ਹੈ, ਤਾਂ ${X.pa}, ${Y.pa} ${poss(k, l)} ${w} ${LABELS[k].paG === "f" ? "ਹੋਵੇਗੀ" : "ਹੋਵੇਗਾ"}।`;
    return `If ${listJoin(conds, l)}, ${X.en} is the ${w} of ${Y.en}.`;
  });
  return [line(ma, split.ka), line(mb, split.kb)];
}

/** QL-019: the relation cannot be determined. */
export function ql019(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff, { extra: diff === "Hard" ? 1 : 0 });
  let found: { x: string; y: string; split: NonNullable<ReturnType<typeof splitModels>> } | null = null;
  for (const x of rng.shuffle(c.people)) {
    for (const y of rng.shuffle(c.people)) {
      if (x === y || found) continue;
      const path = factPath(c.facts, x, y);
      if (!path || path.facts.length < 2) continue;
      const split = splitModels(c, x, y);
      if (split) found = { x, y, split };
    }
  }
  need(found, "no open relation");
  const { x, y, split } = found;
  const X = nameOf(c, x);
  const Y = nameOf(c, y);
  const possible = [split.ka, split.kb];
  const third = relationDistractors(rng, split.ka, false, 1, [], [split.kb]);
  const wrong = [...possible, ...third].map((k) => labelT(k));
  const { options, correct } = placeOptions(rng, CBD, wrong);
  const opens = openOnPath(c, x, y);
  return {
    stem: stem(factsT(c), howRelated(X, Y)),
    options,
    correct,
    explanation: [
      ...opens.map((p) => genderUnknownLine(nameOf(c, p))),
      ...caseLines(c, x, y, split),
      t("Both cases fit the statements, so the relation cannot be determined.",
        "दोनों स्थितियाँ कथनों से मेल खाती हैं, इसलिए संबंध निर्धारित नहीं किया जा सकता।",
        "ਦੋਵੇਂ ਸਥਿਤੀਆਂ ਕਥਨਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਸੰਬੰਧ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।"),
    ],
    check: { kind: "relation", x: X.en, y: Y.en, answer: CBD.en },
  };
}

/** QL-020: which statement is definitely true? */
export function ql020(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff, { extra: diff === "Hard" ? 1 : 0 });
  // true: a settled relation; wrong: possible but not certain, or never true
  const trues: { x: string; y: string; key: RelKey }[] = [];
  const maybes: { x: string; y: string; key: RelKey }[] = [];
  for (const a of rng.shuffle(c.people)) {
    for (const b of rng.shuffle(c.people)) {
      if (a === b) continue;
      const keys = keysOf(c, a, b);
      if (keys.some((k) => !k)) continue;
      const fixed = keys.every((k) => k === keys[0]) ? keys[0]! : null;
      if (fixed && settledChain(c, a, b) && factPath(c.facts, a, b)!.facts.length >= 2) trues.push({ x: a, y: b, key: fixed });
      const split = splitModels(c, a, b);
      if (split) maybes.push({ x: a, y: b, key: rng.chance(0.5) ? split.ka : split.kb });
    }
  }
  need(trues.length >= 1 && maybes.length >= 2, "few statements");
  const right = trues[0]!;
  const wrong: { x: string; y: string; key: RelKey }[] = [];
  for (const s of maybes) {
    if (wrong.length >= 2) break;
    if (wrong.some((w) => w.x === s.x && w.y === s.y)) continue;
    wrong.push(s);
  }
  need(wrong.length === 2, "few maybes");
  // one plainly false statement
  const fk = relationDistractors(rng, right.key, false, 1)[0]!;
  const rk = keysOf(c, right.x, right.y);
  need(rk.every((k) => !k || distinctEverywhere(labelT(k), labelT(fk))), "false clash");
  wrong.push({ x: right.x, y: right.y, key: fk });
  const render = (s: { x: string; y: string; key: RelKey }) => statementT(nameOf(c, s.x), s.key, nameOf(c, s.y));
  const { options, correct } = placeOptions(rng, render(right), wrong.map(render));
  const question = t("Which of the following is definitely true?", "निम्नलिखित में से कौन-सा कथन निश्चित रूप से सत्य है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ਸੱਚ ਹੈ?");
  const explanation: T[] = [
    ...chainExplanation(c.fam, c.facts, right.x, right.y, c.names, view(c)),
    conclusion(nameOf(c, right.x), right.key, nameOf(c, right.y)),
  ];
  for (const w of wrong.slice(0, 2)) {
    const opens = c.people.filter((p) => genderOpen(c, p) && factPath(c.facts, w.x, w.y)!.people.includes(p));
    const s = render(w);
    explanation.push(mapT((l) => {
      const names = listJoin(opens.map((p) => nameOf(c, p)[l]), l);
      if (l === "hi") return `"${s.hi}" तभी सही है जब ${names} का लिंग उपयुक्त हो, जो ज्ञात नहीं है।`;
      if (l === "pa") return `"${s.pa}" ਤਾਂ ਹੀ ਸਹੀ ਹੈ ਜੇ ${names} ਦਾ ਲਿੰਗ ਢੁੱਕਵਾਂ ਹੋਵੇ, ਜੋ ਪਤਾ ਨਹੀਂ ਹੈ।`;
      return `"${s.en}" holds only for one choice of gender for ${names}, which is not known.`;
    }));
  }
  return {
    stem: stem(factsT(c), question),
    options,
    correct,
    explanation,
    check: { kind: "definiteStatement", statements: options.map((o) => o.en), answer: options[correct]!.en },
  };
}

/** QL-021: whose gender cannot be determined? */
export function ql021(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff, { extra: 1 });
  const open = c.people.filter((p) => genderOpen(c, p));
  const fixed = c.people.filter((p) => !genderOpen(c, p));
  need(open.length === 1 && fixed.length >= 3, "open count");
  const ans = open[0]!;
  const wrong = rng.shuffle(fixed).slice(0, 3);
  // in harder levels prefer persons whose gender comes only from a spouse
  const { options, correct } = placeOptions(rng, nameOf(c, ans), wrong.map((p) => nameOf(c, p)));
  const question = t("Whose gender cannot be determined from the given information?",
    "दी गई जानकारी से किसका लिंग निर्धारित नहीं किया जा सकता?",
    "ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਤੋਂ ਕਿਸ ਦਾ ਲਿੰਗ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ?");
  const explanation: T[] = wrong.map((p) => genderSource(p, c.facts, c.names) ?? genderIs(nameOf(c, p), fixedGender(c, p)!));
  explanation.push(genderUnknownLine(nameOf(c, ans)));
  return {
    stem: stem(factsT(c), question),
    options,
    correct,
    explanation,
    check: { kind: "openGender", answer: nameOf(c, ans).en },
  };
}

/** Does the relation settle to `target` in the given language once `extra` is added? */
function settlesTo(c: ChainCase, extra: Fact, x: string, y: string, target: RelKey, lang: Lang): boolean | null {
  const facts = [...c.facts, extra];
  const fam = familyFromFacts(facts);
  if (!fam) return null;
  // the extra fact must not add people or links
  if (fam.persons.size !== c.fam.persons.size) return null;
  const models = genderModels(fam, knownGenders(facts));
  if (!models.length) return null;
  const want = labelT(target)[lang];
  return models.every((m) => {
    const k = relKey(fam, x, y, (id) => m.get(id)!);
    return k !== null && labelT(k)[lang] === want;
  });
}

/** QL-022: which additional statement makes the relation certain? */
export function ql022(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff, { extra: diff === "Hard" ? 1 : 0 });
  let found: { x: string; y: string; split: NonNullable<ReturnType<typeof splitModels>> } | null = null;
  for (const x of rng.shuffle(c.people)) {
    for (const y of rng.shuffle(c.people)) {
      if (x === y || found) continue;
      const split = splitModels(c, x, y);
      if (split && factPath(c.facts, x, y)!.facts.length >= 2) found = { x, y, split };
    }
  }
  need(found, "no open relation");
  const { x, y, split } = found;
  const target = split.ka;
  // candidate facts: an open person stated as a gendered relative of a neighbour
  const cands: Fact[] = [];
  const g0 = view(c, split.a);
  for (const p of c.people) {
    for (const q of c.people) {
      if (p === q) continue;
      for (const gender of ["M", "F"] as const) {
        const rel = relKey(c.fam, p, q, (id) => (id === p ? gender : g0(id)));
        if (rel && ["FATHER", "MOTHER", "SON", "DAUGHTER", "BROTHER", "SISTER", "HUSBAND", "WIFE"].includes(rel)) {
          if (!c.facts.some((f) => f.x === p && f.y === q)) cands.push({ x: p, rel: rel as Fact["rel"], y: q });
        }
      }
    }
  }
  const langs: Lang[] = ["en", "hi", "pa"];
  const good = rng.shuffle(cands).filter((f) => langs.every((l) => settlesTo(c, f, x, y, target, l) === true));
  const bad = rng.shuffle(cands).filter((f) => langs.every((l) => settlesTo(c, f, x, y, target, l) === false));
  need(good.length >= 1 && bad.length >= 3, "few candidate statements");
  const right = good[0]!;
  const wrong: Fact[] = [];
  for (const f of bad) {
    if (wrong.length >= 3) break;
    if (wrong.some((w) => w.x === f.x && w.y === f.y)) continue;
    wrong.push(f);
  }
  need(wrong.length === 3, "few wrong statements");
  const { options, correct } = placeOptions(rng, factT(right, c.names), wrong.map((f) => factT(f, c.names)));
  const X = nameOf(c, x);
  const Y = nameOf(c, y);
  const question = mapT((l) => {
    const w = relWord(target, l);
    if (l === "hi") return `निम्नलिखित में से कौन-सा कथन जोड़ने पर यह निश्चित हो जाएगा कि ${X.hi}, ${Y.hi} ${poss(target, l)} ${w} है?`;
    if (l === "pa") return `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਜੋੜਨ ਨਾਲ ਇਹ ਨਿਸ਼ਚਿਤ ਹੋ ਜਾਵੇਗਾ ਕਿ ${X.pa}, ${Y.pa} ${poss(target, l)} ${w} ਹੈ?`;
    return `Which of the following statements, if added, makes it certain that ${X.en} is the ${w} of ${Y.en}?`;
  });
  const opens = openOnPath(c, x, y);
  const added = [...c.facts, right];
  const fam2 = familyFromFacts(added)!;
  const m2 = genderModels(fam2, knownGenders(added))[0]!;
  return {
    stem: stem(factsT(c), question),
    options,
    correct,
    explanation: [
      ...opens.map((p) => genderUnknownLine(nameOf(c, p))),
      ...caseLines(c, x, y, split),
      mapT((l) => {
        const s = factT(right, c.names)[l];
        if (l === "hi") return `कथन "${s}" लिंग तय कर देता है, जिससे केवल पहली स्थिति बचती है।`;
        if (l === "pa") return `ਕਥਨ "${s}" ਲਿੰਗ ਤੈਅ ਕਰ ਦਿੰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਸਿਰਫ਼ ਪਹਿਲੀ ਸਥਿਤੀ ਬਚਦੀ ਹੈ।`;
        return `The statement "${s}" fixes that gender, so only the first case remains.`;
      }),
      ...chainExplanation(fam2, added, x, y, c.names, (id) => m2.get(id)!),
      t("Each of the other statements either leaves the gender open or gives a different relation.",
        "बाकी कथन या तो लिंग तय नहीं करते या कोई दूसरा संबंध देते हैं।",
        "ਬਾਕੀ ਕਥਨ ਜਾਂ ਤਾਂ ਲਿੰਗ ਤੈਅ ਨਹੀਂ ਕਰਦੇ ਜਾਂ ਕੋਈ ਹੋਰ ਸੰਬੰਧ ਦਿੰਦੇ ਹਨ।"),
    ],
    check: { kind: "establish", x: X.en, y: Y.en, rel: relWord(target, "en"), statements: options.map((o) => o.en), answer: options[correct]!.en },
  };
}

function countGender(c: ChainCase, want: Gender) {
  const counts = c.models.map((m) => c.people.filter((p) => m.get(p) === want).length);
  return { min: Math.min(...counts), max: Math.max(...counts), fixed: c.people.filter((p) => fixedGender(c, p) === want), open: c.people.filter((p) => genderOpen(c, p)) };
}

export function numberOptions(rng: Rng, answer: number, floor = 0): { values: number[]; correct: number } {
  const pool = new Set<number>();
  for (const d of rng.shuffle([1, -1, 2, -2, 3])) {
    if (pool.size >= 3) break;
    const v = answer + d;
    if (v >= floor && v !== answer) pool.add(v);
  }
  need(pool.size === 3, "number options");
  const order = rng.shuffle([answer, ...pool]);
  return { values: order, correct: order.indexOf(answer) };
}

function genderNoun(want: Gender, l: Lang, plural = true, oblique = false): string {
  if (l === "hi") return oblique ? (want === "M" ? "पुरुषों" : "महिलाओं") : (want === "M" ? "पुरुष" : "महिलाएँ");
  if (l === "pa") return oblique ? (want === "M" ? "ਪੁਰਸ਼ਾਂ" : "ਇਸਤਰੀਆਂ") : (want === "M" ? "ਪੁਰਸ਼" : "ਇਸਤਰੀਆਂ");
  return want === "M" ? (plural ? "males" : "male") : (plural ? "females" : "female");
}

function countExplanation(c: ChainCase, want: Gender): T[] {
  const { fixed, open } = countGender(c, want);
  const out: T[] = [];
  for (const p of fixed) {
    const source = genderSource(p, c.facts, c.names);
    need(source, "gender source");
    out.push(source);
  }
  for (const p of open) out.push(genderUnknownLine(nameOf(c, p)));
  return out;
}

/** QL-023 / QL-024: minimum or maximum number of males or females. */
function minMax(kind: "min" | "max") {
  return (rng: Rng, diff: Diff, make: Maker = buildChain): Built => {
    const c = make(rng, diff, { extra: diff === "Easy" ? 0 : 1 });
    const want: Gender = rng.chance(0.5) ? "M" : "F";
    const ct = countGender(c, want);
    need(ct.min !== ct.max, "count fixed");
    const answer = kind === "min" ? ct.min : ct.max;
    const { values, correct } = numberOptions(rng, answer, 0);
    const options = values.map((v) => same(String(v)));
    const question = mapT((l) => {
      const n = genderNoun(want, l, true, true);
      if (l === "hi") return `दिए गए व्यक्तियों में ${n} की ${kind === "min" ? "न्यूनतम" : "अधिकतम"} संख्या कितनी है?`;
      if (l === "pa") return `ਦਿੱਤੇ ਗਏ ਵਿਅਕਤੀਆਂ ਵਿੱਚ ${n} ਦੀ ${kind === "min" ? "ਘੱਟੋ-ਘੱਟ" : "ਵੱਧ ਤੋਂ ਵੱਧ"} ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`;
      return `What is the ${kind === "min" ? "minimum" : "maximum"} number of ${n} among the persons mentioned?`;
    });
    const fixedCount = ct.fixed.length;
    const explanation = [
      ...countExplanation(c, want),
      mapT((l) => {
        const n = genderNoun(want, l);
        const extra = answer - fixedCount;
        if (l === "hi") return kind === "min"
          ? `निश्चित ${n}: ${fixedCount}। जिनका लिंग ज्ञात नहीं है, उन्हें ${want === "M" ? "महिला" : "पुरुष"} मानने पर न्यूनतम संख्या ${answer} है।`
          : `निश्चित ${n}: ${fixedCount}। जिनका लिंग ज्ञात नहीं है, उनमें से ${extra} को ${want === "M" ? "पुरुष" : "महिला"} माना जा सकता है, इसलिए अधिकतम संख्या ${answer} है।`;
        if (l === "pa") return kind === "min"
          ? `ਨਿਸ਼ਚਿਤ ${n}: ${fixedCount}। ਜਿਨ੍ਹਾਂ ਦਾ ਲਿੰਗ ਪਤਾ ਨਹੀਂ, ਉਨ੍ਹਾਂ ਨੂੰ ${want === "M" ? "ਇਸਤਰੀ" : "ਪੁਰਸ਼"} ਮੰਨਣ 'ਤੇ ਘੱਟੋ-ਘੱਟ ਗਿਣਤੀ ${answer} ਹੈ।`
          : `ਨਿਸ਼ਚਿਤ ${n}: ${fixedCount}। ਜਿਨ੍ਹਾਂ ਦਾ ਲਿੰਗ ਪਤਾ ਨਹੀਂ, ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ${extra} ਨੂੰ ${want === "M" ? "ਪੁਰਸ਼" : "ਇਸਤਰੀ"} ਮੰਨਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਇਸ ਲਈ ਵੱਧ ਤੋਂ ਵੱਧ ਗਿਣਤੀ ${answer} ਹੈ।`;
        return kind === "min"
          ? `Definite ${n}: ${fixedCount}. Taking every person of unknown gender as ${want === "M" ? "female" : "male"}, the minimum is ${answer}.`
          : `Definite ${n}: ${fixedCount}. Of the persons of unknown gender, ${extra} can be ${want === "M" ? "male" : "female"} (a married couple must be one man and one woman), so the maximum is ${answer}.`;
      }),
    ];
    return {
      stem: stem(factsT(c), question),
      options,
      correct,
      explanation,
      check: { kind: "genderCount", mode: kind, gender: want, answer },
    };
  };
}

export const ql023 = minMax("min");
export const ql024 = minMax("max");

/** QL-025: exact count, or cannot be determined. */
export function ql025(rng: Rng, diff: Diff, make: Maker = buildChain): Built {
  const c = make(rng, diff, { extra: diff === "Easy" ? 0 : 1 });
  const want: Gender = rng.chance(0.5) ? "M" : "F";
  const ct = countGender(c, want);
  const determined = ct.min === ct.max;
  const question = mapT((l) => {
    const n = genderNoun(want, l);
    if (l === "hi") return `दिए गए व्यक्तियों में ${want === "M" ? "कितने पुरुष" : "कितनी महिलाएँ"} हैं?`;
    if (l === "pa") return `ਦਿੱਤੇ ਗਏ ਵਿਅਕਤੀਆਂ ਵਿੱਚ ਕਿੰਨੇ ${want === "M" ? "ਪੁਰਸ਼" : "ਇਸਤਰੀਆਂ"} ਹਨ?`;
    return `How many ${n} are there among the persons mentioned?`;
  });
  let options: T[];
  let correct: number;
  if (determined) {
    const nums = numberOptions(rng, ct.min, 0);
    const picked = nums.values.filter((v) => v !== ct.min).slice(0, 2);
    const placed = placeOptions(rng, same(String(ct.min)), [...picked.map((v) => same(String(v))), CBD]);
    options = placed.options;
    correct = placed.correct;
  } else {
    const placed = placeOptions(rng, CBD, [same(String(ct.min)), same(String(ct.max)), same(String(ct.max + 1))]);
    options = placed.options;
    correct = placed.correct;
  }
  const explanation = [
    ...countExplanation(c, want),
    determined
      ? mapT((l) => {
        const n = genderNoun(want, l, true, true);
        if (l === "hi") return `अतः ${n} की संख्या ${ct.min} है।`;
        if (l === "pa") return `ਇਸ ਲਈ ${n} ਦੀ ਗਿਣਤੀ ${ct.min} ਹੈ।`;
        return `Hence, there are ${ct.min} ${n}.`;
      })
      : mapT((l) => {
        if (l === "hi") return `संख्या ${ct.min} से ${ct.max} तक कुछ भी हो सकती है, इसलिए इसे निर्धारित नहीं किया जा सकता।`;
        if (l === "pa") return `ਗਿਣਤੀ ${ct.min} ਤੋਂ ${ct.max} ਤੱਕ ਕੁਝ ਵੀ ਹੋ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਇਹ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।`;
        return `The number can be anything from ${ct.min} to ${ct.max}, so it cannot be determined.`;
      }),
  ];
  return {
    stem: stem(factsT(c), question),
    options,
    correct,
    explanation,
    check: { kind: "genderCount", mode: "exact", gender: want, answer: determined ? ct.min : CBD.en },
  };
}

export { CBD };
