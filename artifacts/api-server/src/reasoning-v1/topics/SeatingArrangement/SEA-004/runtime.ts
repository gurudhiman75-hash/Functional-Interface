import {
  buildPuzzle, permutations, pick, posOf, rng, shuffle,
  type Clue, type Globals, type Lang, type Person,
} from "./engine";
import { listNames, name, pick3, renderClue, renderGlobals, rowText, setupLine } from "./text";

export const SEA_004_PACKAGE_ID = "SEA-004" as const;
export const SEA_004_CHECKPOINTS = ["SEA-CP-016", "SEA-CP-017", "SEA-CP-018", "SEA-CP-019"] as const;
export const SEA_004_QL_IDS = [
  "SEA-QL-052", "SEA-QL-053", "SEA-QL-054", "SEA-QL-055", "SEA-QL-056",
  "SEA-QL-057", "SEA-QL-058", "SEA-QL-059", "SEA-QL-060",
] as const;
export type Sea004QlId = (typeof SEA_004_QL_IDS)[number];

export const CHECKPOINT_OF: Record<Sea004QlId, (typeof SEA_004_CHECKPOINTS)[number]> = {
  "SEA-QL-052": "SEA-CP-016", "SEA-QL-053": "SEA-CP-016",
  "SEA-QL-054": "SEA-CP-017", "SEA-QL-055": "SEA-CP-017", "SEA-QL-056": "SEA-CP-017",
  "SEA-QL-057": "SEA-CP-018", "SEA-QL-058": "SEA-CP-018",
  "SEA-QL-059": "SEA-CP-019", "SEA-QL-060": "SEA-CP-019",
};

export interface Sea004Question {
  qlId: Sea004QlId;
  checkpointId: (typeof SEA_004_CHECKPOINTS)[number];
  difficulty: "EASY" | "MEDIUM" | "HARD";
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  structuredPrompt: Record<string, unknown>;
}

const LETTERS = "ABCDEFGHJK".split("");
const NAMES: Person[] = [
  { id: "Aarav", g: "M", en: "Aarav", hi: "आरव", pa: "ਆਰਵ" },
  { id: "Rohan", g: "M", en: "Rohan", hi: "रोहन", pa: "ਰੋਹਨ" },
  { id: "Arjun", g: "M", en: "Arjun", hi: "अर्जुन", pa: "ਅਰਜੁਨ" },
  { id: "Karan", g: "M", en: "Karan", hi: "करण", pa: "ਕਰਨ" },
  { id: "Kabir", g: "M", en: "Kabir", hi: "कबीर", pa: "ਕਬੀਰ" },
  { id: "Yash", g: "M", en: "Yash", hi: "यश", pa: "ਯਸ਼" },
  { id: "Aditi", g: "F", en: "Aditi", hi: "अदिति", pa: "ਅਦਿਤੀ" },
  { id: "Mehak", g: "F", en: "Mehak", hi: "महक", pa: "ਮਹਿਕ" },
  { id: "Simran", g: "F", en: "Simran", hi: "सिमरन", pa: "ਸਿਮਰਨ" },
  { id: "Isha", g: "F", en: "Isha", hi: "ईशा", pa: "ਈਸ਼ਾ" },
  { id: "Neha", g: "F", en: "Neha", hi: "नेहा", pa: "ਨੇਹਾ" },
  { id: "Zoya", g: "F", en: "Zoya", hi: "ज़ोया", pa: "ਜ਼ੋਇਆ" },
];
const SPORTS = [
  { en: "cricket", hi: "क्रिकेट", pa: "ਕ੍ਰਿਕਟ" }, { en: "hockey", hi: "हॉकी", pa: "ਹਾਕੀ" },
  { en: "football", hi: "फ़ुटबॉल", pa: "ਫੁੱਟਬਾਲ" }, { en: "tennis", hi: "टेनिस", pa: "ਟੈਨਿਸ" },
  { en: "chess", hi: "शतरंज", pa: "ਸ਼ਤਰੰਜ" }, { en: "kabaddi", hi: "कबड्डी", pa: "ਕਬੱਡੀ" },
];
const COLOURS = [
  { en: "red", hi: "लाल", pa: "ਲਾਲ" }, { en: "blue", hi: "नीला", pa: "ਨੀਲਾ" },
  { en: "green", hi: "हरा", pa: "ਹਰਾ" }, { en: "yellow", hi: "पीला", pa: "ਪੀਲਾ" },
  { en: "white", hi: "सफ़ेद", pa: "ਚਿੱਟਾ" }, { en: "black", hi: "काला", pa: "ਕਾਲਾ" },
];

type Diff = "EASY" | "MEDIUM" | "HARD";

function letterPeople(n: number, next: () => number): Person[] {
  return shuffle(LETTERS, next).slice(0, n).map((x) => ({ id: x, g: "N" as const, en: x, hi: x, pa: x }));
}

function mcq<T>(answer: T, pool: readonly T[], fmt: (v: T) => string, next: () => number): { options: string[]; correctIndex: number } {
  const others = shuffle(pool.filter((v) => fmt(v) !== fmt(answer)), next).slice(0, 3);
  const opts = shuffle([answer, ...others], next);
  return { options: opts.map(fmt), correctIndex: opts.findIndex((v) => fmt(v) === fmt(answer)) };
}
function numberOptions(answer: number, lo: number, hi: number, next: () => number) {
  const pool: number[] = [];
  for (let v = lo; v <= hi; v++) pool.push(v);
  return mcq(answer, pool, String, next);
}

function cluesBlock(people: readonly Person[], clues: readonly Clue[], g: Globals, l: Lang): string {
  const all = [...clues.map((c) => renderClue(c, people, l)), ...renderGlobals(g, people, l)];
  return all.map((t, i) => `${i + 1}. ${t}`).join("\n");
}
function clueCheckLines(people: readonly Person[], clues: readonly Clue[], g: Globals, l: Lang): string {
  const all = [...clues.map((c) => renderClue(c, people, l)), ...renderGlobals(g, people, l)];
  return all.map((t, i) => `${i + 1}) ${t} ✓`).join("\n");
}

function arrangementHeader(l: Lang) {
  return pick3(l, "Using all the clues together, the row (left to right) is:", "सभी संकेतों को साथ मिलाने पर पंक्ति (बाएँ से दाएँ) इस प्रकार है:", "ਸਾਰੇ ਸੰਕੇਤਾਂ ਨੂੰ ਇਕੱਠਾ ਕਰਨ ਨਾਲ ਕਤਾਰ (ਖੱਬੇ ਤੋਂ ਸੱਜੇ) ਇਸ ਤਰ੍ਹਾਂ ਹੈ:");
}
function checkHeader(l: Lang) {
  return pick3(l, "Every clue is satisfied by this row:", "यह पंक्ति प्रत्येक संकेत को पूरा करती है:", "ਇਹ ਕਤਾਰ ਹਰ ਸੰਕੇਤ ਨੂੰ ਪੂਰਾ ਕਰਦੀ ਹੈ:");
}

function difficultyFor(qlId: Sea004QlId, variant: number): { n: number; difficulty: Diff } {
  const v = variant;
  switch (qlId) {
    case "SEA-QL-052": case "SEA-QL-053": return [{ n: 6, difficulty: "EASY" as Diff }, { n: 7, difficulty: "MEDIUM" as Diff }, { n: 8, difficulty: "HARD" as Diff }][v % 3]!;
    case "SEA-QL-054": case "SEA-QL-056": return v % 2 ? { n: 7, difficulty: "MEDIUM" } : { n: 6, difficulty: "EASY" };
    case "SEA-QL-055": return v % 2 ? { n: 7, difficulty: "MEDIUM" } : { n: 5, difficulty: "EASY" };
    case "SEA-QL-057": case "SEA-QL-058": return v % 2 ? { n: 8, difficulty: "HARD" } : { n: 6, difficulty: "MEDIUM" };
    case "SEA-QL-059": case "SEA-QL-060": return v % 2 ? { n: 6, difficulty: "HARD" } : { n: 5, difficulty: "MEDIUM" };
  }
}

function buildRow(people: Person[], g: Globals, next: () => number) {
  for (let attempt = 0; attempt < 60; attempt++) {
    const p = buildPuzzle(people, g, next, people.length + 4);
    if (p) return p;
  }
  throw new Error("SEA-004 could not build a unique puzzle");
}

/* ---------- two-attribute layer (QL-059/060) ---------- */
type AttrClue =
  | { k: "P_COL"; p: number; c: number }
  | { k: "P_SPORT"; p: number; s: number }
  | { k: "REL_COL"; of: number; right: boolean; c: number }
  | { k: "REL_SPORT"; of: number; right: boolean; s: number }
  | { k: "LINK"; c: number; s: number };

function attrHolds(c: AttrClue, sport: readonly number[], colour: readonly number[], pos: readonly number[], order: readonly number[]): boolean {
  switch (c.k) {
    case "P_COL": return colour[c.p] === c.c;
    case "P_SPORT": return sport[c.p] === c.s;
    case "REL_COL": { const s = pos[c.of]! + (c.right ? 1 : -1); return s >= 0 && s < order.length && colour[order[s]!] === c.c; }
    case "REL_SPORT": { const s = pos[c.of]! + (c.right ? 1 : -1); return s >= 0 && s < order.length && sport[order[s]!] === c.s; }
    case "LINK": { const p1 = colour.indexOf(c.c); return sport[p1] === c.s; }
  }
}

function attrCount(clues: readonly AttrClue[], perms: readonly number[][], pos: readonly number[], order: readonly number[]): number {
  const unary = clues.filter((c) => c.k !== "LINK");
  const links = clues.filter((c) => c.k === "LINK");
  const dummy = perms[0]!;
  const sv = perms.filter((s) => unary.every((c) => (c.k === "P_SPORT" || c.k === "REL_SPORT") ? attrHolds(c, s, dummy, pos, order) : true));
  const cv = perms.filter((cp) => unary.every((c) => (c.k === "P_COL" || c.k === "REL_COL") ? attrHolds(c, dummy, cp, pos, order) : true));
  if (!links.length) return sv.length * cv.length;
  let count = 0;
  for (const s of sv) for (const cp of cv) if (links.every((c) => attrHolds(c, s, cp, pos, order))) { count++; if (count > 1) return count; }
  return count;
}

function randomAttrClue(sport: readonly number[], colour: readonly number[], pos: readonly number[], order: readonly number[], next: () => number): AttrClue {
  const n = order.length;
  for (;;) {
    const kind = pick(["P_COL", "P_SPORT", "REL_COL", "REL_SPORT", "LINK", "LINK", "REL_COL", "REL_SPORT"] as const, next);
    const p = Math.floor(next() * n);
    if (kind === "P_COL") return { k: kind, p, c: colour[p]! };
    if (kind === "P_SPORT") return { k: kind, p, s: sport[p]! };
    if (kind === "LINK") return { k: kind, c: colour[p]!, s: sport[p]! };
    const right = next() < 0.5;
    const s = pos[p]! + (right ? 1 : -1);
    if (s < 0 || s >= n) continue;
    const q = order[s]!;
    return kind === "REL_COL" ? { k: kind, of: p, right, c: colour[q]! } : { k: kind, of: p, right, s: sport[q]! };
  }
}

function renderAttr(c: AttrClue, people: readonly Person[], l: Lang, col: (i: number) => string, sp: (i: number) => string): string {
  const P = (i: number) => name(people[i]!, l);
  switch (c.k) {
    case "P_COL": return pick3(l, `${P(c.p)} likes ${col(c.c)}.`, `${P(c.p)} को ${col(c.c)} रंग पसंद है।`, `${P(c.p)} ਨੂੰ ${col(c.c)} ਰੰਗ ਪਸੰਦ ਹੈ।`);
    case "P_SPORT": return pick3(l, `${P(c.p)} plays ${sp(c.s)}.`, `${P(c.p)} ${sp(c.s)} खेलता है।`, `${P(c.p)} ${sp(c.s)} ਖੇਡਦਾ ਹੈ।`);
    case "REL_COL": return pick3(l,
      `The person sitting immediately to the ${c.right ? "right" : "left"} of ${P(c.of)} likes ${col(c.c)}.`,
      `${P(c.of)} के ठीक ${c.right ? "दाएँ" : "बाएँ"} बैठे व्यक्ति को ${col(c.c)} रंग पसंद है।`,
      `${P(c.of)} ਦੇ ਬਿਲਕੁਲ ${c.right ? "ਸੱਜੇ" : "ਖੱਬੇ"} ਬੈਠੇ ਵਿਅਕਤੀ ਨੂੰ ${col(c.c)} ਰੰਗ ਪਸੰਦ ਹੈ।`);
    case "REL_SPORT": return pick3(l,
      `The person sitting immediately to the ${c.right ? "right" : "left"} of ${P(c.of)} plays ${sp(c.s)}.`,
      `${P(c.of)} के ठीक ${c.right ? "दाएँ" : "बाएँ"} बैठा व्यक्ति ${sp(c.s)} खेलता है।`,
      `${P(c.of)} ਦੇ ਬਿਲਕੁਲ ${c.right ? "ਸੱਜੇ" : "ਖੱਬੇ"} ਬੈਠਾ ਵਿਅਕਤੀ ${sp(c.s)} ਖੇਡਦਾ ਹੈ।`);
    case "LINK": return pick3(l, `The person who likes ${col(c.c)} plays ${sp(c.s)}.`, `जिसे ${col(c.c)} रंग पसंद है, वह ${sp(c.s)} खेलता है।`, `ਜਿਸਨੂੰ ${col(c.c)} ਰੰਗ ਪਸੰਦ ਹੈ, ਉਹ ${sp(c.s)} ਖੇਡਦਾ ਹੈ।`);
  }
}

/* ---------- generator ---------- */
export function generateSea004Question(qlId: Sea004QlId, l: Lang, seed: number): Sea004Question {
  const next = rng(seed * 31 + Number(qlId.slice(-3)));
  const variant = Math.floor(next() * 1000);
  const { n, difficulty } = difficultyFor(qlId, variant);
  const checkpointId = CHECKPOINT_OF[qlId];
  const isNamed = qlId === "SEA-QL-057" || qlId === "SEA-QL-058";

  let people: Person[];
  const g: Globals = {};
  if (isNamed) {
    const men = shuffle(NAMES.filter((p) => p.g === "M"), next).slice(0, n / 2);
    const women = shuffle(NAMES.filter((p) => p.g === "F"), next).slice(0, n / 2);
    people = shuffle([...men, ...women], next);
    if (qlId === "SEA-QL-057") g.alternate = true;
    else {
      const idxM = people.map((p, i) => (p.g === "M" ? i : -1)).filter((i) => i >= 0);
      const idxF = people.map((p, i) => (p.g === "F" ? i : -1)).filter((i) => i >= 0);
      const f = shuffle(idxF, next);
      g.couples = idxM.map((m, i) => [m, f[i]!] as [number, number]);
    }
  } else {
    people = letterPeople(n, next);
  }

  const { order, clues } = buildRow(people, g, next);
  const pos = posOf(order);
  const P = (i: number) => name(people[i]!, l);
  const sequence = order;
  let hint: string | null = null;
  let questionText = "";
  let options: string[] = [];
  let correctIndex = 0;
  let working = "";
  let attrBlock = "";
  let attrCheck = "";
  let attrClues: AttrClue[] = [];
  let query: Record<string, unknown> = {};
  let attrRender: (c: AttrClue) => string = () => "";
  let sportOf: number[] = [];
  let sportSub: number[] = [];
  let colourSub: number[] = [];
  let colourOf: number[] = [];

  const letterNames = people.map((_, i) => i);

  if (qlId === "SEA-QL-052") {
    const alpha = [...order].sort((a, b) => people[a]!.en.localeCompare(people[b]!.en));
    const kept = order.map((p, s) => (alpha[s] === p ? p : -1)).filter((x) => x >= 0);
    query = { kind: "ALPHA_FIXED" };
    const m = numberOptions(kept.length, 0, n, next);
    options = m.options; correctIndex = m.correctIndex;
    questionText = pick3(l,
      "If all of them are rearranged in alphabetical order from left to right, how many persons will remain at their original positions?",
      "यदि सभी को बाएँ से दाएँ वर्णमाला क्रम में पुनः व्यवस्थित किया जाए, तो कितने व्यक्ति अपने मूल स्थान पर रहेंगे?",
      "ਜੇ ਸਾਰਿਆਂ ਨੂੰ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਦੁਬਾਰਾ ਬਿਠਾਇਆ ਜਾਵੇ, ਤਾਂ ਕਿੰਨੇ ਵਿਅਕਤੀ ਆਪਣੇ ਅਸਲ ਸਥਾਨ 'ਤੇ ਰਹਿਣਗੇ?");
    working = pick3(l,
      `Original row: ${rowText(order, people, l)}\nAlphabetical row: ${rowText(alpha, people, l)}\nPositions that match: ${kept.length ? kept.map(P).join(", ") : "none"}.\nSo ${kept.length} ${kept.length === 1 ? "person remains" : "persons remain"} at the original position.`,
      `मूल पंक्ति: ${rowText(order, people, l)}\nवर्णमाला क्रम में पंक्ति: ${rowText(alpha, people, l)}\nजिनका स्थान नहीं बदला: ${kept.length ? kept.map(P).join(", ") : "कोई नहीं"}।\nअतः ${kept.length} व्यक्ति अपने मूल स्थान पर रहते हैं।`,
      `ਅਸਲ ਕਤਾਰ: ${rowText(order, people, l)}\nਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਕਤਾਰ: ${rowText(alpha, people, l)}\nਜਿਨ੍ਹਾਂ ਦਾ ਸਥਾਨ ਨਹੀਂ ਬਦਲਿਆ: ${kept.length ? kept.map(P).join(", ") : "ਕੋਈ ਨਹੀਂ"}।\nਇਸ ਲਈ ${kept.length} ਵਿਅਕਤੀ ਆਪਣੇ ਅਸਲ ਸਥਾਨ 'ਤੇ ਰਹਿੰਦੇ ਹਨ।`);
  } else if (qlId === "SEA-QL-053") {
    // pick x,y,z with z not at the right end after the swap
    const idx = shuffle(letterNames, next);
    let x = idx[0]!, y = idx[1]!, z = idx[2]!;
    const swapped = [...order];
    swapped[pos[x]!] = y; swapped[pos[y]!] = x;
    for (const cand of idx.slice(2)) {
      const sp2 = posOf(swapped);
      if (sp2[cand]! < n - 1) { z = cand; break; }
    }
    const sp = posOf(swapped);
    const right = swapped[sp[z]! + 1]!;
    query = { kind: "SWAP_RIGHT_OF", x, y, z };
    const m = mcq(right, letterNames.filter((i) => i !== z), P, next);
    options = m.options; correctIndex = m.correctIndex;
    questionText = pick3(l,
      `If ${P(x)} and ${P(y)} interchange their positions, who will sit immediately to the right of ${P(z)}?`,
      `यदि ${P(x)} और ${P(y)} अपने स्थान आपस में बदल लें, तो ${P(z)} के ठीक दाएँ कौन बैठेगा?`,
      `ਜੇ ${P(x)} ਅਤੇ ${P(y)} ਆਪਣੇ ਸਥਾਨ ਆਪਸ ਵਿੱਚ ਬਦਲ ਲੈਣ, ਤਾਂ ${P(z)} ਦੇ ਬਿਲਕੁਲ ਸੱਜੇ ਪਾਸੇ ਕੌਣ ਬੈਠੇਗਾ?`);
    working = pick3(l,
      `Original row: ${rowText(order, people, l)}\nAfter ${P(x)} and ${P(y)} exchange seats: ${rowText(swapped, people, l)}\nImmediately to the right of ${P(z)} is ${P(right)}.`,
      `मूल पंक्ति: ${rowText(order, people, l)}\n${P(x)} और ${P(y)} के स्थान बदलने के बाद: ${rowText(swapped, people, l)}\n${P(z)} के ठीक दाएँ ${P(right)} है।`,
      `ਅਸਲ ਕਤਾਰ: ${rowText(order, people, l)}\n${P(x)} ਅਤੇ ${P(y)} ਦੇ ਸਥਾਨ ਬਦਲਣ ਤੋਂ ਬਾਅਦ: ${rowText(swapped, people, l)}\n${P(z)} ਦੇ ਬਿਲਕੁਲ ਸੱਜੇ ਪਾਸੇ ${P(right)} ਹੈ।`);
  } else if (qlId === "SEA-QL-054") {
    const cands = letterNames.filter((i) => pos[i]! < n - 1 && pos[i]! > 0);
    const x = pick(cands, next);
    const ans = n - 1 - pos[x]!;
    query = { kind: "RIGHT_COUNT", x };
    const m = numberOptions(ans, 0, n - 1, next);
    options = m.options; correctIndex = m.correctIndex;
    questionText = pick3(l, `How many persons sit to the right of ${P(x)}?`, `${P(x)} के दाईं ओर कितने व्यक्ति बैठे हैं?`, `${P(x)} ਦੇ ਸੱਜੇ ਪਾਸੇ ਕਿੰਨੇ ਵਿਅਕਤੀ ਬੈਠੇ ਹਨ?`);
    working = pick3(l,
      `${P(x)} is at position ${pos[x]! + 1} from the left in a row of ${n}, so ${n} − ${pos[x]! + 1} = ${ans} ${ans === 1 ? "person sits" : "persons sit"} to the right.`,
      `${n} व्यक्तियों की पंक्ति में ${P(x)} बाएँ से ${pos[x]! + 1} वें स्थान पर है, इसलिए दाईं ओर ${n} − ${pos[x]! + 1} = ${ans} व्यक्ति हैं।`,
      `${n} ਵਿਅਕਤੀਆਂ ਦੀ ਕਤਾਰ ਵਿੱਚ ${P(x)} ਖੱਬੇ ਤੋਂ ${pos[x]! + 1}ਵੇਂ ਸਥਾਨ 'ਤੇ ਹੈ, ਇਸ ਲਈ ਸੱਜੇ ਪਾਸੇ ${n} − ${pos[x]! + 1} = ${ans} ਵਿਅਕਤੀ ਹਨ।`);
  } else if (qlId === "SEA-QL-055") {
    const mid = order[(n - 1) / 2]!;
    query = { kind: "MIDDLE" };
    const m = mcq(mid, letterNames, P, next);
    options = m.options; correctIndex = m.correctIndex;
    questionText = pick3(l, "Who sits exactly in the middle of the row?", "पंक्ति के ठीक बीच में कौन बैठा है?", "ਕਤਾਰ ਦੇ ਬਿਲਕੁਲ ਵਿਚਕਾਰ ਕੌਣ ਬੈਠਾ ਹੈ?");
    working = pick3(l,
      `The row has ${n} persons, so the middle seat is position ${(n + 1) / 2}. ${P(mid)} sits there.`,
      `पंक्ति में ${n} व्यक्ति हैं, इसलिए बीच की सीट ${(n + 1) / 2} वाँ स्थान है। वहाँ ${P(mid)} बैठा है।`,
      `ਕਤਾਰ ਵਿੱਚ ${n} ਵਿਅਕਤੀ ਹਨ, ਇਸ ਲਈ ਵਿਚਕਾਰਲੀ ਸੀਟ ${(n + 1) / 2}ਵਾਂ ਸਥਾਨ ਹੈ। ਉੱਥੇ ${P(mid)} ਬੈਠਾ ਹੈ।`);
  } else if (qlId === "SEA-QL-056") {
    const cands = letterNames.filter((i) => pos[i]! < n - 1 && pos[i]! > 0);
    const x = pick(cands, next);
    const ans = n - pos[x]!;
    query = { kind: "POS_FROM_RIGHT", x };
    const m = numberOptions(ans, 1, n, next);
    options = m.options; correctIndex = m.correctIndex;
    questionText = pick3(l, `What is the position of ${P(x)} from the right end of the row?`, `पंक्ति के दाएँ छोर से ${P(x)} का स्थान कौन-सा है?`, `ਕਤਾਰ ਦੇ ਸੱਜੇ ਸਿਰੇ ਤੋਂ ${P(x)} ਦਾ ਸਥਾਨ ਕਿਹੜਾ ਹੈ?`);
    working = pick3(l,
      `From the left, ${P(x)} is at position ${pos[x]! + 1}. From the right the position is ${n} − ${pos[x]! + 1} + 1 = ${ans}.`,
      `बाएँ से ${P(x)} ${pos[x]! + 1} वें स्थान पर है। दाएँ से स्थान ${n} − ${pos[x]! + 1} + 1 = ${ans} है।`,
      `ਖੱਬੇ ਤੋਂ ${P(x)} ${pos[x]! + 1}ਵੇਂ ਸਥਾਨ 'ਤੇ ਹੈ। ਸੱਜੇ ਤੋਂ ਸਥਾਨ ${n} − ${pos[x]! + 1} + 1 = ${ans} ਹੈ।`);
  } else if (qlId === "SEA-QL-057" || qlId === "SEA-QL-058") {
    const left = next() < 0.5;
    const cands = letterNames.filter((i) => (left ? pos[i]! > 0 : pos[i]! < n - 1));
    const z = pick(cands, next);
    const ans = order[pos[z]! + (left ? -1 : 1)]!;
    query = { kind: "NEIGHBOUR", z, left };
    const m = mcq(ans, letterNames.filter((i) => i !== z), P, next);
    options = m.options; correctIndex = m.correctIndex;
    questionText = left
      ? pick3(l, `Who sits immediately to the left of ${P(z)}?`, `${P(z)} के ठीक बाएँ कौन बैठा है?`, `${P(z)} ਦੇ ਬਿਲਕੁਲ ਖੱਬੇ ਪਾਸੇ ਕੌਣ ਬੈਠਾ ਹੈ?`)
      : pick3(l, `Who sits immediately to the right of ${P(z)}?`, `${P(z)} के ठीक दाएँ कौन बैठा है?`, `${P(z)} ਦੇ ਬਿਲਕੁਲ ਸੱਜੇ ਪਾਸੇ ਕੌਣ ਬੈਠਾ ਹੈ?`);
    working = pick3(l,
      `In the row, ${P(ans)} sits immediately to the ${left ? "left" : "right"} of ${P(z)}.`,
      `पंक्ति में ${P(z)} के ठीक ${left ? "बाएँ" : "दाएँ"} ${P(ans)} बैठा है।`,
      `ਕਤਾਰ ਵਿੱਚ ${P(z)} ਦੇ ਬਿਲਕੁਲ ${left ? "ਖੱਬੇ" : "ਸੱਜੇ"} ਪਾਸੇ ${P(ans)} ਬੈਠਾ ਹੈ।`);
    if (qlId === "SEA-QL-057") {
      working += "\n" + pick3(l, "Because men and women alternate, the genders in the row go M, F, M, F… or F, M, F, M…, which is also why the gender clue removes half of the possible rows.",
        "क्योंकि पुरुष और महिलाएँ बारी-बारी से बैठे हैं, पंक्ति में लिंग का क्रम पु, म, पु, म… या म, पु, म, पु… होता है; इसी से आधी व्यवस्थाएँ पहले ही हट जाती हैं।",
        "ਕਿਉਂਕਿ ਮਰਦ ਅਤੇ ਔਰਤਾਂ ਵਾਰੀ-ਵਾਰੀ ਬੈਠੇ ਹਨ, ਕਤਾਰ ਵਿੱਚ ਲਿੰਗ ਦਾ ਕ੍ਰਮ ਮ, ਔ, ਮ, ਔ… ਜਾਂ ਔ, ਮ, ਔ, ਮ… ਹੁੰਦਾ ਹੈ; ਇਸ ਨਾਲ ਅੱਧੀਆਂ ਵਿਵਸਥਾਵਾਂ ਪਹਿਲਾਂ ਹੀ ਹਟ ਜਾਂਦੀਆਂ ਹਨ।");
    }
  } else {
    // QL-059 / QL-060: two attribute layers over the solved order
    const perms = permutations(n);
    const sub = (arr: readonly unknown[]) => shuffle(arr.map((_, i) => i), next).slice(0, n);
    sportSub = sub(SPORTS); colourSub = sub(COLOURS);
    sportOf = shuffle(letterNames, next); colourOf = shuffle(letterNames, next);
    let found: AttrClue[] | null = null;
    for (let attempt = 0; attempt < 40 && !found; attempt++) {
      const cl: AttrClue[] = [];
      let guard = 0;
      while (attrCount(cl, perms, pos, order) > 1 && guard++ < 24) cl.push(randomAttrClue(sportOf, colourOf, pos, order, next));
      if (attrCount(cl, perms, pos, order) === 1) {
        for (const c of shuffle(cl, next)) {
          const rest = cl.filter((x) => x !== c);
          if (attrCount(rest, perms, pos, order) === 1) cl.splice(cl.indexOf(c), 1);
        }
        if (cl.length <= n + 4) found = cl;
      }
    }
    if (!found) throw new Error("SEA-004 could not build a unique attribute layer");
    attrClues = found;
    // Attribute values are ranks 0..n-1 (so uniqueness is checked over n! assignments);
    // the subset arrays map each rank to its real sport / colour name.
    const colName = (rank: number) => COLOURS[colourSub[rank]!]![l];
    const spName = (rank: number) => SPORTS[sportSub[rank]!]![l];
    const colLabel = (p: number) => colName(colourOf[p]!);
    const spLabel = (p: number) => spName(sportOf[p]!);
    if (qlId === "SEA-QL-059") {
      const targetColour = pick(letterNames, next);
      const ans = targetColour;
      query = { kind: "WHO_LIKES", colourRank: colourOf[ans] };
      const m = mcq(ans, letterNames, P, next);
      options = m.options; correctIndex = m.correctIndex;
      questionText = pick3(l, `Who likes ${colLabel(ans)}?`, `${colLabel(ans)} रंग किसे पसंद है?`, `${colLabel(ans)} ਰੰਗ ਕਿਸਨੂੰ ਪਸੰਦ ਹੈ?`);
      working = pick3(l, `From the table, ${P(ans)} likes ${colLabel(ans)}.`, `तालिका से, ${colLabel(ans)} रंग ${P(ans)} को पसंद है।`, `ਸਾਰਣੀ ਤੋਂ, ${colLabel(ans)} ਰੰਗ ${P(ans)} ਨੂੰ ਪਸੰਦ ਹੈ।`);
    } else {
      const who = pick(letterNames, next);
      const ansCol = colourOf[who]!;
      query = { kind: "COLOUR_OF_SPORT", sportRank: sportOf[who] };
      const m = mcq(ansCol, colourOf, colName, next);
      options = m.options; correctIndex = m.correctIndex;
      questionText = pick3(l, `Which colour does the person who plays ${spLabel(who)} like?`, `जो ${spLabel(who)} खेलता है, उसे कौन-सा रंग पसंद है?`, `ਜੋ ${spLabel(who)} ਖੇਡਦਾ ਹੈ, ਉਸਨੂੰ ਕਿਹੜਾ ਰੰਗ ਪਸੰਦ ਹੈ?`);
      working = pick3(l, `The person who plays ${spLabel(who)} is ${P(who)}, who likes ${colLabel(who)}.`, `${spLabel(who)} खेलने वाला व्यक्ति ${P(who)} है, जिसे ${colLabel(who)} रंग पसंद है।`, `${spLabel(who)} ਖੇਡਣ ਵਾਲਾ ਵਿਅਕਤੀ ${P(who)} ਹੈ, ਜਿਸਨੂੰ ${colLabel(who)} ਰੰਗ ਪਸੰਦ ਹੈ।`);
    }
    const head = pick3(l, ["Position", "Person", "Sport", "Colour"], ["स्थान", "व्यक्ति", "खेल", "रंग"], ["ਸਥਾਨ", "ਵਿਅਕਤੀ", "ਖੇਡ", "ਰੰਗ"]);
    attrBlock = `${head.join(" | ")}\n` + order.map((p, s) => `${s + 1} | ${P(p)} | ${spLabel(p)} | ${colLabel(p)}`).join("\n");
    attrRender = (c) => renderAttr(c, people, l, colName, spName);
    attrCheck = attrClues.map((c, i) => `${clues.length + renderGlobals(g, people, l).length + i + 1}) ${attrRender(c)} ✓`).join("\n");
    hint = pick3(l,
      "Each person plays a different sport and likes a different colour.",
      "प्रत्येक व्यक्ति अलग खेल खेलता है और उसे अलग रंग पसंद है।",
      "ਹਰ ਵਿਅਕਤੀ ਵੱਖਰੀ ਖੇਡ ਖੇਡਦਾ ਹੈ ਅਤੇ ਉਸਨੂੰ ਵੱਖਰਾ ਰੰਗ ਪਸੰਦ ਹੈ।");
  }

  const orderClues = cluesBlock(people, clues, g, l);
  const attrClueText = attrClues.length ? "\n" + attrClues.map((c, i) => `${clues.length + renderGlobals(g, people, l).length + i + 1}. ${attrRender(c)}`).join("\n") : "";
  const stem = `${setupLine(n, people, l, hint)}\n\n${orderClues}${attrClueText}\n\n${questionText}`;

  const explanation = [
    arrangementHeader(l),
    rowText(order, people, l),
    attrBlock,
    checkHeader(l),
    clueCheckLines(people, clues, g, l),
    attrCheck,
    working,
  ].filter(Boolean).join("\n\n");

  return {
    qlId, checkpointId, difficulty, stem, options, correctIndex, explanation,
    structuredPrompt: {
      n, people: people.map((p) => ({ id: p.id, gender: p.g })), clues, globals: g,
      order, attrClues, sportOf, colourOf, sportSub, colourSub, query,
    },
  };
}
