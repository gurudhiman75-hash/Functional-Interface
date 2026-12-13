// Sentence pieces for counting questions, built the same way in English, Hindi and Punjabi.
import { MINUS, t, type L } from "./ven-exam-common.ts";
import { vNeg, vPos, type Scenario } from "./ven-exam-scenarios.ts";

/** A question or statement about some parts of the diagram. idx: positions of the sets (0 = first set). */
export type Query =
  | { k: "only"; i: number }
  | { k: "both" }
  | { k: "pairNot"; i: number; j: number }
  | { k: "all3" }
  | { k: "none" }
  | { k: "atLeastOne" }
  | { k: "exactlyOne" }
  | { k: "exactlyTwo" }
  | { k: "atLeastTwo" }
  | { k: "xNotY"; i: number; j: number }
  | { k: "total"; i: number }
  | { k: "notX"; i: number };

export const bit = (i: number) => 1 << i;
export const popcount = (m: number) => (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1);

export function queryMasks(q: Query, sets: 2 | 3): number[] {
  const all = sets === 3 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3];
  const full = sets === 3 ? 7 : 3;
  switch (q.k) {
    case "only":
      return [bit(q.i)];
    case "both":
      return [3];
    case "pairNot":
      return [bit(q.i) | bit(q.j)];
    case "all3":
      return [7];
    case "none":
      return [0];
    case "atLeastOne":
      return all.filter((m) => m !== 0);
    case "exactlyOne":
      return all.filter((m) => popcount(m) === 1);
    case "exactlyTwo":
      return all.filter((m) => popcount(m) === 2);
    case "atLeastTwo":
      return all.filter((m) => popcount(m) >= 2);
    case "xNotY":
      return all.filter((m) => m & bit(q.i) && !(m & bit(q.j)));
    case "total":
      return all.filter((m) => m & bit(q.i));
    case "notX":
      return all.filter((m) => !(m & bit(q.i)) && (m & full) === m);
  }
}

export function queryKey(q: Query): string {
  return "i" in q ? ("j" in q ? `${q.k}-${q.i}${q.j}` : `${q.k}-${q.i}`) : q.k;
}

/** Item name of the set at position p (A=0, B=1, C=2). */
export const item = (s: Scenario, idx: readonly number[], p: number, l: L) => s.items[idx[p]!]![l];

/** Verb phrase for a query, used both in "How many people …?" and in "So, 25 people …". */
export function phrase(s: Scenario, idx: readonly number[], sets: 2 | 3, q: Query, l: L): string {
  const x = (p: number) => item(s, idx, p, l);
  const v = vPos(s, l);
  const n = vNeg(s, l);
  switch (q.k) {
    case "only":
      return t(l, `${v} only ${x(q.i)}`, `केवल ${x(q.i)} ${v}`, `ਸਿਰਫ਼ ${x(q.i)} ${v}`);
    case "both":
      return t(l, `${v} both ${x(0)} and ${x(1)}`, `${x(0)} और ${x(1)} दोनों ${v}`, `${x(0)} ਅਤੇ ${x(1)} ਦੋਵੇਂ ${v}`);
    case "pairNot": {
      const k = [0, 1, 2].find((p) => p !== q.i && p !== q.j)!;
      return t(
        l,
        `${v} ${x(q.i)} and ${x(q.j)} but not ${x(k)}`,
        `${x(q.i)} और ${x(q.j)} ${v}, लेकिन ${x(k)} नहीं`,
        `${x(q.i)} ਅਤੇ ${x(q.j)} ${v}, ਪਰ ${x(k)} ਨਹੀਂ`,
      );
    }
    case "all3":
      return t(l, `${v} all three`, `तीनों ${v}`, `ਤਿੰਨੇ ${v}`);
    case "none":
      return sets === 2
        ? t(l, `${v} neither ${x(0)} nor ${x(1)}`, `न तो ${x(0)} ${v} और न ही ${x(1)}`, `ਨਾ ਤਾਂ ${x(0)} ${v} ਅਤੇ ਨਾ ਹੀ ${x(1)}`)
        : t(l, `${v} none of the three`, `तीनों में से एक भी ${n}`, `ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਵੀ ${n}`);
    case "atLeastOne":
      return sets === 2
        ? t(l, `${v} at least one of ${x(0)} and ${x(1)}`, `${x(0)} और ${x(1)} में से कम से कम एक ${v}`, `${x(0)} ਅਤੇ ${x(1)} ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ${v}`)
        : t(l, `${v} at least one of the three`, `तीनों में से कम से कम एक ${v}`, `ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ ${v}`);
    case "exactlyOne":
      return sets === 2
        ? t(l, `${v} exactly one of ${x(0)} and ${x(1)}`, `${x(0)} और ${x(1)} में से ठीक एक ${v}`, `${x(0)} ਅਤੇ ${x(1)} ਵਿੱਚੋਂ ਠੀਕ ਇੱਕ ${v}`)
        : t(l, `${v} exactly one of the three`, `तीनों में से ठीक एक ${v}`, `ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਠੀਕ ਇੱਕ ${v}`);
    case "exactlyTwo":
      return t(l, `${v} exactly two of the three`, `तीनों में से ठीक दो ${v}`, `ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਠੀਕ ਦੋ ${v}`);
    case "atLeastTwo":
      return t(l, `${v} at least two of the three`, `तीनों में से कम से कम दो ${v}`, `ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਦੋ ${v}`);
    case "xNotY":
      return t(l, `${v} ${x(q.i)} but not ${x(q.j)}`, `${x(q.i)} ${v}, लेकिन ${x(q.j)} नहीं`, `${x(q.i)} ${v}, ਪਰ ${x(q.j)} ਨਹੀਂ`);
    case "total":
      return t(l, `${v} ${x(q.i)}`, `${x(q.i)} ${v}`, `${x(q.i)} ${v}`);
    case "notX":
      return t(l, `${n} ${x(q.i)}`, `${x(q.i)} ${n}`, `${x(q.i)} ${n}`);
  }
}

export const howMany = (s: Scenario, ph: string, l: L) =>
  t(l, `How many ${s.people.en} ${ph}?`, `कितने ${s.people.hi} ${ph}?`, `ਕਿੰਨੇ ${s.people.pa} ${ph}?`);

export const soCount = (s: Scenario, n: number | string, ph: string, l: L) =>
  t(l, `So, ${n} ${s.people.en} ${ph}.`, `इसलिए, ${n} ${s.people.hi} ${ph}।`, `ਇਸ ਲਈ, ${n} ${s.people.pa} ${ph}।`);

/** Data statement "65 like tea" (the group noun is already in the opening). */
export type Stat =
  | { k: "total"; i: number; n: string }
  | { k: "both"; n: string }
  | { k: "pairIncl"; i: number; j: number; n: string }
  | { k: "all3"; n: string }
  | { k: "none"; n: string }
  | { k: "only"; i: number; n: string }
  | { k: "onlyPair"; i: number; j: number; n: string };

export function statement(s: Scenario, idx: readonly number[], sets: 2 | 3, st: Stat, l: L): string {
  const x = (p: number) => item(s, idx, p, l);
  const v = vPos(s, l);
  const neg = vNeg(s, l);
  const n = st.n;
  switch (st.k) {
    case "total":
      return t(l, `${n} ${v} ${x(st.i)}`, `${n} ${x(st.i)} ${v}`, `${n} ${x(st.i)} ${v}`);
    case "both":
      return t(l, `${n} ${v} both`, `${n} दोनों ${v}`, `${n} ਦੋਵੇਂ ${v}`);
    case "pairIncl":
      return t(l, `${n} ${v} both ${x(st.i)} and ${x(st.j)}`, `${n} ${x(st.i)} और ${x(st.j)} दोनों ${v}`, `${n} ${x(st.i)} ਅਤੇ ${x(st.j)} ਦੋਵੇਂ ${v}`);
    case "all3":
      return t(l, `${n} ${v} all three`, `${n} तीनों ${v}`, `${n} ਤਿੰਨੇ ${v}`);
    case "none":
      return sets === 2
        ? t(l, `${n} ${v} neither`, `${n} दोनों में से एक भी ${neg}`, `${n} ਦੋਵਾਂ ਵਿੱਚੋਂ ਇੱਕ ਵੀ ${neg}`)
        : t(l, `${n} ${v} none of the three`, `${n} तीनों में से एक भी ${neg}`, `${n} ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਵੀ ${neg}`);
    case "only":
      return t(l, `${n} ${v} only ${x(st.i)}`, `${n} केवल ${x(st.i)} ${v}`, `${n} ਸਿਰਫ਼ ${x(st.i)} ${v}`);
    case "onlyPair":
      return t(l, `${n} ${v} only ${x(st.i)} and ${x(st.j)}`, `${n} केवल ${x(st.i)} और ${x(st.j)} ${v}`, `${n} ਸਿਰਫ਼ ${x(st.i)} ਅਤੇ ${x(st.j)} ${v}`);
  }
}

/** Short name of a part of the diagram, used at the start of an explanation line. */
export function partName(s: Scenario, idx: readonly number[], sets: 2 | 3, m: number, l: L): string {
  const x = (p: number) => item(s, idx, p, l).replace(/^the /, "");
  const ones = [0, 1, 2].filter((p) => m & bit(p));
  if (m === 0) return sets === 2 ? t(l, "Neither", "दोनों में से कोई नहीं", "ਦੋਵਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ") : t(l, "None of the three", "तीनों में से कोई नहीं", "ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ");
  if (ones.length === 1) return t(l, `Only ${x(ones[0]!)}`, `केवल ${x(ones[0]!)}`, `ਸਿਰਫ਼ ${x(ones[0]!)}`);
  if (ones.length === 3) return t(l, "All three", "तीनों", "ਤਿੰਨੇ");
  if (sets === 2) return t(l, "Both", "दोनों", "ਦੋਵੇਂ");
  return t(l, `Only ${x(ones[0]!)} and ${x(ones[1]!)}`, `केवल ${x(ones[0]!)} और ${x(ones[1]!)}`, `ਸਿਰਫ਼ ${x(ones[0]!)} ਅਤੇ ${x(ones[1]!)}`);
}

export const totalName = (s: Scenario, idx: readonly number[], p: number, l: L) => {
  const x = item(s, idx, p, l).replace(/^the /, "");
  return t(l, `All who ${vPos(s, l)} ${x}`, `${x} वाले सभी`, `${x} ਵਾਲੇ ਸਾਰੇ`);
};

export const unionName = (sets: 2 | 3, l: L) =>
  sets === 2 ? t(l, "At least one of the two", "दोनों में से कम से कम एक", "ਦੋਵਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ") : t(l, "At least one of the three", "तीनों में से कम से कम एक", "ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਘੱਟੋ-ਘੱਟ ਇੱਕ");

/** Name of the whole asked group, for the answer line. */
export function queryName(s: Scenario, idx: readonly number[], sets: 2 | 3, q: Query, l: L): string {
  const masks = queryMasks(q, sets);
  if (masks.length === 1) return partName(s, idx, sets, masks[0]!, l);
  const x = (p: number) => item(s, idx, p, l).replace(/^the /, "");
  switch (q.k) {
    case "atLeastOne":
      return unionName(sets, l);
    case "exactlyOne":
      return t(l, "Exactly one", "ठीक एक", "ਠੀਕ ਇੱਕ");
    case "exactlyTwo":
      return t(l, "Exactly two", "ठीक दो", "ਠੀਕ ਦੋ");
    case "atLeastTwo":
      return t(l, "At least two", "कम से कम दो", "ਘੱਟੋ-ਘੱਟ ਦੋ");
    case "xNotY":
      return t(l, `${capFirst(x(q.i))} but not ${x(q.j)}`, `${x(q.i)}, लेकिन ${x(q.j)} नहीं`, `${x(q.i)}, ਪਰ ${x(q.j)} ਨਹੀਂ`);
    case "total":
      return totalName(s, idx, q.i, l);
    case "notX":
      return t(l, `Not ${x(q.i)}`, `${x(q.i)} नहीं`, `${x(q.i)} ਨਹੀਂ`);
    default:
      return partName(s, idx, sets, masks[0]!, l);
  }
}

const capFirst = (s: string) => (s ? s[0]!.toUpperCase() + s.slice(1) : s);

export const minus = (xs: readonly (number | string)[]) => xs.join(` ${MINUS} `);
export const plus = (xs: readonly (number | string)[]) => xs.join(" + ");
