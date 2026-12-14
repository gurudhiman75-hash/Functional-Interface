/**
 * Blood-relation DS: "How is P related to Q?" with facts such as "R is the father of Q".
 * A family of seven is built first; facts are true statements about it.
 * Sufficiency: the facts link P to Q, and every gender the answer depends on is known.
 * Cases where a path exists but a middle person's gender is unknown are dropped, so the
 * English, Hindi and Punjabi answers (which name paternal or maternal sides) always agree.
 */

import {
  classFits,
  clauseList,
  maskList,
  tri,
  type DsCase,
  type DsxLane,
  type LaneRequest,
  type Lang,
  type Rng,
  type SubsetFinding,
} from "../core.ts";

type G = "m" | "f";
type Rel = "parent" | "child" | "sibling" | "spouse";
/** Move from the subject to the other person: U = subject is a child of, D = parent of, S = sibling of, M = spouse of. */
type Move = "U" | "D" | "S" | "M";

export interface BloodFact { readonly kind: "rel"; readonly a: string; readonly rel: Rel; readonly b: string }
export interface GenderFact { readonly kind: "gender"; readonly a: string; readonly g: G }
export type BFact = BloodFact | GenderFact;

const REL_MOVE: Record<Rel, Move> = { parent: "D", child: "U", sibling: "S", spouse: "M" };
const REVERSE: Record<Move, Move> = { U: "D", D: "U", S: "S", M: "M" };

const REL_WORD: Record<Lang, Record<Rel, [string, string]>> = {
  en: { parent: ["father", "mother"], child: ["son", "daughter"], sibling: ["brother", "sister"], spouse: ["husband", "wife"] },
  hi: { parent: ["पिता", "माता"], child: ["पुत्र", "पुत्री"], sibling: ["भाई", "बहन"], spouse: ["पति", "पत्नी"] },
  pa: { parent: ["ਪਿਤਾ", "ਮਾਤਾ"], child: ["ਪੁੱਤਰ", "ਧੀ"], sibling: ["ਭਰਾ", "ਭੈਣ"], spouse: ["ਪਤੀ", "ਪਤਨੀ"] },
};

interface Term { en: [string, string]; hi: [string, string]; pa: [string, string] }
/** Answer terms by reduced path; two-step paths depend on the middle person's gender. */
const TERMS: Record<string, Term | { m: Term; f: Term }> = {
  U: { en: ["son", "daughter"], hi: ["पुत्र", "पुत्री"], pa: ["ਪੁੱਤਰ", "ਧੀ"] },
  D: { en: ["father", "mother"], hi: ["पिता", "माता"], pa: ["ਪਿਤਾ", "ਮਾਤਾ"] },
  S: { en: ["brother", "sister"], hi: ["भाई", "बहन"], pa: ["ਭਰਾ", "ਭੈਣ"] },
  M: { en: ["husband", "wife"], hi: ["पति", "पत्नी"], pa: ["ਪਤੀ", "ਪਤਨੀ"] },
  UU: {
    m: { en: ["grandson (son's son)", "granddaughter (son's daughter)"], hi: ["पोता", "पोती"], pa: ["ਪੋਤਾ", "ਪੋਤੀ"] },
    f: { en: ["grandson (daughter's son)", "granddaughter (daughter's daughter)"], hi: ["नाती", "नातिन"], pa: ["ਦੋਹਤਾ", "ਦੋਹਤੀ"] },
  },
  DD: {
    m: { en: ["paternal grandfather", "paternal grandmother"], hi: ["दादा", "दादी"], pa: ["ਦਾਦਾ", "ਦਾਦੀ"] },
    f: { en: ["maternal grandfather", "maternal grandmother"], hi: ["नाना", "नानी"], pa: ["ਨਾਨਾ", "ਨਾਨੀ"] },
  },
  SD: {
    m: { en: ["paternal uncle", "paternal aunt"], hi: ["चाचा", "बुआ"], pa: ["ਚਾਚਾ", "ਭੂਆ"] },
    f: { en: ["maternal uncle", "maternal aunt"], hi: ["मामा", "मौसी"], pa: ["ਮਾਮਾ", "ਮਾਸੀ"] },
  },
  US: {
    m: { en: ["nephew (brother's son)", "niece (brother's daughter)"], hi: ["भतीजा", "भतीजी"], pa: ["ਭਤੀਜਾ", "ਭਤੀਜੀ"] },
    f: { en: ["nephew (sister's son)", "niece (sister's daughter)"], hi: ["भांजा", "भांजी"], pa: ["ਭਾਣਜਾ", "ਭਾਣਜੀ"] },
  },
  DM: { en: ["father-in-law", "mother-in-law"], hi: ["ससुर", "सास"], pa: ["ਸਹੁਰਾ", "ਸੱਸ"] },
  MU: { en: ["son-in-law", "daughter-in-law"], hi: ["दामाद", "बहू"], pa: ["ਜਵਾਈ", "ਨੂੰਹ"] },
};

/** Exam conventions: child of a parent of P is P's sibling, parent of a child is a spouse, and so on. */
const REDUCE: Record<string, Move> = { UD: "S", DU: "M", SS: "S", SU: "U", DS: "D", MD: "D", UM: "U" };

export interface Reduced { moves: string; middle?: string }

export function reducePath(nodes: readonly string[], moves: readonly Move[]): Reduced | undefined {
  const ns = [...nodes]; const ms = [...moves];
  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i + 1 < ms.length; i += 1) {
      const pair = ms[i]! + ms[i + 1]!;
      if (pair === "MM") return undefined;
      const next = REDUCE[pair];
      if (next) { ms.splice(i, 2, next); ns.splice(i + 1, 1); changed = true; break; }
    }
  }
  const key = ms.join("");
  if (!(key in TERMS)) return undefined;
  return { moves: key, middle: ms.length === 2 ? ns[1] : undefined };
}

interface Edge { to: string; move: Move; fact: BloodFact }

function knownGenders(facts: readonly BFact[]): Map<string, G> {
  const genders = new Map<string, G>();
  for (const fact of facts) {
    if (fact.kind === "gender") genders.set(fact.a, fact.g);
  }
  return genders;
}

function factGender(fact: BloodFact, truth: ReadonlyMap<string, G>): G {
  return truth.get(fact.a)!;
}

export interface BloodSolve { linked: boolean; path?: BloodFact[]; reduced?: Reduced; pGender?: G; middleGender?: G }

export function solveBlood(facts: readonly BFact[], truth: ReadonlyMap<string, G>, p: string, q: string): BloodSolve {
  const genders = knownGenders(facts);
  const rels = facts.filter((fact): fact is BloodFact => fact.kind === "rel");
  for (const fact of rels) {
    // The relation word names the subject's gender; a husband's or wife's partner has the other gender.
    genders.set(fact.a, factGender(fact, truth));
    if (fact.rel === "spouse") genders.set(fact.b, factGender(fact, truth) === "m" ? "f" : "m");
  }
  const graph = new Map<string, Edge[]>();
  const add = (from: string, edge: Edge) => graph.set(from, [...(graph.get(from) ?? []), edge]);
  for (const fact of rels) {
    add(fact.a, { to: fact.b, move: REL_MOVE[fact.rel], fact });
    add(fact.b, { to: fact.a, move: REVERSE[REL_MOVE[fact.rel]], fact });
  }
  const queue: { node: string; nodes: string[]; moves: Move[]; facts: BloodFact[] }[] = [{ node: p, nodes: [p], moves: [], facts: [] }];
  const seen = new Set([p]);
  while (queue.length) {
    const state = queue.shift()!;
    if (state.node === q) {
      const reduced = reducePath(state.nodes, state.moves);
      return {
        linked: true,
        path: state.facts,
        reduced,
        pGender: genders.get(p),
        middleGender: reduced?.middle ? genders.get(reduced.middle) : undefined,
      };
    }
    for (const edge of graph.get(state.node) ?? []) {
      if (seen.has(edge.to)) continue;
      seen.add(edge.to);
      queue.push({ node: edge.to, nodes: [...state.nodes, edge.to], moves: [...state.moves, edge.move], facts: [...state.facts, edge.fact] });
    }
  }
  return { linked: false };
}

function termOf(reduced: Reduced, middle: G | undefined): Term | undefined {
  const entry = TERMS[reduced.moves]!;
  if ("en" in entry) return entry;
  return middle ? entry[middle] : undefined;
}

function needsMiddle(reduced: Reduced): boolean {
  return !("en" in TERMS[reduced.moves]!);
}

export function bloodAnswer(solve: BloodSolve): string | undefined {
  if (!solve.linked || !solve.reduced || !solve.pGender) return undefined;
  const term = termOf(solve.reduced, solve.middleGender);
  return term ? term.en[solve.pGender === "m" ? 0 : 1] : undefined;
}

// ---------------------------------------------------------------- text

function relText(fact: BloodFact, truth: ReadonlyMap<string, G>, lang: Lang): string {
  const g = truth.get(fact.a)!;
  const word = REL_WORD[lang][fact.rel][g === "m" ? 0 : 1];
  if (lang === "en") return `${fact.a} is the ${word} of ${fact.b}`;
  if (lang === "hi") return `${fact.a}, ${fact.b} ${g === "m" ? "का" : "की"} ${word} है`;
  return `${fact.a}, ${fact.b} ${g === "m" ? "ਦਾ" : "ਦੀ"} ${word} ਹੈ`;
}

function genderText(fact: GenderFact, lang: Lang): string {
  if (lang === "en") return `${fact.a} is ${fact.g === "m" ? "a man" : "a woman"}`;
  if (lang === "hi") return `${fact.a} ${fact.g === "m" ? "एक पुरुष" : "एक महिला"} है`;
  return `${fact.a} ${fact.g === "m" ? "ਇੱਕ ਪੁਰਸ਼" : "ਇੱਕ ਔਰਤ"} ਹੈ`;
}

function factText(fact: BFact, truth: ReadonlyMap<string, G>, lang: Lang): string {
  return fact.kind === "rel" ? relText(fact, truth, lang) : genderText(fact, lang);
}


const STOP: Record<Lang, string> = { en: ".", hi: "।", pa: "।" };
function sentence(parts: string[], lang: Lang): string {
  const text = clauseList(parts, lang);
  return text.charAt(0).toUpperCase() + text.slice(1) + STOP[lang];
}
function sentences(parts: string[], lang: Lang): string {
  return parts.map((part) => part.charAt(0).toUpperCase() + part.slice(1) + STOP[lang]).join(" ");
}

function possessive(lang: Lang, g: G): string {
  return lang === "hi" ? (g === "m" ? "का" : "की") : g === "m" ? "ਦਾ" : "ਦੀ";
}

function answerLine(term: Term, g: G, p: string, q: string, lang: Lang): string {
  const word = term[lang][g === "m" ? 0 : 1];
  if (lang === "en") return `So ${p} is the ${word} of ${q}.`;
  if (lang === "hi") return `इसलिए ${p}, ${q} ${possessive("hi", g)} ${word} है।`;
  return `ਇਸ ਲਈ ${p}, ${q} ${possessive("pa", g)} ${word} ਹੈ।`;
}

function reasonFor(solve: BloodSolve, truth: ReadonlyMap<string, G>, p: string, q: string, lang: Lang): string {
  if (!solve.linked) {
    if (lang === "en") return `These facts do not link ${p} with ${q}, so their relation cannot be found.`;
    if (lang === "hi") return `ये तथ्य ${p} को ${q} से नहीं जोड़ते, इसलिए इनका संबंध ज्ञात नहीं किया जा सकता।`;
    return `ਇਹ ਤੱਥ ${p} ਨੂੰ ${q} ਨਾਲ ਨਹੀਂ ਜੋੜਦੇ, ਇਸ ਲਈ ਇਨ੍ਹਾਂ ਦਾ ਰਿਸ਼ਤਾ ਪਤਾ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।`;
  }
  const chain = sentences(solve.path!.map((fact) => relText(fact, truth, lang)), lang);
  const term = termOf(solve.reduced!, solve.middleGender ?? truth.get(solve.reduced!.middle ?? "")!)!;
  if (!solve.pGender) {
    const [m, f] = term[lang];
    if (lang === "en") return `${chain} But ${p}'s gender is not known, so ${p} could be the ${m} or the ${f} of ${q}.`;
    if (lang === "hi") return `${chain} लेकिन ${p} का लिंग ज्ञात नहीं है, इसलिए यह तय नहीं होता कि ${p}, ${q} का ${m} है या ${q} की ${f}।`;
    return `${chain} ਪਰ ${p} ਦਾ ਲਿੰਗ ਪਤਾ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਇਹ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ ਕਿ ${p}, ${q} ਦਾ ${m} ਹੈ ਜਾਂ ${q} ਦੀ ${f}।`;
  }
  const genderNote = (() => {
    const tail = solve.path!.length && solve.pGender && !solve.path!.some((fact) => fact.a === p) ? true : false;
    if (!tail) return "";
    return lang === "en" ? ` ${p} is ${solve.pGender === "m" ? "a man" : "a woman"}.`
      : lang === "hi" ? ` ${p} ${solve.pGender === "m" ? "एक पुरुष" : "एक महिला"} है।` : ` ${p} ${solve.pGender === "m" ? "ਇੱਕ ਪੁਰਸ਼" : "ਇੱਕ ਔਰਤ"} ਹੈ।`;
  })();
  return `${chain}${genderNote} ${answerLine(term, solve.pGender, p, q, lang)}`;
}

// ---------------------------------------------------------------- family

const LETTER_SETS = ["ABCDEFG", "PQRSTUV", "JKLMNXW", "DFHKMRV"];

interface Family { genders: Map<string, G>; links: { a: string; b: string; rel: Rel }[] }

function family(rng: Rng): Family {
  const [gf, gm, c1, c2, s1, k1, k2] = rng.shuffle([...rng.pick(LETTER_SETS)]);
  const genders = new Map<string, G>();
  const c1g: G = rng.chance(0.5) ? "m" : "f";
  genders.set(gf!, "m"); genders.set(gm!, "f");
  genders.set(c1!, c1g); genders.set(s1!, c1g === "m" ? "f" : "m");
  genders.set(c2!, rng.chance(0.5) ? "m" : "f");
  genders.set(k1!, rng.chance(0.5) ? "m" : "f"); genders.set(k2!, rng.chance(0.5) ? "m" : "f");
  const links: Family["links"] = [
    { a: gf!, b: gm!, rel: "spouse" },
    { a: gf!, b: c1!, rel: "parent" }, { a: gm!, b: c1!, rel: "parent" },
    { a: gf!, b: c2!, rel: "parent" }, { a: gm!, b: c2!, rel: "parent" },
    { a: c1!, b: c2!, rel: "sibling" },
    { a: c1!, b: s1!, rel: "spouse" },
    { a: c1!, b: k1!, rel: "parent" }, { a: s1!, b: k1!, rel: "parent" },
    { a: c1!, b: k2!, rel: "parent" }, { a: s1!, b: k2!, rel: "parent" },
    { a: k1!, b: k2!, rel: "sibling" },
  ];
  return { genders, links };
}

function stated(link: Family["links"][number], rng: Rng): BloodFact {
  if (rng.chance(0.5)) return { kind: "rel", a: link.a, rel: link.rel, b: link.b };
  const flip: Rel = link.rel === "parent" ? "child" : link.rel;
  return { kind: "rel", a: link.b, rel: flip, b: link.a };
}

export interface BloodModel {
  readonly genders: Readonly<Record<string, G>>;
  readonly p: string;
  readonly q: string;
  readonly statements: readonly (readonly BFact[])[];
}

function build(rng: Rng, request: LaneRequest): DsCase | undefined {
  const count = request.statementCount;
  const fam = family(rng);
  const people = [...fam.genders.keys()];
  const allFacts = fam.links.map((link) => ({ kind: "rel", a: link.a, rel: link.rel, b: link.b }) as BloodFact);
  // Choose P and Q whose relation has a name in all three languages.
  const pairs = rng.shuffle(people.flatMap((a) => people.filter((b) => b !== a).map((b) => [a, b] as const)));
  let pq: readonly [string, string] | undefined;
  for (const [a, b] of pairs) {
    const solve = solveBlood(allFacts, fam.genders, a, b);
    if (solve.reduced && solve.reduced.moves.length === 2 ? true : rng.chance(0.25) && solve.reduced) { pq = [a, b]; break; }
  }
  if (!pq) return undefined;
  const [p, q] = pq;
  const pool = fam.links
    .filter((link) => !((link.a === p && link.b === q) || (link.a === q && link.b === p)))
    .map((link) => stated(link, rng));
  const full = solveBlood(allFacts, fam.genders, p, q);
  // Gender clues only about P or the middle person, where they matter.
  const genderPool: GenderFact[] = [p, full.reduced?.middle].filter((x): x is string => !!x)
    .map((x) => ({ kind: "gender", a: x, g: fam.genders.get(x)! }));
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const statements: BFact[][] = [];
    for (let s = 0; s < count; s += 1) {
      const facts: BFact[] = rng.shuffle(pool).slice(0, rng.chance(0.6) ? 2 : 1);
      if (rng.chance(0.2)) {
        // Skip a gender clue that the same statement already gives away ("D is the daughter of A, and D is a woman").
        const clue = rng.pick(genderPool);
        const shown = facts.some((fact) => fact.kind === "rel" && (fact.a === clue.a || (fact.rel === "spouse" && fact.b === clue.a)));
        if (!shown) facts.push(clue);
      }
      statements.push(facts);
    }
    const keys = statements.map((facts) => facts.map((f) => JSON.stringify(f)).sort().join("|"));
    if (new Set(keys).size !== count) continue;
    const factsOf = (mask: number) => statements.flatMap((facts, s) => (mask & (1 << s) ? facts : []));
    const findings: Record<number, SubsetFinding> = {};
    let dropped = false;
    for (const mask of maskList(count)) {
      const solve = solveBlood(factsOf(mask), fam.genders, p, q);
      if (solve.linked && (!solve.reduced || (needsMiddle(solve.reduced) && !solve.middleGender))) { dropped = true; break; }
      const answer = bloodAnswer(solve);
      findings[mask] = {
        sufficient: answer !== undefined,
        reason: tri(reasonFor(solve, fam.genders, p, q, "en"), reasonFor(solve, fam.genders, p, q, "hi"), reasonFor(solve, fam.genders, p, q, "pa")),
      };
    }
    if (dropped || !classFits(findings, count, request)) continue;
    const total = statements.reduce((sum, facts) => sum + facts.length, 0);
    const difficulty = total <= 2 ? "Easy" : total <= 4 ? "Medium" : "Hard";
    if (request.difficulty && request.difficulty !== difficulty) continue;
    const model: BloodModel = { genders: Object.fromEntries(fam.genders), p, q, statements };
    return {
      laneId: "DSF-QS-BLOOD-RELATIONS",
      familyId: `BLOOD-${solveBlood(allFacts, fam.genders, p, q).reduced!.moves}`,
      difficulty,
      question: tri(`How is ${p} related to ${q}?`, `${p}, ${q} से किस प्रकार संबंधित है?`, `${p}, ${q} ਨਾਲ ਕਿਵੇਂ ਸੰਬੰਧਿਤ ਹੈ?`),
      statements: statements.map((facts) => tri(
        sentence(facts.map((f) => factText(f, fam.genders, "en")), "en"),
        sentence(facts.map((f) => factText(f, fam.genders, "hi")), "hi"),
        sentence(facts.map((f) => factText(f, fam.genders, "pa")), "pa"),
      )),
      findings,
      model,
      signature: `BLOOD:${JSON.stringify(model)}`,
    };
  }
  return undefined;
}

export const BLOOD_LANE: DsxLane = {
  laneId: "DSF-QS-BLOOD-RELATIONS",
  label: "Blood relations",
  domainFamily: "REASONING",
  sourceChapter: "BLR-001",
  families: ["BLOOD-U", "BLOOD-D", "BLOOD-S", "BLOOD-M", "BLOOD-UU", "BLOOD-DD", "BLOOD-SD", "BLOOD-US", "BLOOD-DM", "BLOOD-MU"],
  supportsThree: true,
  generate: build,
};
