/**
 * WFM-002: exam-gap word-formation checkpoints (on request only).
 *  QL-007 CP-006 alphabetical arrangement (positions unchanged / Nth letter)
 *  QL-008 CP-007 letters left over after forming a word
 *  QL-009 CP-008 swapping letter positions, then reading a position
 *  QL-010 CP-009 pairs with as many letters between as in the alphabet
 * Every answer is computed from the generated instance, no dictionary guessing.
 */
export const WFM_002_PACKAGE_ID = "WFM-002" as const;
export const WFM_002_QL_IDS = ["WFM-QL-007", "WFM-QL-008", "WFM-QL-009", "WFM-QL-010"] as const;
export const WFM_002_CHECKPOINTS = ["WFM-CP-006", "WFM-CP-007", "WFM-CP-008", "WFM-CP-009"] as const;
export type Wfm002QlId = (typeof WFM_002_QL_IDS)[number];
export type Wfm002Lang = "en" | "hi" | "pa";
export const WFM_002_CHECKPOINT_OF: Record<Wfm002QlId, (typeof WFM_002_CHECKPOINTS)[number]> = {
  "WFM-QL-007": "WFM-CP-006", "WFM-QL-008": "WFM-CP-007", "WFM-QL-009": "WFM-CP-008", "WFM-QL-010": "WFM-CP-009",
};

export interface Wfm002Question {
  qlId: Wfm002QlId;
  checkpointId: string;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  structuredPrompt: Record<string, unknown>;
}

function rng(seed: number) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
const pick = <T,>(r: () => number, a: readonly T[]): T => a[Math.floor(r() * a.length)]!;
function shuffle<T>(r: () => number, a: T[]): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i -= 1) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j]!, x[i]!]; }
  return x;
}

const WORDS = [
  "CLOUD", "PLANT", "BRICK", "FRUIT", "TIGER", "HORSE", "STONE", "MANGO", "WATER", "LIGHT", "CHAIR", "PAPER",
  "DANCER", "BRIDGE", "FOREST", "GARDEN", "MARKET", "SILVER", "WINDOW", "PLANET", "CASTLE", "DOCTOR", "FRIEND",
  "HUNTER", "ORANGE", "THREAD", "CAPTION", "MACHINE", "LANTERN", "PICTURE", "TEACHER", "KINGDOM", "BALANCE",
  "CULTURE", "HOSPITAL", "MOUNTAIN", "PLATFORM", "ELEPHANT", "SOLUTION", "TRIANGLE", "BIRTHDAY", "LANGUAGE",
] as const;

const LEFTOVER: ReadonlyArray<[string, string[]]> = [
  ["REPUTATION", ["PAINT", "TRAIN", "RATIO", "ROUTE", "PIANO", "PARENT"]],
  ["MERCHANDISE", ["DANCE", "MARCH", "CRANE", "SHARE", "DREAM", "CHIME", "RAISE", "CHAIR", "MEDIA"]],
  ["CUMBERSOME", ["SUMMER", "MOUSE", "COMBER", "RESUME", "BECOME"]],
  ["SUPERINTENDENT", ["PRINT", "SPENT", "INTEND", "TREND", "RESIDENT"]],
  ["INCONVENIENCE", ["VOICE", "NICE", "CONVENE", "VINCE", "COIN"]],
  ["DISTRIBUTION", ["STRIP", "TRIBUTION", "DIRT", "BUTTON", "STUDIO", "DITTO"]],
  ["EDUCATION", ["CAUTION", "EDUCATE", "ACTION", "NOTICE", "DUTIES"]],
  ["CHAMPIONSHIP", ["CHAMPION", "SHIP", "PIANOS", "SHAPE", "PHONIC"]],
  ["ADVENTURE", ["VENTURE", "TREAD", "DEAR", "AVENUE", "NATURED"]],
  ["PERFORMANCE", ["FORM", "FORMER", "PERFORM", "ROMANCE", "FANCER"]],
];

const OPEN = (w: string) => w.split("").join(" ");
const cnt = (w: string) => { const m = new Map<string, number>(); for (const c of w) m.set(c, (m.get(c) ?? 0) + 1); return m; };
export function leftover(source: string, used: string): string | null {
  const m = cnt(source);
  for (const c of used) { const n = m.get(c) ?? 0; if (n < 1) return null; m.set(c, n - 1); }
  const out: string[] = [];
  for (const c of source) { const n = m.get(c) ?? 0; if (n > 0) { out.push(c); m.set(c, n - 1); } }
  return out.join("");
}
export function alphabetPairs(w: string): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let i = 0; i < w.length; i += 1) for (let j = i + 1; j < w.length; j += 1) {
    if (j - i - 1 === Math.abs(w.charCodeAt(i) - w.charCodeAt(j)) - 1 && w[i] !== w[j]) out.push([i, j]);
  }
  return out;
}
const diffOf = (n: number): "EASY" | "MEDIUM" | "HARD" => (n <= 5 ? "EASY" : n <= 7 ? "MEDIUM" : "HARD");

function numOptions(r: () => number, correct: number, max: number): { options: string[]; correctIndex: number } {
  const set = new Set<number>([correct]);
  const cand = shuffle(r, Array.from({ length: max + 1 }, (_, i) => i).filter((x) => x !== correct));
  for (const c of cand) { if (set.size >= 4) break; set.add(c); }
  const opts = shuffle(r, [...set]).map(String);
  return { options: opts, correctIndex: opts.indexOf(String(correct)) };
}
function letterOptions(r: () => number, correct: string, pool: string): { options: string[]; correctIndex: number } {
  const set = new Set<string>([correct]);
  for (const c of shuffle(r, [...new Set(pool.split(""))])) { if (set.size >= 4) break; set.add(c); }
  const opts = shuffle(r, [...set]);
  return { options: opts, correctIndex: opts.indexOf(correct) };
}

const lt = (n: number) => `${n} letter${n === 1 ? "" : "s"}`;
const L = (en: string, hi: string, pa: string, lang: Wfm002Lang) => (lang === "hi" ? hi : lang === "pa" ? pa : en);

function ql007(seed: number, lang: Wfm002Lang): Wfm002Question {
  const r = rng(seed);
  const word = pick(r, WORDS);
  const mode = Math.floor(r() * 3); // 0 unchanged count, 1 Nth letter, 2 unchanged count reverse
  const sorted = word.split("").sort();
  const desc = [...sorted].reverse();
  const w = word.split("");
  let correct: string; let o: { options: string[]; correctIndex: number };
  let stem: string; let steps: string;
  if (mode === 1) {
    const k = 1 + Math.floor(r() * word.length);
    correct = sorted[k - 1]!;
    o = letterOptions(r, correct, word);
    stem = L(
      `If the letters of the word ‘${word}’ are arranged in alphabetical order from left to right, which letter will be at position ${k} from the left?`,
      `यदि शब्द ‘${word}’ के अक्षरों को बाएँ से दाएँ वर्णमाला क्रम में लगाया जाए, तो बाएँ से स्थान ${k} पर कौन-सा अक्षर होगा?`,
      `ਜੇ ਸ਼ਬਦ ‘${word}’ ਦੇ ਅੱਖਰਾਂ ਨੂੰ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ ਲਾਇਆ ਜਾਵੇ, ਤਾਂ ਖੱਬੇ ਤੋਂ ਸਥਾਨ ${k} 'ਤੇ ਕਿਹੜਾ ਅੱਖਰ ਹੋਵੇਗਾ?`, lang);
    steps = L(
      `Alphabetical order: ${OPEN(sorted.join(""))}.\nLetter at position ${k}: ${correct}.`,
      `वर्णमाला क्रम: ${OPEN(sorted.join(""))}।\nस्थान ${k} का अक्षर: ${correct}।`,
      `ਵਰਣਮਾਲਾ ਕ੍ਰਮ: ${OPEN(sorted.join(""))}।\nਸਥਾਨ ${k} ਦਾ ਅੱਖਰ: ${correct}।`, lang);
  } else {
    const target = mode === 0 ? sorted : desc;
    const same = w.map((c, i) => (c === target[i] ? i + 1 : 0)).filter(Boolean);
    const n = same.length;
    const maxN = Math.min(word.length, 4);
    o = numOptions(r, n, maxN);
    correct = String(n);
    const asc = mode === 0;
    stem = L(
      `How many letters of the word ‘${word}’ stay at the same position when the letters are arranged ${asc ? "in alphabetical order" : "in reverse alphabetical order"} from left to right?`,
      `शब्द ‘${word}’ के अक्षरों को बाएँ से दाएँ ${asc ? "वर्णमाला क्रम" : "उल्टे वर्णमाला क्रम"} में लगाने पर कितने अक्षर अपने स्थान पर ही रहेंगे?`,
      `ਸ਼ਬਦ ‘${word}’ ਦੇ ਅੱਖਰਾਂ ਨੂੰ ਖੱਬੇ ਤੋਂ ਸੱਜੇ ${asc ? "ਵਰਣਮਾਲਾ ਕ੍ਰਮ" : "ਉਲਟੇ ਵਰਣਮਾਲਾ ਕ੍ਰਮ"} ਵਿੱਚ ਲਾਉਣ ਤੇ ਕਿੰਨੇ ਅੱਖਰ ਆਪਣੀ ਥਾਂ 'ਤੇ ਹੀ ਰਹਿਣਗੇ?`, lang);
    const rows = w.map((c, i) => `${i + 1}: ${c} → ${target[i]}${c === target[i] ? " ✓" : ""}`).join("\n");
    steps = L(
      `${asc ? "Alphabetical" : "Reverse alphabetical"} order: ${OPEN(target.join(""))}.\nCompare position by position (old → new):\n${rows}\nSame letters at the same place: ${n}.`,
      `${asc ? "वर्णमाला क्रम" : "उल्टा वर्णमाला क्रम"}: ${OPEN(target.join(""))}।\nस्थान-दर-स्थान मिलान (पुराना → नया):\n${rows}\nएक ही स्थान पर वही अक्षर: ${n}।`,
      `${asc ? "ਵਰਣਮਾਲਾ ਕ੍ਰਮ" : "ਉਲਟਾ ਵਰਣਮਾਲਾ ਕ੍ਰਮ"}: ${OPEN(target.join(""))}।\nਥਾਂ-ਦਰ-ਥਾਂ ਮਿਲਾਨ (ਪੁਰਾਣਾ → ਨਵਾਂ):\n${rows}\nਇੱਕੋ ਥਾਂ 'ਤੇ ਉਹੀ ਅੱਖਰ: ${n}।`, lang);
  }
  const ans = L(`So the answer is ${correct}.`, `इसलिए उत्तर ${correct} है।`, `ਇਸ ਲਈ ਉੱਤਰ ${correct} ਹੈ।`, lang);
  return {
    qlId: "WFM-QL-007", checkpointId: "WFM-CP-006", stem, options: o.options, correctIndex: o.correctIndex,
    explanation: `${steps}\n${ans}`, difficulty: diffOf(word.length),
    structuredPrompt: { mode: ["UNCHANGED_ASC", "NTH_LETTER", "UNCHANGED_DESC"][mode], word, answer: correct },
  };
}

function ql008(seed: number, lang: Wfm002Lang): Wfm002Question {
  const r = rng(seed);
  const [source, subs] = pick(r, LEFTOVER);
  const valid = subs.filter((s) => leftover(source, s) !== null && leftover(source, s)!.length > 0);
  const used = pick(r, valid);
  const rest = leftover(source, used)!;
  const asCount = r() < 0.4;
  const sorted = (s: string) => s.split("").sort().join("");
  let o: { options: string[]; correctIndex: number };
  let correct: string;
  if (asCount) {
    correct = String(rest.length);
    o = numOptions(r, rest.length, source.length - 1);
  } else {
    correct = sorted(rest);
    const set = new Set<string>([correct]);
    const letters = [...new Set(source.split(""))];
    for (let t = 0; set.size < 4 && t < 80; t += 1) {
      const a = correct.split("");
      const k = Math.floor(r() * a.length);
      if (r() < 0.5 && a.length > 1) a.splice(k, 1);
      else a[k] = pick(r, letters);
      set.add(sorted(a.join("")));
    }
    const opts = shuffle(r, [...set].filter((x) => x.length > 0));
    o = { options: opts, correctIndex: opts.indexOf(correct) };
  }
  const stem = L(
    `The word ‘${used}’ is formed using letters of ‘${source}’, each letter used as many times as it appears in ‘${used}’. ${asCount ? "How many letters of ‘" + source + "’ are left unused?" : "Which letters of ‘" + source + "’ are left unused (in alphabetical order)?"}`,
    `‘${source}’ के अक्षरों से शब्द ‘${used}’ बनाया गया है, जिसमें हर अक्षर उतनी ही बार लिया गया है जितनी बार वह ‘${used}’ में आता है। ${asCount ? "‘" + source + "’ के कितने अक्षर बचे रहेंगे?" : "‘" + source + "’ के कौन-से अक्षर बचे रहेंगे (वर्णमाला क्रम में)?"}`,
    `‘${source}’ ਦੇ ਅੱਖਰਾਂ ਤੋਂ ਸ਼ਬਦ ‘${used}’ ਬਣਾਇਆ ਗਿਆ ਹੈ, ਜਿਸ ਵਿੱਚ ਹਰ ਅੱਖਰ ਓਨੀ ਵਾਰ ਲਿਆ ਗਿਆ ਹੈ ਜਿੰਨੀ ਵਾਰ ਉਹ ‘${used}’ ਵਿੱਚ ਆਉਂਦਾ ਹੈ। ${asCount ? "‘" + source + "’ ਦੇ ਕਿੰਨੇ ਅੱਖਰ ਬਚਣਗੇ?" : "‘" + source + "’ ਦੇ ਕਿਹੜੇ ਅੱਖਰ ਬਚਣਗੇ (ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ)?"}`, lang);
  const total = source.length;
  const explanation = L(
    `‘${source}’ has ${lt(total)}: ${OPEN(source)}.\n‘${used}’ uses ${used.length} of them: ${OPEN(used)}.\nCross out these letters one by one from ‘${source}’. Left: ${OPEN(rest)} (${lt(rest.length)}; ${total} − ${used.length} = ${rest.length}).\n${asCount ? `So the answer is ${rest.length}.` : `In alphabetical order: ${sorted(rest)}. So the answer is ${sorted(rest)}.`}`,
    `‘${source}’ में ${total} अक्षर हैं: ${OPEN(source)}।\n‘${used}’ इनमें से ${used.length} अक्षर लेता है: ${OPEN(used)}।\n‘${source}’ में से ये अक्षर एक-एक करके काटिए। बचे: ${OPEN(rest)} (${rest.length} अक्षर; ${total} − ${used.length} = ${rest.length})।\n${asCount ? `इसलिए उत्तर ${rest.length} है।` : `वर्णमाला क्रम में: ${sorted(rest)}। इसलिए उत्तर ${sorted(rest)} है।`}`,
    `‘${source}’ ਵਿੱਚ ${total} ਅੱਖਰ ਹਨ: ${OPEN(source)}।\n‘${used}’ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${used.length} ਅੱਖਰ ਲੈਂਦਾ ਹੈ: ${OPEN(used)}।\n‘${source}’ ਵਿੱਚੋਂ ਇਹ ਅੱਖਰ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਕੱਟੋ। ਬਚੇ: ${OPEN(rest)} (${rest.length} ਅੱਖਰ; ${total} − ${used.length} = ${rest.length})।\n${asCount ? `ਇਸ ਲਈ ਉੱਤਰ ${rest.length} ਹੈ।` : `ਵਰਣਮਾਲਾ ਕ੍ਰਮ ਵਿੱਚ: ${sorted(rest)}। ਇਸ ਲਈ ਉੱਤਰ ${sorted(rest)} ਹੈ।`}`, lang);
  return {
    qlId: "WFM-QL-008", checkpointId: "WFM-CP-007", stem, options: o.options, correctIndex: o.correctIndex,
    explanation, difficulty: source.length >= 12 ? "HARD" : asCount ? "EASY" : "MEDIUM",
    structuredPrompt: { source, used, leftoverLetters: sorted(rest), asCount },
  };
}

function ql009(seed: number, lang: Wfm002Lang): Wfm002Question {
  const r = rng(seed);
  const word = pick(r, WORDS.filter((w) => w.length >= 6));
  const n = word.length;
  const maxPairs = Math.min(3, Math.floor(n / 2));
  const npairs = 1 + Math.floor(r() * maxPairs);
  const idx = shuffle(r, Array.from({ length: n }, (_, i) => i + 1));
  const pairs: Array<[number, number]> = [];
  for (let k = 0; k < npairs; k += 1) pairs.push([idx[2 * k]!, idx[2 * k + 1]!].sort((a, b) => a - b) as [number, number]);
  pairs.sort((a, b) => a[0] - b[0]);
  const w = word.split("");
  for (const [a, b] of pairs) [w[a - 1], w[b - 1]] = [w[b - 1]!, w[a - 1]!];
  const fromRight = r() < 0.5;
  const k = 1 + Math.floor(r() * n);
  const at = fromRight ? n - k : k - 1;
  const correct = w[at]!;
  const o = letterOptions(r, correct, word);
  const pText = (p: Array<[number, number]>, sep: string, and: string) => p.map(([a, b]) => `${a}${and}${b}`).join(sep);
  const stem = L(
    `In the word ‘${word}’, the letters at positions ${pText(pairs, "; ", " and ")} are interchanged (positions counted from the left, each pair swaps with each other). Which letter is now at position ${k} from the ${fromRight ? "right" : "left"}?`,
    `शब्द ‘${word}’ में स्थान ${pText(pairs, "; ", " और ")} के अक्षरों की आपस में अदला-बदली की जाती है (स्थान बाएँ से गिने गए हैं, हर जोड़ी आपस में बदलती है)। अब ${fromRight ? "दाएँ" : "बाएँ"} से स्थान ${k} पर कौन-सा अक्षर है?`,
    `ਸ਼ਬਦ ‘${word}’ ਵਿੱਚ ਸਥਾਨ ${pText(pairs, "; ", " ਅਤੇ ")} ਦੇ ਅੱਖਰਾਂ ਦੀ ਆਪਸ ਵਿੱਚ ਅਦਲਾ-ਬਦਲੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ (ਸਥਾਨ ਖੱਬੇ ਤੋਂ ਗਿਣੇ ਗਏ ਹਨ, ਹਰ ਜੋੜੀ ਆਪਸ ਵਿੱਚ ਬਦਲਦੀ ਹੈ)। ਹੁਣ ${fromRight ? "ਸੱਜੇ" : "ਖੱਬੇ"} ਤੋਂ ਸਥਾਨ ${k} 'ਤੇ ਕਿਹੜਾ ਅੱਖਰ ਹੈ?`, lang);
  const swaps = pairs.map(([a, b]) => `${a}↔${b}: ${word[a - 1]}↔${word[b - 1]}`).join("; ");
  const fromLeftPos = at + 1;
  const explanation = L(
    `Original: ${OPEN(word)}.\nSwaps: ${swaps}.\nNew word: ${OPEN(w.join(""))}.\n${fromRight ? `Position ${k} from the right = position ${n} − ${k} + 1 = ${fromLeftPos} from the left.\n` : ""}Letter at position ${fromLeftPos} from the left: ${correct}.\nSo the answer is ${correct}.`,
    `मूल शब्द: ${OPEN(word)}।\nअदला-बदली: ${swaps}।\nनया शब्द: ${OPEN(w.join(""))}।\n${fromRight ? `दाएँ से स्थान ${k} = बाएँ से ${n} − ${k} + 1 = ${fromLeftPos}।\n` : ""}बाएँ से स्थान ${fromLeftPos} का अक्षर: ${correct}।\nइसलिए उत्तर ${correct} है।`,
    `ਮੂਲ ਸ਼ਬਦ: ${OPEN(word)}।\nਅਦਲਾ-ਬਦਲੀ: ${swaps}।\nਨਵਾਂ ਸ਼ਬਦ: ${OPEN(w.join(""))}।\n${fromRight ? `ਸੱਜੇ ਤੋਂ ਸਥਾਨ ${k} = ਖੱਬੇ ਤੋਂ ${n} − ${k} + 1 = ${fromLeftPos}।\n` : ""}ਖੱਬੇ ਤੋਂ ਸਥਾਨ ${fromLeftPos} ਦਾ ਅੱਖਰ: ${correct}।\nਇਸ ਲਈ ਉੱਤਰ ${correct} ਹੈ।`, lang);
  return {
    qlId: "WFM-QL-009", checkpointId: "WFM-CP-008", stem, options: o.options, correctIndex: o.correctIndex,
    explanation, difficulty: npairs === 1 ? "EASY" : npairs === 2 ? "MEDIUM" : "HARD",
    structuredPrompt: { word, swaps: pairs, fromRight, k, newWord: w.join("") },
  };
}

function ql010(seed: number, lang: Wfm002Lang): Wfm002Question {
  const r = rng(seed);
  const cands = WORDS.filter((x) => { const c = alphabetPairs(x).length; return c >= 1 && c <= 4; });
  const word = pick(r, cands);
  const pr = alphabetPairs(word);
  const n = pr.length;
  const o = numOptions(r, n, 4);
  const stem = L(
    `How many pairs of letters in the word ‘${word}’ have as many letters between them in the word as there are between them in the English alphabet? (Count pairs in either direction; the same letter twice does not count.)`,
    `शब्द ‘${word}’ में अक्षरों के ऐसे कितने जोड़े हैं जिनके बीच शब्द में उतने ही अक्षर हैं जितने अंग्रेज़ी वर्णमाला में उनके बीच होते हैं? (जोड़े किसी भी दिशा में गिनिए; एक ही अक्षर का जोड़ा नहीं गिना जाएगा।)`,
    `ਸ਼ਬਦ ‘${word}’ ਵਿੱਚ ਅੱਖਰਾਂ ਦੇ ਅਜਿਹੇ ਕਿੰਨੇ ਜੋੜੇ ਹਨ ਜਿਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ਸ਼ਬਦ ਵਿੱਚ ਓਨੇ ਹੀ ਅੱਖਰ ਹਨ ਜਿੰਨੇ ਅੰਗਰੇਜ਼ੀ ਵਰਣਮਾਲਾ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰ ਹੁੰਦੇ ਹਨ? (ਜੋੜੇ ਕਿਸੇ ਵੀ ਦਿਸ਼ਾ ਵਿੱਚ ਗਿਣੋ; ਇੱਕੋ ਅੱਖਰ ਦਾ ਜੋੜਾ ਨਹੀਂ ਗਿਣਿਆ ਜਾਵੇਗਾ।)`, lang);
  const AL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lines = pr.map(([i, j]) => {
    const a = word[i]!; const b = word[j]!;
    const d = Math.abs(AL.indexOf(a) - AL.indexOf(b));
    return L(
      `${a} and ${b}: ${lt(j - i - 1)} between them in the word, ${d - 1} in the alphabet (positions ${AL.indexOf(a) + 1} and ${AL.indexOf(b) + 1}) ✓`,
      `${a} और ${b}: शब्द में बीच में ${j - i - 1} अक्षर, वर्णमाला में ${d - 1} (स्थान ${AL.indexOf(a) + 1} और ${AL.indexOf(b) + 1}) ✓`,
      `${a} ਅਤੇ ${b}: ਸ਼ਬਦ ਵਿੱਚ ਵਿਚਕਾਰ ${j - i - 1} ਅੱਖਰ, ਵਰਣਮਾਲਾ ਵਿੱਚ ${d - 1} (ਸਥਾਨ ${AL.indexOf(a) + 1} ਅਤੇ ${AL.indexOf(b) + 1}) ✓`, lang);
  });
  const explanation = L(
    `For every pair, compare the letters between them in the word with the letters between them in the alphabet (A=1 … Z=26).\nMatching pairs:\n${lines.join("\n")}\nTotal ${n}. So the answer is ${n}.`,
    `हर जोड़े के लिए शब्द में उनके बीच के अक्षरों की तुलना वर्णमाला में उनके बीच के अक्षरों से कीजिए (A=1 … Z=26)।\nमेल खाने वाले जोड़े:\n${lines.join("\n")}\nकुल ${n}। इसलिए उत्तर ${n} है।`,
    `ਹਰ ਜੋੜੇ ਲਈ ਸ਼ਬਦ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰਲੇ ਅੱਖਰਾਂ ਦੀ ਤੁਲਨਾ ਵਰਣਮਾਲਾ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੇ ਵਿਚਕਾਰਲੇ ਅੱਖਰਾਂ ਨਾਲ ਕਰੋ (A=1 … Z=26)।\nਮੇਲ ਖਾਂਦੇ ਜੋੜੇ:\n${lines.join("\n")}\nਕੁੱਲ ${n}। ਇਸ ਲਈ ਉੱਤਰ ${n} ਹੈ।`, lang);
  return {
    qlId: "WFM-QL-010", checkpointId: "WFM-CP-009", stem, options: o.options, correctIndex: o.correctIndex,
    explanation, difficulty: word.length <= 5 ? "EASY" : word.length <= 7 ? "MEDIUM" : "HARD",
    structuredPrompt: { word, pairs: pr, answer: n },
  };
}

export function generateWfm002Question(qlId: Wfm002QlId, lang: Wfm002Lang, seed: number): Wfm002Question {
  switch (qlId) {
    case "WFM-QL-007": return ql007(seed, lang);
    case "WFM-QL-008": return ql008(seed, lang);
    case "WFM-QL-009": return ql009(seed, lang);
    case "WFM-QL-010": return ql010(seed, lang);
  }
}
