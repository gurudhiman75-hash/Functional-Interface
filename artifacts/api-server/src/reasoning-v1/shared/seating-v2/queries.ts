import { clueKey, clueTrue, relSeat, type Clue, type Dir, type EvalEnv } from "./clues";
import { L, Rng, cap, freeFacing, idxOf, lineOf, move, numWord, rightSign, stepsTo, type ItemId, type L3, type Lang } from "./model";
import type { Puzzle } from "./puzzle";
import { attrWho, clueSentence, facesSentence, facingWord, familyText, lineName, name, ord, relOption, relPhrase } from "./text";

// Questions asked on a solved seating arrangement. Each question has four
// (SSC) or five (banking) options and exactly one of them is right in the
// arrangement; the answer line says why in a sentence. A question never asks
// for a relation that a printed clue already states, and a person is never
// offered as an answer about themself.

export type QueryKind =
  | "WHO_REL"
  | "CHAIN"
  | "REL_OF"
  | "NEIGHBOURS"
  | "BETWEEN_COUNT"
  | "ENDS"
  | "MIDDLE"
  | "OPPOSITE"
  | "DIAGONAL"
  | "ODD_ONE"
  | "TRUE_STATEMENT"
  | "FALSE_STATEMENT"
  | "WHO_FACES"
  | "SAME_FACE"
  | "ATTR_OF"
  | "WHO_ATTR"
  | "ATTR_REL"
  | "WHO_REL_ATTR"
  | "COMBINATION"
  | "ROLE_Q"
  | "LINE_Q"
  | "POS_FROM_END"
  | "COUNT_SIDE"
  | "INTERCHANGE"
  | "ALPHA"
  | "VACANT_BETWEEN"
  | "GENDER_BETWEEN";

export interface Query {
  readonly kind: QueryKind;
  readonly stem: L3;
  readonly options: readonly L3[];
  readonly correctIndex: number;
  /** one or two sentences giving the reason for the answer */
  readonly answer: L3;
  /** persons and values the question is about, used to keep a caselet's questions apart */
  readonly about: readonly ItemId[];
}

const l3 = (f: (lang: Lang) => string): L3 => ({ en: f("en"), hi: f("hi"), pa: f("pa") });
const noEnd = (s: string) => s.replace(/[.।]$/, "");

const ORD_NOM: Record<Lang, readonly string[]> = {
  en: ["", "First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth", "Ninth", "Tenth", "Eleventh"],
  hi: ["", "पहला", "दूसरा", "तीसरा", "चौथा", "पाँचवाँ", "छठा", "सातवाँ", "आठवाँ", "नौवाँ", "दसवाँ", "ग्यारहवाँ"],
  pa: ["", "ਪਹਿਲਾ", "ਦੂਜਾ", "ਤੀਜਾ", "ਚੌਥਾ", "ਪੰਜਵਾਂ", "ਛੇਵਾਂ", "ਸੱਤਵਾਂ", "ਅੱਠਵਾਂ", "ਨੌਵਾਂ", "ਦਸਵਾਂ", "ਗਿਆਰ੍ਹਵਾਂ"],
};

export function countOption(n: number, lang: Lang): string {
  if (n === 0) return L(lang, "None", "कोई नहीं", "ਕੋਈ ਨਹੀਂ");
  const w = numWord(n, lang);
  return lang === "en" ? cap(w) : w;
}

function and2(a: string, b: string, lang: Lang): string {
  return `${a} ${L(lang, "and", "और", "ਅਤੇ")} ${b}`;
}

function listOf(items: readonly string[], lang: Lang): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ${L(lang, "and", "और", "ਅਤੇ")} ${items[items.length - 1]}`;
}

// ---------------------------------------------------------------------------

class View {
  readonly env: EvalEnv;
  readonly g;
  constructor(readonly puz: Puzzle) {
    this.env = puz.universe.env(puz.solution);
    this.g = puz.ctx.g;
  }
  seat(id: ItemId): number {
    return this.env.seat(id);
  }
  facing(p: ItemId): number {
    return this.env.facing(p);
  }
  personAt(s: number | null): ItemId | undefined {
    if (s === null) return undefined;
    return this.puz.persons.find((p) => this.seat(p) === s);
  }
  attrOf(p: ItemId, fam: number): ItemId | undefined {
    return this.puz.attrs[fam]?.find((a) => this.seat(a) === this.seat(p));
  }
  nm(id: ItemId, lang: Lang): string {
    return name(this.puz, id, lang);
  }
  /** seat distance used to pick look-alike distractors */
  dist(a: number, b: number): number {
    const g = this.g;
    if (lineOf(g, a) !== lineOf(g, b)) return g.lineLen + Math.abs(idxOf(g, a) - idxOf(g, b));
    const d = Math.abs(idxOf(g, a) - idxOf(g, b));
    return g.cyclic ? Math.min(d, g.lineLen - d) : d;
  }
  /** Relation of y as seen by x: "k-th to the dir of x" (shortest way round a table). */
  relOf(x: ItemId, y: ItemId): { k: number; dir: Dir } | null {
    const g = this.g;
    const a = this.seat(x);
    const b = this.seat(y);
    if (a === b || lineOf(g, a) !== lineOf(g, b)) return null;
    const sign = rightSign(g, this.facing(x));
    if (!g.cyclic) {
      const d = (idxOf(g, b) - idxOf(g, a)) * sign;
      return d > 0 ? { k: d, dir: "R" } : { k: -d, dir: "L" };
    }
    const r = stepsTo(g, a, b, sign);
    const l = g.lineLen - r;
    if (r === l) return null;
    return r < l ? { k: r, dir: "R" } : { k: l, dir: "L" };
  }
  /** A printed clue already ties x and y by position. */
  printedPair(x: ItemId, y: ItemId): boolean {
    for (const c of this.puz.clues) {
      const xs = "x" in c ? c.x : "a" in c ? c.a : undefined;
      const ys = "y" in c ? c.y : undefined;
      if (!xs || !ys) continue;
      if ((xs === x && ys === y) || (xs === y && ys === x)) {
        if (["REL", "NBR", "OPP", "BETWEEN", "BETWEEN_DIR", "AREL", "ANBR", "AOPP"].includes(c.t)) return true;
      }
    }
    return false;
  }
  printed(c: Clue): boolean {
    const k = clueKey(c);
    return this.puz.clues.some((p) => clueKey(p) === k);
  }
  personOptions(near: number, exclude: readonly ItemId[]): L3[] {
    return this.puz.persons
      .filter((p) => !exclude.includes(p))
      .sort((a, b) => this.dist(this.seat(a), near) - this.dist(this.seat(b), near))
      .map((p) => l3((lang) => this.nm(p, lang)));
  }
}

function withOptions(rng: Rng, correct: L3, wrong: readonly L3[], m: number): { options: L3[]; correctIndex: number } {
  const seen = new Set<string>([correct.en]);
  const pool: L3[] = [];
  for (const w of wrong) {
    if (seen.has(w.en)) continue;
    seen.add(w.en);
    pool.push(w);
  }
  // keep the closest look-alikes but do not always take them in the same order
  const pick = rng.shuffle(pool.slice(0, m + 1)).slice(0, m - 1);
  if (pick.length < m - 1) throw new Error("not enough distractors");
  const options = rng.shuffle([correct, ...pick]);
  return { options, correctIndex: options.findIndex((o) => o.en === correct.en) };
}

const NONE_OF_THESE: L3 = { en: "None of these", hi: "इनमें से कोई नहीं", pa: "ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ" };

/** Person options for a five-option paper when only three wrong persons exist: "None of these" closes the list (and is wrong). */
function noneOfTheseOptions(rng: Rng, correct: L3, wrong: readonly L3[], m: number): { options: L3[]; correctIndex: number } {
  if (wrong.length >= m - 1 || m < 5 || wrong.length < m - 2) return withOptions(rng, correct, wrong, m);
  const r = withOptions(rng, correct, wrong, m - 1);
  return { options: [...r.options, NONE_OF_THESE], correctIndex: r.correctIndex };
}

/** Options that are counts: keep them in increasing order, as printed papers do. */
function countOptions(rng: Rng, n: number, max: number, m: number): { options: L3[]; correctIndex: number } {
  const lo = Math.max(0, Math.min(n - rng.int(m), max - m + 1));
  const values = Array.from({ length: m }, (_, i) => lo + i).filter((v) => v <= Math.max(max, m - 1));
  if (!values.includes(n) || values.length < m) throw new Error("count options");
  const options = values.map((v) => l3((lang) => countOption(v, lang)));
  return { options, correctIndex: values.indexOf(n) };
}

type Builder = (v: View, rng: Rng, m: number) => Query | undefined;

const relClue = (x: ItemId, y: ItemId, k: number, dir: Dir): Clue => ({ t: "REL", x, y, k, dir });

// ---------------------------------------------------------------------------
// Builders

/** Who sits k-th to the left/right of X? */
const whoRel: Builder = (v, rng, m) => {
  const g = v.g;
  for (const x of rng.shuffle(v.puz.persons)) {
    for (const k of rng.shuffle([1, 2, 3, 2, 3])) {
      const dir: Dir = rng.chance(0.5) ? "L" : "R";
      if (g.cyclic && k * 2 >= g.lineLen) continue;
      const y = v.personAt(relSeat(g, v.seat(x), v.facing(x), k, dir));
      if (!y || v.printedPair(x, y)) continue;
      const correct = l3((lang) => v.nm(y, lang));
      const { options, correctIndex } = withOptions(rng, correct, v.personOptions(v.seat(y), [x, y]), m);
      return {
        kind: "WHO_REL",
        stem: l3((lang) => L(lang, `Who sits ${relPhrase(v.nm(x, "en"), k, dir, "en")}?`, `${relPhrase(v.nm(x, "hi"), k, dir, "hi")} कौन बैठे हैं?`, `${relPhrase(v.nm(x, "pa"), k, dir, "pa")} ਕੌਣ ਬੈਠੇ ਹਨ?`)),
        options,
        correctIndex,
        answer: l3((lang) => clueSentence(v.puz, relClue(y, x, k, dir), lang)),
        about: [x, y],
      };
    }
  }
  return undefined;
};

/** Who sits k2-th to the dir2 of the person who sits k1-th to the dir1 of X? */
const chain: Builder = (v, rng, m) => {
  const g = v.g;
  for (const x of rng.shuffle(v.puz.persons)) {
    const k1 = rng.pick([1, 2, 3]);
    const k2 = rng.pick([1, 2, 3]);
    const d1: Dir = rng.chance(0.5) ? "L" : "R";
    const d2: Dir = rng.chance(0.5) ? "L" : "R";
    if (g.cyclic && (k1 * 2 >= g.lineLen || k2 * 2 >= g.lineLen)) continue;
    const y = v.personAt(relSeat(g, v.seat(x), v.facing(x), k1, d1));
    if (!y) continue;
    const z = v.personAt(relSeat(g, v.seat(y), v.facing(y), k2, d2));
    if (!z || z === x || z === y) continue;
    const wrong = [y, ...v.puz.persons.filter((p) => p !== x && p !== y && p !== z).sort((a, b) => v.dist(v.seat(a), v.seat(z)) - v.dist(v.seat(b), v.seat(z)))].map((p) => l3((lang) => v.nm(p, lang)));
    const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(z, lang)), wrong, m);
    const inner = (lang: Lang) =>
      L(lang, `the person who sits ${relPhrase(v.nm(x, "en"), k1, d1, "en")}`, `${relPhrase(v.nm(x, "hi"), k1, d1, "hi")} बैठे व्यक्ति`, `${relPhrase(v.nm(x, "pa"), k1, d1, "pa")} ਬੈਠੇ ਵਿਅਕਤੀ`);
    return {
      kind: "CHAIN",
      stem: l3((lang) => L(lang, `Who sits ${relPhrase(inner("en"), k2, d2, "en")}?`, `${relPhrase(inner("hi"), k2, d2, "hi")} कौन बैठे हैं?`, `${relPhrase(inner("pa"), k2, d2, "pa")} ਕੌਣ ਬੈਠੇ ਹਨ?`)),
      options,
      correctIndex,
      answer: l3((lang) => `${clueSentence(v.puz, relClue(y, x, k1, d1), lang)} ${clueSentence(v.puz, relClue(z, y, k2, d2), lang)}`),
      about: [x, y, z],
    };
  }
  return undefined;
};

/** What is the position of X with respect to Y? */
const relOf: Builder = (v, rng, m) => {
  const g = v.g;
  for (const y of rng.shuffle(v.puz.persons)) {
    for (const x of rng.shuffle(v.puz.persons)) {
      if (x === y || v.printedPair(x, y)) continue;
      const r = v.relOf(y, x);
      if (!r || r.k < 2 && rng.chance(0.5)) continue;
      const maxK = g.cyclic ? Math.ceil(g.lineLen / 2) - 1 : g.lineLen - 1;
      const all: { k: number; dir: Dir }[] = [];
      for (let k = 1; k <= Math.min(maxK, 4); k += 1) for (const dir of ["L", "R"] as Dir[]) all.push({ k, dir });
      const wrong = all
        .filter((o) => !(o.k === r.k && o.dir === r.dir))
        .sort((a, b) => Math.abs(a.k - r.k) - Math.abs(b.k - r.k) + (a.dir === r.dir ? 0.5 : 0) - (b.dir === r.dir ? 0.5 : 0))
        .map((o) => l3((lang) => relOption(o.k, o.dir, lang)));
      const correct = l3((lang) => relOption(r.k, r.dir, lang));
      const { options, correctIndex } = withOptions(rng, correct, wrong, m);
      return {
        kind: "REL_OF",
        stem: l3((lang) => L(lang, `What is the position of ${v.nm(x, "en")} with respect to ${v.nm(y, "en")}?`, `${v.nm(y, "hi")} के संदर्भ में ${v.nm(x, "hi")} का स्थान क्या है?`, `${v.nm(y, "pa")} ਦੇ ਸੰਦਰਭ ਵਿੱਚ ${v.nm(x, "pa")} ਦਾ ਸਥਾਨ ਕੀ ਹੈ?`)),
        options,
        correctIndex,
        answer: l3((lang) => clueSentence(v.puz, relClue(x, y, r.k, r.dir), lang)),
        about: [x, y],
      };
    }
  }
  return undefined;
};

function neighboursOf(v: View, x: ItemId): ItemId[] | undefined {
  const s = v.seat(x);
  const a = v.personAt(move(v.g, s, -1));
  const b = v.personAt(move(v.g, s, 1));
  if (!a || !b) return undefined;
  return [a, b];
}

const pairText = (v: View, a: ItemId, b: ItemId) => l3((lang) => {
  const [p, q] = [a, b].sort((u, w) => v.nm(u, "en").localeCompare(v.nm(w, "en")));
  return and2(v.nm(p!, lang), v.nm(q!, lang), lang);
});

/** Who are the immediate neighbours of X? */
const neighbours: Builder = (v, rng, m) => {
  for (const x of rng.shuffle(v.puz.persons)) {
    const nb = neighboursOf(v, x);
    if (!nb) continue;
    if (v.printedPair(x, nb[0]!) && v.printedPair(x, nb[1]!)) continue;
    const correct = pairText(v, nb[0]!, nb[1]!);
    const wrong: L3[] = [];
    // one right neighbour with a wrong partner, and the neighbours of other persons
    const others = v.personOptions(v.seat(x), [x, ...nb]);
    const near = v.puz.persons.filter((p) => p !== x && !nb.includes(p)).sort((a, b) => v.dist(v.seat(a), v.seat(x)) - v.dist(v.seat(b), v.seat(x)));
    for (const p of near.slice(0, 3)) wrong.push(pairText(v, rng.pick(nb), p));
    for (const p of rng.shuffle(v.puz.persons)) {
      if (p === x) continue;
      const pn = neighboursOf(v, p);
      if (pn && !pn.includes(x)) wrong.push(pairText(v, pn[0]!, pn[1]!));
    }
    void others;
    const { options, correctIndex } = withOptions(rng, correct, wrong, m);
    return {
      kind: "NEIGHBOURS",
      stem: l3((lang) => L(lang, `Who are the immediate neighbours of ${v.nm(x, "en")}?`, `${v.nm(x, "hi")} के ठीक बगल में कौन-कौन बैठे हैं?`, `${v.nm(x, "pa")} ਦੇ ਬਿਲਕੁਲ ਨਾਲ ਕੌਣ-ਕੌਣ ਬੈਠੇ ਹਨ?`)),
      options,
      correctIndex,
      answer: l3((lang) =>
        L(lang, `${v.nm(x, "en")} sits between ${and2(v.nm(nb[0]!, "en"), v.nm(nb[1]!, "en"), "en")}.`, `${v.nm(x, "hi")}, ${and2(v.nm(nb[0]!, "hi"), v.nm(nb[1]!, "hi"), "hi")} के बीच बैठे हैं।`, `${v.nm(x, "pa")}, ${and2(v.nm(nb[0]!, "pa"), v.nm(nb[1]!, "pa"), "pa")} ਦੇ ਵਿਚਕਾਰ ਬੈਠੇ ਹਨ।`),
      ),
      about: [x, ...nb],
    };
  }
  return undefined;
};

/** How many persons sit between X and Y (counted from X's right or left round a table)? */
const betweenCount: Builder = (v, rng, m) => {
  const g = v.g;
  for (let tries = 0; tries < 30; tries += 1) {
    const [x, y] = rng.shuffle(v.puz.persons);
    if (!x || !y || v.printedPair(x, y)) continue;
    const a = v.seat(x);
    const b = v.seat(y);
    if (lineOf(g, a) !== lineOf(g, b)) continue;
    let seats: number[] = [];
    let dir: Dir | null = null;
    if (g.cyclic) {
      dir = rng.chance(0.5) ? "L" : "R";
      const sign = rightSign(g, v.facing(x)) * (dir === "R" ? 1 : -1);
      const steps = stepsTo(g, a, b, sign);
      for (let i = 1; i < steps; i += 1) seats.push(move(g, a, sign * i)!);
    } else {
      const lo = Math.min(idxOf(g, a), idxOf(g, b));
      const hi = Math.max(idxOf(g, a), idxOf(g, b));
      for (let i = lo + 1; i < hi; i += 1) seats.push(lineOf(g, a) * g.lineLen + i);
    }
    const mid = seats.map((s) => v.personAt(s)).filter((p): p is ItemId => !!p);
    if (mid.length === 0 && rng.chance(0.7)) continue;
    const { options, correctIndex } = countOptions(rng, mid.length, v.puz.persons.length - 2, m);
    const X = (lang: Lang) => v.nm(x, lang);
    const Y = (lang: Lang) => v.nm(y, lang);
    const stem = l3((lang) =>
      dir
        ? L(lang, `How many persons sit between ${X("en")} and ${Y("en")} when counted from the ${dir === "R" ? "right" : "left"} of ${X("en")}?`, `${X("hi")} के ${dir === "R" ? "दाईं" : "बाईं"} ओर से गिनने पर ${X("hi")} और ${Y("hi")} के बीच कितने व्यक्ति बैठे हैं?`, `${X("pa")} ਦੇ ${dir === "R" ? "ਸੱਜੇ" : "ਖੱਬੇ"} ਪਾਸਿਓਂ ਗਿਣਨ 'ਤੇ ${X("pa")} ਅਤੇ ${Y("pa")} ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੇ ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ?`)
        : L(lang, `How many persons sit between ${X("en")} and ${Y("en")}?`, `${X("hi")} और ${Y("hi")} के बीच कितने व्यक्ति बैठे हैं?`, `${X("pa")} ਅਤੇ ${Y("pa")} ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੇ ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ?`),
    );
    const answer = l3((lang) => {
      const names = mid.map((p) => v.nm(p, lang));
      if (names.length === 0) return L(lang, `No one sits between ${X("en")} and ${Y("en")}${dir ? " on that side" : ""}.`, `${X("hi")} और ${Y("hi")} के बीच${dir ? " उस ओर" : ""} कोई नहीं बैठा है।`, `${X("pa")} ਅਤੇ ${Y("pa")} ਦੇ ਵਿਚਕਾਰ${dir ? " ਉਸ ਪਾਸੇ" : ""} ਕੋਈ ਨਹੀਂ ਬੈਠਾ ਹੈ।`);
      return L(lang, `${listOf(names, "en")} ${names.length === 1 ? "sits" : "sit"} between them, so the answer is ${numWord(names.length, "en")}.`, `उनके बीच ${listOf(names, "hi")} बैठे हैं, इसलिए उत्तर ${numWord(names.length, "hi")} है।`, `ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ${listOf(names, "pa")} ਬੈਠੇ ਹਨ, ਇਸ ਲਈ ਉੱਤਰ ${numWord(names.length, "pa")} ਹੈ।`);
    });
    return { kind: "BETWEEN_COUNT", stem, options, correctIndex, answer, about: [x, y] };
  }
  return undefined;
};

/** Who sit at the two extreme ends of the row? (one row) */
const ends: Builder = (v, rng, m) => {
  const g = v.g;
  if (g.kind !== "ROW") return undefined;
  const a = v.personAt(0);
  const b = v.personAt(g.lineLen - 1);
  if (!a || !b) return undefined;
  if (v.puz.clues.filter((c) => (c.t === "END" || c.t === "FROM_END") && (c.x === a || c.x === b)).length >= 2) return undefined;
  const correct = pairText(v, a, b);
  const second = v.personAt(1);
  const pen = v.personAt(g.lineLen - 2);
  const wrong: L3[] = [];
  for (const p of [second, pen, v.personAt(2)]) if (p) wrong.push(pairText(v, a, p), pairText(v, b, p));
  if (second && pen && second !== pen) wrong.push(pairText(v, second, pen));
  const { options, correctIndex } = withOptions(rng, correct, rng.shuffle(wrong), m);
  return {
    kind: "ENDS",
    stem: l3((lang) => L(lang, "Who sit at the two extreme ends of the row?", "पंक्ति के दोनों छोरों पर कौन बैठे हैं?", "ਕਤਾਰ ਦੇ ਦੋਵਾਂ ਸਿਰਿਆਂ 'ਤੇ ਕੌਣ ਬੈਠੇ ਹਨ?")),
    options,
    correctIndex,
    answer: l3((lang) => L(lang, `${and2(v.nm(a, "en"), v.nm(b, "en"), "en")} sit at the two ends.`, `${and2(v.nm(a, "hi"), v.nm(b, "hi"), "hi")} दोनों छोरों पर बैठे हैं।`, `${and2(v.nm(a, "pa"), v.nm(b, "pa"), "pa")} ਦੋਵਾਂ ਸਿਰਿਆਂ 'ਤੇ ਬੈਠੇ ਹਨ।`)),
    about: [a, b],
  };
};

/** Who sits exactly in the middle of the row? */
const middle: Builder = (v, rng, m) => {
  const g = v.g;
  if (g.kind !== "ROW" || g.lineLen % 2 === 0) return undefined;
  const s = (g.lineLen - 1) / 2;
  const x = v.personAt(s);
  if (!x || v.puz.clues.some((c) => c.t === "MIDDLE")) return undefined;
  const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(x, lang)), v.personOptions(s, [x]), m);
  return {
    kind: "MIDDLE",
    stem: l3((lang) => L(lang, "Who sits exactly in the middle of the row?", "पंक्ति के ठीक बीच में कौन बैठे हैं?", "ਕਤਾਰ ਦੇ ਬਿਲਕੁਲ ਵਿਚਕਾਰ ਕੌਣ ਬੈਠੇ ਹਨ?")),
    options,
    correctIndex,
    answer: l3((lang) => clueSentence(v.puz, { t: "MIDDLE", x }, lang)),
    about: [x],
  };
};

const facesEachOther = (v: View) => v.puz.ctx.mode === "FACE_TO_FACE" || v.puz.ctx.mode === "RINGS";

/** Who sits opposite X / who faces X? */
const opposite: Builder = (v, rng, m) => {
  const g = v.g;
  for (const x of rng.shuffle(v.puz.persons)) {
    const y = v.personAt(g.oppositeOf[v.seat(x)] ?? -1);
    if (!y || v.printedPair(x, y)) continue;
    const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(y, lang)), v.personOptions(v.seat(y), [x, y]), m);
    const X = (lang: Lang) => v.nm(x, lang);
    return {
      kind: "OPPOSITE",
      stem: l3((lang) =>
        facesEachOther(v)
          ? L(lang, `Who faces ${X("en")}?`, `किसका मुख ${X("hi")} की ओर है?`, `ਕਿਸਦਾ ਮੂੰਹ ${X("pa")} ਵੱਲ ਹੈ?`)
          : L(lang, `Who sits opposite ${X("en")}?`, `${X("hi")} के ठीक सामने कौन बैठे हैं?`, `${X("pa")} ਦੇ ਬਿਲਕੁਲ ਸਾਹਮਣੇ ਕੌਣ ਬੈਠੇ ਹਨ?`),
      ),
      options,
      correctIndex,
      answer: l3((lang) => clueSentence(v.puz, { t: "OPP", x: y, y: x }, lang)),
      about: [x, y],
    };
  }
  return undefined;
};

/** Parallel rows: who sits diagonally opposite X (the far end of the other row)? */
const diagonal: Builder = (v, rng, m) => {
  const g = v.g;
  if (g.kind !== "PARALLEL") return undefined;
  for (const x of rng.shuffle(v.puz.persons)) {
    const s = v.seat(x);
    const i = idxOf(g, s);
    if (i !== 0 && i !== g.lineLen - 1) continue;
    const other = (1 - lineOf(g, s)) * g.lineLen + (g.lineLen - 1 - i);
    const y = v.personAt(other);
    if (!y) continue;
    const opp = v.personAt(g.oppositeOf[s]!);
    const wrong = [opp, ...v.puz.persons.filter((p) => p !== x && p !== y && p !== opp)]
      .filter((p): p is ItemId => !!p)
      .sort((a, b) => (a === opp ? -1 : b === opp ? 1 : v.dist(v.seat(a), other) - v.dist(v.seat(b), other)))
      .map((p) => l3((lang) => v.nm(p, lang)));
    const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(y, lang)), wrong, m);
    const X = (lang: Lang) => v.nm(x, lang);
    return {
      kind: "DIAGONAL",
      stem: l3((lang) => L(lang, `Who sits diagonally opposite ${X("en")}?`, `${X("hi")} के विकर्णतः सामने (दूसरी पंक्ति के दूसरे छोर पर) कौन बैठे हैं?`, `${X("pa")} ਦੇ ਤਿਰਛੇ ਸਾਹਮਣੇ (ਦੂਜੀ ਕਤਾਰ ਦੇ ਦੂਜੇ ਸਿਰੇ 'ਤੇ) ਕੌਣ ਬੈਠੇ ਹਨ?`)),
      options,
      correctIndex,
      answer: l3((lang) =>
        L(
          lang,
          `${X("en")} sits at one end of ${lineName(v.puz, lineOf(g, s), "en")}; the person at the other end of ${lineName(v.puz, 1 - lineOf(g, s), "en")} is ${v.nm(y, "en")}.`,
          `${X("hi")} ${lineName(v.puz, lineOf(g, s), "hi")} के एक छोर पर हैं; ${lineName(v.puz, 1 - lineOf(g, s), "hi")} के दूसरे छोर पर ${v.nm(y, "hi")} बैठे हैं।`,
          `${X("pa")} ${lineName(v.puz, lineOf(g, s), "pa")} ਦੇ ਇੱਕ ਸਿਰੇ 'ਤੇ ਹਨ; ${lineName(v.puz, 1 - lineOf(g, s), "pa")} ਦੇ ਦੂਜੇ ਸਿਰੇ 'ਤੇ ${v.nm(y, "pa")} ਬੈਠੇ ਹਨ।`,
        ),
      ),
      about: [x, y],
    };
  }
  return undefined;
};

/** Four of five pairs follow one pattern ("the second sits k-th to the dir of the first"). */
const oddOne: Builder = (v, rng, m) => {
  const g = v.g;
  const ps = v.puz.persons;
  for (const k of rng.shuffle([2, 3, 1])) {
    const dir: Dir = rng.chance(0.5) ? "L" : "R";
    if (g.cyclic && k * 2 >= g.lineLen) continue;
    const good: [ItemId, ItemId][] = [];
    for (const a of ps) {
      const b = v.personAt(relSeat(g, v.seat(a), v.facing(a), k, dir));
      if (b) good.push([a, b]);
    }
    if (good.length < m - 1) continue;
    const bad: [ItemId, ItemId][] = [];
    for (const a of ps)
      for (const d of [k - 1, k + 1]) {
        if (d < 1) continue;
        const b = v.personAt(relSeat(g, v.seat(a), v.facing(a), d, dir));
        if (b && !(g.cyclic && v.personAt(relSeat(g, v.seat(a), v.facing(a), k, dir === "L" ? "R" : "L")) === b)) bad.push([a, b]);
      }
    if (bad.length === 0) continue;
    const odd = rng.pick(bad);
    const key = (p: [ItemId, ItemId]) => [p[0], p[1]].sort().join("|");
    const seen = new Set([key(odd)]);
    const alike: [ItemId, ItemId][] = [];
    for (const p of rng.shuffle(good)) {
      if (alike.length === m - 1) break;
      if (seen.has(key(p))) continue;
      seen.add(key(p));
      alike.push(p);
    }
    if (alike.length < m - 1) continue;
    const fmt = (p: [ItemId, ItemId]) => l3((lang) => `${v.nm(p[0], lang)} – ${v.nm(p[1], lang)}`);
    const correct = fmt(odd);
    const options = rng.shuffle([correct, ...alike.map(fmt)]);
    if (new Set(options.map((o) => o.en)).size !== m) continue;
    const word = (lang: Lang) => numWord(m, lang);
    const less = (lang: Lang) => numWord(m - 1, lang);
    return {
      kind: "ODD_ONE",
      stem: l3((lang) =>
        L(
          lang,
          `${cap(less("en"))} of the following ${word("en")} are alike in a certain way based on their seating positions and so form a group. Which one does not belong to that group?`,
          `निम्नलिखित ${word("hi")} में से ${less("hi")} अपनी बैठने की स्थिति के आधार पर किसी प्रकार एक समान हैं और एक समूह बनाते हैं। कौन-सा उस समूह से संबंधित नहीं है?`,
          `ਹੇਠ ਲਿਖੇ ${word("pa")} ਵਿੱਚੋਂ ${less("pa")} ਆਪਣੀ ਬੈਠਣ ਦੀ ਸਥਿਤੀ ਦੇ ਆਧਾਰ 'ਤੇ ਕਿਸੇ ਤਰ੍ਹਾਂ ਇੱਕੋ ਜਿਹੇ ਹਨ ਅਤੇ ਇੱਕ ਸਮੂਹ ਬਣਾਉਂਦੇ ਹਨ। ਕਿਹੜਾ ਉਸ ਸਮੂਹ ਨਾਲ ਸੰਬੰਧਿਤ ਨਹੀਂ ਹੈ?`,
        ),
      ),
      options,
      correctIndex: options.findIndex((o) => o.en === correct.en),
      answer: l3((lang) =>
        L(
          lang,
          `In each of the other pairs, the second person sits ${relPhrase("the first", k, dir, "en")}. ${noEnd(clueSentence(v.puz, relClue(odd[1], odd[0], v.relOf(odd[0], odd[1])?.k ?? k, v.relOf(odd[0], odd[1])?.dir ?? dir), "en"))}, so it does not fit.`,
          `बाकी हर जोड़ी में दूसरा व्यक्ति, ${relPhrase("पहले व्यक्ति", k, dir, "hi")} बैठा है। ${noEnd(clueSentence(v.puz, relClue(odd[1], odd[0], v.relOf(odd[0], odd[1])?.k ?? k, v.relOf(odd[0], odd[1])?.dir ?? dir), "hi"))}, इसलिए यह जोड़ी मेल नहीं खाती।`,
          `ਬਾਕੀ ਹਰ ਜੋੜੀ ਵਿੱਚ ਦੂਜਾ ਵਿਅਕਤੀ, ${relPhrase("ਪਹਿਲੇ ਵਿਅਕਤੀ", k, dir, "pa")} ਬੈਠਾ ਹੈ। ${noEnd(clueSentence(v.puz, relClue(odd[1], odd[0], v.relOf(odd[0], odd[1])?.k ?? k, v.relOf(odd[0], odd[1])?.dir ?? dir), "pa"))}, ਇਸ ਲਈ ਇਹ ਜੋੜੀ ਮੇਲ ਨਹੀਂ ਖਾਂਦੀ।`,
        ),
      ),
      about: [...odd],
    };
  }
  return undefined;
};

/** Statements for true/false questions. */
function statementPool(v: View, rng: Rng): Clue[] {
  const g = v.g;
  const ps = v.puz.persons;
  const out: Clue[] = [];
  for (const x of ps)
    for (const y of ps) {
      if (x === y) continue;
      for (const k of [1, 2, 3]) for (const dir of ["L", "R"] as Dir[]) if (!(g.cyclic && k * 2 >= g.lineLen)) out.push({ t: "REL", x, y, k, dir });
      if (x < y) {
        out.push({ t: "NBR", x, y });
        if (g.oppositeOf.some((o) => o >= 0)) out.push({ t: "OPP", x, y });
      }
    }
  if (g.kind === "ROW" || g.kind === "PARALLEL") for (const x of ps) out.push({ t: "END", x });
  if (freeFacing(v.puz.ctx.mode)) for (const x of ps) out.push({ t: "FACE", x, f: 0 }, { t: "FACE", x, f: 1 });
  if (g.roles && (g.kind === "SQUARE8" || g.kind === "SQUARE12")) for (const x of ps) out.push({ t: "ROLE", x, role: "CORNER", neg: false });
  v.puz.attrs.forEach((fam) => {
    for (const x of ps) for (const a of fam) out.push({ t: "ATTR", x, a, neg: false });
  });
  return rng.shuffle(out);
}

function statementOk(v: View, c: Clue): boolean {
  if (v.printed(c)) return false;
  if ("y" in c && "x" in c && v.printedPair(c.x, c.y)) return false;
  return true;
}

function statementQuery(v: View, rng: Rng, m: number, wantTrue: boolean): Query | undefined {
  const pool = statementPool(v, rng);
  const truth = (c: Clue) => clueTrue(v.env, c);
  const right = pool.filter((c) => truth(c) === wantTrue && statementOk(v, c));
  // wrong statements are near misses: same kind of statement, other truth value
  const wrongAll = pool.filter((c) => truth(c) !== wantTrue);
  if (right.length === 0) return undefined;
  const pick = right[0]!;
  const varied: Clue[] = [];
  const types = new Set<string>([pick.t]);
  for (const c of wrongAll) {
    if (varied.length >= m - 1) break;
    if (varied.length < 2 && c.t !== pick.t && types.has(c.t)) continue;
    if (varied.some((w) => w.t === c.t) && types.size < 3 && wrongAll.some((d) => !types.has(d.t))) continue;
    if ("x" in c && "x" in pick && varied.some((w) => "x" in w && w.x === c.x)) continue;
    varied.push(c);
    types.add(c.t);
  }
  for (const c of wrongAll) {
    if (varied.length >= m - 1) break;
    if (!varied.includes(c)) varied.push(c);
  }
  if (varied.length < m - 1) return undefined;
  const fmt = (c: Clue) => l3((lang) => noEnd(clueSentence(v.puz, c, lang)));
  const correct = fmt(pick);
  const options = rng.shuffle([correct, ...varied.map(fmt)]);
  if (new Set(options.map((o) => o.en)).size !== m) return undefined;
  const ids = ("x" in pick ? [pick.x] : []).concat("y" in pick ? [pick.y] : []);
  return {
    kind: wantTrue ? "TRUE_STATEMENT" : "FALSE_STATEMENT",
    stem: l3((lang) =>
      wantTrue
        ? L(lang, "Which of the following statements is true according to the given arrangement?", "दी गई व्यवस्था के अनुसार निम्नलिखित में से कौन-सा कथन सत्य है?", "ਦਿੱਤੀ ਗਈ ਤਰਤੀਬ ਅਨੁਸਾਰ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਸੱਚ ਹੈ?")
        : L(lang, "Which of the following statements is NOT true according to the given arrangement?", "दी गई व्यवस्था के अनुसार निम्नलिखित में से कौन-सा कथन सत्य नहीं है?", "ਦਿੱਤੀ ਗਈ ਤਰਤੀਬ ਅਨੁਸਾਰ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਸੱਚ ਨਹੀਂ ਹੈ?"),
    ),
    options,
    correctIndex: options.findIndex((o) => o.en === correct.en),
    answer: l3((lang) =>
      wantTrue
        ? L(lang, `Only "${correct.en}" holds in the final arrangement; none of the other statements does.`, `अंतिम व्यवस्था में केवल "${correct.hi}" सही है; बाकी कोई भी कथन व्यवस्था से मेल नहीं खाता।`, `ਅੰਤਿਮ ਤਰਤੀਬ ਵਿੱਚ ਸਿਰਫ਼ "${correct.pa}" ਸਹੀ ਹੈ; ਬਾਕੀ ਕੋਈ ਵੀ ਕਥਨ ਤਰਤੀਬ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ।`)
        : L(lang, `"${correct.en}" does not hold in the final arrangement; the other statements are all true.`, `"${correct.hi}" अंतिम व्यवस्था में सही नहीं है; बाकी सभी कथन सत्य हैं।`, `"${correct.pa}" ਅੰਤਿਮ ਤਰਤੀਬ ਵਿੱਚ ਸਹੀ ਨਹੀਂ ਹੈ; ਬਾਕੀ ਸਾਰੇ ਕਥਨ ਸੱਚ ਹਨ।`),
    ),
    about: ids.filter((id) => id[0] === "P"),
  };
}

const trueStatement: Builder = (v, rng, m) => statementQuery(v, rng, m, true);
const falseStatement: Builder = (v, rng, m) => statementQuery(v, rng, m, false);

/** Which of the following persons faces north (the centre)? */
const whoFaces: Builder = (v, rng, m) => {
  if (!freeFacing(v.puz.ctx.mode)) return undefined;
  for (const f of rng.shuffle([0, 1])) {
    const yes = v.puz.persons.filter((p) => v.facing(p) === f && !v.puz.clues.some((c) => c.t === "FACE" && c.x === p));
    const no = v.puz.persons.filter((p) => v.facing(p) !== f);
    if (yes.length === 0 || no.length < (m >= 5 ? m - 2 : m - 1)) continue;
    const x = rng.pick(yes);
    const { options, correctIndex } = noneOfTheseOptions(rng, l3((lang) => v.nm(x, lang)), rng.shuffle(no).map((p) => l3((lang) => v.nm(p, lang))), m);
    const w = (lang: Lang) => facingWord(v.puz, f, lang);
    return {
      kind: "WHO_FACES",
      stem: l3((lang) => L(lang, `Which of the following persons faces ${w("en")}?`, `निम्नलिखित में से किस व्यक्ति का मुख ${w("hi")} की ओर है?`, `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਵਿਅਕਤੀ ਦਾ ਮੂੰਹ ${w("pa")} ਵੱਲ ਹੈ?`)),
      options,
      correctIndex,
      answer: l3((lang) => facesSentence(v.puz, v.nm(x, lang), f, lang)),
      about: [x],
    };
  }
  return undefined;
};

/** Who faces the same direction as X? */
const sameFace: Builder = (v, rng, m) => {
  if (!freeFacing(v.puz.ctx.mode)) return undefined;
  for (const x of rng.shuffle(v.puz.persons)) {
    const f = v.facing(x);
    const yes = v.puz.persons.filter((p) => p !== x && v.facing(p) === f);
    const no = v.puz.persons.filter((p) => v.facing(p) !== f);
    if (yes.length === 0 || no.length < (m >= 5 ? m - 2 : m - 1)) continue;
    const y = rng.pick(yes);
    const { options, correctIndex } = noneOfTheseOptions(rng, l3((lang) => v.nm(y, lang)), rng.shuffle(no).map((p) => l3((lang) => v.nm(p, lang))), m);
    const w = (lang: Lang) => facingWord(v.puz, f, lang);
    return {
      kind: "SAME_FACE",
      stem: l3((lang) => L(lang, `Which of the following persons faces the same direction as ${v.nm(x, "en")}?`, `निम्नलिखित में से किस व्यक्ति का मुख उसी दिशा में है जिस दिशा में ${v.nm(x, "hi")} का है?`, `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਸ ਵਿਅਕਤੀ ਦਾ ਮੂੰਹ ਉਸੇ ਦਿਸ਼ਾ ਵੱਲ ਹੈ ਜਿਸ ਵੱਲ ${v.nm(x, "pa")} ਦਾ ਹੈ?`)),
      options,
      correctIndex,
      answer: l3((lang) => L(lang, `${v.nm(x, "en")} and ${v.nm(y, "en")} both face ${w("en")}; each of the others offered faces the other way.`, `${v.nm(x, "hi")} और ${v.nm(y, "hi")} दोनों का मुख ${w("hi")} की ओर है; बाकी विकल्पों के व्यक्तियों का मुख दूसरी ओर है।`, `${v.nm(x, "pa")} ਅਤੇ ${v.nm(y, "pa")} ਦੋਵਾਂ ਦਾ ਮੂੰਹ ${w("pa")} ਵੱਲ ਹੈ; ਬਾਕੀ ਵਿਕਲਪਾਂ ਦੇ ਵਿਅਕਤੀਆਂ ਦਾ ਮੂੰਹ ਦੂਜੇ ਪਾਸੇ ਹੈ।`)),
      about: [x, y],
    };
  }
  return undefined;
};

function attrSentence(v: View, x: ItemId, a: ItemId, lang: Lang): string {
  return familyText(v.puz.family.get(a)!).has(v.nm(x, lang), v.nm(a, lang), lang, false);
}

const attrOfQ: Builder = (v, rng, m) => {
  if (v.puz.attrs.length === 0) return undefined;
  for (const x of rng.shuffle(v.puz.persons)) {
    const fam = rng.int(v.puz.attrs.length);
    const a = v.attrOf(x, fam);
    if (!a || v.puz.clues.some((c) => c.t === "ATTR" && !c.neg && c.x === x && c.a === a)) continue;
    const ft = familyText(v.puz.family.get(a)!);
    const wrong = v.puz.attrs[fam]!.filter((b) => b !== a).sort((p, q) => v.dist(v.seat(p), v.seat(x)) - v.dist(v.seat(q), v.seat(x))).map((b) => l3((lang) => v.nm(b, lang)));
    const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(a, lang)), wrong, m);
    return { kind: "ATTR_OF", stem: l3((lang) => ft.askOf(v.nm(x, lang), lang)), options, correctIndex, answer: l3((lang) => attrSentence(v, x, a, lang)), about: [x, a] };
  }
  return undefined;
};

const whoAttr: Builder = (v, rng, m) => {
  if (v.puz.attrs.length === 0) return undefined;
  for (const x of rng.shuffle(v.puz.persons)) {
    const fam = rng.int(v.puz.attrs.length);
    const a = v.attrOf(x, fam);
    if (!a || v.puz.clues.some((c) => c.t === "ATTR" && !c.neg && c.x === x && c.a === a)) continue;
    const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(x, lang)), v.personOptions(v.seat(x), [x]), m);
    return {
      kind: "WHO_ATTR",
      stem: l3((lang) => L(lang, `Who is ${attrWho(v.puz, a, "en")}?`, `${attrWho(v.puz, a, "hi")} कौन हैं?`, `${attrWho(v.puz, a, "pa")} ਕੌਣ ਹਨ?`)),
      options,
      correctIndex,
      answer: l3((lang) => attrSentence(v, x, a, lang)),
      about: [x, a],
    };
  }
  return undefined;
};

/** Which colour does the person sitting k-th to the dir of X like? */
const attrRel: Builder = (v, rng, m) => {
  const g = v.g;
  if (v.puz.attrs.length === 0) return undefined;
  for (const x of rng.shuffle(v.puz.persons)) {
    const k = rng.pick([1, 2, 2, 3]);
    const dir: Dir = rng.chance(0.5) ? "L" : "R";
    if (g.cyclic && k * 2 >= g.lineLen) continue;
    const y = v.personAt(relSeat(g, v.seat(x), v.facing(x), k, dir));
    if (!y || v.printedPair(x, y)) continue;
    const fam = rng.int(v.puz.attrs.length);
    const a = v.attrOf(y, fam);
    if (!a) continue;
    const ft = familyText(v.puz.family.get(a)!);
    const wrong = v.puz.attrs[fam]!.filter((b) => b !== a).sort((p, q) => v.dist(v.seat(p), v.seat(y)) - v.dist(v.seat(q), v.seat(y))).map((b) => l3((lang) => v.nm(b, lang)));
    const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(a, lang)), wrong, m);
    const subj = (lang: Lang) =>
      L(lang, `the person who sits ${relPhrase(v.nm(x, "en"), k, dir, "en")}`, `${relPhrase(v.nm(x, "hi"), k, dir, "hi")} बैठे व्यक्ति`, `${relPhrase(v.nm(x, "pa"), k, dir, "pa")} ਬੈਠੇ ਵਿਅਕਤੀ`);
    return {
      kind: "ATTR_REL",
      stem: l3((lang) => ft.askOf(subj(lang), lang)),
      options,
      correctIndex,
      answer: l3((lang) => `${clueSentence(v.puz, relClue(y, x, k, dir), lang)} ${attrSentence(v, y, a, lang)}`),
      about: [x, y, a],
    };
  }
  return undefined;
};

/** Who sits k-th to the dir of the one who likes Red? */
const whoRelAttr: Builder = (v, rng, m) => {
  const g = v.g;
  if (v.puz.attrs.length === 0) return undefined;
  for (const x of rng.shuffle(v.puz.persons)) {
    const a = v.attrOf(x, rng.int(v.puz.attrs.length));
    if (!a) continue;
    const k = rng.pick([1, 2, 2, 3]);
    const dir: Dir = rng.chance(0.5) ? "L" : "R";
    if (g.cyclic && k * 2 >= g.lineLen) continue;
    const y = v.personAt(relSeat(g, v.seat(x), v.facing(x), k, dir));
    if (!y || v.printedPair(x, y)) continue;
    if (v.puz.clues.some((c) => c.t === "AREL" && c.a === a)) continue;
    const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(y, lang)), v.personOptions(v.seat(y), [x, y]), m);
    return {
      kind: "WHO_REL_ATTR",
      stem: l3((lang) => L(lang, `Who sits ${relPhrase(attrWho(v.puz, a, "en"), k, dir, "en")}?`, `${relPhrase(attrWho(v.puz, a, "hi"), k, dir, "hi")} कौन बैठे हैं?`, `${relPhrase(attrWho(v.puz, a, "pa"), k, dir, "pa")} ਕੌਣ ਬੈਠੇ ਹਨ?`)),
      options,
      correctIndex,
      answer: l3((lang) => `${attrSentence(v, x, a, lang)} ${clueSentence(v.puz, relClue(y, x, k, dir), lang)}`),
      about: [x, y, a],
    };
  }
  return undefined;
};

/** Which of the following combinations is correct? (person – value) */
const combination: Builder = (v, rng, m) => {
  if (v.puz.attrs.length === 0) return undefined;
  const fam = rng.int(v.puz.attrs.length);
  const ps = rng.shuffle(v.puz.persons);
  const right = ps.find((x) => {
    const a = v.attrOf(x, fam);
    return a && !v.puz.clues.some((c) => c.t === "ATTR" && !c.neg && c.x === x && c.a === a);
  });
  if (!right) return undefined;
  const a = v.attrOf(right, fam)!;
  const fmt = (x: ItemId, b: ItemId) => l3((lang) => `${v.nm(x, lang)} – ${v.nm(b, lang)}`);
  const wrong: L3[] = [];
  for (const x of ps) {
    if (x === right) continue;
    const own = v.attrOf(x, fam);
    const near = v.puz.attrs[fam]!.filter((b) => b !== own).sort((p, q) => v.dist(v.seat(p), v.seat(x)) - v.dist(v.seat(q), v.seat(x)));
    if (near[0]) wrong.push(fmt(x, near[0]));
  }
  const { options, correctIndex } = withOptions(rng, fmt(right, a), wrong, m);
  return {
    kind: "COMBINATION",
    stem: l3((lang) => L(lang, `Which of the following combinations of person and ${familyText(v.puz.family.get(a)!).noun("en")} is correct?`, `व्यक्ति और ${familyText(v.puz.family.get(a)!).noun("hi")} का निम्नलिखित में से कौन-सा संयोजन सही है?`, `ਵਿਅਕਤੀ ਅਤੇ ${familyText(v.puz.family.get(a)!).noun("pa")} ਦਾ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸੰਯੋਜਨ ਸਹੀ ਹੈ?`)),
    options,
    correctIndex,
    answer: l3((lang) => attrSentence(v, right, a, lang)),
    about: [right, a],
  };
};

/** Square and rectangular tables: who sits at a corner / on a shorter side? */
const roleQ: Builder = (v, rng, m) => {
  const g = v.g;
  if (!g.roles || g.kind === "SQUARE_SIDES") return undefined;
  const rect = g.kind === "RECT6" || g.kind === "RECT8";
  const target = rect ? "SHORT" : rng.chance(0.6) ? "CORNER" : "MIDDLE";
  const yes = v.puz.persons.filter((p) => g.roles![v.seat(p)] === target && !v.puz.clues.some((c) => c.t === "ROLE" && c.x === p));
  const no = v.puz.persons.filter((p) => g.roles![v.seat(p)] !== target);
  if (yes.length === 0 || no.length < m - 1) return undefined;
  const x = rng.pick(yes);
  const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(x, lang)), rng.shuffle(no).map((p) => l3((lang) => v.nm(p, lang))), m);
  const place = (lang: Lang) =>
    target === "CORNER" ? L(lang, "at a corner", "किसी कोने पर", "ਕਿਸੇ ਕੋਨੇ 'ਤੇ") : target === "MIDDLE" ? L(lang, "at the middle of a side", "किसी भुजा के बीच में", "ਕਿਸੇ ਪਾਸੇ ਦੇ ਵਿਚਕਾਰ") : L(lang, "on a shorter side of the table", "मेज़ की किसी छोटी भुजा पर", "ਮੇਜ਼ ਦੇ ਕਿਸੇ ਛੋਟੇ ਪਾਸੇ 'ਤੇ");
  return {
    kind: "ROLE_Q",
    stem: l3((lang) => L(lang, `Which of the following persons sits ${place("en")}?`, `निम्नलिखित में से कौन ${place("hi")} बैठे हैं?`, `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕੌਣ ${place("pa")} ਬੈਠੇ ਹਨ?`)),
    options,
    correctIndex,
    answer: l3((lang) => L(lang, `In the final arrangement only ${v.nm(x, "en")} among these sits ${place("en")}.`, `अंतिम व्यवस्था में इनमें से केवल ${v.nm(x, "hi")} ${place("hi")} बैठे हैं।`, `ਅੰਤਿਮ ਤਰਤੀਬ ਵਿੱਚ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਸਿਰਫ਼ ${v.nm(x, "pa")} ${place("pa")} ਬੈਠੇ ਹਨ।`)),
    about: [x],
  };
};

/** Two rows or two circles: who sits in row 1 / the inner circle? */
const lineQ: Builder = (v, rng, m) => {
  const g = v.g;
  if (g.lines !== 2) return undefined;
  const line = rng.int(2);
  const yes = v.puz.persons.filter((p) => lineOf(g, v.seat(p)) === line && !v.puz.clues.some((c) => c.t === "LINE" && c.x === p));
  const no = v.puz.persons.filter((p) => lineOf(g, v.seat(p)) !== line);
  if (yes.length === 0 || no.length < m - 1) return undefined;
  const x = rng.pick(yes);
  const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(x, lang)), rng.shuffle(no).map((p) => l3((lang) => v.nm(p, lang))), m);
  const ln = (lang: Lang) => lineName(v.puz, line, lang);
  return {
    kind: "LINE_Q",
    stem: l3((lang) => L(lang, `Which of the following persons sits in ${ln("en")}?`, `निम्नलिखित में से कौन ${ln("hi")} में बैठे हैं?`, `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕੌਣ ${ln("pa")} ਵਿੱਚ ਬੈਠੇ ਹਨ?`)),
    options,
    correctIndex,
    answer: l3((lang) => clueSentence(v.puz, { t: "LINE", x, line }, lang)),
    about: [x],
  };
};

/** One row where everyone faces the same way: X's position from the left or right end. */
const posFromEnd: Builder = (v, rng, m) => {
  const g = v.g;
  const mode = v.puz.ctx.mode;
  if (g.kind !== "ROW" || (mode !== "NORTH" && mode !== "SOUTH") || v.puz.vacant.length) return undefined;
  for (const x of rng.shuffle(v.puz.persons)) {
    const side: Dir = rng.chance(0.5) ? "L" : "R";
    const i = idxOf(g, v.seat(x));
    // a person's left end is the west end when they face north
    const fromWest = (side === "L") === (mode === "NORTH");
    const k = fromWest ? i + 1 : g.lineLen - i;
    if (k === 1 || k > 9 || v.puz.clues.some((c) => (c.t === "FROM_END" || c.t === "END") && c.x === x)) continue;
    const values = Array.from({ length: g.lineLen }, (_, j) => j + 1).filter((j) => j !== k).sort((a, b) => Math.abs(a - k) - Math.abs(b - k));
    const { options, correctIndex } = withOptions(rng, l3((lang) => ORD_NOM[lang][k]!), values.map((j) => l3((lang) => ORD_NOM[lang][j]!)), m);
    const sd = (lang: Lang) => (side === "L" ? L(lang, "left", "बाएँ", "ਖੱਬੇ") : L(lang, "right", "दाएँ", "ਸੱਜੇ"));
    return {
      kind: "POS_FROM_END",
      stem: l3((lang) => L(lang, `What is the position of ${v.nm(x, "en")} from the ${sd("en")} end of the row?`, `पंक्ति के ${sd("hi")} छोर से ${v.nm(x, "hi")} का स्थान कौन-सा है?`, `ਕਤਾਰ ਦੇ ${sd("pa")} ਸਿਰੇ ਤੋਂ ${v.nm(x, "pa")} ਦਾ ਸਥਾਨ ਕਿਹੜਾ ਹੈ?`)),
      options,
      correctIndex,
      answer: l3((lang) =>
        L(
          lang,
          `Everyone faces ${facingWord(v.puz, mode === "NORTH" ? 0 : 1, "en")}, so their ${sd("en")} end of the row is the ${fromWest ? "west" : "east"} end. Counting from there, ${v.nm(x, "en")} is ${ord(k, "en")}.`,
          `सभी का मुख ${facingWord(v.puz, mode === "NORTH" ? 0 : 1, "hi")} की ओर है, इसलिए पंक्ति का ${side === "L" ? "बायाँ" : "दायाँ"} छोर ${fromWest ? "पश्चिमी" : "पूर्वी"} छोर है। वहाँ से गिनने पर ${v.nm(x, "hi")} ${ord(k, "hi")} स्थान पर हैं।`,
          `ਸਾਰਿਆਂ ਦਾ ਮੂੰਹ ${facingWord(v.puz, mode === "NORTH" ? 0 : 1, "pa")} ਵੱਲ ਹੈ, ਇਸ ਲਈ ਕਤਾਰ ਦਾ ${side === "L" ? "ਖੱਬਾ" : "ਸੱਜਾ"} ਸਿਰਾ ${fromWest ? "ਪੱਛਮੀ" : "ਪੂਰਬੀ"} ਸਿਰਾ ਹੈ। ਉੱਥੋਂ ਗਿਣਨ 'ਤੇ ${v.nm(x, "pa")} ${ord(k, "pa")} ਸਥਾਨ 'ਤੇ ਹਨ।`,
        ),
      ),
      about: [x],
    };
  }
  return undefined;
};

/** One row: how many persons sit to the right (left) of X? */
const countSide: Builder = (v, rng, m) => {
  const g = v.g;
  if (g.kind !== "ROW") return undefined;
  for (const x of rng.shuffle(v.puz.persons)) {
    const dir: Dir = rng.chance(0.5) ? "L" : "R";
    const sign = rightSign(g, v.facing(x)) * (dir === "R" ? 1 : -1);
    const on: ItemId[] = [];
    for (let s = move(g, v.seat(x), sign); s !== null; s = move(g, s, sign)) {
      const p = v.personAt(s);
      if (p) on.push(p);
    }
    if (on.length === 0) continue;
    const { options, correctIndex } = countOptions(rng, on.length, v.puz.persons.length - 1, m);
    const d = (lang: Lang) => (dir === "R" ? L(lang, "right", "दाईं", "ਸੱਜੇ") : L(lang, "left", "बाईं", "ਖੱਬੇ"));
    return {
      kind: "COUNT_SIDE",
      stem: l3((lang) => L(lang, `How many persons sit to the ${d("en")} of ${v.nm(x, "en")}?`, `${v.nm(x, "hi")} के ${d("hi")} ओर कितने व्यक्ति बैठे हैं?`, `${v.nm(x, "pa")} ਦੇ ${d("pa")} ਪਾਸੇ ਕਿੰਨੇ ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ?`)),
      options,
      correctIndex,
      answer: l3((lang) => {
        const names = on.map((p) => v.nm(p, lang));
        return L(lang, `${listOf(names, "en")} ${names.length === 1 ? "sits" : "sit"} to the ${d("en")} of ${v.nm(x, "en")}.`, `${v.nm(x, "hi")} के ${d("hi")} ओर ${listOf(names, "hi")} बैठे हैं।`, `${v.nm(x, "pa")} ਦੇ ${d("pa")} ਪਾਸੇ ${listOf(names, "pa")} ਬੈਠੇ ਹਨ।`);
      }),
      about: [x],
    };
  }
  return undefined;
};

/** If X and Y interchange seats, who sits k-th to the dir of Z? */
const interchange: Builder = (v, rng, m) => {
  const g = v.g;
  if (freeFacing(v.puz.ctx.mode)) return undefined;
  const u = v.puz.universe;
  for (let tries = 0; tries < 30; tries += 1) {
    const [x, y] = rng.shuffle(v.puz.persons);
    if (!x || !y || v.dist(v.seat(x), v.seat(y)) < 2) continue;
    const c = v.puz.solution.slice() as typeof v.puz.solution;
    const ix = u.index.get(x)!;
    const iy = u.index.get(y)!;
    [c[ix], c[iy]] = [c[iy]!, c[ix]!];
    const env = u.env(c);
    const at = (s: number | null) => (s === null ? undefined : v.puz.persons.find((p) => env.seat(p) === s));
    const z = rng.chance(0.6) ? x : rng.pick(v.puz.persons.filter((p) => p !== x && p !== y));
    const k = rng.pick([1, 1, 2]);
    const dir: Dir = rng.chance(0.5) ? "L" : "R";
    const w = at(relSeat(g, env.seat(z), env.facing(z), k, dir));
    if (!w || w === z) continue;
    // the answer must change because of the interchange
    const before = v.personAt(relSeat(g, v.seat(z), v.facing(z), k, dir));
    if (before === w) continue;
    const wrong = [before, ...v.puz.persons.filter((p) => p !== w && p !== z && p !== before).sort((a, b) => v.dist(env.seat(a), env.seat(w)) - v.dist(env.seat(b), env.seat(w)))]
      .filter((p): p is ItemId => !!p && p !== z)
      .map((p) => l3((lang) => v.nm(p, lang)));
    const { options, correctIndex } = withOptions(rng, l3((lang) => v.nm(w, lang)), wrong, m);
    const X = (lang: Lang) => v.nm(x, lang);
    const Y = (lang: Lang) => v.nm(y, lang);
    const Z = (lang: Lang) => v.nm(z, lang);
    return {
      kind: "INTERCHANGE",
      stem: l3((lang) =>
        L(
          lang,
          `If ${X("en")} and ${Y("en")} interchange their seats, who will sit ${relPhrase(Z("en"), k, dir, "en")}?`,
          `यदि ${X("hi")} और ${Y("hi")} अपनी सीटें आपस में बदल लें, तो ${relPhrase(Z("hi"), k, dir, "hi")} कौन बैठे होंगे?`,
          `ਜੇ ${X("pa")} ਅਤੇ ${Y("pa")} ਆਪਣੀਆਂ ਸੀਟਾਂ ਆਪਸ ਵਿੱਚ ਬਦਲ ਲੈਣ, ਤਾਂ ${relPhrase(Z("pa"), k, dir, "pa")} ਕੌਣ ਬੈਠੇ ਹੋਣਗੇ?`,
        ),
      ),
      options,
      correctIndex,
      answer: l3((lang) =>
        L(
          lang,
          `After the interchange ${X("en")} sits where ${Y("en")} sat and ${Y("en")} sits where ${X("en")} sat. Then ${v.nm(w, "en")} sits ${relPhrase(Z("en"), k, dir, "en")}.`,
          `सीटें बदलने के बाद ${X("hi")} वहाँ बैठे हैं जहाँ ${Y("hi")} थे, और ${Y("hi")} वहाँ जहाँ ${X("hi")} थे। तब ${v.nm(w, "hi")}, ${relPhrase(Z("hi"), k, dir, "hi")} बैठे हैं।`,
          `ਸੀਟਾਂ ਬਦਲਣ ਤੋਂ ਬਾਅਦ ${X("pa")} ਉੱਥੇ ਬੈਠੇ ਹਨ ਜਿੱਥੇ ${Y("pa")} ਸਨ, ਅਤੇ ${Y("pa")} ਉੱਥੇ ਜਿੱਥੇ ${X("pa")} ਸਨ। ਤਦ ${v.nm(w, "pa")}, ${relPhrase(Z("pa"), k, dir, "pa")} ਬੈਠੇ ਹਨ।`,
        ),
      ),
      about: [x, y, z, w],
    };
  }
  return undefined;
};

/** If all sit in alphabetical order, how many keep their seats? */
const alpha: Builder = (v, rng, m) => {
  const g = v.g;
  const mode = v.puz.ctx.mode;
  if (g.lines !== 1 || v.puz.vacant.length) return undefined;
  if (g.kind === "ROW" && mode !== "NORTH" && mode !== "SOUTH") return undefined;
  if (v.puz.config.names !== "NAMES" && v.puz.config.names !== "LETTERS") return undefined;
  const sorted = [...v.puz.persons].sort((a, b) => v.nm(a, "en").localeCompare(v.nm(b, "en")));
  const first = sorted[0]!;
  let order: number[];
  if (g.kind === "ROW") {
    // from the persons' left end to their right end
    const seats = Array.from({ length: g.lineLen }, (_, i) => i);
    order = mode === "NORTH" ? seats : seats.reverse();
  } else {
    const s0 = v.seat(first);
    order = Array.from({ length: g.lineLen }, (_, i) => move(g, s0, i)!);
  }
  const same = sorted.filter((p, i) => v.seat(p) === order[i]).map((p) => p);
  const { options, correctIndex } = countOptions(rng, same.length, g.lineLen, m);
  const stem = l3((lang) =>
    g.kind === "ROW"
      ? L(
          lang,
          "If all the persons are rearranged in alphabetical order of their names from the left end to the right end of the row, how many persons will remain in their original seats?",
          "यदि सभी व्यक्तियों को उनके नामों के वर्णानुक्रम (अंग्रेज़ी वर्णमाला) में पंक्ति के बाएँ छोर से दाएँ छोर तक फिर से बैठाया जाए, तो कितने व्यक्ति अपनी मूल सीट पर ही रहेंगे?",
          "ਜੇ ਸਾਰੇ ਵਿਅਕਤੀਆਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਨਾਵਾਂ ਦੇ ਵਰਣਮਾਲਾ ਕ੍ਰਮ (ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ) ਵਿੱਚ ਕਤਾਰ ਦੇ ਖੱਬੇ ਸਿਰੇ ਤੋਂ ਸੱਜੇ ਸਿਰੇ ਤੱਕ ਮੁੜ ਬਿਠਾਇਆ ਜਾਵੇ, ਤਾਂ ਕਿੰਨੇ ਵਿਅਕਤੀ ਆਪਣੀ ਮੂਲ ਸੀਟ 'ਤੇ ਹੀ ਰਹਿਣਗੇ?",
        )
      : L(
          lang,
          `If all the persons are rearranged in alphabetical order of their names in the clockwise direction, starting from ${v.nm(first, "en")}'s seat, how many persons will remain in their original seats?`,
          `यदि सभी व्यक्तियों को ${v.nm(first, "hi")} की सीट से शुरू करके दक्षिणावर्त दिशा में उनके नामों के वर्णानुक्रम (अंग्रेज़ी वर्णमाला) में फिर से बैठाया जाए, तो कितने व्यक्ति अपनी मूल सीट पर ही रहेंगे?`,
          `ਜੇ ਸਾਰੇ ਵਿਅਕਤੀਆਂ ਨੂੰ ${v.nm(first, "pa")} ਦੀ ਸੀਟ ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ ਘੜੀ ਦੀ ਦਿਸ਼ਾ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੇ ਨਾਵਾਂ ਦੇ ਵਰਣਮਾਲਾ ਕ੍ਰਮ (ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ) ਵਿੱਚ ਮੁੜ ਬਿਠਾਇਆ ਜਾਵੇ, ਤਾਂ ਕਿੰਨੇ ਵਿਅਕਤੀ ਆਪਣੀ ਮੂਲ ਸੀਟ 'ਤੇ ਹੀ ਰਹਿਣਗੇ?`,
        ),
  );
  const answer = l3((lang) => {
    const names = same.map((p) => v.nm(p, lang));
    const seq = sorted.map((p) => v.nm(p, lang)).join(", ");
    const lead = L(lang, `The new order is ${seq}.`, `नया क्रम ${seq} है।`, `ਨਵਾਂ ਕ੍ਰਮ ${seq} ਹੈ।`);
    if (names.length === 0) return `${lead} ${L(lang, "No one keeps their seat.", "कोई भी अपनी सीट पर नहीं रहता।", "ਕੋਈ ਵੀ ਆਪਣੀ ਸੀਟ 'ਤੇ ਨਹੀਂ ਰਹਿੰਦਾ।")}`;
    return `${lead} ${L(lang, `Only ${listOf(names, "en")} keep${names.length === 1 ? "s" : ""} the same seat.`, `केवल ${listOf(names, "hi")} अपनी उसी सीट पर रहते हैं।`, `ਸਿਰਫ਼ ${listOf(names, "pa")} ਆਪਣੀ ਉਸੇ ਸੀਟ 'ਤੇ ਰਹਿੰਦੇ ਹਨ।`)}`;
  });
  return { kind: "ALPHA", stem, options, correctIndex, answer, about: [] };
};

/** Row with vacant seats: how many seats are vacant between X and Y? */
const vacantBetween: Builder = (v, rng, m) => {
  const g = v.g;
  if (!v.puz.vacant.length || g.cyclic) return undefined;
  const vac = new Set(v.env.vacantSeats());
  for (let tries = 0; tries < 30; tries += 1) {
    const [x, y] = rng.shuffle(v.puz.persons);
    if (!x || !y) continue;
    const a = v.seat(x);
    const b = v.seat(y);
    if (lineOf(g, a) !== lineOf(g, b) || Math.abs(a - b) < 3) continue;
    if (v.puz.clues.some((c) => c.t === "VAC_BETWEEN" && ((c.x === x && c.y === y) || (c.x === y && c.y === x)))) continue;
    let n = 0;
    for (let s = Math.min(a, b) + 1; s < Math.max(a, b); s += 1) if (vac.has(s)) n += 1;
    const { options, correctIndex } = countOptions(rng, n, v.puz.vacant.length, m);
    return {
      kind: "VACANT_BETWEEN",
      stem: l3((lang) => L(lang, `How many seats are vacant between ${v.nm(x, "en")} and ${v.nm(y, "en")}?`, `${v.nm(x, "hi")} और ${v.nm(y, "hi")} के बीच कितनी सीटें खाली हैं?`, `${v.nm(x, "pa")} ਅਤੇ ${v.nm(y, "pa")} ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੀਆਂ ਸੀਟਾਂ ਖਾਲੀ ਹਨ?`)),
      options,
      correctIndex,
      answer: l3((lang) => clueSentence(v.puz, { t: "VAC_BETWEEN", x, y, m: n }, lang).replace(/^Exactly /, n === 0 ? "" : "Exactly ")),
      about: [x, y],
    };
  }
  return undefined;
};

/** Gender rule layouts: how many women (men) sit between X and Y? */
const genderBetween: Builder = (v, rng, m) => {
  const g = v.g;
  if (!v.puz.rules.alternate && !v.puz.rules.noTwoWomen) return undefined;
  for (let tries = 0; tries < 30; tries += 1) {
    const [x, y] = rng.shuffle(v.puz.persons);
    if (!x || !y) continue;
    const a = v.seat(x);
    const b = v.seat(y);
    if (lineOf(g, a) !== lineOf(g, b)) continue;
    let seats: number[] = [];
    let dir: Dir | null = null;
    if (g.cyclic) {
      dir = rng.chance(0.5) ? "L" : "R";
      const sign = rightSign(g, v.facing(x)) * (dir === "R" ? 1 : -1);
      const steps = stepsTo(g, a, b, sign);
      for (let i = 1; i < steps; i += 1) seats.push(move(g, a, sign * i)!);
    } else {
      for (let s = Math.min(a, b) + 1; s < Math.max(a, b); s += 1) seats.push(s);
    }
    if (seats.length < 3) continue;
    const want = rng.chance(0.5) ? "F" : "M";
    const mid = seats.map((s) => v.personAt(s)).filter((p): p is ItemId => !!p && v.puz.gender[v.puz.persons.indexOf(p)] === want);
    const { options, correctIndex } = countOptions(rng, mid.length, seats.length, m);
    const who = (lang: Lang) => (want === "F" ? L(lang, "women", "महिलाएँ", "ਔਰਤਾਂ") : L(lang, "men", "पुरुष", "ਪੁਰਸ਼"));
    const howMany = want === "F" ? { hi: "कितनी", pa: "ਕਿੰਨੀਆਂ" } : { hi: "कितने", pa: "ਕਿੰਨੇ" };
    const sit = want === "F" ? { hi: "बैठी हैं", pa: "ਬੈਠੀਆਂ ਹਨ" } : { hi: "बैठे हैं", pa: "ਬੈਠੇ ਹਨ" };
    const X = (lang: Lang) => v.nm(x, lang);
    const Y = (lang: Lang) => v.nm(y, lang);
    return {
      kind: "GENDER_BETWEEN",
      stem: l3((lang) =>
        dir
          ? L(lang, `How many ${who("en")} sit between ${X("en")} and ${Y("en")} when counted from the ${dir === "R" ? "right" : "left"} of ${X("en")}?`, `${X("hi")} के ${dir === "R" ? "दाईं" : "बाईं"} ओर से गिनने पर ${X("hi")} और ${Y("hi")} के बीच ${howMany.hi} ${who("hi")} ${sit.hi}?`, `${X("pa")} ਦੇ ${dir === "R" ? "ਸੱਜੇ" : "ਖੱਬੇ"} ਪਾਸਿਓਂ ਗਿਣਨ 'ਤੇ ${X("pa")} ਅਤੇ ${Y("pa")} ਦੇ ਵਿਚਕਾਰ ${howMany.pa} ${who("pa")} ${sit.pa}?`)
          : L(lang, `How many ${who("en")} sit between ${X("en")} and ${Y("en")}?`, `${X("hi")} और ${Y("hi")} के बीच ${howMany.hi} ${who("hi")} ${sit.hi}?`, `${X("pa")} ਅਤੇ ${Y("pa")} ਦੇ ਵਿਚਕਾਰ ${howMany.pa} ${who("pa")} ${sit.pa}?`),
      ),
      options,
      correctIndex,
      answer: l3((lang) => {
        const names = mid.map((p) => v.nm(p, lang));
        if (names.length === 0) return L(lang, `None of the persons between them is one of the ${who("en")}.`, `उनके बीच बैठे व्यक्तियों में कोई भी ${who("hi")} नहीं हैं।`, `ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ਬੈਠੇ ਵਿਅਕਤੀਆਂ ਵਿੱਚ ਕੋਈ ਵੀ ${who("pa")} ਨਹੀਂ ਹਨ।`);
        return L(lang, `Between them sit ${listOf(names, "en")}, so the answer is ${numWord(names.length, "en")}.`, `उनके बीच ${listOf(names, "hi")} बैठे हैं, इसलिए उत्तर ${numWord(names.length, "hi")} है।`, `ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ${listOf(names, "pa")} ਬੈਠੇ ਹਨ, ਇਸ ਲਈ ਉੱਤਰ ${numWord(names.length, "pa")} ਹੈ।`);
      }),
      about: [x, y],
    };
  }
  return undefined;
};

const BUILDERS: Record<QueryKind, Builder> = {
  WHO_REL: whoRel,
  CHAIN: chain,
  REL_OF: relOf,
  NEIGHBOURS: neighbours,
  BETWEEN_COUNT: betweenCount,
  ENDS: ends,
  MIDDLE: middle,
  OPPOSITE: opposite,
  DIAGONAL: diagonal,
  ODD_ONE: oddOne,
  TRUE_STATEMENT: trueStatement,
  FALSE_STATEMENT: falseStatement,
  WHO_FACES: whoFaces,
  SAME_FACE: sameFace,
  ATTR_OF: attrOfQ,
  WHO_ATTR: whoAttr,
  ATTR_REL: attrRel,
  WHO_REL_ATTR: whoRelAttr,
  COMBINATION: combination,
  ROLE_Q: roleQ,
  LINE_Q: lineQ,
  POS_FROM_END: posFromEnd,
  COUNT_SIDE: countSide,
  INTERCHANGE: interchange,
  ALPHA: alpha,
  VACANT_BETWEEN: vacantBetween,
  GENDER_BETWEEN: genderBetween,
};

export const ALL_QUERY_KINDS = Object.keys(BUILDERS) as QueryKind[];

export function buildQuery(puz: Puzzle, kind: QueryKind, seed: string, optionCount: number): Query | undefined {
  const rng = new Rng(`${seed}:${kind}`);
  const v = new View(puz);
  for (let tries = 0; tries < 8; tries += 1) {
    try {
      const q = BUILDERS[kind](v, rng, optionCount);
      if (q && q.options.length === optionCount && q.correctIndex >= 0) return q;
    } catch {
      // not enough distractors for this pick; try another
    }
  }
  return undefined;
}

/** Different questions for one arrangement, in the preferred order, falling back to the rest. */
export function buildQuerySet(puz: Puzzle, preferred: readonly QueryKind[], seed: string, count: number, optionCount: number, fallback: readonly QueryKind[] = ALL_QUERY_KINDS): Query[] {
  const order = [...preferred, ...fallback.filter((k) => !preferred.includes(k))];
  const out: Query[] = [];
  const stems = new Set<string>();
  const kinds = new Map<QueryKind, number>();
  for (let pass = 0; pass < 2 && out.length < count; pass += 1) {
    for (const k of order) {
      if (out.length >= count) break;
      if ((kinds.get(k) ?? 0) > pass) continue;
      const q = buildQuery(puz, k, `${seed}:${out.length}:${pass}`, optionCount);
      if (!q || stems.has(q.stem.en)) continue;
      stems.add(q.stem.en);
      kinds.set(k, (kinds.get(k) ?? 0) + 1);
      out.push(q);
    }
  }
  return out;
}
