/**
 * Family passages (CP-003 sets, status and lineage; CP-004 counting).
 *
 * "There are 8 members in a family. Rohit is the husband of Meena. Ritu is
 *  the daughter of Meena. ... Who is the maternal grandfather of Isha?"
 */

import { Family, type Fact, type Gender, type RelKey, Rng, factBetween, relKey } from "./blr2-core";
import { FEMALE_NAMES, MALE_NAMES, listJoin, poss, relWord, type Lang } from "./blr2-lexicon";
import {
  type Built,
  type Diff,
  type Names,
  type T,
  chainExplanation,
  distinctEverywhere,
  factT,
  familyFromFacts,
  joinT,
  labelT,
  mapT,
  need,
  placeOptions,
  relationDistractors,
  recordTree,
  same,
  t,
} from "./blr2-util";
import { numberOptions } from "./blr2-chain";

export interface Passage {
  fam: Family;
  facts: Fact[];
  names: Names;
  people: string[];
  couples: [string, string][];
  generations: Map<string, number>;
  text: T;
}

const SIZE: Record<Diff, [number, number]> = { Easy: [6, 7], Medium: [7, 8], Hard: [8, 10] };

function buildFamily(rng: Rng, diff: Diff): Family {
  const [lo, hi] = SIZE[diff];
  const target = lo + rng.int(hi - lo + 1);
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const fam = new Family();
    let n = 0;
    const id = () => "m" + n++;
    const a = id();
    fam.addPerson(a, rng.chance(0.5) ? "M" : "F");
    const b = id();
    fam.addSpouse(a, b);
    const kids: string[] = [];
    const nk = 2 + rng.int(2);
    for (let i = 0; i < nk; i += 1) {
      const c = id();
      fam.addChild(a, c, rng.chance(0.5) ? "M" : "F");
      kids.push(c);
    }
    const parents = rng.shuffle(kids);
    for (const c of parents) {
      if (fam.persons.size >= target) break;
      const s = id();
      fam.addSpouse(c, s);
      const ng = 1 + rng.int(2);
      for (let i = 0; i < ng && fam.persons.size < target; i += 1) {
        const g = id();
        fam.addChild(c, g, rng.chance(0.5) ? "M" : "F");
        if (diff === "Hard" && fam.persons.size <= target - 2 && rng.chance(0.3)) {
          const gs = id();
          fam.addSpouse(g, gs);
          if (fam.persons.size < target) fam.addChild(g, id(), rng.chance(0.5) ? "M" : "F");
        }
      }
    }
    if (fam.persons.size === target) return fam;
  }
  return need(false, "family size") as never;
}

/** Name everyone, newest names first in a shuffled order. */
function nameFamily(fam: Family, rng: Rng): Names {
  const males = rng.shuffle(MALE_NAMES);
  const females = rng.shuffle(FEMALE_NAMES);
  const names: Names = new Map();
  let mi = 0;
  let fi = 0;
  for (const id of fam.ids()) {
    const n = fam.gender(id) === "M" ? males[mi++]! : females[fi++]!;
    names.set(id, { en: n.en, hi: n.hi, pa: n.pa });
  }
  return names;
}

/** One fact per new member, with the new member as the subject, plus the root's gender. */
function describe(fam: Family, rng: Rng): Fact[] {
  const ids = fam.ids();
  const gen = fam.generations();
  const order = [...ids].sort((p, q) => gen.get(p)! - gen.get(q)!);
  const root = order[0]!;
  const known = new Set([root]);
  const facts: Fact[] = [];
  const pending = order.slice(1);
  while (pending.length) {
    const i = pending.findIndex((p) =>
      fam.spouseOf(p) && known.has(fam.spouseOf(p)!)
      || fam.parents(p).some((q) => known.has(q))
      || fam.siblings(p).some((q) => known.has(q)));
    need(i >= 0, "describe stuck");
    const p = pending.splice(i, 1)[0]!;
    const options: string[] = [];
    const sp = fam.spouseOf(p);
    if (sp && known.has(sp)) options.push(sp);
    for (const q of fam.parents(p)) if (known.has(q)) options.push(q);
    for (const q of fam.siblings(p)) if (known.has(q)) options.push(q);
    const anchor = rng.pick(options);
    // the root's spouse is described first; either way round names both genders
    const [x, y] = anchor === root && sp === root && rng.chance(0.5) ? [root, p] : [p, anchor];
    const rel = relKey(fam, x, y)!;
    facts.push({ x, rel: rel as Fact["rel"], y });
    known.add(p);
  }
  return facts;
}

export function buildPassage(rng: Rng, diff: Diff, opts: { couplesLine?: boolean } = {}): Passage {
  const fam = buildFamily(rng, diff);
  const names = nameFamily(fam, rng);
  const facts = rng.shuffle(describe(fam, rng));
  const rebuilt = familyFromFacts(facts);
  need(rebuilt && rebuilt.persons.size === fam.persons.size, "passage rebuild");
  const people = fam.ids();
  // every relation must come out the same from the printed facts
  for (const p of people) {
    need(rebuilt.gender(p) === fam.gender(p), "gender drift");
    for (const q of people) if (p !== q) need(relKey(rebuilt, p, q) === relKey(fam, p, q), "passage ambiguity");
  }
  const couples: [string, string][] = [];
  for (const [p, q] of fam.spouse) if (p < q) couples.push([p, q]);
  const N = people.length;
  const K = couples.length;
  const opening = opts.couplesLine
    ? t(`There are ${N} members in a family, including ${K} married couples.`,
      `एक परिवार में ${N} सदस्य हैं, जिनमें ${K} विवाहित जोड़े हैं।`,
      `ਇੱਕ ਪਰਿਵਾਰ ਵਿੱਚ ${N} ਮੈਂਬਰ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ${K} ਵਿਆਹੇ ਜੋੜੇ ਹਨ।`)
    : t(`There are ${N} members in a family.`, `एक परिवार में ${N} सदस्य हैं।`, `ਇੱਕ ਪਰਿਵਾਰ ਵਿੱਚ ${N} ਮੈਂਬਰ ਹਨ।`);
  const text = joinT([opening, ...facts.map((f) => factT(f, names))]);
  recordTree({ fam, names, known: (id) => fam.gender(id) });
  return { fam, facts, names, people, couples, generations: fam.generations(), text };
}

/* ------------------------------------------------------- explanation */

function childWord(g: Gender, l: Lang): string {
  if (l === "hi") return g === "M" ? "पुत्र" : "पुत्री";
  if (l === "pa") return g === "M" ? "ਪੁੱਤਰ" : "ਧੀ";
  return g === "M" ? "son" : "daughter";
}

/** "Rohit and Meena are husband and wife; their children are Ritu (daughter) and Aman (son)." */
export function familySummary(p: Passage): T[] {
  const lines: T[] = [];
  const order = [...p.couples].sort((a, b) => p.generations.get(a[0])! - p.generations.get(b[0])!);
  for (const [a, b] of order) {
    const [h, w] = p.fam.gender(a) === "M" ? [a, b] : [b, a];
    const H = p.names.get(h)!;
    const W = p.names.get(w)!;
    const kids = p.fam.children(h);
    lines.push(mapT((l) => {
      const list = listJoin(kids.map((k) => `${p.names.get(k)![l]} (${childWord(p.fam.gender(k), l)})`), l);
      if (l === "hi") {
        const base = `${H.hi} और ${W.hi} पति-पत्नी हैं`;
        if (!kids.length) return `${base}।`;
        return kids.length === 1 ? `${base}; उनकी संतान ${list} है।` : `${base}; उनकी संतानें ${list} हैं।`;
      }
      if (l === "pa") {
        const base = `${H.pa} ਅਤੇ ${W.pa} ਪਤੀ-ਪਤਨੀ ਹਨ`;
        if (!kids.length) return `${base}।`;
        return kids.length === 1 ? `${base}; ਉਨ੍ਹਾਂ ਦੀ ਸੰਤਾਨ ${list} ਹੈ।` : `${base}; ਉਨ੍ਹਾਂ ਦੀ ਸੰਤਾਨ ${list} ਹਨ।`;
      }
      const base = `${H.en} and ${W.en} are husband and wife`;
      if (!kids.length) return `${base}.`;
      return kids.length === 1 ? `${base}; their child is ${list}.` : `${base}; their children are ${list}.`;
    }));
  }
  return [t("Arrange the family from the statements:", "कथनों से परिवार को व्यवस्थित करें:", "ਕਥਨਾਂ ਤੋਂ ਪਰਿਵਾਰ ਨੂੰ ਤਰਤੀਬ ਦਿਓ:"), ...lines];
}

/** Walk the family from x to y through parents, children, brothers, sisters and spouses. */
export function routeLines(p: Passage, x: string, y: string): T[] {
  const prev = new Map<string, string>();
  const seen = new Set([x]);
  const queue = [x];
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur === y) break;
    const next = [...p.fam.parents(cur), ...p.fam.children(cur), ...p.fam.siblings(cur), ...(p.fam.spouseOf(cur) ? [p.fam.spouseOf(cur)!] : [])];
    for (const n of next) {
      if (!seen.has(n)) {
        seen.add(n);
        prev.set(n, cur);
        queue.push(n);
      }
    }
  }
  const path = [y];
  while (path[0] !== x) path.unshift(prev.get(path[0]!)!);
  const facts: Fact[] = [];
  for (let i = 1; i < path.length; i += 1) {
    const f = factBetween(p.fam, path[i - 1]!, path[i]!);
    if (!f) return [];
    facts.push(f);
  }
  try {
    return chainExplanation(p.fam, facts, x, y, p.names);
  } catch {
    return [];
  }
}

function nm(p: Passage, id: string): T {
  return p.names.get(id)!;
}

function stemOf(p: Passage, question: T): T {
  return mapT((l) => `${p.text[l]}\n${question[l]}`);
}

function namesT(p: Passage, ids: readonly string[]): T {
  return mapT((l) => listJoin(ids.map((i) => nm(p, i)[l]), l));
}

function hence(answer: T): T {
  return mapT((l) => (l === "hi" ? `अतः उत्तर: ${answer.hi}` : l === "pa" ? `ਇਸ ਲਈ ਉੱਤਰ: ${answer.pa}` : `Hence, the answer is ${answer.en}.`));
}

/* ============================================================ CP-003 */

type PairKind = "couple" | "siblings" | "cousins";

function pairKind(p: Passage, a: string, b: string): PairKind | null {
  if (p.fam.spouseOf(a) === b) return "couple";
  if (p.fam.siblings(a).includes(b)) return "siblings";
  const k = relKey(p.fam, a, b);
  if (k && k.startsWith("COUSIN_")) return "cousins";
  return null;
}

/** QL-009: which pair is a married couple / siblings / cousins? */
export function ql009(rng: Rng, diff: Diff): Built {
  const p = buildPassage(rng, diff);
  const pairs = p.people.flatMap((a) => p.people.filter((b) => a < b).map((b) => [a, b] as [string, string]));
  const kinds: PairKind[] = diff === "Easy" ? ["couple", "siblings"] : ["siblings", "cousins", "couple"];
  const kind = rng.pick(kinds.filter((k) => pairs.some(([a, b]) => pairKind(p, a, b) === k)));
  need(kind, "no pair kind");
  const right = rng.pick(pairs.filter(([a, b]) => pairKind(p, a, b) === kind));
  const wrong = rng.shuffle(pairs.filter(([a, b]) => pairKind(p, a, b) !== kind)).slice(0, 3);
  need(wrong.length === 3, "few pairs");
  const pairT = ([a, b]: [string, string]) => mapT((l) => listJoin([nm(p, a)[l], nm(p, b)[l]], l));
  const { options, correct } = placeOptions(rng, pairT(right), wrong.map(pairT));
  const question = kind === "couple"
    ? t("Which of the following is a married couple?", "निम्नलिखित में से कौन-सा एक विवाहित जोड़ा है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਇੱਕ ਵਿਆਹਿਆ ਜੋੜਾ ਹੈ?")
    : kind === "siblings"
      ? t("Which of the following pairs are brothers or sisters of each other?", "निम्नलिखित में से कौन-सा युग्म आपस में भाई-बहन है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਜੋੜਾ ਆਪਸ ਵਿੱਚ ਭੈਣ-ਭਰਾ ਹੈ?")
      : t("Which of the following pairs are cousins?", "निम्नलिखित में से कौन-सा युग्म आपस में चचेरे, ममेरे, फुफेरे या मौसेरे भाई-बहन हैं?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਜੋੜਾ ਆਪਸ ਵਿੱਚ ਚਚੇਰੇ, ਮਮੇਰੇ, ਫੁਫੇਰੇ ਜਾਂ ਮਸੇਰੇ ਭੈਣ-ਭਰਾ ਹਨ?");
  const [a, b] = right;
  const k = relKey(p.fam, a, b)!;
  const why = mapT((l) => {
    const w = relWord(k, l);
    if (l === "hi") return `${nm(p, a).hi}, ${nm(p, b).hi} ${poss(k, l)} ${w} है।`;
    if (l === "pa") return `${nm(p, a).pa}, ${nm(p, b).pa} ${poss(k, l)} ${w} ਹੈ।`;
    return `${nm(p, a).en} is the ${w} of ${nm(p, b).en}.`;
  });
  return {
    stem: stemOf(p, question),
    options,
    correct,
    explanation: [...familySummary(p), why, hence(pairT(right))],
    check: { kind: "passagePair", pair: kind, answer: pairT(right).en },
  };
}

type SetKind = "children" | "grandchildren" | "siblings" | "sons" | "daughters";

function setOf(p: Passage, id: string, kind: SetKind): string[] {
  if (kind === "children") return p.fam.children(id);
  if (kind === "sons") return p.fam.children(id).filter((c) => p.fam.gender(c) === "M");
  if (kind === "daughters") return p.fam.children(id).filter((c) => p.fam.gender(c) === "F");
  if (kind === "siblings") return p.fam.siblings(id);
  return p.fam.children(id).flatMap((c) => p.fam.children(c));
}

const SET_Q: Record<SetKind, (X: T) => T> = {
  children: (X) => t(`Who are the children of ${X.en}?`, `${X.hi} की संतानें कौन हैं?`, `${X.pa} ਦੀ ਸੰਤਾਨ ਕੌਣ ਹਨ?`),
  grandchildren: (X) => t(`Who are the grandchildren of ${X.en}?`, `${X.hi} के पोते-पोतियाँ या नाती-नातिन कौन हैं?`, `${X.pa} ਦੇ ਪੋਤੇ-ਪੋਤੀਆਂ ਜਾਂ ਦੋਹਤੇ-ਦੋਹਤੀਆਂ ਕੌਣ ਹਨ?`),
  siblings: (X) => t(`Who are the brothers and sisters of ${X.en}?`, `${X.hi} के भाई-बहन कौन हैं?`, `${X.pa} ਦੇ ਭੈਣ-ਭਰਾ ਕੌਣ ਹਨ?`),
  sons: (X) => t(`Who are the sons of ${X.en}?`, `${X.hi} के पुत्र कौन हैं?`, `${X.pa} ਦੇ ਪੁੱਤਰ ਕੌਣ ਹਨ?`),
  daughters: (X) => t(`Who are the daughters of ${X.en}?`, `${X.hi} की पुत्रियाँ कौन हैं?`, `${X.pa} ਦੀਆਂ ਧੀਆਂ ਕੌਣ ਹਨ?`),
};

/** QL-010: the complete set, "Who are the grandchildren of Aman?" */
export function ql010(rng: Rng, diff: Diff): Built {
  const p = buildPassage(rng, diff);
  const kinds: SetKind[] = diff === "Easy" ? ["children", "siblings"] : ["grandchildren", "children", "siblings", "sons", "daughters"];
  const cands: [string, SetKind][] = [];
  for (const id of p.people) for (const k of kinds) if (setOf(p, id, k).length >= 2) cands.push([id, k]);
  need(cands.length, "no set");
  const [ref, kind] = rng.pick(cands);
  const right = [...setOf(p, ref, kind)].sort();
  const others = p.people.filter((q) => q !== ref && !right.includes(q));
  const variants: string[][] = [];
  // drop one member; swap one member for an outsider; add an outsider
  variants.push(right.slice(1));
  const outsider = rng.pick(others);
  variants.push([...right.slice(0, -1), outsider]);
  const outsider2 = rng.pick(others.filter((o) => o !== outsider)) ?? outsider;
  variants.push([...right, outsider2]);
  const uniq = variants.filter((v, i) => v.length && variants.findIndex((w) => w.join() === v.join()) === i && v.join() !== right.join());
  need(uniq.length === 3, "set variants");
  const { options, correct } = placeOptions(rng, namesT(p, right), uniq.map((v) => namesT(p, v)));
  return {
    stem: stemOf(p, SET_Q[kind](nm(p, ref))),
    options,
    correct,
    explanation: [...familySummary(p), hence(namesT(p, right))],
    check: { kind: "passageSet", set: kind, ref: nm(p, ref).en, answer: namesT(p, right).en },
  };
}

/** QL-011: which member is unmarried? */
export function ql011(rng: Rng, diff: Diff): Built {
  const p = buildPassage(rng, diff, { couplesLine: true });
  const single = p.people.filter((q) => !p.fam.spouseOf(q));
  const married = p.people.filter((q) => p.fam.spouseOf(q));
  need(single.length >= 1 && married.length >= 3, "status spread");
  const ans = rng.pick(single);
  const wrong = rng.shuffle(married).slice(0, 3);
  const { options, correct } = placeOptions(rng, nm(p, ans), wrong.map((w) => nm(p, w)));
  const question = t("Which of the following members is unmarried?", "निम्नलिखित में से कौन-सा सदस्य अविवाहित है?", "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਮੈਂਬਰ ਅਣਵਿਆਹਿਆ ਹੈ?");
  const A = nm(p, ans);
  return {
    stem: stemOf(p, question),
    options,
    correct,
    explanation: [
      ...familySummary(p),
      mapT((l) => {
        const list = namesT(p, wrong)[l];
        if (l === "hi") return `${list} के जीवनसाथी परिवार में हैं। ${A.hi} किसी भी विवाहित जोड़े में नहीं है।`;
        if (l === "pa") return `${list} ਦੇ ਜੀਵਨ-ਸਾਥੀ ਪਰਿਵਾਰ ਵਿੱਚ ਹਨ। ${A.pa} ਕਿਸੇ ਵੀ ਵਿਆਹੇ ਜੋੜੇ ਵਿੱਚ ਨਹੀਂ ਹੈ।`;
        return `${list} each have a husband or wife in the family. ${A.en} is not part of any of the married couples.`;
      }),
      hence(A),
    ],
    check: { kind: "unmarried", answer: A.en },
  };
}

/** QL-012: exact lineage person, "Who is the maternal grandfather of Isha?" */
export function ql012(rng: Rng, diff: Diff): Built {
  const p = buildPassage(rng, diff);
  const cands: { x: string; y: string; key: RelKey }[] = [];
  for (const x of p.people) {
    for (const y of p.people) {
      if (x === y) continue;
      const key = relKey(p.fam, x, y);
      if (!key || ["FATHER", "MOTHER", "SON", "DAUGHTER", "BROTHER", "SISTER", "HUSBAND", "WIFE"].includes(key)) continue;
      // unique answer: nobody else has the same relation word in any language
      const clash = p.people.some((z) => z !== x && z !== y && (() => {
        const k2 = relKey(p.fam, z, y);
        return k2 !== null && !distinctEverywhere(labelT(k2, true), labelT(key, true));
      })());
      if (!clash) cands.push({ x, y, key });
    }
  }
  need(cands.length, "no lineage person");
  const { x, y, key } = rng.pick(cands);
  const wrong = rng.shuffle(p.people.filter((z) => z !== x && z !== y)).slice(0, 3);
  const { options, correct } = placeOptions(rng, nm(p, x), wrong.map((w) => nm(p, w)));
  const Y = nm(p, y);
  const question = mapT((l) => {
    const w = relWord(key, l, true);
    if (l === "hi") return `${Y.hi} ${poss(key, l)} ${w} कौन है?`;
    if (l === "pa") return `${Y.pa} ${poss(key, l)} ${w} ਕੌਣ ਹੈ?`;
    return `Who is the ${w} of ${Y.en}?`;
  });
  const X = nm(p, x);
  return {
    stem: stemOf(p, question),
    options,
    correct,
    explanation: [...familySummary(p), ...routeLines(p, x, y), mapT((l) => {
      const w = relWord(key, l, true);
      if (l === "hi") return `अतः ${X.hi}, ${Y.hi} ${poss(key, l)} ${w} है।`;
      if (l === "pa") return `ਇਸ ਲਈ ${X.pa}, ${Y.pa} ${poss(key, l)} ${w} ਹੈ।`;
      return `Hence, ${X.en} is the ${w} of ${Y.en}.`;
    })],
    check: { kind: "passageWho", rel: relWord(key, "en", true), y: Y.en, answer: X.en },
  };
}

/** QL-039: "How is Ritu related to Isha?" inside a passage. */
export function ql039(rng: Rng, diff: Diff): Built {
  const p = buildPassage(rng, diff);
  const cands: { x: string; y: string; key: RelKey }[] = [];
  for (const x of p.people) {
    for (const y of p.people) {
      if (x === y) continue;
      const key = relKey(p.fam, x, y);
      if (key && !["FATHER", "MOTHER", "SON", "DAUGHTER", "BROTHER", "SISTER", "HUSBAND", "WIFE"].includes(key)) cands.push({ x, y, key });
    }
  }
  need(cands.length, "no pair");
  const { x, y, key } = rng.pick(cands);
  const answer = labelT(key);
  const wrong = relationDistractors(rng, key, false, 3).map((k) => labelT(k));
  const { options, correct } = placeOptions(rng, answer, wrong);
  const X = nm(p, x);
  const Y = nm(p, y);
  return {
    stem: stemOf(p, t(`How is ${X.en} related to ${Y.en}?`, `${X.hi}, ${Y.hi} से किस प्रकार संबंधित है?`, `${X.pa}, ${Y.pa} ਨਾਲ ਕਿਵੇਂ ਸੰਬੰਧਿਤ ਹੈ?`)),
    options,
    correct,
    explanation: (() => {
      const route = routeLines(p, x, y);
      const final = mapT((l) => {
        const w = relWord(key, l);
        if (l === "hi") return `अतः ${X.hi}, ${Y.hi} ${poss(key, l)} ${w} है।`;
        if (l === "pa") return `ਇਸ ਲਈ ${X.pa}, ${Y.pa} ${poss(key, l)} ${w} ਹੈ।`;
        return `Hence, ${X.en} is the ${w} of ${Y.en}.`;
      });
      return [...familySummary(p), ...(route.length ? route : [final])];
    })(),
    check: { kind: "passageRelation", x: X.en, y: Y.en, answer: answer.en },
  };
}

/* ============================================================ CP-004 */

function numberQuestion(rng: Rng, p: Passage, question: T, answer: number, lines: T[], check: Record<string, unknown>): Built {
  const { values, correct } = numberOptions(rng, answer, answer === 0 ? 0 : 1);
  return {
    stem: stemOf(p, question),
    options: values.map((v) => same(String(v))),
    correct,
    explanation: [...familySummary(p), ...lines, hence(same(String(answer)))],
    check: { ...check, answer },
  };
}

function listLine(p: Passage, label: T, ids: string[]): T {
  return mapT((l) => `${label[l]}: ${ids.length ? namesT(p, ids)[l] : "-"} (${ids.length})`);
}

/** QL-013: how many male / female members? */
export function ql013(rng: Rng, diff: Diff): Built {
  const p = buildPassage(rng, diff);
  const want: Gender = rng.chance(0.5) ? "M" : "F";
  const ids = p.people.filter((q) => p.fam.gender(q) === want);
  const question = want === "M"
    ? t("How many male members are there in the family?", "परिवार में कितने पुरुष सदस्य हैं?", "ਪਰਿਵਾਰ ਵਿੱਚ ਕਿੰਨੇ ਪੁਰਸ਼ ਮੈਂਬਰ ਹਨ?")
    : t("How many female members are there in the family?", "परिवार में कितनी महिला सदस्य हैं?", "ਪਰਿਵਾਰ ਵਿੱਚ ਕਿੰਨੀਆਂ ਇਸਤਰੀ ਮੈਂਬਰ ਹਨ?");
  const label = want === "M" ? t("Male members", "पुरुष सदस्य", "ਪੁਰਸ਼ ਮੈਂਬਰ") : t("Female members", "महिला सदस्य", "ਇਸਤਰੀ ਮੈਂਬਰ");
  return numberQuestion(rng, p, question, ids.length, [listLine(p, label, ids)], { kind: "passageCount", count: want });
}

type RelCount = "children" | "grandchildren" | "siblings" | "nephewsNieces";

/** QL-014: how many relatives of one kind does a person have? */
export function ql014(rng: Rng, diff: Diff): Built {
  const p = buildPassage(rng, diff);
  const kinds: RelCount[] = diff === "Easy" ? ["children", "siblings"] : ["grandchildren", "nephewsNieces", "children", "siblings"];
  const count = (id: string, k: RelCount): string[] => {
    if (k === "children") return p.fam.children(id);
    if (k === "siblings") return p.fam.siblings(id);
    if (k === "grandchildren") return p.fam.children(id).flatMap((c) => p.fam.children(c));
    return p.people.filter((q) => {
      const r = relKey(p.fam, q, id);
      return r !== null && ["NEPHEW_B", "NIECE_B", "NEPHEW_S", "NIECE_S"].includes(r);
    });
  };
  const cands: [string, RelCount][] = [];
  for (const id of p.people) for (const k of kinds) if (count(id, k).length >= 1) cands.push([id, k]);
  need(cands.length, "nothing to count");
  const [ref, kind] = rng.pick(cands);
  const ids = count(ref, kind);
  const R = nm(p, ref);
  const Q: Record<RelCount, T> = {
    children: t(`How many children does ${R.en} have?`, `${R.hi} की कितनी संतानें हैं?`, `${R.pa} ਦੀ ਕਿੰਨੀ ਸੰਤਾਨ ਹੈ?`),
    siblings: t(`How many brothers and sisters does ${R.en} have?`, `${R.hi} के कितने भाई-बहन हैं?`, `${R.pa} ਦੇ ਕਿੰਨੇ ਭੈਣ-ਭਰਾ ਹਨ?`),
    grandchildren: t(`How many grandchildren does ${R.en} have?`, `${R.hi} के कुल कितने पोते-पोतियाँ और नाती-नातिन हैं?`, `${R.pa} ਦੇ ਕੁੱਲ ਕਿੰਨੇ ਪੋਤੇ-ਪੋਤੀਆਂ ਅਤੇ ਦੋਹਤੇ-ਦੋਹਤੀਆਂ ਹਨ?`),
    nephewsNieces: t(`How many nephews and nieces does ${R.en} have?`, `${R.hi} के कुल कितने भतीजे, भतीजियाँ, भांजे और भांजियाँ हैं?`, `${R.pa} ਦੇ ਕੁੱਲ ਕਿੰਨੇ ਭਤੀਜੇ, ਭਤੀਜੀਆਂ, ਭਾਣਜੇ ਅਤੇ ਭਾਣਜੀਆਂ ਹਨ?`),
  };
  const label = mapT((l) => (l === "en" ? "They are" : l === "hi" ? "ये हैं" : "ਇਹ ਹਨ"));
  return numberQuestion(rng, p, Q[kind], ids.length, [listLine(p, label, ids)], { kind: "passageRelCount", rel: kind, ref: R.en });
}

/** QL-015: how many married couples (or pairs of brothers and sisters)? */
export function ql015(rng: Rng, diff: Diff): Built {
  const p = buildPassage(rng, diff);
  const couples = p.couples.length;
  const lines = p.couples.map(([a, b]) => mapT((l) => listJoin([nm(p, a)[l], nm(p, b)[l]], l)));
  return numberQuestion(
    rng,
    p,
    t("How many married couples are there in the family?", "परिवार में कितने विवाहित जोड़े हैं?", "ਪਰਿਵਾਰ ਵਿੱਚ ਕਿੰਨੇ ਵਿਆਹੇ ਜੋੜੇ ਹਨ?"),
    couples,
    [mapT((l) => (l === "hi" ? "विवाहित जोड़े: " : l === "pa" ? "ਵਿਆਹੇ ਜੋੜੇ: " : "Married couples: ") + lines.map((x) => x[l]).join("; "))],
    { kind: "passageCouples" },
  );
}

/** QL-016: how many generations? */
export function ql016(rng: Rng, diff: Diff): Built {
  const p = buildPassage(rng, diff);
  const levels = [...new Set(p.people.map((q) => p.generations.get(q)!))].sort((a, b) => a - b);
  const lines = levels.map((lv, i) => mapT((l) => {
    const ids = p.people.filter((q) => p.generations.get(q) === lv);
    const head = l === "hi" ? `पीढ़ी ${i + 1}` : l === "pa" ? `ਪੀੜ੍ਹੀ ${i + 1}` : `Generation ${i + 1}`;
    return `${head}: ${namesT(p, ids)[l]}`;
  }));
  return numberQuestion(
    rng,
    p,
    t("How many generations are there in the family?", "परिवार में कितनी पीढ़ियाँ हैं?", "ਪਰਿਵਾਰ ਵਿੱਚ ਕਿੰਨੀਆਂ ਪੀੜ੍ਹੀਆਂ ਹਨ?"),
    levels.length,
    lines,
    { kind: "passageGenerations" },
  );
}

/** QL-017: which statement about the family's make-up is true? */
export function ql017(rng: Rng, diff: Diff): Built {
  const p = buildPassage(rng, diff);
  const males = p.people.filter((q) => p.fam.gender(q) === "M").length;
  const females = p.people.length - males;
  const couples = p.couples.length;
  const gens = new Set(p.people.map((q) => p.generations.get(q)!)).size;
  const facts: { kind: string; value: number }[] = [
    { kind: "males", value: males },
    { kind: "females", value: females },
    { kind: "couples", value: couples },
    { kind: "gens", value: gens },
  ];
  const render = (kind: string, v: number): T => {
    switch (kind) {
      case "males": return t(`The family has ${v} male members.`, `परिवार में ${v} पुरुष सदस्य हैं।`, `ਪਰਿਵਾਰ ਵਿੱਚ ${v} ਪੁਰਸ਼ ਮੈਂਬਰ ਹਨ।`);
      case "females": return t(`The family has ${v} female members.`, `परिवार में ${v} महिला सदस्य हैं।`, `ਪਰਿਵਾਰ ਵਿੱਚ ${v} ਇਸਤਰੀ ਮੈਂਬਰ ਹਨ।`);
      case "couples": return t(`The family has ${v} married couples.`, `परिवार में ${v} विवाहित जोड़े हैं।`, `ਪਰਿਵਾਰ ਵਿੱਚ ${v} ਵਿਆਹੇ ਜੋੜੇ ਹਨ।`);
      default: return t(`The family has ${v} generations.`, `परिवार में ${v} पीढ़ियाँ हैं।`, `ਪਰਿਵਾਰ ਵਿੱਚ ${v} ਪੀੜ੍ਹੀਆਂ ਹਨ।`);
    }
  };
  const order = rng.shuffle(facts);
  const right = order[0]!;
  const wrong = order.slice(1).map((f) => {
    const delta = rng.pick([1, -1].filter((d) => f.value + d >= 1));
    return render(f.kind, f.value + delta);
  });
  const { options, correct } = placeOptions(rng, render(right.kind, right.value), wrong);
  const lines = [
    t(`Males: ${males}, females: ${females}, married couples: ${couples}, generations: ${gens}.`,
      `पुरुष: ${males}, महिलाएँ: ${females}, विवाहित जोड़े: ${couples}, पीढ़ियाँ: ${gens}।`,
      `ਪੁਰਸ਼: ${males}, ਇਸਤਰੀਆਂ: ${females}, ਵਿਆਹੇ ਜੋੜੇ: ${couples}, ਪੀੜ੍ਹੀਆਂ: ${gens}।`),
  ];
  return {
    stem: stemOf(p, t("Which of the following statements about the family is true?", "परिवार के बारे में निम्नलिखित में से कौन-सा कथन सत्य है?", "ਪਰਿਵਾਰ ਬਾਰੇ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਸੱਚ ਹੈ?")),
    options,
    correct,
    explanation: [...familySummary(p), ...lines, hence(options[correct]!)],
    check: { kind: "passageProfile", males, females, couples, gens, answer: options[correct]!.en },
  };
}
