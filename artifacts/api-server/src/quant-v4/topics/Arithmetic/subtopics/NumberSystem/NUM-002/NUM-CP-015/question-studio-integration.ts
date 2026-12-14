import { examApplication } from "./exam-applications";
import { variant } from "../../more-stems";
import { createHash } from "node:crypto";

/**
 * NUM-CP-015 — Counting, Series and Digit-Usage Applications (NUM-QL-254..268).
 * Added from the standing exam-gap policy: question types that appear regularly in SSC / banking /
 * state exams but were not owned by NUM-CP-001..014. Each QL is generated natively in en / hi / pa,
 * with an independently recomputed answer and exam-style distractors.
 */
export const NUM_CP015_PACKAGE_ID = "NUM-002" as const;
export const NUM_CP015_CHECKPOINT_ID = "NUM-CP-015" as const;
export const NUM_CP015_QL_IDS = Object.freeze(["NUM-QL-254", "NUM-QL-255", "NUM-QL-256", "NUM-QL-257", "NUM-QL-258", "NUM-QL-259", "NUM-QL-260", "NUM-QL-261", "NUM-QL-262", "NUM-QL-263", "NUM-QL-264", "NUM-QL-265", "NUM-QL-266", "NUM-QL-267", "NUM-QL-268"] as const);
type Lang = "en" | "hi" | "pa";
type Ql = typeof NUM_CP015_QL_IDS[number];
export type NumCp015Request = Readonly<{ packageId?: string; canonicalProblemId?: string; cpId?: string; questionLanguageId?: string; language?: string; seed?: string; count?: number; difficulty?: unknown }>;

const seedOf = (t: string) => (createHash("sha256").update(t).digest().readUInt32BE(0) % 2_000_000_000) + 1;
function rngOf(seed: number) { let a = seed >>> 0; return { next() { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, int(lo: number, hi: number) { return lo + Math.floor(this.next() * (hi - lo + 1)); }, pick<T>(xs: readonly T[]) { return xs[Math.floor(this.next() * xs.length)]!; } };
}
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹"; const sup = (e: number) => (e === 1 ? "" : String(e).split("").map(d => SUP[+d]).join(""));
const isPrime = (n: number) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };

type Built = { stem: string; answer: number | string; distractors: Array<number | string>; state: any; concept: string; steps: string[]; shortcut: string; trap: string };
export function numCp015Generate(ql: Ql, seed: number, language: Lang): Built {
  const rng = rngOf(seed * 7919 + Number(ql.slice(-3)));
  if (Number(ql.slice(-3)) >= 260) return examApplication(Number(ql.slice(-3)),rng,language);
  const T = (en: string, hi: string, pa: string) => (language === "hi" ? hi : language === "pa" ? pa : en);
  const cnt = (lo: number, hi: number, k: number) => Math.floor(hi / k) - Math.floor((lo - 1) / k);
  if (ql === "NUM-QL-254") {
    const a = rng.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 13]); let b = rng.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15]); while (b === a) b = rng.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15]);
    const lo = rng.pick([1, 1, 1, 50, 100, 101, 200]); const hi = lo + rng.int(150, 700); const L = lcm(a, b);
    const cA = cnt(lo, hi, a), cB = cnt(lo, hi, b), cL = cnt(lo, hi, L), total = hi - lo + 1; const orC = cA + cB - cL;
    const mode = rng.pick(["OR", "OR", "NEITHER", "ONE", "A_NOT_B"] as const);
    const ans = mode === "OR" ? orC : mode === "NEITHER" ? total - orC : mode === "ONE" ? orC - cL : cA - cL;
    const dist = mode === "OR" ? [cA + cB, orC + 1, orC - 1, cA + cB - cL * 2] : mode === "NEITHER" ? [total - cA - cB, total - orC + 1, total - orC - 1, orC] : mode === "ONE" ? [orC, cA + cB, orC - cL * 2, orC - cL + 1] : [cA, cA - cL + 1, cA - cL - 1, cA - cB];
    const range = T(`How many integers from ${lo} to ${hi}, inclusive,`, `${lo} से ${hi} तक कितनी संख्याएँ`, `${lo} ਤੋਂ ${hi} ਤੱਕ ਕਿੰਨੀਆਂ ਸੰਖਿਆਵਾਂ`);
    const condition = {
      OR: T(`are divisible by ${a} or ${b} or both?`, `${a} या ${b} या दोनों से पूरी तरह विभाजित होती हैं?`, `${a} ਜਾਂ ${b} ਜਾਂ ਦੋਵਾਂ ਨਾਲ ਪੂਰੀਆਂ ਵੰਡੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?`),
      NEITHER: T(`are divisible by neither ${a} nor ${b}?`, `न तो ${a} से और न ही ${b} से विभाज्य हैं?`, `ਨਾ ਤਾਂ ${a} ਨਾਲ ਤੇ ਨਾ ਹੀ ${b} ਨਾਲ ਪੂਰੀਆਂ ਵੰਡੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?`),
      ONE: T(`are divisible by exactly one of ${a} and ${b}?`, `${a} और ${b} में से केवल एक से विभाज्य हैं?`, `${a} ਤੇ ${b} ਵਿੱਚੋਂ ਸਿਰਫ਼ ਇੱਕ ਨਾਲ ਪੂਰੀਆਂ ਵੰਡੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?`),
      A_NOT_B: T(`are divisible by ${a} but not by ${b}?`, `${a} से विभाज्य हैं लेकिन ${b} से नहीं?`, `${a} ਨਾਲ ਪੂਰੀਆਂ ਵੰਡੀਆਂ ਜਾਂਦੀਆਂ ਹਨ ਪਰ ${b} ਨਾਲ ਨਹੀਂ?`),
    }[mode];
    const multiples = (k:number, count:number) => {
      const first = Math.ceil(lo/k)*k, last = Math.floor(hi/k)*k;
      const calculation = `(${last} − ${first}) ÷ ${k} + 1 = ${count}`;
      return T(`Multiples of ${k}: ${calculation}`, `${k} के गुणज: ${calculation}`, `${k} ਦੇ ਗੁਣਜ: ${calculation}`);
    };
    const steps = [multiples(a,cA)];
    if (mode !== "A_NOT_B") steps.push(multiples(b,cB));
    steps.push(T(`Numbers divisible by both are multiples of ${L}.`, `दोनों से विभाज्य संख्याएँ ${L} के गुणज हैं।`, `ਦੋਵਾਂ ਨਾਲ ਪੂਰੀਆਂ ਵੰਡੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਸੰਖਿਆਵਾਂ ${L} ਦੇ ਗੁਣਜ ਹਨ।`), multiples(L,cL));
    const why = {
      OR: T("We counted the common multiples twice. Subtract them once.", "साझा गुणज दो बार गिने गए हैं। उन्हें एक बार घटाएँ।", "ਸਾਂਝੇ ਗੁਣਜ ਦੋ ਵਾਰ ਗਿਣੇ ਗਏ ਹਨ। ਇਨ੍ਹਾਂ ਨੂੰ ਇੱਕ ਵਾਰ ਘਟਾਓ।"),
      ONE: T("Remove the common multiples from each list.", "दोनों सूचियों से साझा गुणज हटा दें।", "ਦੋਵੇਂ ਸੂਚੀਆਂ ਵਿੱਚੋਂ ਸਾਂਝੇ ਗੁਣਜ ਹਟਾ ਦਿਓ।"),
      NEITHER: T(`There are ${hi} − ${lo} + 1 = ${total} numbers. Remove those divisible by either number, counting each only once.`, `कुल ${hi} − ${lo} + 1 = ${total} संख्याएँ हैं। इनमें से किसी भी एक से विभाज्य संख्या को एक बार हटाएँ।`, `ਕੁੱਲ ${hi} − ${lo} + 1 = ${total} ਸੰਖਿਆਵਾਂ ਹਨ। ਕਿਸੇ ਵੀ ਇੱਕ ਨਾਲ ਪੂਰੀ ਵੰਡੀ ਜਾਣ ਵਾਲੀ ਸੰਖਿਆ ਨੂੰ ਇੱਕ ਵਾਰ ਹਟਾਓ।`),
      A_NOT_B: T(`Remove the ${cL} multiples that are also divisible by ${b}.`, `इनमें से ${cL} गुणज ${b} से भी विभाज्य हैं। इन्हें घटाएँ।`, `ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ${cL} ਗੁਣਜ ${b} ਨਾਲ ਵੀ ਪੂਰੇ ਵੰਡੇ ਜਾਂਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਨੂੰ ਘਟਾਓ।`)
    }[mode];
    steps.push(why, mode === "OR" ? `${cA} + ${cB} − ${cL} = ${ans}` : mode === "NEITHER" ? `${total} − (${cA} + ${cB} − ${cL}) = ${ans}` : mode === "ONE" ? `(${cA} − ${cL}) + (${cB} − ${cL}) = ${ans}` : `${cA} − ${cL} = ${ans}`);
    return {stem: `${range} ${condition}`, answer: ans, distractors: dist, state: {mode,a,b,lo,hi,lcm:L,cA,cB,cL,total}, steps,
      concept: T("Find the first and last multiples in the range.", "पहले इस सीमा में पहला और आखिरी गुणज खोजें।", "ਪਹਿਲਾਂ ਇਸ ਹੱਦ ਵਿੱਚ ਪਹਿਲਾ ਤੇ ਆਖ਼ਰੀ ਗੁਣਜ ਲੱਭੋ।"),
      shortcut: T(`The LCM of ${a} and ${b} is ${L}.`, `${a} और ${b} का लघुत्तम समापवर्त्य ${L} है।`, `${a} ਤੇ ${b} ਦਾ ਲਘੁਤਮ ਸਾਂਝਾ ਗੁਣਜ ${L} ਹੈ।`),
      trap: T("Add 1 to include the first multiple.", "पहले गुणज को भी गिनने के लिए 1 जोड़ें।", "ਪਹਿਲਾ ਗੁਣਜ ਵੀ ਗਿਣਨ ਲਈ 1 ਜੋੜੋ।")};
  }
  if (ql === "NUM-QL-255") {
    const P = (e: string, h: string, p: string) => T(e, h, p);
    const digitsUpTo = (N: number) => { let d = 0; for (let k = 1, p = 1; p <= N; k++, p *= 10) d += (Math.min(N, p * 10 - 1) - p + 1) * k; return d; };
    if (rng.next() < 0.7) {
      const N = rng.pick([rng.int(101, 999), rng.int(101, 999), rng.int(1001, 1499)]); const D = digitsUpTo(N);
      const dist = [N * String(N).length, D - (String(N).length - 1), D + 9, D - 9, digitsUpTo(N - 1) - 1];
      return { stem: T(`How many digits are used in numbering all the pages of a book that has ${N} pages (page numbers 1 to ${N})?`, `${N} पृष्ठों वाली एक पुस्तक के सभी पृष्ठों (पृष्ठ संख्या 1 से ${N}) पर संख्या लिखने में कुल कितने अंकों का प्रयोग होगा?`, `${N} ਪੰਨਿਆਂ ਵਾਲੀ ਇੱਕ ਪੁਸਤਕ ਦੇ ਸਾਰੇ ਪੰਨਿਆਂ (ਪੰਨਾ ਸੰਖਿਆ 1 ਤੋਂ ${N}) 'ਤੇ ਸੰਖਿਆ ਲਿਖਣ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਅੰਕ ਵਰਤੇ ਜਾਣਗੇ?`), answer: D, distractors: dist, state: { mode: "DIGITS_FOR_PAGES", pages: N, total: D },
        concept: P(`Count the digits block by block: 1-digit numbers, 2-digit numbers, 3-digit numbers, and so on.`, `अंकों को खंड-दर-खंड गिनें: 1 अंक की संख्याएँ, 2 अंक की संख्याएँ, 3 अंक की संख्याएँ, आदि।`, `ਅੰਕਾਂ ਨੂੰ ਖੰਡ-ਦਰ-ਖੰਡ ਗਿਣੋ: 1 ਅੰਕ ਦੀਆਂ ਸੰਖਿਆਵਾਂ, 2 ਅੰਕ ਦੀਆਂ ਸੰਖਿਆਵਾਂ, 3 ਅੰਕ ਦੀਆਂ ਸੰਖਿਆਵਾਂ, ਆਦਿ।`),
        steps: (() => { const out: string[] = []; for (let k = 1, p = 1; p <= N; k++, p *= 10) { const c = Math.min(N, p * 10 - 1) - p + 1; out.push(P(`${k}-digit pages (${p} to ${Math.min(N, p * 10 - 1)}): ${c} × ${k} = ${c * k}`, `${k} अंकों वाले पृष्ठ (${p} से ${Math.min(N, p * 10 - 1)}): ${c} × ${k} = ${c * k}`, `${k} ਅੰਕਾਂ ਵਾਲੇ ਪੰਨੇ (${p} ਤੋਂ ${Math.min(N, p * 10 - 1)}): ${c} × ${k} = ${c * k}`)); } out.push(P(`Total = ${D}`, `कुल = ${D}`, `ਕੁੱਲ = ${D}`)); return out; })(),
        shortcut: P(`Digits = (N × digits in N) − 111…1 (as many 1s as digits in N, minus one place): for 3-digit N it is 3N − 111.`, `अंक = (N × N के अंक) − 111…1; 3 अंकों वाले N के लिए यह 3N − 111 है।`, `ਅੰਕ = (N × N ਦੇ ਅੰਕ) − 111…1; 3 ਅੰਕਾਂ ਵਾਲੇ N ਲਈ ਇਹ 3N − 111 ਹੈ।`),
        trap: P(`Do not multiply ${N} by ${String(N).length}: the first 99 pages use fewer digits.`, `${N} को ${String(N).length} से गुणा न करें: पहले 99 पृष्ठों में कम अंक लगते हैं।`, `${N} ਨੂੰ ${String(N).length} ਨਾਲ ਗੁਣਾ ਨਾ ਕਰੋ: ਪਹਿਲੇ 99 ਪੰਨਿਆਂ ਵਿੱਚ ਘੱਟ ਅੰਕ ਲੱਗਦੇ ਹਨ।`) };
    }
    const N = rng.int(120, 980); const D = digitsUpTo(N);
    return { stem: T(`A printer used ${D} digits in total to number the pages of a book from 1 onwards. How many pages does the book have?`, `एक मुद्रक ने पुस्तक के पृष्ठों को 1 से क्रमबद्ध करने में कुल ${D} अंकों का प्रयोग किया। पुस्तक में कितने पृष्ठ हैं?`, `ਇੱਕ ਪ੍ਰਿੰਟਰ ਨੇ ਪੁਸਤਕ ਦੇ ਪੰਨਿਆਂ ਨੂੰ 1 ਤੋਂ ਕ੍ਰਮਬੱਧ ਕਰਨ ਵਿੱਚ ਕੁੱਲ ${D} ਅੰਕ ਵਰਤੇ। ਪੁਸਤਕ ਵਿੱਚ ਕਿੰਨੇ ਪੰਨੇ ਹਨ?`), answer: N, distractors: [N + 1, N - 1, Math.floor(D / 3), N + 10], state: { mode: "PAGES_FROM_DIGITS", pages: N, total: D },
      concept: P(`Subtract the digits used by 1-digit and 2-digit pages (9 + 180 = 189); the rest are 3-digit pages.`, `1 अंक और 2 अंक वाले पृष्ठों में लगे अंक (9 + 180 = 189) घटाएँ; शेष 3 अंक वाले पृष्ठ हैं।`, `1 ਅੰਕ ਅਤੇ 2 ਅੰਕ ਵਾਲੇ ਪੰਨਿਆਂ ਵਿੱਚ ਲੱਗੇ ਅੰਕ (9 + 180 = 189) ਘਟਾਓ; ਬਾਕੀ 3 ਅੰਕ ਵਾਲੇ ਪੰਨੇ ਹਨ।`),
      steps: [P(`Pages 1–9 use 9 digits; pages 10–99 use 90 × 2 = 180 digits. Together 189.`, `पृष्ठ 1–9 में 9 अंक; पृष्ठ 10–99 में 90 × 2 = 180 अंक। कुल 189।`, `ਪੰਨੇ 1–9 ਵਿੱਚ 9 ਅੰਕ; ਪੰਨੇ 10–99 ਵਿੱਚ 90 × 2 = 180 ਅੰਕ। ਕੁੱਲ 189।`), P(`Remaining digits: ${D} − 189 = ${D - 189}`, `शेष अंक: ${D} − 189 = ${D - 189}`, `ਬਾਕੀ ਅੰਕ: ${D} − 189 = ${D - 189}`), N >= 1000 ? P(`The pages beyond 999 use 4 digits each; 999 pages used 2889 digits.`, `999 के बाद के पृष्ठों में 4-4 अंक लगते हैं; 999 पृष्ठों में 2889 अंक लगे।`, `999 ਤੋਂ ਬਾਅਦ ਦੇ ਪੰਨਿਆਂ ਵਿੱਚ 4-4 ਅੰਕ ਲੱਗਦੇ ਹਨ; 999 ਪੰਨਿਆਂ ਵਿੱਚ 2889 ਅੰਕ ਲੱਗੇ।`) : P(`3-digit pages: ${D - 189} ÷ 3 = ${(D - 189) / 3}`, `3 अंक वाले पृष्ठ: ${D - 189} ÷ 3 = ${(D - 189) / 3}`, `3 ਅੰਕ ਵਾਲੇ ਪੰਨੇ: ${D - 189} ÷ 3 = ${(D - 189) / 3}`), P(`Pages = 99 + ${(D - 189) / 3} = ${N}`, `पृष्ठ = 99 + ${(D - 189) / 3} = ${N}`, `ਪੰਨੇ = 99 + ${(D - 189) / 3} = ${N}`)].filter(Boolean) as string[],
      shortcut: P(`Work backwards: remove 9 and 180 digits first, then divide by the digits per page.`, `उल्टा चलें: पहले 9 और 180 अंक हटाएँ, फिर प्रति पृष्ठ अंकों से भाग दें।`, `ਉਲਟਾ ਚੱਲੋ: ਪਹਿਲਾਂ 9 ਅਤੇ 180 ਅੰਕ ਹਟਾਓ, ਫਿਰ ਪ੍ਰਤੀ ਪੰਨਾ ਅੰਕਾਂ ਨਾਲ ਭਾਗ ਦਿਓ।`),
      trap: P(`Do not divide the total digits by 3 directly.`, `कुल अंकों को सीधे 3 से भाग न दें।`, `ਕੁੱਲ ਅੰਕਾਂ ਨੂੰ ਸਿੱਧਾ 3 ਨਾਲ ਭਾਗ ਨਾ ਦਿਓ।`) };
  }
  if (ql === "NUM-QL-256") {
    const P = (e: string, h: string, p: string) => T(e, h, p);
    const mode = rng.pick(["MULTIPLES", "MULTIPLES", "ODD", "NATURAL", "EVEN"] as const);
    if (mode === "MULTIPLES") { const k = rng.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 13]); const lo = rng.pick([1, 10, 20, 50, 100]); const hi = lo + rng.int(60, 400); const first = Math.ceil(lo / k) * k, last = Math.floor(hi / k) * k; const nT = (last - first) / k + 1; const S = (nT * (first + last)) / 2;
      return { stem: T(`What is the sum of all integers from ${lo} to ${hi}, both inclusive, that are multiples of ${k}?`, `${lo} से ${hi} तक (दोनों सहित) ${k} के सभी गुणजों का योग क्या है?`, `${lo} ਤੋਂ ${hi} ਤੱਕ (ਦੋਵੇਂ ਸਮੇਤ) ${k} ਦੇ ਸਾਰੇ ਗੁਣਜਾਂ ਦਾ ਜੋੜ ਕੀ ਹੈ?`), answer: S, distractors: [(nT * (lo + hi)) / 2 | 0, ((nT + 1) * (first + last)) / 2, ((nT - 1) * (first + last)) / 2, S + k], state: { mode, k, lo, hi, first, last, terms: nT, sum: S },
        concept: P(`The multiples form an arithmetic progression: sum = (number of terms ÷ 2) × (first + last).`, `गुणज एक समांतर श्रेणी बनाते हैं: योग = (पदों की संख्या ÷ 2) × (प्रथम + अंतिम)।`, `ਗੁਣਜ ਇੱਕ ਸਮਾਂਤਰ ਲੜੀ ਬਣਾਉਂਦੇ ਹਨ: ਜੋੜ = (ਪਦਾਂ ਦੀ ਗਿਣਤੀ ÷ 2) × (ਪਹਿਲਾ + ਆਖ਼ਰੀ)।`),
        steps: [P(`First multiple ≥ ${lo} is ${first}; last multiple ≤ ${hi} is ${last}.`, `${lo} या अधिक का पहला गुणज ${first}; ${hi} या कम का अंतिम गुणज ${last}।`, `${lo} ਜਾਂ ਵੱਧ ਦਾ ਪਹਿਲਾ ਗੁਣਜ ${first}; ${hi} ਜਾਂ ਘੱਟ ਦਾ ਆਖ਼ਰੀ ਗੁਣਜ ${last}।`), P(`Terms = (${last} − ${first}) ÷ ${k} + 1 = ${nT}`, `पद = (${last} − ${first}) ÷ ${k} + 1 = ${nT}`, `ਪਦ = (${last} − ${first}) ÷ ${k} + 1 = ${nT}`), `${nT} ÷ 2 × (${first} + ${last}) = ${S}`], shortcut: P(`Average of first and last × number of terms.`, `प्रथम और अंतिम का औसत × पदों की संख्या।`, `ਪਹਿਲੇ ਅਤੇ ਆਖ਼ਰੀ ਦਾ ਔਸਤ × ਪਦਾਂ ਦੀ ਗਿਣਤੀ।`), trap: P(`Start from the first multiple inside the range, not from ${lo} itself.`, `सीमा के भीतर के पहले गुणज से शुरू करें, ${lo} से नहीं।`, `ਸੀਮਾ ਦੇ ਅੰਦਰਲੇ ਪਹਿਲੇ ਗੁਣਜ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ, ${lo} ਤੋਂ ਨਹੀਂ।`) }; }
    const nn = rng.int(12, 60); const S = mode === "ODD" ? nn * nn : mode === "EVEN" ? nn * (nn + 1) : (nn * (nn + 1)) / 2; const name = { ODD: T("odd natural numbers", "विषम प्राकृत संख्याओं", "ਟਾਂਕ ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ"), EVEN: T("even natural numbers", "सम प्राकृत संख्याओं", "ਜਿਸਤ ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ"), NATURAL: T("natural numbers", "प्राकृत संख्याओं", "ਕੁਦਰਤੀ ਸੰਖਿਆਵਾਂ") }[mode];
    const formula = mode === "ODD" ? "n²" : mode === "EVEN" ? "n(n + 1)" : "n(n + 1) ÷ 2";
    return { stem: T(`What is the sum of the first ${nn} ${name}?`, `पहली ${nn} ${name} का योग क्या है?`, `ਪਹਿਲੀਆਂ ${nn} ${name} ਦਾ ਜੋੜ ਕੀ ਹੈ?`), answer: S, distractors: mode === "ODD" ? [nn * (nn + 1), nn * (nn - 1), (nn * (nn + 1)) / 2, nn * nn + nn * 2] : mode === "EVEN" ? [nn * nn, (nn * (nn + 1)) / 2, nn * (nn - 1), nn * (nn + 2)] : [nn * (nn + 1), nn * nn, (nn * (nn - 1)) / 2, (nn * (nn + 1)) / 2 + nn], state: { mode, n: nn, sum: S },
      concept: P(`Use the standard sum: first n ${name} add to ${formula}.`, `मानक सूत्र: पहली n ${name} का योग ${formula} होता है।`, `ਮਿਆਰੀ ਸੂਤਰ: ਪਹਿਲੀਆਂ n ${name} ਦਾ ਜੋੜ ${formula} ਹੁੰਦਾ ਹੈ।`), steps: [`n = ${nn}`, mode === "ODD" ? `${nn}² = ${S}` : mode === "EVEN" ? `${nn} × ${nn + 1} = ${S}` : `${nn} × ${nn + 1} ÷ 2 = ${S}`], shortcut: P(`Odd: n²;  even: n(n + 1);  all naturals: n(n + 1) ÷ 2.`, `विषम: n²;  सम: n(n + 1);  सभी प्राकृत: n(n + 1) ÷ 2।`, `ਟਾਂਕ: n²;  ਜਿਸਤ: n(n + 1);  ਸਾਰੇ ਕੁਦਰਤੀ: n(n + 1) ÷ 2।`), trap: P(`Do not mix up the three formulas — check with n = 2: odd 1 + 3 = 4, even 2 + 4 = 6, natural 1 + 2 = 3.`, `तीनों सूत्र न मिलाएँ — n = 2 से जाँचें: विषम 1 + 3 = 4, सम 2 + 4 = 6, प्राकृत 1 + 2 = 3।`, `ਤਿੰਨੋਂ ਸੂਤਰ ਨਾ ਮਿਲਾਓ — n = 2 ਨਾਲ ਜਾਂਚੋ: ਟਾਂਕ 1 + 3 = 4, ਜਿਸਤ 2 + 4 = 6, ਕੁਦਰਤੀ 1 + 2 = 3।`) };
  }
  if (ql === "NUM-QL-257") {
    const P = (e: string, h: string, p: string) => T(e, h, p);
    if (rng.next() < 0.5) { const m = rng.pick([5, 6, 7, 8, 9, 10, 12, 15]); const nn = rng.int(m + 3, m + 40); let acc = 0, f = 1; const parts: number[] = []; for (let k = 1; k <= nn; k++) { f = (f * k) % m; acc = (acc + f) % m; if (k <= 8) parts.push(f); }
      const dist = new Set<number>(); for (let k = 1; k <= 4; k++) { let a2 = 0, f2 = 1; for (let j = 1; j <= k; j++) { f2 = (f2 * j) % m; a2 = (a2 + f2) % m; } if (a2 !== acc) dist.add(a2); } dist.add((acc + 1) % m); dist.add(m - 1 === acc ? 0 : m - 1); 
      const firstZero = (() => { let f3 = 1; for (let k = 1; k <= 40; k++) { f3 = (f3 * k) % m; if (f3 === 0) return k; } return 0; })();
      return { stem: T(`What is the remainder when 1! + 2! + 3! + … + ${nn}! is divided by ${m}?`, `1! + 2! + 3! + … + ${nn}! को ${m} से भाग देने पर शेषफल क्या होगा?`, `1! + 2! + 3! + … + ${nn}! ਨੂੰ ${m} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ਕੀ ਹੋਵੇਗਾ?`), answer: acc, distractors: [...dist], state: { mode: "FACTORIAL_SUM", n: nn, modulus: m, firstZeroFactorial: firstZero, remainder: acc },
        concept: P(`Once k! is a multiple of ${m}, every later factorial adds 0 to the remainder, so only the early factorials matter.`, `जब k! ${m} का गुणज बन जाता है तो बाद के सभी क्रमगुणित शेष में 0 जोड़ते हैं, इसलिए केवल शुरुआती क्रमगुणित मायने रखते हैं।`, `ਜਦੋਂ k! ${m} ਦਾ ਗੁਣਜ ਬਣ ਜਾਂਦਾ ਹੈ ਤਾਂ ਬਾਅਦ ਦੇ ਸਾਰੇ ਫੈਕਟੋਰੀਅਲ ਬਾਕੀ ਵਿੱਚ 0 ਜੋੜਦੇ ਹਨ, ਇਸ ਲਈ ਸਿਰਫ਼ ਸ਼ੁਰੂਆਤੀ ਫੈਕਟੋਰੀਅਲ ਮਾਇਨੇ ਰੱਖਦੇ ਹਨ।`),
        steps: [P(`Factorial remainders mod ${m}: ${parts.slice(0, Math.min(8, Math.max(firstZero, 3))).map((v, i) => `${i + 1}! → ${v}`).join(", ")}`, `${m} से क्रमगुणितों के शेष: ${parts.slice(0, Math.min(8, Math.max(firstZero, 3))).map((v, i) => `${i + 1}! → ${v}`).join(", ")}`, `${m} ਨਾਲ ਫੈਕਟੋਰੀਅਲਾਂ ਦੇ ਬਾਕੀ: ${parts.slice(0, Math.min(8, Math.max(firstZero, 3))).map((v, i) => `${i + 1}! → ${v}`).join(", ")}`), P(`From ${firstZero}! onwards every factorial is divisible by ${m}.`, `${firstZero}! से आगे हर क्रमगुणित ${m} से विभाज्य है।`, `${firstZero}! ਤੋਂ ਅੱਗੇ ਹਰ ਫੈਕਟੋਰੀਅਲ ${m} ਨਾਲ ਵੰਡਣਯੋਗ ਹੈ।`), P(`Add the early remainders and reduce: result ${acc}.`, `शुरुआती शेष जोड़कर ${m} से घटाएँ: परिणाम ${acc}।`, `ਸ਼ੁਰੂਆਤੀ ਬਾਕੀ ਜੋੜ ਕੇ ${m} ਨਾਲ ਘਟਾਓ: ਨਤੀਜਾ ${acc}।`)], shortcut: P(`Stop adding as soon as a factorial becomes a multiple of the divisor.`, `जैसे ही कोई क्रमगुणित भाजक का गुणज बने, जोड़ना बंद कर दें।`.replace("क्रमगुणित", "क्रमगुणित"), `ਜਿਵੇਂ ਹੀ ਕੋਈ ਫੈਕਟੋਰੀਅਲ ਭਾਜਕ ਦਾ ਗੁਣਜ ਬਣੇ, ਜੋੜਨਾ ਬੰਦ ਕਰੋ।`), trap: P(`Do not compute the huge factorials — work with remainders.`, `बड़े क्रमगुणित न निकालें — शेषों से काम करें।`, `ਵੱਡੇ ਫੈਕਟੋਰੀਅਲ ਨਾ ਕੱਢੋ — ਬਾਕੀਆਂ ਨਾਲ ਕੰਮ ਕਰੋ।`) }; }
    const p = rng.pick([7, 11, 13, 17, 19, 23, 29, 31]); const sub = rng.pick([1, 2] as const); const ans = sub === 1 ? p - 1 : 1;
    return { stem: T(`What is the remainder when ${p - sub}! is divided by ${p}?`, `${p - sub}! को ${p} से भाग देने पर शेषफल क्या होगा?`, `${p - sub}! ਨੂੰ ${p} ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ ਕੀ ਹੋਵੇਗਾ?`), answer: ans, distractors: [0, 1, p - 2, p - 1, 2].filter(x => x !== ans), state: { mode: "WILSON", prime: p, factorialOf: p - sub, remainder: ans },
      concept: P(`Wilson's theorem: for a prime p, (p − 1)! leaves remainder p − 1 (that is, −1) on division by p.${sub === 2 ? ` Then (p − 2)! = (p − 1)! ÷ (p − 1), which leaves remainder 1.` : ""}`, `विल्सन प्रमेय: अभाज्य p के लिए (p − 1)! को p से भाग देने पर शेष p − 1 (अर्थात् −1) बचता है।${sub === 2 ? ` तब (p − 2)! = (p − 1)! ÷ (p − 1), जिसका शेष 1 है।` : ""}`, `ਵਿਲਸਨ ਪ੍ਰਮੇਯ: ਅਭਾਜ p ਲਈ (p − 1)! ਨੂੰ p ਨਾਲ ਭਾਗ ਦੇਣ 'ਤੇ ਬਾਕੀ p − 1 (ਭਾਵ −1) ਬਚਦਾ ਹੈ।${sub === 2 ? ` ਤਦ (p − 2)! = (p − 1)! ÷ (p − 1), ਜਿਸਦਾ ਬਾਕੀ 1 ਹੈ।` : ""}`),
      steps: [P(`${p} is prime, so (${p} − 1)! ≡ −1 ≡ ${p - 1} (mod ${p}).`, `${p} अभाज्य है, इसलिए (${p} − 1)! ≡ −1 ≡ ${p - 1} (mod ${p})।`, `${p} ਅਭਾਜ ਹੈ, ਇਸ ਲਈ (${p} − 1)! ≡ −1 ≡ ${p - 1} (mod ${p})।`), sub === 2 ? P(`(${p - 2})! × ${p - 1} ≡ −1 and ${p - 1} ≡ −1, so (${p - 2})! ≡ 1.`, `(${p - 2})! × ${p - 1} ≡ −1 और ${p - 1} ≡ −1, इसलिए (${p - 2})! ≡ 1।`, `(${p - 2})! × ${p - 1} ≡ −1 ਅਤੇ ${p - 1} ≡ −1, ਇਸ ਲਈ (${p - 2})! ≡ 1।`) : P(`So the remainder is ${p - 1}.`, `इसलिए शेष ${p - 1} है।`, `ਇਸ ਲਈ ਬਾਕੀ ${p - 1} ਹੈ।`)], shortcut: P(`Prime p: (p − 1)! → p − 1;  (p − 2)! → 1.`, `अभाज्य p: (p − 1)! → p − 1;  (p − 2)! → 1।`, `ਅਭਾਜ p: (p − 1)! → p − 1;  (p − 2)! → 1।`), trap: P(`The result is not 0: ${p} does not divide ${p - sub}! because ${p} is prime and larger than every factor.`, `परिणाम 0 नहीं है: ${p} अभाज्य है और हर गुणनखंड से बड़ा है, इसलिए ${p - sub}! को विभाजित नहीं करता।`, `ਨਤੀਜਾ 0 ਨਹੀਂ ਹੈ: ${p} ਅਭਾਜ ਹੈ ਅਤੇ ਹਰ ਗੁਣਨਖੰਡ ਤੋਂ ਵੱਡਾ ਹੈ, ਇਸ ਲਈ ${p - sub}! ਨੂੰ ਨਹੀਂ ਵੰਡਦਾ।`) };
  }
  if (ql === "NUM-QL-258") {
    const P = (e: string, h: string, p: string) => T(e, h, p);
    const lo = rng.pick([1, 1, 1, 30, 50, 101]); const hi = lo + rng.int(80, 900); const sq = Math.floor(Math.sqrt(hi)) - Math.ceil(Math.sqrt(lo)) + 1; const rootsHi = Math.floor(Math.sqrt(hi)), rootsLo = Math.ceil(Math.sqrt(lo));
    return { stem: T(`How many integers from ${lo} to ${hi}, both inclusive, have an odd number of positive divisors?`, `${lo} से ${hi} तक (दोनों सहित) कितने पूर्णांकों के धनात्मक भाजकों की संख्या विषम है?`, `${lo} ਤੋਂ ${hi} ਤੱਕ (ਦੋਵੇਂ ਸਮੇਤ) ਕਿੰਨੇ ਪੂਰਨ ਅੰਕਾਂ ਦੇ ਧਨਾਤਮਕ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ ਟਾਂਕ ਹੈ?`), answer: sq, distractors: [sq + 1, sq - 1, Math.floor((hi - lo + 1) / 2), Math.floor(hi / 10)], state: { lower: lo, upper: hi, firstRoot: rootsLo, lastRoot: rootsHi, count: sq },
      concept: P("Take 16. Its factors pair up as 1 × 16, 2 × 8 and 4 × 4. We count 4 only once. Only perfect squares have a pair like this, so only they have an odd number of factors.",
        "16 को देखें। इसके गुणनखंडों के जोड़े हैं 1 × 16, 2 × 8 और 4 × 4। हम 4 को एक ही बार गिनते हैं। ऐसा सिर्फ़ पूर्ण वर्गों में होता है, इसलिए केवल उनके गुणनखंडों की संख्या विषम होती है।",
        "16 ਨੂੰ ਵੇਖੋ। ਇਸ ਦੇ ਗੁਣਨਖੰਡਾਂ ਦੇ ਜੋੜੇ ਹਨ 1 × 16, 2 × 8 ਅਤੇ 4 × 4। ਅਸੀਂ 4 ਨੂੰ ਇੱਕੋ ਵਾਰ ਗਿਣਦੇ ਹਾਂ। ਅਜਿਹਾ ਸਿਰਫ਼ ਪੂਰਨ ਵਰਗਾਂ ਵਿੱਚ ਹੁੰਦਾ ਹੈ, ਇਸ ਲਈ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਦੇ ਗੁਣਨਖੰਡਾਂ ਦੀ ਗਿਣਤੀ ਟਾਂਕ ਹੁੰਦੀ ਹੈ।"),
      steps: [P(`So count the perfect squares from ${lo} to ${hi}.`, `अतः ${lo} से ${hi} तक पूर्ण वर्ग गिनें।`, `ਇਸ ਲਈ ${lo} ਤੋਂ ${hi} ਤੱਕ ਪੂਰਨ ਵਰਗ ਗਿਣੋ।`), P(`Smallest root with square ≥ ${lo}: ${rootsLo};  largest root with square ≤ ${hi}: ${rootsHi}.`, `वर्ग ≥ ${lo} वाला सबसे छोटा मूल: ${rootsLo};  वर्ग ≤ ${hi} वाला सबसे बड़ा मूल: ${rootsHi}।`, `ਵਰਗ ≥ ${lo} ਵਾਲਾ ਸਭ ਤੋਂ ਛੋਟਾ ਮੂਲ: ${rootsLo};  ਵਰਗ ≤ ${hi} ਵਾਲਾ ਸਭ ਤੋਂ ਵੱਡਾ ਮੂਲ: ${rootsHi}।`), `${rootsHi} − ${rootsLo} + 1 = ${sq}`], shortcut: P(`Count = ⌊√upper⌋ − ⌈√lower⌉ + 1.`, `गिनती = ⌊√ऊपरी⌋ − ⌈√निचली⌉ + 1।`, `ਗਿਣਤੀ = ⌊√ਉੱਪਰਲੀ⌋ − ⌈√ਹੇਠਲੀ⌉ + 1।`), trap: P(`Only perfect squares have an odd number of divisors — not odd numbers.`, `केवल पूर्ण वर्गों के भाजकों की संख्या विषम होती है — विषम संख्याओं की नहीं।`, `ਸਿਰਫ਼ ਪੂਰਨ ਵਰਗਾਂ ਦੇ ਭਾਜਕਾਂ ਦੀ ਗਿਣਤੀ ਟਾਂਕ ਹੁੰਦੀ ਹੈ — ਟਾਂਕ ਸੰਖਿਆਵਾਂ ਦੀ ਨਹੀਂ।`) };
  }
  // NUM-QL-259 Euler totient
  const P = (e: string, h: string, p: string) => T(e, h, p);
  let p1 = rng.pick([2, 3, 5, 7]); let p2 = rng.pick([2, 3, 5, 7, 11, 13]); while (p2 === p1) p2 = rng.pick([2, 3, 5, 7, 11, 13]);
  const e1 = rng.int(1, 3), e2 = rng.int(1, 2); const N = p1 ** e1 * p2 ** e2; const phi = N * (p1 - 1) * (p2 - 1) / (p1 * p2);
  const dist = [N - N / p1 - N / p2, N - N / p1, N - N / p2, N - N / p1 - N / p2 + 1, (p1 - 1) * (p2 - 1)];
  const both = p1 * p2;
  return {
    stem: T(`How many integers from 1 to ${N}, inclusive, are co-prime to ${N}?`,
      `1 से ${N} तक कितनी संख्याएँ ${N} के साथ सह-अभाज्य हैं?`,
      `1 ਤੋਂ ${N} ਤੱਕ ਕਿੰਨੀਆਂ ਸੰਖਿਆਵਾਂ ${N} ਨਾਲ ਸਹਿ-ਅਭਾਜ ਹਨ?`),
    answer: phi, distractors: dist, state: { n: N, primes: [p1, p2], exponents: [e1, e2], phi },
    concept: P(`A number is co-prime to ${N} if it shares no prime factor with ${N}.`,
      `हमें ऐसी संख्याएँ चाहिए जिनका ${N} के साथ कोई साझा अभाज्य गुणनखंड न हो।`,
      `ਸਾਨੂੰ ਉਹ ਸੰਖਿਆਵਾਂ ਚਾਹੀਦੀਆਂ ਹਨ ਜਿਨ੍ਹਾਂ ਦਾ ${N} ਨਾਲ ਕੋਈ ਸਾਂਝਾ ਅਭਾਜ ਗੁਣਨਖੰਡ ਨਾ ਹੋਵੇ।`),
    steps: [
      `${N} = ${p1}${sup(e1)} × ${p2}${sup(e2)}`,
      ...[p1,p2].map(p=>P(`Multiples of ${p}: ${N} ÷ ${p} = ${N/p}`,
        `${p} के गुणज: ${N} ÷ ${p} = ${N/p}`, `${p} ਦੇ ਗੁਣਜ: ${N} ÷ ${p} = ${N/p}`)),
      P(`Subtract both counts. The multiples of ${both} were in both lists, so add them back once.`,
        `दोनों गिनतियाँ घटाएँ। ${both} के गुणज दोनों सूचियों में थे, इसलिए उन्हें एक बार वापस जोड़ें।`,
        `ਦੋਵੇਂ ਗਿਣਤੀਆਂ ਘਟਾਓ। ${both} ਦੇ ਗੁਣਜ ਦੋਵਾਂ ਸੂਚੀਆਂ ਵਿੱਚ ਸਨ, ਇਸ ਲਈ ਉਨ੍ਹਾਂ ਨੂੰ ਇੱਕ ਵਾਰ ਵਾਪਸ ਜੋੜੋ।`),
      `${N} ÷ ${both} = ${N/both}`,
      `${N} − ${N/p1} − ${N/p2} + ${N/both} = ${phi}`],
    shortcut: P(`Count in groups of ${both}. Each group has ${(p1-1)*(p2-1)} such numbers.`,
      `${both} के हर समूह में ऐसी ${(p1-1)*(p2-1)} संख्याएँ हैं।`,
      `${both} ਦੇ ਹਰ ਸਮੂਹ ਵਿੱਚ ਅਜਿਹੀਆਂ ${(p1-1)*(p2-1)} ਸੰਖਿਆਵਾਂ ਹਨ।`),
    trap: P("Remember to count 1.", "1 को भी गिनें।", "1 ਨੂੰ ਵੀ ਗਿਣੋ।")
  };
}

export function buildNumCp015Package(ql: Ql, language: Lang, seedText: string) {
  const seed = seedOf(seedText);
  const raw = numCp015Generate(ql, seed, language);
  const b = { ...raw, stem: variant(Number(ql.slice(-3)), raw.state, language, raw.stem) ?? raw.stem };
  const ans = String(b.answer);
  const pool: string[] = [ans]; for (const d of b.distractors) { const s = String(d); if (!pool.includes(s) && /^-?\d+$/.test(s) && (ql === "NUM-QL-262" || Number(s) >= 0)) pool.push(s); }
  for (let bump = 1; pool.length < 4; bump++) { const s = String(Number(b.answer) + bump * 3); if (!pool.includes(s)) pool.push(s); }
  const rng = rngOf(seed + 17); const opts = pool.slice(0, 4); for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(rng.next() * (i + 1)); [opts[i], opts[j]] = [opts[j]!, opts[i]!]; }
  const correctIndex = opts.indexOf(ans); if (correctIndex < 0) throw new Error(`${ql}: answer dropped from options`);
  const label = language === "hi" ? "उत्तर" : language === "pa" ? "ਉੱਤਰ" : "Answer";
  const shortLabel = language === "hi" ? "परीक्षा की तेज़ विधि:" : language === "pa" ? "ਪਰੀਖਿਆ ਦਾ ਤੇਜ਼ ਤਰੀਕਾ:" : "Exam shortcut:";
  const lines = [b.concept, ...b.steps, `${shortLabel} ${b.shortcut}`, b.trap, `${label}: ${ans}`];
  return { b, ans, opts, correctIndex, lines, label, identity: createHash("sha256").update(`${ql}:${language}:${seed}:${b.stem}`).digest("hex").slice(0, 20) };
}

export function listNumCp015QuestionStudioPackages() { return []; }

export async function generateNumCp015QuestionStudioBatch(request: NumCp015Request = {}) {
  const language = (String(request.language ?? "en").toLowerCase() as Lang);
  if (!["en", "hi", "pa"].includes(language)) throw new Error(`NUM-CP-015 does not support language ${language}.`);
  const explicitQl = request.questionLanguageId ? String(request.questionLanguageId).toUpperCase() : undefined;
  if (explicitQl && !(NUM_CP015_QL_IDS as readonly string[]).includes(explicitQl)) throw new Error(`${explicitQl} is not owned by NUM-CP-015.`);
  const count = Math.min(50, Math.max(1, Math.floor(Number(request.count ?? 1) || 1)));
  const batchSeed = request.seed?.trim() || `question-studio:NUM-002:NUM-CP-015:${language}:${Date.now()}`;
  const questions: any[] = []; const questionPackages: any[] = [];
  for (let index = 0; index < count; index++) {
    const ql = (explicitQl as Ql) || NUM_CP015_QL_IDS[(seedOf(`${batchSeed}:off`) + index) % NUM_CP015_QL_IDS.length]!;
    const itemSeed = `${batchSeed}:${ql}:${index}`; const p = buildNumCp015Package(ql, language, itemSeed);
    const base = { packageId: "NUM-002", canonicalProblemId: "NUM-CP-015", questionLanguageId: ql, qlId: ql, permanentQlId: ql, language, locale: language === "en" ? "en-IN" : language === "hi" ? "hi-IN" : "pa-IN" };
    questionPackages.push({ ...base, hiddenState: p.b.state, stem: p.b.stem, options: p.opts, correctIndex: p.correctIndex });
    questions.push({ ...base, text: p.b.stem, stem: p.b.stem, options: p.opts, correct: p.correctIndex, correctIndex: p.correctIndex, answer: p.ans,
      canonicalAnswer: { kind: "integer", value: p.ans, display: p.ans, rendered: p.ans, rounding: "exact" },
      explanation: p.lines.join("\n"), richExplanation: { coreConcept: p.b.concept, stepByStep: p.b.steps, examSpeedMethod: p.b.shortcut, commonTraps: [p.b.trap], finalAnswer: `${p.label}: ${p.ans}` },
      difficulty: "Medium", difficultyLabel: "Medium", patternId: "NUM-002", section: "Quant", topic: "Arithmetic", subtopic: "Number System", generationBackend: "quant-v4",
      questionId: `NUM-CP015-${ql.slice(-3)}-${language.toUpperCase()}-${p.identity}`, seed: itemSeed, runtimeMode: "QUESTION_STUDIO_ACTIVE", reviewStatus: "PENDING_ADMIN_REVIEW", questionStudioDiscoverable: true,
      questionBankStatus: "NOT_STORED", questionBankWritable: false, testEligible: false, mockTestEligible: false, publiclyPublishable: false, automaticStudentPublication: false,
      proceduralLogic: p.b.state, logic: p.b.state, questionIndex: index + 1, questionCount: count });
  }
  return { generationContext: { generationDomain: "quant-v4", packageId: "NUM-002", chapterId: "NUM-CP-015", canonicalProblemId: "NUM-CP-015", seed: batchSeed, runtimeMode: "QUESTION_STUDIO_ACTIVE", language }, questionPackages, questions };
}
