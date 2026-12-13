/**
 * Pointing, introduction and conversation questions with names (CP-002).
 *
 * "Pointing to a photograph, Rohit said, 'He is the son of my father's
 *  sister.' How is the man in the photograph related to Rohit?"
 */

import { Family, type BasicRel, type Gender, type RelKey, Rng, relKey } from "./blr2-core";
import { FEMALE_NAMES, LABELS, MALE_NAMES, type Lang, poss, relWord } from "./blr2-lexicon";
import {
  type Built,
  type Diff,
  type T,
  addRelative,
  labelT,
  mapT,
  need,
  placeOptions,
  recordTree,
  relationDistractors,
  t,
} from "./blr2-util";

interface Noun {
  rel: RelKey;
  only?: boolean;
}

type Owner = { kind: "my" } | { kind: "your" } | { kind: "name"; name: T };

const G_OF: Record<BasicRel, Gender> = {
  FATHER: "M", MOTHER: "F", SON: "M", DAUGHTER: "F", BROTHER: "M", SISTER: "F", HUSBAND: "M", WIFE: "F",
};

function fem(rel: RelKey, l: Lang): boolean {
  return l === "hi" ? LABELS[rel].hiG === "f" : LABELS[rel].paG === "f";
}

/** A possessive chain: nouns[0] belongs to the owner, the last noun is the head. */
export function chainPhrase(nouns: readonly Noun[], l: Lang, owner: Owner): string {
  const k = nouns.length;
  if (l === "en") {
    const word = (n: Noun) => relWord(n.rel, "en");
    const ownerWord = owner.kind === "my" ? "my" : owner.kind === "your" ? "your" : `${owner.name.en}'s`;
    const onlyAt = nouns.findIndex((n) => n.only);
    const split = onlyAt >= 1 ? onlyAt : k - 1;
    const inner = `${ownerWord} ${nouns.slice(0, Math.max(split, 1)).map(word).join("'s ")}`;
    if (split === 0) return inner;
    let out = inner;
    for (let i = split; i < k; i += 1) {
      out = `the ${nouns[i]!.only ? "only " : ""}${word(nouns[i]!)} of ${out}`;
    }
    return out;
  }
  const parts: string[] = [];
  const isLast = (i: number) => i === k - 1;
  const agree = (i: number, f: string, mDirect: string, mOblique: string) =>
    fem(nouns[i]!.rel, l) ? f : isLast(i) ? mDirect : mOblique;
  const onlyWord = (i: number) => l === "hi"
    ? agree(i, "इकलौती", "इकलौता", "इकलौते")
    : agree(i, "ਇਕਲੌਤੀ", "ਇਕਲੌਤਾ", "ਇਕਲੌਤੇ");
  // owner word agrees with the first noun
  if (owner.kind === "name") {
    parts.push(owner.name[l]);
    parts.push(l === "hi" ? agree(0, "की", "का", "के") : agree(0, "ਦੀ", "ਦਾ", "ਦੇ"));
  } else if (owner.kind === "my") {
    parts.push(l === "hi" ? agree(0, "मेरी", "मेरा", "मेरे") : agree(0, "ਮੇਰੀ", "ਮੇਰਾ", "ਮੇਰੇ"));
  } else {
    parts.push(l === "hi" ? agree(0, "तुम्हारी", "तुम्हारा", "तुम्हारे") : agree(0, "ਤੁਹਾਡੀ", "ਤੁਹਾਡਾ", "ਤੁਹਾਡੇ"));
  }
  for (let i = 0; i < k; i += 1) {
    if (i > 0) parts.push(l === "hi" ? agree(i, "की", "का", "के") : agree(i, "ਦੀ", "ਦਾ", "ਦੇ"));
    if (nouns[i]!.only) parts.push(onlyWord(i));
    parts.push(relWord(nouns[i]!.rel, l));
  }
  return parts.join(" ");
}

/* ------------------------------------------------------------ building */

type Kind = "up" | "side" | "down" | "spouse" | "start";

function kindOf(rel: BasicRel): Kind {
  if (rel === "FATHER" || rel === "MOTHER") return "up";
  if (rel === "BROTHER" || rel === "SISTER") return "side";
  if (rel === "SON" || rel === "DAUGHTER") return "down";
  return "spouse";
}

const NEXT: Record<Kind, readonly Kind[]> = {
  start: ["up", "side", "down", "spouse"],
  up: ["up", "side"],
  side: ["down", "spouse"],
  down: ["down", "spouse"],
  spouse: ["up", "side"],
};

function relsOf(kind: Kind, from: Gender): BasicRel[] {
  if (kind === "up") return ["FATHER", "MOTHER"];
  if (kind === "side") return ["BROTHER", "SISTER"];
  if (kind === "down") return ["SON", "DAUGHTER"];
  return [from === "M" ? "WIFE" : "HUSBAND"];
}

function opOf(rel: BasicRel) {
  const k = kindOf(rel);
  return k === "up" ? "parent" : k === "side" ? "sibling" : k === "down" ? "child" : "spouse";
}

interface Hop {
  nodes: string[]; // node after each noun
  nouns: Noun[];
}

/** Extend from `from` with `n` hops, following natural transitions. */
function hops(fam: Family, rng: Rng, from: string, n: number, start: Kind, noSibling = false): Hop {
  const nodes: string[] = [];
  const nouns: Noun[] = [];
  let cur = from;
  let kind: Kind = start;
  for (let i = 0; i < n; i += 1) {
    const kinds = NEXT[kind].filter((k) => !(noSibling && i === 0 && k === "side"));
    let done = false;
    for (const k of rng.shuffle(kinds)) {
      const rel = rng.pick(relsOf(k, fam.gender(cur)));
      const id = addRelative(fam, rng, cur, opOf(rel), G_OF[rel]);
      if (!id) continue;
      if (fam.gender(id) !== G_OF[rel]) return need(false, "spouse gender") as never;
      nodes.push(id);
      nouns.push({ rel });
      cur = id;
      kind = k;
      done = true;
      break;
    }
    need(done, "hop stuck");
  }
  return { nodes, nouns };
}

interface Speaker {
  id: string;
  name: T;
  gender: Gender;
}

function pickName(rng: Rng, g: Gender, avoid: string[] = []): T {
  const pool = (g === "M" ? MALE_NAMES : FEMALE_NAMES).filter((n) => !avoid.includes(n.en));
  const n = rng.pick(pool);
  return { en: n.en, hi: n.hi, pa: n.pa };
}

/** A described person: either reached by plain hops, or through an "only" self-reference. */
interface Described {
  fam: Family;
  speaker: Speaker;
  target: string; // the person the phrase points to
  nouns: Noun[];
  steps: { node: string; nouns: Noun[]; self?: "speaker" | "parent" }[];
}

function newSpeaker(rng: Rng): { fam: Family; speaker: Speaker } {
  const fam = new Family();
  const gender: Gender = rng.chance(0.5) ? "M" : "F";
  fam.addPerson("s", gender);
  const speaker = { id: "s", name: pickName(rng, gender), gender };
  recordTree({ fam, names: new Map([["s", speaker.name]]), known: (id) => fam.gender(id) });
  return { fam, speaker };
}

function plainDescription(rng: Rng, n: number): Described {
  const { fam, speaker } = newSpeaker(rng);
  const h = hops(fam, rng, "s", n, "start");
  return {
    fam,
    speaker,
    target: h.nodes[h.nodes.length - 1]!,
    nouns: h.nouns,
    steps: h.nodes.map((node, i) => ({ node, nouns: h.nouns.slice(0, i + 1) })),
  };
}

/**
 * "the only son of my father" (the speaker himself) or
 * "the only son of my father's father" (the speaker's father), then more hops.
 */
function selfDescription(rng: Rng, more: number): Described {
  const { fam, speaker } = newSpeaker(rng);
  const s = speaker.gender;
  const form = rng.chance(0.5) ? "speaker" : "parent";
  const nouns: Noun[] = [];
  const steps: Described["steps"] = [];
  let ref: string;
  if (form === "speaker") {
    const parentRel: BasicRel = rng.chance(0.5) ? "FATHER" : "MOTHER";
    const pid = addRelative(fam, rng, "s", "parent", G_OF[parentRel])!;
    nouns.push({ rel: parentRel }, { rel: s === "M" ? "SON" : "DAUGHTER", only: true });
    steps.push({ node: pid, nouns: nouns.slice(0, 1) });
    steps.push({ node: "s", nouns: [...nouns], self: "speaker" });
    ref = "s";
  } else {
    // the speaker's father through his parent, or the mother through hers
    const parentRel: BasicRel = rng.chance(0.5) ? "FATHER" : "MOTHER";
    const pid = addRelative(fam, rng, "s", "parent", G_OF[parentRel])!;
    const gpRel: BasicRel = rng.chance(0.5) ? "FATHER" : "MOTHER";
    const gid = addRelative(fam, rng, pid, "parent", G_OF[gpRel])!;
    // the grandparent's only son/daughter is the parent: nouns are grandparent path
    nouns.push({ rel: parentRel }, { rel: gpRel }, { rel: parentRel === "FATHER" ? "SON" : "DAUGHTER", only: true });
    steps.push({ node: pid, nouns: nouns.slice(0, 1) });
    steps.push({ node: gid, nouns: nouns.slice(0, 2) });
    steps.push({ node: pid, nouns: [...nouns], self: "parent" });
    ref = pid;
  }
  let cur = ref;
  let kind: Kind = form === "speaker" ? "start" : "down";
  for (let i = 0; i < more; i += 1) {
    let allowed: Kind[] = NEXT[kind].filter((k: Kind) => k !== "side");
    if (cur === ref && form === "parent") allowed = ["down", "spouse"];
    let done = false;
    for (const k of rng.shuffle<Kind>(allowed)) {
      let rels = relsOf(k, fam.gender(cur));
      // a child of the speaker's parent must be of the other gender, so it is not the speaker
      if (k === "down" && cur === ref && form === "parent") rels = [s === "M" ? "DAUGHTER" : "SON"];
      // the speaker's own parents already exist
      if (k === "up" && cur === "s") continue;
      const rel = rng.pick(rels);
      const id = addRelative(fam, rng, cur, opOf(rel), G_OF[rel]);
      if (!id || fam.gender(id) !== G_OF[rel]) continue;
      nouns.push({ rel });
      steps.push({ node: id, nouns: [...nouns] });
      cur = id;
      kind = k;
      done = true;
      break;
    }
    need(done, "self hop stuck");
  }
  return { fam, speaker, target: cur, nouns, steps };
}

/* -------------------------------------------------------- explanation */

function himself(sp: Speaker, l: Lang): string {
  if (l === "hi") return `स्वयं ${sp.name.hi}`;
  if (l === "pa") return `ਖ਼ੁਦ ${sp.name.pa}`;
  return `${sp.name.en} ${sp.gender === "M" ? "himself" : "herself"}`;
}

/** Read the phrase step by step, naming each person's relation to the speaker. */
function walkLines(d: Described): T[] {
  const sp = d.speaker;
  const owner: Owner = { kind: "name", name: sp.name };
  const lines: T[] = [];
  let prevKey: RelKey | null = null;
  for (let i = 0; i < d.steps.length; i += 1) {
    const step = d.steps[i]!;
    if (step.self === "speaker") {
      lines.push(mapT((l) => {
        const phrase = chainPhrase(step.nouns, l, owner);
        if (l === "hi") return `${sp.name.hi} ${sp.gender === "M" ? "पुरुष" : "महिला"} है, इसलिए ${phrase} ${himself(sp, l)} है।`;
        if (l === "pa") return `${sp.name.pa} ${sp.gender === "M" ? "ਪੁਰਸ਼" : "ਇਸਤਰੀ"} ਹੈ, ਇਸ ਲਈ ${phrase} ${himself(sp, l)} ਹੈ।`;
        return `${sp.name.en} is ${sp.gender === "M" ? "male" : "female"}, so ${phrase} is ${himself(sp, l)}.`;
      }));
      prevKey = null;
      continue;
    }
    const key = relKey(d.fam, step.node, sp.id);
    need(key, "unnamed step");
    if (i === 0 || step.self === "parent" || prevKey === null) {
      if (i > 0 || step.self === "parent") {
        lines.push(mapT((l) => {
          const phrase = chainPhrase(step.nouns, l, owner);
          const w = relWord(key, l);
          if (l === "hi") return `${phrase}, ${sp.name.hi} ${poss(key, l)} ${w} है।`;
          if (l === "pa") return `${phrase}, ${sp.name.pa} ${poss(key, l)} ${w} ਹੈ।`;
          return `${cap(phrase)} is ${sp.name.en}'s ${w}.`;
        }));
      }
    } else {
      const pk = prevKey;
      const rel = step.nouns[step.nouns.length - 1]!.rel;
      lines.push(mapT((l) => {
        const via = chainPhrase([{ rel: pk }, { rel }], l, owner);
        const w = relWord(key, l);
        if (l === "hi") return `${via}, ${sp.name.hi} ${poss(key, l)} ${w} है।`;
        if (l === "pa") return `${via}, ${sp.name.pa} ${poss(key, l)} ${w} ਹੈ।`;
        return `The ${relWord(rel, l)} of ${sp.name.en}'s ${relWord(pk, l)} is ${sp.name.en}'s ${w}.`;
      }));
    }
    prevKey = key;
  }
  return lines;
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Hindi and Punjabi words for "the man" / "the woman". */
function personWord(g: Gender, l: Lang): string {
  if (l === "hi") return g === "M" ? "पुरुष" : "महिला";
  if (l === "pa") return g === "M" ? "ਆਦਮੀ" : "ਔਰਤ";
  return g === "M" ? "man" : "woman";
}

function relationOptions(rng: Rng, key: RelKey) {
  const answer = labelT(key);
  const wrong = relationDistractors(rng, key, false, 3).map((k) => labelT(k));
  return placeOptions(rng, answer, wrong);
}

const POINT_HOPS: Record<Diff, number> = { Easy: 2, Medium: 3, Hard: 3 };

/** A plain description whose person has a relation word to the speaker. */
function namedDescription(rng: Rng, n: number, test: (d: Described) => boolean = () => true): Described {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const d = plainDescription(rng, n);
    if (relKey(d.fam, d.target, d.speaker.id) && test(d)) return d;
  }
  return need(false, "no relation word") as never;
}

/** QL-008: pointing to a photograph (the hard level goes through a marriage). */
export function ql008(rng: Rng, diff: Diff): Built {
  const d = namedDescription(rng, POINT_HOPS[diff], (x) =>
    diff !== "Hard" || x.nouns.some((n) => n.rel === "HUSBAND" || n.rel === "WIFE"));
  return photograph(rng, d);
}

/** QL-037: a self-reference through "only". */
export function ql037(rng: Rng, diff: Diff): Built {
  const d = selfDescription(rng, diff === "Easy" ? 1 : diff === "Medium" ? 1 : 2);
  return photograph(rng, d);
}

function photograph(rng: Rng, d: Described): Built {
  const sp = d.speaker;
  const pg = d.fam.gender(d.target);
  const key = relKey(d.fam, d.target, sp.id);
  need(key, "no relation word");
  const quote = mapT((l) => {
    const phrase = chainPhrase(d.nouns, l, { kind: "my" });
    if (l === "hi") return `यह ${phrase} है।`;
    if (l === "pa") return `ਇਹ ${phrase} ਹੈ।`;
    return `${pg === "M" ? "He" : "She"} is ${phrase}.`;
  });
  const stemT = mapT((l) => {
    if (l === "hi") return `एक तस्वीर की ओर इशारा करते हुए ${sp.name.hi} ने कहा, "${quote.hi}"\nतस्वीर ${pg === "M" ? "वाला" : "वाली"} ${personWord(pg, l)} ${sp.name.hi} से किस प्रकार संबंधित है?`;
    if (l === "pa") return `ਇੱਕ ਤਸਵੀਰ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਿਆਂ ${sp.name.pa} ਨੇ ਕਿਹਾ, "${quote.pa}"\nਤਸਵੀਰ ${pg === "M" ? "ਵਾਲਾ" : "ਵਾਲੀ"} ${personWord(pg, l)} ${sp.name.pa} ਨਾਲ ਕਿਵੇਂ ਸੰਬੰਧਿਤ ਹੈ?`;
    return `Pointing to a photograph, ${sp.name.en} said, "${quote.en}"\nHow is the ${personWord(pg, l)} in the photograph related to ${sp.name.en}?`;
  });
  const { options, correct } = relationOptions(rng, key);
  const final = mapT((l) => {
    const w = relWord(key, l);
    if (l === "hi") return `अतः तस्वीर ${pg === "M" ? "वाला" : "वाली"} ${personWord(pg, l)}, ${sp.name.hi} ${poss(key, l)} ${w} है।`;
    if (l === "pa") return `ਇਸ ਲਈ ਤਸਵੀਰ ${pg === "M" ? "ਵਾਲਾ" : "ਵਾਲੀ"} ${personWord(pg, l)}, ${sp.name.pa} ${poss(key, l)} ${w} ਹੈ।`;
    return `Hence, the ${personWord(pg, l)} in the photograph is ${sp.name.en}'s ${w}.`;
  });
  return {
    stem: stemT,
    options,
    correct,
    explanation: [...walkLines(d), final],
    check: { kind: "pointing", answer: options[correct]!.en },
  };
}

/** The described person's relation word to the speaker, or the speaker himself. */
function described(d: Described, l: Lang): { text: string; isSelf: boolean } {
  if (d.target === d.speaker.id) return { text: himself(d.speaker, l), isSelf: true };
  const key = relKey(d.fam, d.target, d.speaker.id);
  need(key, "unnamed description");
  const w = relWord(key, l);
  if (l === "hi") return { text: `${d.speaker.name.hi} ${poss(key, l)} ${w}`, isSelf: false };
  if (l === "pa") return { text: `${d.speaker.name.pa} ${poss(key, l)} ${w}`, isSelf: false };
  return { text: `${d.speaker.name.en}'s ${w}`, isSelf: false };
}

/** Add the person whose `r0` is the described person; returns the new id. */
function attach(d: Described, rng: Rng, r0: BasicRel, gender: Gender): string {
  const q = d.target;
  // q is the r0 of the new person P
  let id: string | null = null;
  if (r0 === "MOTHER" || r0 === "FATHER") {
    if (d.fam.children(q).length < 3) {
      id = "p";
      d.fam.addChild(q, id, gender);
    }
  } else if (r0 === "SON" || r0 === "DAUGHTER") {
    if (d.fam.canAddParent(q, gender)) {
      id = "p";
      d.fam.addParent(q, id, gender);
    }
  } else if (r0 === "BROTHER" || r0 === "SISTER") {
    id = "p";
    d.fam.addSibling(q, id, gender);
  } else if (d.fam.canAddSpouse(q)) {
    id = "p";
    d.fam.addSpouse(q, id);
    if (d.fam.gender(id) !== gender) return need(false, "spouse gender") as never;
  }
  need(id, "cannot attach");
  void rng;
  return id;
}

function r0Choices(qGender: Gender, avoidSibling: boolean): BasicRel[] {
  const all: BasicRel[] = qGender === "M"
    ? ["BROTHER", "SON", "HUSBAND"]
    : ["MOTHER", "SISTER", "DAUGHTER", "WIFE"];
  return avoidSibling ? all.filter((r) => r !== "BROTHER" && r !== "SISTER") : all;
}

/** QL-036: introducing a person, "Her mother is the only daughter of my mother." */
export function ql036(rng: Rng, diff: Diff): Built {
  const d = diff === "Easy"
    ? plainDescription(rng, 2)
    : rng.chance(0.5) ? selfDescription(rng, diff === "Medium" ? 0 : 1) : plainDescription(rng, diff === "Medium" ? 2 : 3);
  const sp = d.speaker;
  const qGender = d.fam.gender(d.target);
  const pg: Gender = rng.chance(0.5) ? "M" : "F";
  const selfRef = d.steps.some((s) => s.self);
  const r0 = rng.pick(r0Choices(qGender, selfRef));
  // a spouse must be of the other gender
  need(!(r0 === "HUSBAND" && pg === "M") && !(r0 === "WIFE" && pg === "F"), "spouse gender");
  const p = attach(d, rng, r0, pg);
  const key = relKey(d.fam, p, sp.id);
  need(key, "no relation word");
  const quote = mapT((l) => {
    const phrase = chainPhrase(d.nouns, l, { kind: "my" });
    const w = relWord(r0, l);
    if (l === "hi") return `${fem(r0, l) ? "इसकी" : "इसका"} ${w} ${phrase} है।`;
    if (l === "pa") return `${fem(r0, l) ? "ਇਸ ਦੀ" : "ਇਸ ਦਾ"} ${w} ${phrase} ਹੈ।`;
    return `${pg === "M" ? "His" : "Her"} ${w} is ${phrase}.`;
  });
  const stemT = mapT((l) => {
    if (l === "hi") return `एक ${personWord(pg, l)} का परिचय कराते हुए ${sp.name.hi} ने कहा, "${quote.hi}"\nवह ${personWord(pg, l)} ${sp.name.hi} से किस प्रकार संबंधित है?`;
    if (l === "pa") return `ਇੱਕ ${personWord(pg, l)} ਦੀ ਜਾਣ-ਪਛਾਣ ਕਰਾਉਂਦਿਆਂ ${sp.name.pa} ਨੇ ਕਿਹਾ, "${quote.pa}"\nਉਹ ${personWord(pg, l)} ${sp.name.pa} ਨਾਲ ਕਿਵੇਂ ਸੰਬੰਧਿਤ ਹੈ?`;
    return `Introducing a ${personWord(pg, l)}, ${sp.name.en} said, "${quote.en}"\nHow is the ${personWord(pg, l)} related to ${sp.name.en}?`;
  });
  const { options, correct } = relationOptions(rng, key);
  const final = mapT((l) => {
    const q = described(d, l);
    const w = relWord(key, l);
    const r = relWord(r0, l);
    if (l === "hi") return `अतः वह ${personWord(pg, l)}, ${fem(r0, l) ? "जिसकी" : "जिसका"} ${r} ${q.text} है, ${sp.name.hi} ${poss(key, l)} ${w} है।`;
    if (l === "pa") return `ਇਸ ਲਈ ਉਹ ${personWord(pg, l)}, ${fem(r0, l) ? "ਜਿਸ ਦੀ" : "ਜਿਸ ਦਾ"} ${r} ${q.text} ਹੈ, ${sp.name.pa} ${poss(key, l)} ${w} ਹੈ।`;
    return `So the ${personWord(pg, l)}, whose ${r} is ${q.text}, is ${sp.name.en}'s ${w}.`;
  });
  return {
    stem: stemT,
    options,
    correct,
    explanation: [...walkLines(d), final],
    check: { kind: "introduction", answer: options[correct]!.en },
  };
}

/** QL-038: a conversation, "Rohit said to Meena, 'Your mother is the only daughter of my father.'" */
export function ql038(rng: Rng, diff: Diff): Built {
  const d = diff === "Easy"
    ? plainDescription(rng, 1 + (rng.chance(0.5) ? 1 : 0))
    : rng.chance(0.5) ? selfDescription(rng, diff === "Medium" ? 0 : 1) : plainDescription(rng, diff === "Medium" ? 2 : 3);
  const sp = d.speaker;
  const qGender = d.fam.gender(d.target);
  const bg: Gender = rng.chance(0.5) ? "M" : "F";
  const selfRef = d.steps.some((s) => s.self);
  const r0 = rng.pick(r0Choices(qGender, selfRef));
  need(!(r0 === "HUSBAND" && bg === "M") && !(r0 === "WIFE" && bg === "F"), "spouse gender");
  const b = attach(d, rng, r0, bg);
  const listener = pickName(rng, bg, [sp.name.en]);
  const askSpeaker = rng.chance(0.5);
  const key = askSpeaker ? relKey(d.fam, sp.id, b) : relKey(d.fam, b, sp.id);
  need(key, "no relation word");
  const quote = mapT((l) => {
    const phrase = chainPhrase(d.nouns, l, { kind: "my" });
    const w = relWord(r0, l);
    if (l === "hi") return `${fem(r0, l) ? "तुम्हारी" : "तुम्हारा"} ${w} ${phrase} है।`;
    if (l === "pa") return `${fem(r0, l) ? "ਤੁਹਾਡੀ" : "ਤੁਹਾਡਾ"} ${w} ${phrase} ਹੈ।`;
    return `Your ${w} is ${phrase}.`;
  });
  const [X, Y] = askSpeaker ? [sp.name, listener] : [listener, sp.name];
  const stemT = mapT((l) => {
    if (l === "hi") return `${sp.name.hi} ने ${listener.hi} से कहा, "${quote.hi}"\n${X.hi}, ${Y.hi} से किस प्रकार संबंधित है?`;
    if (l === "pa") return `${sp.name.pa} ਨੇ ${listener.pa} ਨੂੰ ਕਿਹਾ, "${quote.pa}"\n${X.pa}, ${Y.pa} ਨਾਲ ਕਿਵੇਂ ਸੰਬੰਧਿਤ ਹੈ?`;
    return `${sp.name.en} said to ${listener.en}, "${quote.en}"\nHow is ${X.en} related to ${Y.en}?`;
  });
  const { options, correct } = relationOptions(rng, key);
  const final = mapT((l) => {
    const q = described(d, l);
    const r = relWord(r0, l);
    const w = relWord(key, l);
    if (l === "hi") return `${listener.hi} ${fem(r0, l) ? "की" : "का"} ${r} ${q.text} है, इसलिए ${X.hi}, ${Y.hi} ${poss(key, l)} ${w} है।`;
    if (l === "pa") return `${listener.pa} ${fem(r0, l) ? "ਦੀ" : "ਦਾ"} ${r} ${q.text} ਹੈ, ਇਸ ਲਈ ${X.pa}, ${Y.pa} ${poss(key, l)} ${w} ਹੈ।`;
    return `${listener.en}'s ${r} is ${q.text}, so ${X.en} is the ${w} of ${Y.en}.`;
  });
  return {
    stem: stemT,
    options,
    correct,
    explanation: [...walkLines(d), final],
    check: { kind: "conversation", answer: options[correct]!.en },
  };
}

export { t };
