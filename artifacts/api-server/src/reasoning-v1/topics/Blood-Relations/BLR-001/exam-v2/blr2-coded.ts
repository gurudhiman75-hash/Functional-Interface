/**
 * Coded blood relations (CP-006 decoding and CP-007 advanced coded forms).
 *
 * "'P + Q' means 'P is the brother of Q', 'P × Q' means 'P is the father
 *  of Q' ... If 'A + B × C − D', how is A related to D?"
 *
 * The symbols avoid the dollar sign and other characters that a maths
 * renderer could read as markup.
 */

import {
  Family,
  type BasicRel,
  type Fact,
  type Gender,
  type RelKey,
  Rng,
  genderModels,
  knownGenders,
  looseEnglish,
  relKey,
} from "./blr2-core";
import { type Lang, poss, relWord } from "./blr2-lexicon";
import {
  type Built,
  type Diff,
  type Names,
  type T,
  chainExplanation,
  distinctEverywhere,
  familyFromFacts,
  joinT,
  labelT,
  letterNames,
  mapT,
  need,
  placeOptions,
  recordTree,
  same,
  t,
  walk,
} from "./blr2-util";
import {
  type ChainCase,
  type Maker,
  STEPS,
  fixedKey,
  genderOpen,
  keysOf,
  nameOf,
  ql001,
  ql002,
  ql004,
  ql005,
  ql021,
  settledChain,
  statementT,
  view,
} from "./blr2-chain";

export const SYMBOLS = ["+", "−", "×", "÷", "★", "@", "●", "▲"] as const;
const RELS: readonly BasicRel[] = ["FATHER", "MOTHER", "SON", "DAUGHTER", "BROTHER", "SISTER", "HUSBAND", "WIFE"];

export type Code = Map<string, BasicRel>; // symbol -> relation

function codeFor(rng: Rng, used: readonly BasicRel[], size: number): Code {
  const rels = [...new Set(used)];
  for (const r of rng.shuffle(RELS)) if (rels.length < size && !rels.includes(r)) rels.push(r);
  const symbols = rng.shuffle(SYMBOLS).slice(0, rels.length);
  const code: Code = new Map();
  rng.shuffle(rels).forEach((r, i) => code.set(symbols[i]!, r));
  return code;
}

function symbolOf(code: Code, rel: BasicRel): string {
  for (const [s, r] of code) if (r === rel) return s;
  throw new Error("symbol missing");
}

/** "'P + Q' means 'P is the brother of Q'." in each language, one per code. */
export function codeLines(code: Code): T {
  const lines = [...code].map(([s, r]) => mapT((l) => {
    const w = relWord(r, l);
    if (l === "hi") return `'P ${s} Q' का अर्थ है 'P, Q ${poss(r, l)} ${w} है'।`;
    if (l === "pa") return `'P ${s} Q' ਦਾ ਅਰਥ ਹੈ 'P, Q ${poss(r, l)} ${w} ਹੈ'।`;
    return `'P ${s} Q' means 'P is the ${w} of Q'.`;
  }));
  return joinT(lines);
}

/** Expression text for a chain of facts x0 r1 x1 r2 x2 ... */
export function expression(code: Code, facts: readonly Fact[], names: Names): string {
  const parts = [names.get(facts[0]!.x)!.en];
  for (const f of facts) parts.push(symbolOf(code, f.rel), names.get(f.y)!.en);
  return parts.join(" ");
}

function decodeLines(code: Code, facts: readonly Fact[], names: Names): T[] {
  return facts.map((f) => mapT((l) => {
    const X = names.get(f.x)![l];
    const Y = names.get(f.y)![l];
    const s = symbolOf(code, f.rel);
    const w = relWord(f.rel, l);
    if (l === "hi") return `'${X} ${s} ${Y}' का अर्थ है ${X}, ${Y} ${poss(f.rel, l)} ${w} है।`;
    if (l === "pa") return `'${X} ${s} ${Y}' ਦਾ ਅਰਥ ਹੈ ${X}, ${Y} ${poss(f.rel, l)} ${w} ਹੈ।`;
    return `'${X} ${s} ${Y}' means ${X} is the ${w} of ${Y}.`;
  }));
}

interface CodedCase extends ChainCase {
  code: Code;
  groups: Fact[][]; // one expression per group
}

/** Build a coded chain: one expression (or two that share a letter). */
function buildCoded(rng: Rng, steps: number, groups = 1, codeSize = 4): CodedCase {
  const truth = new Family();
  truth.addPerson("p0", rng.chance(0.5) ? "M" : "F");
  const { path, facts } = walk(truth, rng, "p0", steps, { forward: true });
  const fam = familyFromFacts(facts);
  need(fam, "coded facts do not build");
  const people = [...path];
  const models = genderModels(fam, knownGenders(facts));
  need(models.length, "no model");
  const names = letterNames(people, rng);
  const code = codeFor(rng, facts.map((f) => f.rel), Math.max(codeSize, new Set(facts.map((f) => f.rel)).size));
  recordTree({ fam, names, known: (id) => (models.every((m) => m.get(id) === models[0]!.get(id)) ? models[0]!.get(id)! : null) });
  let parts: Fact[][] = [facts];
  if (groups === 2) {
    need(facts.length >= 3, "short chain");
    const cut = 1 + rng.int(facts.length - 2);
    parts = [facts.slice(0, cut + 1), facts.slice(cut + 1)];
    need(parts[1]!.length >= 1, "empty part");
  }
  const exprs = parts.map((g) => expression(code, g, names));
  const intro = mapT((l) => {
    const quoted = exprs.map((e) => `'${e}'`);
    const joined = quoted.length === 1 ? quoted[0]! : (l === "hi" ? quoted.join(" और ") : l === "pa" ? quoted.join(" ਅਤੇ ") : quoted.join(" and "));
    const lead = codeLines(code)[l];
    if (l === "hi") return `${lead}\nयदि ${joined} है, तो:`;
    if (l === "pa") return `${lead}\nਜੇਕਰ ${joined} ਹੈ, ਤਾਂ:`;
    return `${lead}\nIf ${joined}, then:`;
  });
  return { fam, facts, names, people, models, path, intro, code, groups: parts };
}

function codedMaker(groups = 1): Maker {
  return (rng, diff, opts) => {
    const extra = Math.min(opts?.extra ?? 0, 2);
    const steps = STEPS[diff] + extra + (groups === 2 ? 1 : 0);
    return buildCoded(rng, steps, groups, diff === "Easy" ? 4 : diff === "Medium" ? 5 : 6);
  };
}

/** Run a chain question on a coded case and put the decoding first. */
function coded(fn: (rng: Rng, diff: Diff, make: Maker) => Built, groups = 1) {
  return (rng: Rng, diff: Diff): Built => {
    let made: CodedCase | null = null;
    const maker: Maker = (r, d, o) => (made = codedMaker(groups)(r, d, o) as CodedCase);
    const built = fn(rng, diff, maker);
    const c = made as CodedCase | null;
    need(c, "no coded case");
    return {
      ...built,
      explanation: [...decodeLines(c.code, c.facts, c.names), ...built.explanation],
      check: { ...built.check, coded: true },
    };
  };
}

/* ============================================================ CP-006 */

/** QL-026: how is A related to D? */
export const ql026 = coded(ql001);
/** QL-027: who is the ___ of D? */
export const ql027 = coded(ql002);
/** QL-028: whose gender cannot be determined? */
export const ql028 = coded(ql021);
/** QL-029: in which pair is the first the ___ of the second? */
export const ql029 = coded(ql004);
/** QL-030: two expressions that share a person. */
export const ql030 = coded(ql001, 2);

/** QL-040: how many persons are definitely male / female? */
export function ql040(rng: Rng, diff: Diff): Built {
  const c = codedMaker()(rng, diff, { extra: 1 }) as CodedCase;
  const want: Gender = rng.chance(0.5) ? "M" : "F";
  const definite = c.people.filter((p) => !genderOpen(c, p) && c.models[0]!.get(p) === want);
  const open = c.people.filter((p) => genderOpen(c, p));
  const answer = definite.length;
  const pool = new Set<number>();
  for (const d of rng.shuffle([1, -1, 2, open.length])) if (pool.size < 3 && answer + d >= 0 && d !== 0) pool.add(answer + d);
  need(pool.size === 3, "number options");
  const values = rng.shuffle([answer, ...pool]);
  const question = mapT((l) => {
    if (l === "hi") return want === "M" ? "इनमें से कितने व्यक्ति निश्चित रूप से पुरुष हैं?" : "इनमें से कितने व्यक्ति निश्चित रूप से महिला हैं?";
    if (l === "pa") return want === "M" ? "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਵਿਅਕਤੀ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ਪੁਰਸ਼ ਹਨ?" : "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਵਿਅਕਤੀ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ਇਸਤਰੀ ਹਨ?";
    return `How many of these persons are definitely ${want === "M" ? "male" : "female"}?`;
  });
  const list = (ids: string[], l: Lang) => ids.length ? ids.map((p) => nameOf(c, p)[l]).join(", ") : "-";
  return {
    stem: mapT((l) => `${c.intro![l]}\n${question[l]}`),
    options: values.map((v) => same(String(v))),
    correct: values.indexOf(answer),
    explanation: [
      ...decodeLines(c.code, c.facts, c.names),
      t("A person's gender is known only if a decoded statement calls that person someone's father, mother, son, daughter, brother, sister, husband or wife, or if the person is married to someone. The last person in a statement only tells us that someone is related to them.",
        "किसी व्यक्ति का लिंग तभी ज्ञात होता है जब खोले गए किसी कथन में उसे किसी का पिता, माता, पुत्र, पुत्री, भाई, बहन, पति या पत्नी कहा गया हो, या उसका विवाह किसी से हुआ हो। कथन के अंत वाले व्यक्ति के बारे में केवल इतना पता चलता है कि कोई उसका संबंधी है।",
        "ਕਿਸੇ ਵਿਅਕਤੀ ਦਾ ਲਿੰਗ ਤਾਂ ਹੀ ਪਤਾ ਲੱਗਦਾ ਹੈ ਜਦੋਂ ਖੋਲ੍ਹੇ ਗਏ ਕਿਸੇ ਕਥਨ ਵਿੱਚ ਉਸਨੂੰ ਕਿਸੇ ਦਾ ਪਿਤਾ, ਮਾਤਾ, ਪੁੱਤਰ, ਧੀ, ਭਰਾ, ਭੈਣ, ਪਤੀ ਜਾਂ ਪਤਨੀ ਕਿਹਾ ਗਿਆ ਹੋਵੇ, ਜਾਂ ਉਸਦਾ ਵਿਆਹ ਕਿਸੇ ਨਾਲ ਹੋਇਆ ਹੋਵੇ। ਕਥਨ ਦੇ ਅੰਤ ਵਾਲੇ ਵਿਅਕਤੀ ਬਾਰੇ ਸਿਰਫ਼ ਇੰਨਾ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਕੋਈ ਉਸਦਾ ਰਿਸ਼ਤੇਦਾਰ ਹੈ।"),
      mapT((l) => {
        const lab = l === "hi" ? (want === "M" ? "निश्चित पुरुष" : "निश्चित महिलाएँ") : l === "pa" ? (want === "M" ? "ਨਿਸ਼ਚਿਤ ਪੁਰਸ਼" : "ਨਿਸ਼ਚਿਤ ਇਸਤਰੀਆਂ") : (want === "M" ? "Definitely male" : "Definitely female");
        const unk = l === "hi" ? "लिंग अज्ञात" : l === "pa" ? "ਲਿੰਗ ਪਤਾ ਨਹੀਂ" : "Gender not known";
        const stop = l === "en" ? "." : "।";
        return `${lab}: ${list(definite, l)} (${answer})${stop} ${unk}: ${list(open, l)}${stop}`;
      }),
    ],
    check: { kind: "codedGenderCount", gender: want, answer, coded: true },
  };
}

/* ============================================================ CP-007 */

/** Does this chain of facts give x the target relation to y, in language l? */
function shows(facts: Fact[], x: string, y: string, target: RelKey, l: Lang): boolean {
  const fam = familyFromFacts(facts);
  if (!fam) return false;
  const models = genderModels(fam, knownGenders(facts));
  if (!models.length) return false;
  const want = labelT(target, true)[l];
  return models.every((m) => {
    const k = relKey(fam, x, y, (id) => m.get(id)!);
    return k !== null && labelT(k, true)[l] === want;
  });
}

/** True when some reading of the English (exact, plain or loose) gives the printed target word. */
function englishCouldShow(fam: Family, facts: Fact[], x: string, y: string, target: RelKey): boolean {
  const printed = relWord(target, "en", true);
  return genderModels(fam, knownGenders(facts)).some((m) => {
    const g = (id: string) => m.get(id)!;
    const k = relKey(fam, x, y, g);
    const words = k ? [relWord(k, "en", true), relWord(k, "en", false)] : [];
    return [...words, ...looseEnglish(fam, x, y, g)].includes(printed);
  });
}

function showsNowhere(facts: Fact[], x: string, y: string, target: RelKey): boolean {
  const fam = familyFromFacts(facts);
  if (!fam) return false; // an impossible expression is a poor distractor
  if (englishCouldShow(fam, facts, x, y, target)) return false;
  return (["en", "hi", "pa"] as Lang[]).every((l) => !shows(facts, x, y, target, l));
}

function showsEverywhere(facts: Fact[], x: string, y: string, target: RelKey): boolean {
  return (["en", "hi", "pa"] as Lang[]).every((l) => shows(facts, x, y, target, l));
}

interface Target {
  c: CodedCase;
  x: string;
  y: string;
  key: RelKey;
}

function codedTarget(rng: Rng, diff: Diff): Target {
  const c = buildCoded(rng, STEPS[diff], 1, diff === "Hard" ? 6 : 5);
  const x = c.path[0]!;
  const y = c.path[c.path.length - 1]!;
  const key = fixedKey(c, x, y);
  need(key && settledChain(c, x, y), "target not settled");
  need(showsEverywhere(c.facts, x, y, key), "target check");
  return { c, x, y, key };
}

function targetQuestion(tg: Target, lead: { en: string; hi: string; pa: string }): T {
  const X = nameOf(tg.c, tg.x);
  const Y = nameOf(tg.c, tg.y);
  return mapT((l) => {
    const w = relWord(tg.key, l, true);
    if (l === "hi") return `${lead.hi} ${X.hi}, ${Y.hi} ${poss(tg.key, l)} ${w} है?`;
    if (l === "pa") return `${lead.pa} ${X.pa}, ${Y.pa} ${poss(tg.key, l)} ${w} ਹੈ?`;
    return `${lead.en} ${X.en} is the ${w} of ${Y.en}?`;
  });
}

function withRels(facts: readonly Fact[], rels: readonly BasicRel[]): Fact[] {
  return facts.map((f, i) => ({ ...f, rel: rels[i]! }));
}

function codeOnlyIntro(c: CodedCase): T {
  return codeLines(c.code);
}

function finalLines(c: CodedCase, facts: Fact[], x: string, y: string, key: RelKey): T[] {
  const fam = familyFromFacts(facts)!;
  const m = genderModels(fam, knownGenders(facts))[0]!;
  return [
    ...decodeLines(c.code, facts, c.names),
    ...chainExplanation(fam, facts, x, y, c.names, (id) => m.get(id)!, true),
  ];
}

/** QL-031: which expression shows that A is the maternal uncle of D? */
export function ql031(rng: Rng, diff: Diff): Built {
  const tg = codedTarget(rng, diff);
  const { c, x, y, key } = tg;
  const symbols = [...c.code.keys()];
  const right = expression(c.code, c.facts, c.names);
  const wrong = new Set<string>();
  for (let tries = 0; tries < 300 && wrong.size < 3; tries += 1) {
    const rels = c.facts.map(() => c.code.get(rng.pick(symbols))!);
    const facts = withRels(c.facts, rels);
    const e = expression(c.code, facts, c.names);
    if (e === right || wrong.has(e)) continue;
    if (showsNowhere(facts, x, y, key)) wrong.add(e);
  }
  need(wrong.size === 3, "few expressions");
  const { options, correct } = placeOptions(rng, same(right), [...wrong].map(same));
  const question = targetQuestion(tg, {
    en: "Which of the following expressions means that",
    hi: "निम्नलिखित में से कौन-सा व्यंजक दर्शाता है कि",
    pa: "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਿਅੰਜਕ ਦਰਸਾਉਂਦਾ ਹੈ ਕਿ",
  });
  return {
    stem: mapT((l) => `${codeOnlyIntro(c)[l]}\n${question[l]}`),
    options,
    correct,
    explanation: [...finalLines(c, c.facts, x, y, key), t(
      "In each of the other expressions the decoded relation is different.",
      "बाकी व्यंजकों को खोलने पर संबंध अलग निकलता है।",
      "ਬਾਕੀ ਵਿਅੰਜਕਾਂ ਨੂੰ ਖੋਲ੍ਹਣ 'ਤੇ ਸੰਬੰਧ ਵੱਖਰਾ ਨਿਕਲਦਾ ਹੈ।",
    )],
    check: { kind: "whichExpression", coded: true, answer: right },
  };
}

function blanked(c: CodedCase, blanks: number[]): string {
  const parts = [c.names.get(c.facts[0]!.x)!.en];
  c.facts.forEach((f, i) => parts.push(blanks.includes(i) ? "?" : symbolOf(c.code, f.rel), c.names.get(f.y)!.en));
  return parts.join(" ");
}

/** QL-032 (one blank) and QL-033 (two blanks): which symbols complete the expression? */
function blanks(n: 1 | 2) {
  return (rng: Rng, diff: Diff): Built => {
    const tg = codedTarget(rng, n === 2 && diff === "Easy" ? "Medium" : diff);
    const { c, x, y, key } = tg;
    const positions = rng.shuffle(c.facts.map((_, i) => i)).slice(0, n).sort((a, b) => a - b);
    const symbols = [...c.code.keys()];
    const fill = (syms: string[]) => {
      const rels = c.facts.map((f, i) => {
        const k = positions.indexOf(i);
        return k >= 0 ? c.code.get(syms[k]!)! : f.rel;
      });
      return withRels(c.facts, rels);
    };
    const rightSyms = positions.map((i) => symbolOf(c.code, c.facts[i]!.rel));
    // every other filling must fail, so the answer is unique
    const fillings: string[][] = n === 1 ? symbols.map((s) => [s]) : symbols.flatMap((a) => symbols.map((b) => [a, b]));
    const wrongs: string[][] = [];
    for (const f of rng.shuffle(fillings)) {
      if (f.join() === rightSyms.join()) continue;
      const facts = fill(f);
      if (showsEverywhere(facts, x, y, key)) need(false, "second filling works");
      if (wrongs.length < 3 && showsNowhere(facts, x, y, key)) wrongs.push(f);
    }
    need(wrongs.length === 3, "few fillings");
    const render = (f: string[]) => same(f.join(", "));
    const { options, correct } = placeOptions(rng, render(rightSyms), wrongs.map(render));
    const lead = n === 1
      ? { en: `Which symbol should replace ? in '${blanked(c, positions)}' so that`, hi: `'${blanked(c, positions)}' में ? के स्थान पर कौन-सा चिह्न आना चाहिए ताकि`, pa: `'${blanked(c, positions)}' ਵਿੱਚ ? ਦੀ ਥਾਂ ਕਿਹੜਾ ਚਿੰਨ੍ਹ ਆਉਣਾ ਚਾਹੀਦਾ ਹੈ ਤਾਂ ਜੋ` }
      : { en: `Which symbols, in order, should replace the two ? marks in '${blanked(c, positions)}' so that`, hi: `'${blanked(c, positions)}' में दोनों ? के स्थान पर क्रम से कौन-से चिह्न आने चाहिए ताकि`, pa: `'${blanked(c, positions)}' ਵਿੱਚ ਦੋਵੇਂ ? ਦੀ ਥਾਂ ਕ੍ਰਮ ਅਨੁਸਾਰ ਕਿਹੜੇ ਚਿੰਨ੍ਹ ਆਉਣੇ ਚਾਹੀਦੇ ਹਨ ਤਾਂ ਜੋ` };
    const q = targetQuestion(tg, lead);
    // "so that" takes the subjunctive in Hindi and Punjabi
    const question = mapT((l) => (l === "hi" ? q[l].replace(/है\?$/, "हो?") : l === "pa" ? q[l].replace(/ਹੈ\?$/, "ਹੋਵੇ?") : q[l]));
    return {
      stem: mapT((l) => `${codeOnlyIntro(c)[l]}\n${question[l]}`),
      options,
      correct,
      explanation: [
        mapT((l) => {
          const e = expression(c.code, c.facts, c.names);
          if (l === "hi") return `चिह्न भरने पर व्यंजक '${e}' बनता है।`;
          if (l === "pa") return `ਚਿੰਨ੍ਹ ਭਰਨ 'ਤੇ ਵਿਅੰਜਕ '${e}' ਬਣਦਾ ਹੈ।`;
          return `Filling in gives '${e}'.`;
        }),
        ...finalLines(c, c.facts, x, y, key),
        t("No other symbol gives this relation.", "कोई दूसरा चिह्न यह संबंध नहीं देता।", "ਕੋਈ ਹੋਰ ਚਿੰਨ੍ਹ ਇਹ ਸੰਬੰਧ ਨਹੀਂ ਦਿੰਦਾ।"),
      ],
      check: { kind: "fillSymbols", coded: true, blanks: n, answer: rightSyms.join(", ") },
    };
  };
}

export const ql032 = blanks(1);
export const ql033 = blanks(2);

/** QL-034: a person found by joining two expressions. */
export const ql034 = coded(ql002, 2);

/** QL-035: which statement is definitely true (or, at the hard level, not true)? */
export const ql035 = coded(ql005);

export { distinctEverywhere, keysOf, view };
