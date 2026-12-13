import { ageAt } from "./clues";
import { LANGS, Rng, countOption, groupOf, itemClass, numWord, ordMascObl, subOf, type ItemId, type L3, type Lang } from "./model";
import type { Puzzle } from "./puzzle";
import { L3of as L, atSentence, cap, catOf, clueSentence, familyText, label, linkSentence, posName, ref, vacantSentence } from "./text";

// Questions asked on a solved arrangement. Every question has four options
// and exactly one of them is right in the hidden arrangement; the answer
// line says why in one sentence.

export type QueryKind =
  | "WHO_AT"
  | "POS_OF"
  | "ATTR_OF"
  | "WHO_ATTR"
  | "BETWEEN_COUNT"
  | "NEIGHBOR"
  | "ODD_PAIR"
  | "TRUE_STATEMENT"
  | "COMBINATION"
  | "VACANT_FLOOR"
  | "RANK"
  | "AGE"
  | "SHARED_PAIR"
  | "PAIR_MATCH"
  | "TRIPLE_MATCH"
  | "ATTR_POS";

export interface Query {
  readonly kind: QueryKind;
  readonly stem: L3;
  readonly options: readonly L3[];
  readonly correctIndex: number;
  /** one-sentence reason for the answer */
  readonly answer: L3;
  /** items the question is about, used to keep a caselet's questions apart */
  readonly about: readonly ItemId[];
}

const l3 = (f: (lang: Lang) => string): L3 => ({ en: f("en"), hi: f("hi"), pa: f("pa") });
const noEnd = (s: string) => s.replace(/[.।]$/, "");

class View {
  readonly byPos = new Map<number, ItemId[]>();
  constructor(readonly puz: Puzzle) {
    for (const [id, p] of puz.solution) {
      if (!this.byPos.has(p)) this.byPos.set(p, []);
      this.byPos.get(p)!.push(id);
    }
  }
  pos(id: ItemId): number {
    return this.puz.solution.get(id)!;
  }
  /** the one person at p, or undefined when p is vacant or shared */
  personAt(p: number): ItemId | undefined {
    const ids = (this.byPos.get(p) ?? []).filter((id) => itemClass(id) === "P");
    return ids.length === 1 ? ids[0] : undefined;
  }
  isVacant(p: number): boolean {
    return (this.byPos.get(p) ?? []).some((id) => id[0] === "V");
  }
  attrOf(person: ItemId, fam: number): ItemId | undefined {
    const p = this.pos(person);
    return this.puz.attrs[fam]?.find((a) => this.pos(a) === p);
  }
  shared(p: number): boolean {
    return (this.byPos.get(p) ?? []).filter((id) => itemClass(id) === "P").length > 1;
  }
}

function withOptions(rng: Rng, correct: L3, wrong: readonly L3[]): { options: L3[]; correctIndex: number } {
  const pool = rng.shuffle(wrong.filter((w) => w.en !== correct.en)).slice(0, 3);
  if (pool.length < 3) throw new Error("not enough distractors");
  const options = rng.shuffle([correct, ...pool]);
  return { options, correctIndex: options.findIndex((o) => o.en === correct.en) };
}

function nearest<T>(items: readonly T[], key: (t: T) => number, target: number): T[] {
  return [...items].sort((a, b) => Math.abs(key(a) - target) - Math.abs(key(b) - target));
}

// ---------------------------------------------------------------------------
// Question wording per frame

function whoAtStem(puz: Puzzle, p: number, lang: Lang): string {
  const pos = posName(puz, p, lang);
  switch (puz.frame.kind) {
    case "FLOOR":
      return L(lang, `Who lives on floor ${p + 1}?`, `${pos} पर कौन रहते हैं?`, `${pos} ਉੱਤੇ ਕੌਣ ਰਹਿੰਦੇ ਹਨ?`);
    case "BOX":
      return L(lang, `Which box is kept at position ${p + 1} from the bottom?`, `नीचे से ${ordMascObl(p + 1, "hi")} स्थान पर कौन-सा डिब्बा रखा गया है?`, `ਹੇਠਾਂ ਤੋਂ ${ordMascObl(p + 1, "pa")} ਸਥਾਨ ਉੱਤੇ ਕਿਹੜਾ ਡੱਬਾ ਰੱਖਿਆ ਗਿਆ ਹੈ?`);
    case "FLAT": {
      const g = groupOf(puz.frame, p) + 1;
      const s = puz.frame.subNames![subOf(puz.frame, p)]![lang];
      return L(lang, `Who lives in flat ${s} on floor ${g}?`, `${pos.split(",")[0]} के घर ${s} में कौन रहते हैं?`, `${pos.split(",")[0]} ਦੇ ਘਰ ${s} ਵਿੱਚ ਕੌਣ ਰਹਿੰਦੇ ਹਨ?`);
    }
    case "YEAR":
      return L(lang, `Who was born in ${pos}?`, `${pos} में किसका जन्म हुआ था?`, `${pos} ਵਿੱਚ ਕਿਸ ਦਾ ਜਨਮ ਹੋਇਆ ਸੀ?`);
    case "DAY":
      return L(lang, `Whose meeting is on ${pos}?`, `${pos} को किसकी बैठक है?`, `${pos} ਨੂੰ ਕਿਸ ਦੀ ਬੈਠਕ ਹੈ?`);
    case "DAY_SLOT": {
      const d = puz.frame.groupNames![groupOf(puz.frame, p)]![lang];
      const s = subOf(puz.frame, p) === 0;
      return L(lang, `Whose meeting is on ${pos}?`, `${d} ${s ? "सुबह" : "शाम को"} किसकी बैठक है?`, `${d} ${s ? "ਸਵੇਰੇ" : "ਸ਼ਾਮ ਨੂੰ"} ਕਿਸ ਦੀ ਬੈਠਕ ਹੈ?`);
    }
    case "MONTH":
      return L(lang, `Whose birthday is in ${pos}?`, `${pos} में किसका जन्मदिन है?`, `${pos} ਵਿੱਚ ਕਿਸ ਦਾ ਜਨਮਦਿਨ ਹੈ?`);
    case "MONTH_DATE":
      return L(lang, `Whose birthday is on ${pos}?`, `${pos} को किसका जन्मदिन है?`, `${pos} ਨੂੰ ਕਿਸ ਦਾ ਜਨਮਦਿਨ ਹੈ?`);
  }
}

function posOfStem(puz: Puzzle, x: ItemId, lang: Lang): string {
  const r = ref(puz, x, lang, "subj");
  const o = ref(puz, x, lang, "obl");
  switch (puz.frame.kind) {
    case "FLOOR":
      return L(lang, `On which floor does ${r} live?`, `${r} किस मंज़िल पर रहते हैं?`, `${r} ਕਿਹੜੀ ਮੰਜ਼ਿਲ ਉੱਤੇ ਰਹਿੰਦੇ ਹਨ?`);
    case "BOX":
      return L(lang, `At which position from the bottom is ${r} kept?`, `${r} नीचे से किस स्थान पर रखा गया है?`, `${r} ਹੇਠਾਂ ਤੋਂ ਕਿਹੜੇ ਸਥਾਨ ਉੱਤੇ ਰੱਖਿਆ ਗਿਆ ਹੈ?`);
    case "FLAT":
      return L(lang, `In which flat does ${r} live?`, `${r} किस घर में रहते हैं?`, `${r} ਕਿਹੜੇ ਘਰ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ?`);
    case "YEAR":
      return L(lang, `In which year was ${r} born?`, `${o} का जन्म किस वर्ष हुआ था?`, `${o} ਦਾ ਜਨਮ ਕਿਸ ਸਾਲ ਹੋਇਆ ਸੀ?`);
    case "DAY":
      return L(lang, `On which day is ${r}'s meeting?`, `${o} की बैठक किस दिन है?`, `${o} ਦੀ ਬੈਠਕ ਕਿਸ ਦਿਨ ਹੈ?`);
    case "DAY_SLOT":
      return L(lang, `When is ${r}'s meeting?`, `${o} की बैठक कब है?`, `${o} ਦੀ ਬੈਠਕ ਕਦੋਂ ਹੈ?`);
    case "MONTH":
      return L(lang, `In which month is ${r}'s birthday?`, `${o} का जन्मदिन किस महीने में है?`, `${o} ਦਾ ਜਨਮਦਿਨ ਕਿਸ ਮਹੀਨੇ ਵਿੱਚ ਹੈ?`);
    case "MONTH_DATE":
      return L(lang, `On which date is ${r}'s birthday?`, `${o} का जन्मदिन किस तारीख़ को है?`, `${o} ਦਾ ਜਨਮਦਿਨ ਕਿਸ ਤਾਰੀਖ਼ ਨੂੰ ਹੈ?`);
  }
}

function posOption(puz: Puzzle, p: number, lang: Lang): string {
  if (puz.frame.kind === "BOX") return L(lang, `Position ${p + 1}`, `${posName(puz, p, lang)}`, `${posName(puz, p, lang)}`);
  return posName(puz, p, lang);
}

function betweenStem(puz: Puzzle, x: ItemId, y: ItemId, lang: Lang): string {
  const a = ref(puz, x, lang, "obl"), b = ref(puz, y, lang, "obl");
  switch (catOf(puz.frame)) {
    case "VERT":
      if (puz.frame.kind === "BOX") return L(lang, `How many boxes are kept between ${a} and ${b}?`, `${a} और ${b} के बीच कितने डिब्बे रखे गए हैं?`, `${a} ਅਤੇ ${b} ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੇ ਡੱਬੇ ਰੱਖੇ ਗਏ ਹਨ?`);
      return L(lang, `How many persons live between ${a} and ${b}?`, `${a} और ${b} के बीच कितने व्यक्ति रहते हैं?`, `${a} ਅਤੇ ${b} ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੇ ਵਿਅਕਤੀ ਰਹਿੰਦੇ ਹਨ?`);
    case "YEAR":
      return L(lang, `How many persons were born between ${a} and ${b}?`, `${a} और ${b} के जन्म के बीच कितने व्यक्तियों का जन्म हुआ?`, `${a} ਅਤੇ ${b} ਦੇ ਜਨਮ ਵਿਚਕਾਰ ਕਿੰਨੇ ਵਿਅਕਤੀਆਂ ਦਾ ਜਨਮ ਹੋਇਆ?`);
    default: {
      const meet = puz.frame.kind === "DAY" || puz.frame.kind === "DAY_SLOT";
      if (meet) return L(lang, `How many meetings are there between ${a}'s meeting and ${b}'s meeting?`, `${a} की बैठक और ${b} की बैठक के बीच कितनी बैठकें हैं?`, `${a} ਦੀ ਬੈਠਕ ਅਤੇ ${b} ਦੀ ਬੈਠਕ ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੀਆਂ ਬੈਠਕਾਂ ਹਨ?`);
      return L(lang, `How many birthdays are there between ${a}'s birthday and ${b}'s birthday?`, `${a} के जन्मदिन और ${b} के जन्मदिन के बीच कितने जन्मदिन हैं?`, `${a} ਦੇ ਜਨਮਦਿਨ ਅਤੇ ${b} ਦੇ ਜਨਮਦਿਨ ਦੇ ਵਿਚਕਾਰ ਕਿੰਨੇ ਜਨਮਦਿਨ ਹਨ?`);
    }
  }
}

function betweenAnswer(puz: Puzzle, x: ItemId, y: ItemId, names: readonly ItemId[], lang: Lang): string {
  const a = ref(puz, x, lang, "obl"), b = ref(puz, y, lang, "obl");
  if (names.length === 0) return L(lang, `No one comes between ${a} and ${b}.`, `${a} और ${b} के बीच कोई नहीं है।`, `${a} ਅਤੇ ${b} ਦੇ ਵਿਚਕਾਰ ਕੋਈ ਨਹੀਂ ਹੈ।`);
  const list = names.map((n) => ref(puz, n, lang)).join(", ");
  return L(lang, `Between ${a} and ${b} come ${list}.`, `${a} और ${b} के बीच ${list} हैं।`, `${a} ਅਤੇ ${b} ਦੇ ਵਿਚਕਾਰ ${list} ਹਨ।`);
}

function neighborStem(puz: Puzzle, x: ItemId, lang: Lang): string {
  const o = ref(puz, x, lang, "obl");
  switch (puz.frame.kind) {
    case "FLOOR":
      return L(lang, `Who lives immediately above ${o}?`, `${o} के ठीक ऊपर कौन रहते हैं?`, `${o} ਦੇ ਠੀਕ ਉੱਪਰ ਕੌਣ ਰਹਿੰਦੇ ਹਨ?`);
    case "BOX":
      return L(lang, `Which box is kept immediately above ${o}?`, `${o} के ठीक ऊपर कौन-सा डिब्बा रखा गया है?`, `${o} ਦੇ ਠੀਕ ਉੱਪਰ ਕਿਹੜਾ ਡੱਬਾ ਰੱਖਿਆ ਗਿਆ ਹੈ?`);
    case "FLAT":
      return L(lang, `Who lives immediately to the east of ${o}, on the same floor?`, `उसी मंज़िल पर ${o} के ठीक पूर्व में कौन रहते हैं?`, `ਉਸੇ ਮੰਜ਼ਿਲ ਉੱਤੇ ${o} ਦੇ ਠੀਕ ਪੂਰਬ ਵਿੱਚ ਕੌਣ ਰਹਿੰਦੇ ਹਨ?`);
    case "DAY":
    case "DAY_SLOT":
      return L(lang, `Whose meeting is immediately after ${o}'s meeting?`, `${o} की बैठक के ठीक बाद किसकी बैठक है?`, `${o} ਦੀ ਬੈਠਕ ਤੋਂ ਠੀਕ ਬਾਅਦ ਕਿਸ ਦੀ ਬੈਠਕ ਹੈ?`);
    default:
      return L(lang, `Whose birthday is immediately after ${o}'s birthday?`, `${o} के जन्मदिन के ठीक बाद किसका जन्मदिन है?`, `${o} ਦੇ ਜਨਮਦਿਨ ਤੋਂ ਠੀਕ ਬਾਅਦ ਕਿਸ ਦਾ ਜਨਮਦਿਨ ਹੈ?`);
  }
}

// ---------------------------------------------------------------------------
// Builders. Each returns undefined when the arrangement does not support it.

type Builder = (v: View, rng: Rng) => Query | undefined;

const persons = (v: View) => v.puz.persons.filter((x) => !v.shared(v.pos(x)));
const personOptions = (v: View, near: number, exclude: ItemId): L3[] =>
  nearest(v.puz.persons.filter((x) => x !== exclude), (x) => v.pos(x), near).map((x) => l3((lang) => label(v.puz, x, lang)));

const whoAt: Builder = (v, rng) => {
  const ps = rng.shuffle(persons(v));
  const x = ps[0];
  if (!x) return undefined;
  const p = v.pos(x);
  const correct = l3((lang) => label(v.puz, x, lang));
  const { options, correctIndex } = withOptions(rng, correct, personOptions(v, p, x).slice(0, 5));
  return { kind: "WHO_AT", stem: l3((lang) => whoAtStem(v.puz, p, lang)), options, correctIndex, answer: l3((lang) => atSentence(v.puz, x, p, lang)), about: [x] };
};

const posOf: Builder = (v, rng) => {
  const x = rng.pick(v.puz.persons);
  const p = v.pos(x);
  const correct = l3((lang) => posOption(v.puz, p, lang));
  const others = nearest(Array.from({ length: v.puz.frame.size }, (_, i) => i).filter((q) => q !== p), (q) => q, p).slice(0, 5);
  const { options, correctIndex } = withOptions(rng, correct, others.map((q) => l3((lang) => posOption(v.puz, q, lang))));
  return { kind: "POS_OF", stem: l3((lang) => posOfStem(v.puz, x, lang)), options, correctIndex, answer: l3((lang) => atSentence(v.puz, x, p, lang)), about: [x] };
};

const attrOf: Builder = (v, rng) => {
  if (v.puz.attrs.length === 0) return undefined;
  const fam = rng.int(v.puz.attrs.length);
  const x = rng.pick(persons(v));
  const a = v.attrOf(x, fam);
  if (!a) return undefined;
  const ft = familyText(v.puz, v.puz.family.get(a)!);
  const correct = l3((lang) => label(v.puz, a, lang));
  const wrong = nearest(v.puz.attrs[fam]!.filter((b) => b !== a), (b) => v.pos(b), v.pos(x)).map((b) => l3((lang) => label(v.puz, b, lang)));
  const { options, correctIndex } = withOptions(rng, correct, wrong.slice(0, 5));
  return { kind: "ATTR_OF", stem: l3((lang) => ft.askOf(ref(v.puz, x, lang, lang === "en" ? "subj" : "obl"), lang)), options, correctIndex, answer: l3((lang) => linkSentence(v.puz, x, a, lang)), about: [x, a] };
};

const whoAttr: Builder = (v, rng) => {
  if (v.puz.attrs.length === 0) return undefined;
  const fam = rng.int(v.puz.attrs.length);
  const x = rng.pick(persons(v));
  const a = v.attrOf(x, fam);
  if (!a) return undefined;
  const ft = familyText(v.puz, v.puz.family.get(a)!);
  const correct = l3((lang) => label(v.puz, x, lang));
  const { options, correctIndex } = withOptions(rng, correct, personOptions(v, v.pos(x), x).slice(0, 5));
  return { kind: "WHO_ATTR", stem: l3((lang) => ft.askWho(label(v.puz, a, lang), lang)), options, correctIndex, answer: l3((lang) => linkSentence(v.puz, x, a, lang)), about: [x, a] };
};

const betweenCount: Builder = (v, rng) => {
  const f = v.puz.frame;
  if (f.kind === "FLAT") return undefined;
  const ps = persons(v);
  for (let tries = 0; tries < 20; tries += 1) {
    const [x, y] = rng.shuffle(ps);
    if (!x || !y) return undefined;
    const lo = Math.min(v.pos(x), v.pos(y)), hi = Math.max(v.pos(x), v.pos(y));
    if (hi - lo < 2) continue;
    const mid = v.puz.persons.filter((z) => v.pos(z) > lo && v.pos(z) < hi).sort((a, b) => v.pos(a) - v.pos(b));
    const n = mid.length;
    const correct = l3((lang) => countOption(n, lang));
    const most = v.puz.persons.length - 2;
    const wrong = [n + 1, n - 1, n + 2, n - 2, n + 3, n - 3, n + 4].filter((k) => k >= 0 && k <= most).map((k) => l3((lang) => countOption(k, lang)));
    const { options, correctIndex } = withOptions(rng, correct, wrong);
    return {
      kind: "BETWEEN_COUNT",
      stem: l3((lang) => betweenStem(v.puz, x, y, lang)),
      options,
      correctIndex,
      answer: l3((lang) => betweenAnswer(v.puz, x, y, mid, lang)),
      about: [x, y],
    };
  }
  return undefined;
};

const neighbor: Builder = (v, rng) => {
  const f = v.puz.frame;
  if (f.kind === "YEAR") return undefined;
  for (const x of rng.shuffle(persons(v))) {
    const p = v.pos(x);
    let q = p + 1;
    if (f.kind === "FLAT") {
      if (subOf(f, p) + 1 >= f.perGroup) continue;
    } else if (q >= f.size) continue;
    const y = v.personAt(q);
    if (!y) continue;
    const correct = l3((lang) => label(v.puz, y, lang));
    const { options, correctIndex } = withOptions(rng, correct, personOptions(v, q, y).filter((o) => o.en !== label(v.puz, x, "en")).slice(0, 5));
    const clue = f.kind === "FLAT" ? ({ t: "EAST", x: y, y: x } as const) : ({ t: "DIST", x: y, y: x, d: 1 } as const);
    return { kind: "NEIGHBOR", stem: l3((lang) => neighborStem(v.puz, x, lang)), options, correctIndex, answer: l3((lang) => clueSentence(v.puz, clue, lang)), about: [x, y] };
  }
  return undefined;
};

/** Three pairs share "the second is d places after the first"; the odd one does not. */
const oddPair: Builder = (v, rng) => {
  const f = v.puz.frame;
  if (!(f.kind === "FLOOR" || f.kind === "BOX" || f.kind === "DAY" || f.kind === "MONTH")) return undefined;
  if (v.puz.vacant.length > 0 || f.capacity !== 1) return undefined;
  const ps = v.puz.persons;
  const at = (p: number) => v.personAt(p);
  for (const d of rng.shuffle([2, 3, 1])) {
    const good: [ItemId, ItemId][] = [];
    for (let p = 0; p + d < f.size; p += 1) {
      const a = at(p), b = at(p + d);
      if (a && b) good.push([a, b]);
    }
    if (good.length < 3) continue;
    const three = rng.shuffle(good).slice(0, 3);
    const bad: [ItemId, ItemId][] = [];
    for (const a of ps) for (const b of ps) {
      const diff = v.pos(b) - v.pos(a);
      if (a !== b && diff > 0 && diff !== d && Math.abs(diff - d) === 1) bad.push([a, b]);
    }
    if (bad.length === 0) continue;
    const odd = rng.pick(bad);
    const pairText = (pr: [ItemId, ItemId], lang: Lang) => `${label(v.puz, pr[0], lang)}, ${label(v.puz, pr[1], lang)}`;
    const correct = l3((lang) => pairText(odd, lang));
    const options = rng.shuffle([correct, ...three.map((pr) => l3((lang) => pairText(pr, lang)))]);
    const rule = (lang: Lang) => {
      const n = d === 1 ? 1 : numWord(d, lang);
      switch (f.kind) {
        case "FLOOR":
          return L(lang, `In the other three pairs, the second person lives ${n === 1 ? "immediately above" : `${n} floors above`} the first.`, `बाकी तीन जोड़ों में दूसरे व्यक्ति पहले व्यक्ति से ${n === 1 ? "ठीक ऊपर" : `${n} मंज़िल ऊपर`} रहते हैं।`, `ਬਾਕੀ ਤਿੰਨ ਜੋੜਿਆਂ ਵਿੱਚ ਦੂਜੇ ਵਿਅਕਤੀ ਪਹਿਲੇ ਵਿਅਕਤੀ ਤੋਂ ${n === 1 ? "ਠੀਕ ਉੱਪਰ" : `${n} ਮੰਜ਼ਿਲਾਂ ਉੱਪਰ`} ਰਹਿੰਦੇ ਹਨ।`);
        case "BOX":
          return L(lang, `In the other three pairs, the second box is kept ${n === 1 ? "immediately above" : `${n} places above`} the first.`, `बाकी तीन जोड़ों में दूसरा डिब्बा पहले डिब्बे से ${n === 1 ? "ठीक ऊपर" : `${n} स्थान ऊपर`} रखा गया है।`, `ਬਾਕੀ ਤਿੰਨ ਜੋੜਿਆਂ ਵਿੱਚ ਦੂਜਾ ਡੱਬਾ ਪਹਿਲੇ ਡੱਬੇ ਤੋਂ ${n === 1 ? "ਠੀਕ ਉੱਪਰ" : `${n} ਸਥਾਨ ਉੱਪਰ`} ਰੱਖਿਆ ਗਿਆ ਹੈ।`);
        case "DAY":
          return L(lang, `In the other three pairs, the second person's meeting is ${n === 1 ? "on the day after" : `${n} days after`} the first person's meeting.`, `बाकी तीन जोड़ों में दूसरे व्यक्ति की बैठक पहले व्यक्ति की बैठक से ${n === 1 ? "अगले दिन" : `${n} दिन बाद`} है।`, `ਬਾਕੀ ਤਿੰਨ ਜੋੜਿਆਂ ਵਿੱਚ ਦੂਜੇ ਵਿਅਕਤੀ ਦੀ ਬੈਠਕ ਪਹਿਲੇ ਵਿਅਕਤੀ ਦੀ ਬੈਠਕ ਤੋਂ ${n === 1 ? "ਅਗਲੇ ਦਿਨ" : `${n} ਦਿਨ ਬਾਅਦ`} ਹੈ।`);
        default:
          return L(lang, `In the other three pairs, the second person's birthday is ${n === 1 ? "in the month after" : `${n} months after`} the first person's birthday.`, `बाकी तीन जोड़ों में दूसरे व्यक्ति का जन्मदिन पहले व्यक्ति के जन्मदिन से ${n === 1 ? "अगले महीने" : `${n} महीने बाद`} है।`, `ਬਾਕੀ ਤਿੰਨ ਜੋੜਿਆਂ ਵਿੱਚ ਦੂਜੇ ਵਿਅਕਤੀ ਦਾ ਜਨਮਦਿਨ ਪਹਿਲੇ ਵਿਅਕਤੀ ਦੇ ਜਨਮਦਿਨ ਤੋਂ ${n === 1 ? "ਅਗਲੇ ਮਹੀਨੇ" : `${n} ਮਹੀਨੇ ਬਾਅਦ`} ਹੈ।`);
      }
    };
    const stem = l3((lang) =>
      L(
        lang,
        "Three of the following four pairs are alike in a certain way based on the arrangement and so form a group. Which pair does not belong to that group?",
        "दी गई व्यवस्था के आधार पर निम्नलिखित चार जोड़ों में से तीन किसी प्रकार समान हैं और एक समूह बनाते हैं। कौन-सा जोड़ा उस समूह में नहीं आता?",
        "ਦਿੱਤੀ ਗਈ ਤਰਤੀਬ ਦੇ ਆਧਾਰ ਉੱਤੇ ਹੇਠਾਂ ਦਿੱਤੇ ਚਾਰ ਜੋੜਿਆਂ ਵਿੱਚੋਂ ਤਿੰਨ ਕਿਸੇ ਤਰ੍ਹਾਂ ਇੱਕੋ ਜਿਹੇ ਹਨ ਅਤੇ ਇੱਕ ਸਮੂਹ ਬਣਾਉਂਦੇ ਹਨ। ਕਿਹੜਾ ਜੋੜਾ ਉਸ ਸਮੂਹ ਵਿੱਚ ਨਹੀਂ ਆਉਂਦਾ?",
      ),
    );
    const answer = l3((lang) => `${rule(lang)} ${L(lang, `This is not so for ${pairText(odd, lang)}.`, `${pairText(odd, lang)} में ऐसा नहीं है।`, `${pairText(odd, lang)} ਵਿੱਚ ਅਜਿਹਾ ਨਹੀਂ ਹੈ।`)}`);
    return { kind: "ODD_PAIR", stem, options, correctIndex: options.findIndex((o) => o.en === correct.en), answer, about: [...odd, ...three.flat()] };
  }
  return undefined;
};

const trueStatement: Builder = (v, rng) => {
  const puz = v.puz;
  const ps = rng.shuffle(persons(v));
  if (ps.length < 4) return undefined;
  const useLink = puz.attrs.length > 0 && rng.chance(0.5);
  const sentence = (x: ItemId, wrongPos: number | undefined, wrongAttr: ItemId | undefined, lang: Lang) => {
    if (wrongAttr !== undefined) return noEnd(linkSentence(puz, x, wrongAttr, lang));
    return noEnd(atSentence(puz, x, wrongPos ?? v.pos(x), lang));
  };
  const truth = ps[0]!;
  const correctFn = (lang: Lang) => (useLink ? noEnd(linkSentence(puz, truth, v.attrOf(truth, 0)!, lang)) : sentence(truth, undefined, undefined, lang));
  const correct = l3(correctFn);
  const wrong: L3[] = [];
  for (const x of ps.slice(1, 4)) {
    if (useLink) {
      const own = v.attrOf(x, 0)!;
      const other = nearest(puz.attrs[0]!.filter((a) => a !== own), (a) => v.pos(a), v.pos(x))[0]!;
      wrong.push(l3((lang) => sentence(x, undefined, other, lang)));
    } else {
      const q = nearest(Array.from({ length: puz.frame.size }, (_, i) => i).filter((i) => i !== v.pos(x)), (i) => i, v.pos(x))[rng.int(2)]!;
      wrong.push(l3((lang) => sentence(x, q, undefined, lang)));
    }
  }
  const options = rng.shuffle([correct, ...wrong]);
  const stem = l3((lang) => L(lang, "Which of the following statements is true?", "निम्नलिखित में से कौन-सा कथन सत्य है?", "ਹੇਠਾਂ ਦਿੱਤੇ ਕਥਨਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕਥਨ ਸੱਚ ਹੈ?"));
  const answer = l3((lang) => `${correctFn(lang)}${lang === "en" ? "." : "।"} ${L(lang, "The other three statements do not match the final arrangement.", "बाकी तीनों कथन अंतिम व्यवस्था से मेल नहीं खाते।", "ਬਾਕੀ ਤਿੰਨੇ ਕਥਨ ਅੰਤਿਮ ਤਰਤੀਬ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ।")}`);
  return { kind: "TRUE_STATEMENT", stem, options, correctIndex: options.findIndex((o) => o.en === correct.en), answer, about: ps.slice(0, 4) };
};

const combination: Builder = (v, rng) => {
  const puz = v.puz;
  const ps = rng.shuffle(persons(v));
  if (ps.length < 4) return undefined;
  const hasAttr = puz.attrs.length > 0;
  const combo = (x: ItemId, p: number, a: ItemId | undefined, lang: Lang) => [label(puz, x, lang), posOption(puz, p, lang), ...(a ? [label(puz, a, lang)] : [])].join(" - ");
  const truth = ps[0]!;
  const correct = l3((lang) => combo(truth, v.pos(truth), hasAttr ? v.attrOf(truth, 0) : undefined, lang));
  const wrong: L3[] = [];
  ps.slice(1, 4).forEach((x, k) => {
    const p = v.pos(x);
    const a = hasAttr ? v.attrOf(x, 0) : undefined;
    const otherPos = nearest(Array.from({ length: puz.frame.size }, (_, i) => i).filter((i) => i !== p), (i) => i, p)[0]!;
    if (hasAttr && k % 2 === 0) {
      const otherA = nearest(puz.attrs[0]!.filter((b) => b !== a), (b) => v.pos(b), p)[0]!;
      wrong.push(l3((lang) => combo(x, p, otherA, lang)));
    } else wrong.push(l3((lang) => combo(x, otherPos, a, lang)));
  });
  const options = rng.shuffle([correct, ...wrong]);
  const stem = l3((lang) => L(lang, "Which of the following combinations is correct?", "निम्नलिखित में से कौन-सा संयोजन सही है?", "ਹੇਠਾਂ ਦਿੱਤੇ ਸੁਮੇਲਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸੁਮੇਲ ਸਹੀ ਹੈ?"));
  const answer = l3((lang) => {
    const parts = [atSentence(puz, truth, v.pos(truth), lang)];
    if (hasAttr) parts.push(linkSentence(puz, truth, v.attrOf(truth, 0)!, lang));
    return parts.join(" ");
  });
  return { kind: "COMBINATION", stem, options, correctIndex: options.findIndex((o) => o.en === correct.en), answer, about: ps.slice(0, 4) };
};

const vacantFloor: Builder = (v, rng) => {
  const puz = v.puz;
  if (puz.frame.kind !== "FLOOR" || puz.vacant.length === 0) return undefined;
  const vac = Array.from({ length: puz.frame.size }, (_, i) => i).filter((p) => v.isVacant(p));
  const p = rng.pick(vac);
  const occ = Array.from({ length: puz.frame.size }, (_, i) => i).filter((q) => !v.isVacant(q));
  const correct = l3((lang) => posName(puz, p, lang));
  const { options, correctIndex } = withOptions(rng, correct, nearest(occ, (q) => q, p).slice(0, 4).map((q) => l3((lang) => posName(puz, q, lang))));
  const stem = l3((lang) => L(lang, "Which of the following floors is vacant?", "निम्नलिखित में से कौन-सी मंज़िल खाली है?", "ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਮੰਜ਼ਿਲ ਖਾਲੀ ਹੈ?"));
  return { kind: "VACANT_FLOOR", stem, options, correctIndex, answer: l3((lang) => vacantSentence(puz, vac, lang)), about: [] };
};

const RANK_WORDS: Record<Lang, readonly string[]> = {
  en: ["", "", "second", "third"],
  hi: ["", "", "दूसरे", "तीसरे"],
  pa: ["", "", "ਦੂਜੇ", "ਤੀਜੇ"],
};

const rank: Builder = (v, rng) => {
  const puz = v.puz;
  if (puz.frame.kind !== "YEAR") return undefined;
  const k = rng.pick([2, 3]);
  const oldest = rng.chance(0.5);
  const p = oldest ? k - 1 : puz.frame.size - k;
  const x = v.personAt(p)!;
  const w = (lang: Lang) => RANK_WORDS[lang][k]!;
  const stem = l3((lang) =>
    oldest
      ? L(lang, `Who is the ${w(lang)} oldest person?`, `आयु में ${w(lang)} सबसे बड़े व्यक्ति कौन हैं?`, `ਉਮਰ ਵਿੱਚ ${w(lang)} ਸਭ ਤੋਂ ਵੱਡੇ ਵਿਅਕਤੀ ਕੌਣ ਹਨ?`)
      : L(lang, `Who is the ${w(lang)} youngest person?`, `आयु में ${w(lang)} सबसे छोटे व्यक्ति कौन हैं?`, `ਉਮਰ ਵਿੱਚ ${w(lang)} ਸਭ ਤੋਂ ਛੋਟੇ ਵਿਅਕਤੀ ਕੌਣ ਹਨ?`),
  );
  const correct = l3((lang) => label(puz, x, lang));
  const { options, correctIndex } = withOptions(rng, correct, personOptions(v, p, x).slice(0, 5));
  const order = [...puz.persons].sort((a, b) => v.pos(a) - v.pos(b));
  const answer = l3((lang) =>
    L(
      lang,
      `From oldest to youngest the order is ${order.map((y) => label(puz, y, lang)).join(", ")}.`,
      `सबसे बड़े से सबसे छोटे तक क्रम ${order.map((y) => label(puz, y, lang)).join(", ")} है।`,
      `ਸਭ ਤੋਂ ਵੱਡੇ ਤੋਂ ਸਭ ਤੋਂ ਛੋਟੇ ਤੱਕ ਕ੍ਰਮ ${order.map((y) => label(puz, y, lang)).join(", ")} ਹੈ।`,
    ),
  );
  return { kind: "RANK", stem, options, correctIndex, answer, about: [x] };
};

const age: Builder = (v, rng) => {
  const puz = v.puz;
  if (puz.frame.kind !== "YEAR") return undefined;
  const x = rng.pick(puz.persons);
  const p = v.pos(x);
  const a = ageAt(puz.frame, p);
  const opt = (n: number) => l3((lang) => L(lang, `${n} years`, `${n} वर्ष`, `${n} ਸਾਲ`));
  const others = Array.from({ length: puz.frame.size }, (_, i) => ageAt(puz.frame, i)).filter((n) => n !== a);
  const { options, correctIndex } = withOptions(rng, opt(a), nearest(others, (n) => n, a).slice(0, 4).map(opt));
  const stem = l3((lang) => {
    const r = ref(puz, x, lang, "obl");
    return L(lang, `What is the age of ${r}?`, `${r} की आयु कितनी है?`, `${r} ਦੀ ਉਮਰ ਕਿੰਨੀ ਹੈ?`);
  });
  const answer = l3((lang) => {
    const yr = puz.frame.values![p]!;
    const ry = puz.frame.referenceYear!;
    const r = ref(puz, x, lang, "obl");
    return L(lang, `${cap(r)} was born in ${yr}, so the age is ${ry} - ${yr} = ${a} years.`, `${r} का जन्म ${yr} में हुआ था, इसलिए आयु ${ry} - ${yr} = ${a} वर्ष है।`, `${r} ਦਾ ਜਨਮ ${yr} ਵਿੱਚ ਹੋਇਆ ਸੀ, ਇਸ ਲਈ ਉਮਰ ${ry} - ${yr} = ${a} ਸਾਲ ਹੈ।`);
  });
  return { kind: "AGE", stem, options, correctIndex, answer, about: [x] };
};

/** "Which two persons live in the same flat / on the same floor?" when one place holds two persons. */
const sharedPair: Builder = (v, rng) => {
  const puz = v.puz;
  if (puz.frame.capacity !== 2) return undefined;
  const p = [...v.byPos.keys()].find((q) => v.shared(q));
  if (p === undefined) return undefined;
  const pair = (v.byPos.get(p) ?? []).filter((id) => itemClass(id) === "P").sort();
  const txt = (a: ItemId, b: ItemId, lang: Lang) => L(lang, `${label(puz, a, lang)} and ${label(puz, b, lang)}`, `${label(puz, a, lang)} और ${label(puz, b, lang)}`, `${label(puz, a, lang)} ਅਤੇ ${label(puz, b, lang)}`);
  const correct = l3((lang) => txt(pair[0]!, pair[1]!, lang));
  const wrong: L3[] = [];
  const others = puz.persons.filter((x) => !pair.includes(x));
  for (const a of pair) for (const b of nearest(others, (x) => v.pos(x), p).slice(0, 3)) wrong.push(l3((lang) => txt(...([a, b].sort() as [ItemId, ItemId]), lang)));
  const { options, correctIndex } = withOptions(rng, correct, wrong);
  const flat = puz.frame.kind === "FLAT";
  const stem = l3((lang) =>
    flat
      ? L(lang, "Which two persons live in the same flat?", "कौन-से दो व्यक्ति एक ही घर में रहते हैं?", "ਕਿਹੜੇ ਦੋ ਵਿਅਕਤੀ ਇੱਕੋ ਘਰ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ?")
      : L(lang, "Which two persons live on the same floor?", "कौन-से दो व्यक्ति एक ही मंज़िल पर रहते हैं?", "ਕਿਹੜੇ ਦੋ ਵਿਅਕਤੀ ਇੱਕੋ ਮੰਜ਼ਿਲ ਉੱਤੇ ਰਹਿੰਦੇ ਹਨ?"),
  );
  const answer = l3((lang) => `${atSentence(puz, pair[0]!, p, lang)} ${atSentence(puz, pair[1]!, p, lang)}`);
  return { kind: "SHARED_PAIR", stem, options, correctIndex, answer, about: pair };
};

/** "On which floors do X and Y live, respectively?" */
function pairStem(puz: Puzzle, x: ItemId, y: ItemId, lang: Lang): string {
  const a = ref(puz, x, lang, "obl"), b = ref(puz, y, lang, "obl");
  const as = ref(puz, x, lang, "subj"), bs = ref(puz, y, lang, "subj");
  switch (puz.frame.kind) {
    case "FLOOR":
      return L(lang, `On which floors do ${a} and ${b} live, respectively?`, `${a} और ${b} क्रमशः किन मंज़िलों पर रहते हैं?`, `${a} ਅਤੇ ${b} ਕ੍ਰਮਵਾਰ ਕਿਹੜੀਆਂ ਮੰਜ਼ਿਲਾਂ ਉੱਤੇ ਰਹਿੰਦੇ ਹਨ?`);
    case "FLAT":
      return L(lang, `In which flats do ${a} and ${b} live, respectively?`, `${a} और ${b} क्रमशः किन घरों में रहते हैं?`, `${a} ਅਤੇ ${b} ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਘਰਾਂ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ?`);
    case "BOX":
      return L(lang, `At which positions from the bottom are ${as} and ${bs} kept, respectively?`, `${as} और ${bs} नीचे से क्रमशः किन स्थानों पर रखे गए हैं?`, `${as} ਅਤੇ ${bs} ਹੇਠਾਂ ਤੋਂ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਸਥਾਨਾਂ ਉੱਤੇ ਰੱਖੇ ਗਏ ਹਨ?`);
    case "DAY":
      return L(lang, `On which days are the meetings of ${a} and ${b}, respectively?`, `${a} और ${b} की बैठकें क्रमशः किन दिनों को हैं?`, `${a} ਅਤੇ ${b} ਦੀਆਂ ਬੈਠਕਾਂ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਦਿਨਾਂ ਨੂੰ ਹਨ?`);
    case "DAY_SLOT":
      return L(lang, `When are the meetings of ${a} and ${b}, respectively?`, `${a} और ${b} की बैठकें क्रमशः कब हैं?`, `${a} ਅਤੇ ${b} ਦੀਆਂ ਬੈਠਕਾਂ ਕ੍ਰਮਵਾਰ ਕਦੋਂ ਹਨ?`);
    case "MONTH":
      return L(lang, `In which months are the birthdays of ${a} and ${b}, respectively?`, `${a} और ${b} के जन्मदिन क्रमशः किन महीनों में हैं?`, `${a} ਅਤੇ ${b} ਦੇ ਜਨਮਦਿਨ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਮਹੀਨਿਆਂ ਵਿੱਚ ਹਨ?`);
    case "MONTH_DATE":
      return L(lang, `On which dates are the birthdays of ${a} and ${b}, respectively?`, `${a} और ${b} के जन्मदिन क्रमशः किन तारीख़ों को हैं?`, `${a} ਅਤੇ ${b} ਦੇ ਜਨਮਦਿਨ ਕ੍ਰਮਵਾਰ ਕਿਹੜੀਆਂ ਤਾਰੀਖ਼ਾਂ ਨੂੰ ਹਨ?`);
    case "YEAR":
      return L(lang, `In which years were ${a} and ${b} born, respectively?`, `${a} और ${b} का जन्म क्रमशः किन वर्षों में हुआ था?`, `${a} ਅਤੇ ${b} ਦਾ ਜਨਮ ਕ੍ਰਮਵਾਰ ਕਿਹੜੇ ਸਾਲਾਂ ਵਿੱਚ ਹੋਇਆ ਸੀ?`);
  }
}

const TRIPLE_NOUN: Record<string, L3> = {
  FLOOR: { en: "floors", hi: "उनकी मंज़िलों", pa: "ਉਹਨਾਂ ਦੀਆਂ ਮੰਜ਼ਿਲਾਂ" },
  FLAT: { en: "flats", hi: "उनके घरों", pa: "ਉਹਨਾਂ ਦੇ ਘਰਾਂ" },
  BOX: { en: "positions", hi: "उनके स्थानों", pa: "ਉਹਨਾਂ ਦੇ ਸਥਾਨਾਂ" },
  DAY: { en: "meeting days", hi: "उनकी बैठक के दिनों", pa: "ਉਹਨਾਂ ਦੀਆਂ ਬੈਠਕਾਂ ਦੇ ਦਿਨਾਂ" },
  DAY_SLOT: { en: "meeting times", hi: "उनकी बैठक के समय", pa: "ਉਹਨਾਂ ਦੀਆਂ ਬੈਠਕਾਂ ਦੇ ਸਮੇਂ" },
  MONTH: { en: "birthday months", hi: "उनके जन्मदिन के महीनों", pa: "ਉਹਨਾਂ ਦੇ ਜਨਮਦਿਨ ਦੇ ਮਹੀਨਿਆਂ" },
  MONTH_DATE: { en: "birthdays", hi: "उनके जन्मदिन की तारीख़ों", pa: "ਉਹਨਾਂ ਦੇ ਜਨਮਦਿਨ ਦੀਆਂ ਤਾਰੀਖ਼ਾਂ" },
  YEAR: { en: "years of birth", hi: "उनके जन्म के वर्षों", pa: "ਉਹਨਾਂ ਦੇ ਜਨਮ ਦੇ ਸਾਲਾਂ" },
};

/** Two persons, their two positions in order; wrong options swap or shift one. */
const pairMatch: Builder = (v, rng) => {
  const puz = v.puz;
  const ps = rng.shuffle(persons(v));
  const x = ps[0], y = ps.find((z) => z !== x && v.pos(z) !== v.pos(x!));
  if (!x || !y) return undefined;
  const px = v.pos(x), py = v.pos(y);
  const all = Array.from({ length: puz.frame.size }, (_, i) => i);
  const nx = nearest(all.filter((i) => i !== px && i !== py), (i) => i, px)[0];
  const ny = nearest(all.filter((i) => i !== px && i !== py && i !== nx), (i) => i, py)[0];
  if (nx === undefined || ny === undefined) return undefined;
  const opt = (a: number, b: number) => l3((lang) => `${posOption(puz, a, lang)}; ${posOption(puz, b, lang)}`);
  const correct = opt(px, py);
  const options = rng.shuffle([correct, opt(py, px), opt(nx, py), opt(px, ny)]);
  if (new Set(options.map((o) => o.en)).size !== 4) return undefined;
  return {
    kind: "PAIR_MATCH",
    stem: l3((lang) => pairStem(puz, x, y, lang)),
    options,
    correctIndex: options.findIndex((o) => o.en === correct.en),
    answer: l3((lang) => `${atSentence(puz, x, px, lang)} ${atSentence(puz, y, py, lang)}`),
    about: [x, y],
  };
};

/** Three persons matched with their positions; wrong options move the positions round or change one. */
const tripleMatch: Builder = (v, rng) => {
  const puz = v.puz;
  const chosen: ItemId[] = [];
  for (const z of rng.shuffle(persons(v))) {
    if (chosen.every((c) => v.pos(c) !== v.pos(z))) chosen.push(z);
    if (chosen.length === 3) break;
  }
  if (chosen.length < 3) return undefined;
  const [a, b, c] = chosen as [ItemId, ItemId, ItemId];
  const pa = v.pos(a), pb = v.pos(b), pc = v.pos(c);
  const all = Array.from({ length: puz.frame.size }, (_, i) => i);
  const other = nearest(all.filter((i) => i !== pa && i !== pb && i !== pc), (i) => i, pc)[0];
  if (other === undefined) return undefined;
  const opt = (qa: number, qb: number, qc: number) =>
    l3((lang) => [[a, qa], [b, qb], [c, qc]].map(([id, q]) => `${label(puz, id as ItemId, lang)} - ${posOption(puz, q as number, lang)}`).join("; "));
  const correct = opt(pa, pb, pc);
  const options = rng.shuffle([correct, opt(pb, pc, pa), opt(pc, pa, pb), opt(pa, pb, other)]);
  const names = (lang: Lang) => {
    const r = chosen.map((id) => ref(puz, id, lang, "obl"));
    return L(lang, `${r[0]}, ${r[1]} and ${r[2]}`, `${r[0]}, ${r[1]} और ${r[2]}`, `${r[0]}, ${r[1]} ਅਤੇ ${r[2]}`);
  };
  const noun = TRIPLE_NOUN[puz.frame.kind]!;
  const stem = l3((lang) =>
    L(
      lang,
      `Which option correctly matches ${names(lang)} with their ${noun.en}?`,
      `कौन-सा विकल्प ${names(lang)} को ${noun.hi} से सही मिलाता है?`,
      `ਕਿਹੜਾ ਵਿਕਲਪ ${names(lang)} ਨੂੰ ${noun.pa} ਨਾਲ ਸਹੀ ਮਿਲਾਉਂਦਾ ਹੈ?`,
    ),
  );
  return {
    kind: "TRIPLE_MATCH",
    stem,
    options,
    correctIndex: options.findIndex((o) => o.en === correct.en),
    answer: l3((lang) => chosen.map((id) => atSentence(puz, id, v.pos(id), lang)).join(" ")),
    about: chosen,
  };
};

/** "At which position from the bottom is the Blue box kept?": the position of an attribute value. */
const attrPos: Builder = (v, rng) => {
  const puz = v.puz;
  if (puz.attrs.length === 0) return undefined;
  const x = rng.pick(persons(v));
  const a = v.attrOf(x, 0);
  if (!a) return undefined;
  const p = v.pos(a);
  const correct = l3((lang) => posOption(puz, p, lang));
  const others = nearest(Array.from({ length: puz.frame.size }, (_, i) => i).filter((q) => q !== p), (q) => q, p).slice(0, 5);
  const { options, correctIndex } = withOptions(rng, correct, others.map((q) => l3((lang) => posOption(puz, q, lang))));
  return {
    kind: "ATTR_POS",
    stem: l3((lang) => posOfStem(puz, a, lang)),
    options,
    correctIndex,
    answer: l3((lang) => `${linkSentence(puz, x, a, lang)} ${atSentence(puz, x, p, lang)}`),
    about: [x, a],
  };
};

const BUILDERS: Record<QueryKind, Builder> = {
  PAIR_MATCH: pairMatch,
  TRIPLE_MATCH: tripleMatch,
  ATTR_POS: attrPos,
  SHARED_PAIR: sharedPair,
  WHO_AT: whoAt,
  POS_OF: posOf,
  ATTR_OF: attrOf,
  WHO_ATTR: whoAttr,
  BETWEEN_COUNT: betweenCount,
  NEIGHBOR: neighbor,
  ODD_PAIR: oddPair,
  TRUE_STATEMENT: trueStatement,
  COMBINATION: combination,
  VACANT_FLOOR: vacantFloor,
  RANK: rank,
  AGE: age,
};

export function buildQuery(puz: Puzzle, kind: QueryKind, seed: string): Query | undefined {
  const rng = new Rng(`${seed}:${kind}`);
  const v = new View(puz);
  for (let tries = 0; tries < 6; tries += 1) {
    try {
      const q = BUILDERS[kind](v, rng);
      if (q) return q;
    } catch {
      // not enough distractors for this pick; try another
    }
  }
  return undefined;
}

/** Four different questions for one arrangement, in the preferred order, falling back to the rest. */
export function buildQuerySet(puz: Puzzle, preferred: readonly QueryKind[], seed: string, count = 4): Query[] {
  const all = Object.keys(BUILDERS) as QueryKind[];
  const order = [...preferred, ...all.filter((k) => !preferred.includes(k))];
  const out: Query[] = [];
  const stems = new Set<string>();
  for (const k of order) {
    if (out.length >= count) break;
    const q = buildQuery(puz, k, `${seed}:${out.length}`);
    if (!q || stems.has(q.stem.en)) continue;
    stems.add(q.stem.en);
    out.push(q);
  }
  return out;
}

export { LANGS };
