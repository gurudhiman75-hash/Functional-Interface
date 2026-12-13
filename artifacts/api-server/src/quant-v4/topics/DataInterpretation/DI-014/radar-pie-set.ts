import { seededRandom, shuffle } from "../DI-001/exact";
import type { Di005V2Stimulus } from "../DI-005/pie-v2-types";
import type { Di014Difficulty, Di014Language, Di014RadarStimulus, Di014Set, Di014Task } from "./types";

/*
 * DI-014 — radar chart plus pie chart (Banking Mains caselet style).
 * The radar chart gives the applications received in five places; the pie chart gives how
 * all approved applications are shared among the same five places, with the total printed.
 * The seed alone fixes the context, the data, the questions and the option order; the
 * language only changes the words, so Hindi and Punjabi sets are written natively and match
 * the English set figure for figure. Every count, rate and ratio is exact.
 */

type Words = Readonly<{
  radarTitle: string; pieTitle: string; instruction: string; caption: string; totalLabel: string; unit: string; pieDescription: string;
  cats: readonly string[]; catWord: string; plural: string; allFive: string; whichOf: string;
  at: (c: string) => string; of: (c: string) => string; group: (list: string) => string;
}>;
type Context = Readonly<{ id: string; words: Readonly<Record<Di014Language, Words>> }>;

const INSTRUCTION: Record<Di014Language, string> = {
  en: "The radar chart shows the applications received and the pie chart shows how all the approved applications are shared. Every application was either approved or rejected. Study both charts and answer the questions that follow.",
  hi: "रडार चार्ट प्राप्त आवेदन दिखाता है और पाई चार्ट सभी स्वीकृत आवेदनों का बँटवारा दिखाता है। हर आवेदन या तो स्वीकृत हुआ या अस्वीकृत। दोनों चार्टों का अध्ययन करके नीचे दिए गए प्रश्नों के उत्तर दीजिए।",
  pa: "ਰਡਾਰ ਚਾਰਟ ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਦਿਖਾਉਂਦਾ ਹੈ ਅਤੇ ਪਾਈ ਚਾਰਟ ਸਾਰੀਆਂ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਦੀ ਵੰਡ ਦਿਖਾਉਂਦਾ ਹੈ। ਹਰ ਅਰਜ਼ੀ ਜਾਂ ਤਾਂ ਮਨਜ਼ੂਰ ਹੋਈ ਜਾਂ ਨਾਮਨਜ਼ੂਰ। ਦੋਹਾਂ ਚਾਰਟਾਂ ਦਾ ਅਧਿਐਨ ਕਰਕੇ ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
};
const COMMON: Record<Di014Language, Pick<Words, "instruction" | "caption" | "totalLabel" | "unit" | "pieDescription">> = {
  en: { instruction: INSTRUCTION.en, caption: "Applications received", totalLabel: "Total approved", unit: "applications", pieDescription: "Pie chart showing how the approved applications are shared among the five places." },
  hi: { instruction: INSTRUCTION.hi, caption: "प्राप्त आवेदन", totalLabel: "कुल स्वीकृत", unit: "आवेदन", pieDescription: "पाई चार्ट, जो पाँचों स्थानों में स्वीकृत आवेदनों का बँटवारा दिखाता है।" },
  pa: { instruction: INSTRUCTION.pa, caption: "ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ", totalLabel: "ਕੁੱਲ ਮਨਜ਼ੂਰ", unit: "ਅਰਜ਼ੀਆਂ", pieDescription: "ਪਾਈ ਚਾਰਟ, ਜੋ ਪੰਜਾਂ ਥਾਵਾਂ ਵਿੱਚ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਦੀ ਵੰਡ ਦਿਖਾਉਂਦਾ ਹੈ।" },
};

const CONTEXTS: readonly Context[] = [
  { id: "HOME_LOANS", words: {
    en: { ...COMMON.en, radarTitle: "Home-loan applications received at five branches of a bank", pieTitle: "How the approved home-loan applications are shared",
      cats: ["Ludhiana", "Jalandhar", "Amritsar", "Patiala", "Bathinda"], catWord: "branch", plural: "branches", allFive: "all five branches", whichOf: "",
      at: (c) => `at the ${c} branch`, of: (c) => `the ${c} branch`, group: (l) => `at the ${l} branches` },
    hi: { ...COMMON.hi, radarTitle: "एक बैंक की पाँच शाखाओं में प्राप्त गृह ऋण आवेदन", pieTitle: "स्वीकृत गृह ऋण आवेदनों का बँटवारा",
      cats: ["लुधियाना", "जालंधर", "अमृतसर", "पटियाला", "बठिंडा"], catWord: "शाखा", plural: "शाखाओं", allFive: "सभी पाँच शाखाओं", whichOf: "किस शाखा की",
      at: (c) => `${c} शाखा में`, of: (c) => `${c} शाखा की`, group: (l) => `${l} शाखाओं में` },
    pa: { ...COMMON.pa, radarTitle: "ਇੱਕ ਬੈਂਕ ਦੀਆਂ ਪੰਜ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਪ੍ਰਾਪਤ ਘਰ ਕਰਜ਼ੇ ਦੀਆਂ ਅਰਜ਼ੀਆਂ", pieTitle: "ਮਨਜ਼ੂਰ ਘਰ ਕਰਜ਼ੇ ਦੀਆਂ ਅਰਜ਼ੀਆਂ ਦੀ ਵੰਡ",
      cats: ["ਲੁਧਿਆਣਾ", "ਜਲੰਧਰ", "ਅੰਮ੍ਰਿਤਸਰ", "ਪਟਿਆਲਾ", "ਬਠਿੰਡਾ"], catWord: "ਸ਼ਾਖਾ", plural: "ਸ਼ਾਖਾਵਾਂ", allFive: "ਸਾਰੀਆਂ ਪੰਜ ਸ਼ਾਖਾਵਾਂ", whichOf: "ਕਿਸ ਸ਼ਾਖਾ ਦੀ",
      at: (c) => `${c} ਸ਼ਾਖਾ ਵਿੱਚ`, of: (c) => `${c} ਸ਼ਾਖਾ ਦੀ`, group: (l) => `${l} ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ` },
  } },
  { id: "SCHOLARSHIPS", words: {
    en: { ...COMMON.en, radarTitle: "Post-matric scholarship applications received in five districts", pieTitle: "How the approved scholarship applications are shared",
      cats: ["Hoshiarpur", "Kapurthala", "Gurdaspur", "Ferozepur", "Faridkot"], catWord: "district", plural: "districts", allFive: "all five districts", whichOf: "",
      at: (c) => `in ${c} district`, of: (c) => `${c} district`, group: (l) => `in ${l} districts` },
    hi: { ...COMMON.hi, radarTitle: "पाँच ज़िलों में प्राप्त मैट्रिक-उपरांत छात्रवृत्ति आवेदन", pieTitle: "स्वीकृत छात्रवृत्ति आवेदनों का बँटवारा",
      cats: ["होशियारपुर", "कपूरथला", "गुरदासपुर", "फ़िरोज़पुर", "फ़रीदकोट"], catWord: "ज़िला", plural: "ज़िलों", allFive: "सभी पाँच ज़िलों", whichOf: "किस ज़िले की",
      at: (c) => `${c} ज़िले में`, of: (c) => `${c} ज़िले की`, group: (l) => `${l} ज़िलों में` },
    pa: { ...COMMON.pa, radarTitle: "ਪੰਜ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਪ੍ਰਾਪਤ ਮੈਟ੍ਰਿਕ ਤੋਂ ਬਾਅਦ ਵਜ਼ੀਫ਼ੇ ਦੀਆਂ ਅਰਜ਼ੀਆਂ", pieTitle: "ਮਨਜ਼ੂਰ ਵਜ਼ੀਫ਼ਾ ਅਰਜ਼ੀਆਂ ਦੀ ਵੰਡ",
      cats: ["ਹੁਸ਼ਿਆਰਪੁਰ", "ਕਪੂਰਥਲਾ", "ਗੁਰਦਾਸਪੁਰ", "ਫ਼ਿਰੋਜ਼ਪੁਰ", "ਫ਼ਰੀਦਕੋਟ"], catWord: "ਜ਼ਿਲ੍ਹਾ", plural: "ਜ਼ਿਲ੍ਹਿਆਂ", allFive: "ਸਾਰੇ ਪੰਜ ਜ਼ਿਲ੍ਹਿਆਂ", whichOf: "ਕਿਸ ਜ਼ਿਲ੍ਹੇ ਦੀ",
      at: (c) => `${c} ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ`, of: (c) => `${c} ਜ਼ਿਲ੍ਹੇ ਦੀ`, group: (l) => `${l} ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ` },
  } },
  { id: "COLLEGE_ADMISSIONS", words: {
    en: { ...COMMON.en, radarTitle: "Admission applications received by five departments of a college", pieTitle: "How the approved admission applications are shared",
      cats: ["Commerce", "Science", "Arts", "Computer Applications", "Management"], catWord: "department", plural: "departments", allFive: "all five departments", whichOf: "",
      at: (c) => `in the ${c} department`, of: (c) => `the ${c} department`, group: (l) => `in the ${l} departments` },
    hi: { ...COMMON.hi, radarTitle: "एक महाविद्यालय के पाँच विभागों में प्राप्त प्रवेश आवेदन", pieTitle: "स्वीकृत प्रवेश आवेदनों का बँटवारा",
      cats: ["वाणिज्य", "विज्ञान", "कला", "कंप्यूटर अनुप्रयोग", "प्रबंधन"], catWord: "विभाग", plural: "विभागों", allFive: "सभी पाँच विभागों", whichOf: "किस विभाग की",
      at: (c) => `${c} विभाग में`, of: (c) => `${c} विभाग की`, group: (l) => `${l} विभागों में` },
    pa: { ...COMMON.pa, radarTitle: "ਇੱਕ ਕਾਲਜ ਦੇ ਪੰਜ ਵਿਭਾਗਾਂ ਵਿੱਚ ਪ੍ਰਾਪਤ ਦਾਖ਼ਲਾ ਅਰਜ਼ੀਆਂ", pieTitle: "ਮਨਜ਼ੂਰ ਦਾਖ਼ਲਾ ਅਰਜ਼ੀਆਂ ਦੀ ਵੰਡ",
      cats: ["ਵਣਜ", "ਵਿਗਿਆਨ", "ਕਲਾ", "ਕੰਪਿਊਟਰ ਐਪਲੀਕੇਸ਼ਨ", "ਪ੍ਰਬੰਧਨ"], catWord: "ਵਿਭਾਗ", plural: "ਵਿਭਾਗਾਂ", allFive: "ਸਾਰੇ ਪੰਜ ਵਿਭਾਗਾਂ", whichOf: "ਕਿਸ ਵਿਭਾਗ ਦੀ",
      at: (c) => `${c} ਵਿਭਾਗ ਵਿੱਚ`, of: (c) => `${c} ਵਿਭਾਗ ਦੀ`, group: (l) => `${l} ਵਿਭਾਗਾਂ ਵਿੱਚ` },
  } },
  { id: "ELECTRICITY_CONNECTIONS", words: {
    en: { ...COMMON.en, radarTitle: "Applications for new electricity connections received in five sub-divisions", pieTitle: "How the approved connection applications are shared",
      cats: ["Khanna", "Samrala", "Payal", "Doraha", "Machhiwara"], catWord: "sub-division", plural: "sub-divisions", allFive: "all five sub-divisions", whichOf: "",
      at: (c) => `in the ${c} sub-division`, of: (c) => `the ${c} sub-division`, group: (l) => `in the ${l} sub-divisions` },
    hi: { ...COMMON.hi, radarTitle: "पाँच उपमंडलों में प्राप्त नए बिजली कनेक्शन के आवेदन", pieTitle: "स्वीकृत कनेक्शन आवेदनों का बँटवारा",
      cats: ["खन्ना", "समराला", "पायल", "दोराहा", "माछीवाड़ा"], catWord: "उपमंडल", plural: "उपमंडलों", allFive: "सभी पाँच उपमंडलों", whichOf: "किस उपमंडल की",
      at: (c) => `${c} उपमंडल में`, of: (c) => `${c} उपमंडल की`, group: (l) => `${l} उपमंडलों में` },
    pa: { ...COMMON.pa, radarTitle: "ਪੰਜ ਉਪ-ਮੰਡਲਾਂ ਵਿੱਚ ਪ੍ਰਾਪਤ ਨਵੇਂ ਬਿਜਲੀ ਕੁਨੈਕਸ਼ਨ ਦੀਆਂ ਅਰਜ਼ੀਆਂ", pieTitle: "ਮਨਜ਼ੂਰ ਕੁਨੈਕਸ਼ਨ ਅਰਜ਼ੀਆਂ ਦੀ ਵੰਡ",
      cats: ["ਖੰਨਾ", "ਸਮਰਾਲਾ", "ਪਾਇਲ", "ਦੋਰਾਹਾ", "ਮਾਛੀਵਾੜਾ"], catWord: "ਉਪ-ਮੰਡਲ", plural: "ਉਪ-ਮੰਡਲਾਂ", allFive: "ਸਾਰੇ ਪੰਜ ਉਪ-ਮੰਡਲਾਂ", whichOf: "ਕਿਸ ਉਪ-ਮੰਡਲ ਦੀ",
      at: (c) => `${c} ਉਪ-ਮੰਡਲ ਵਿੱਚ`, of: (c) => `${c} ਉਪ-ਮੰਡਲ ਦੀ`, group: (l) => `${l} ਉਪ-ਮੰਡਲਾਂ ਵਿੱਚ` },
  } },
  { id: "RATION_CARDS", words: {
    en: { ...COMMON.en, radarTitle: "Ration-card applications received in five tehsils", pieTitle: "How the approved ration-card applications are shared",
      cats: ["Nabha", "Rajpura", "Samana", "Patran", "Ghanaur"], catWord: "tehsil", plural: "tehsils", allFive: "all five tehsils", whichOf: "",
      at: (c) => `in ${c} tehsil`, of: (c) => `${c} tehsil`, group: (l) => `in ${l} tehsils` },
    hi: { ...COMMON.hi, radarTitle: "पाँच तहसीलों में प्राप्त राशन कार्ड आवेदन", pieTitle: "स्वीकृत राशन कार्ड आवेदनों का बँटवारा",
      cats: ["नाभा", "राजपुरा", "समाना", "पातड़ां", "घनौर"], catWord: "तहसील", plural: "तहसीलों", allFive: "सभी पाँच तहसीलों", whichOf: "किस तहसील की",
      at: (c) => `${c} तहसील में`, of: (c) => `${c} तहसील की`, group: (l) => `${l} तहसीलों में` },
    pa: { ...COMMON.pa, radarTitle: "ਪੰਜ ਤਹਿਸੀਲਾਂ ਵਿੱਚ ਪ੍ਰਾਪਤ ਰਾਸ਼ਨ ਕਾਰਡ ਦੀਆਂ ਅਰਜ਼ੀਆਂ", pieTitle: "ਮਨਜ਼ੂਰ ਰਾਸ਼ਨ ਕਾਰਡ ਅਰਜ਼ੀਆਂ ਦੀ ਵੰਡ",
      cats: ["ਨਾਭਾ", "ਰਾਜਪੁਰਾ", "ਸਮਾਣਾ", "ਪਾਤੜਾਂ", "ਘਨੌਰ"], catWord: "ਤਹਿਸੀਲ", plural: "ਤਹਿਸੀਲਾਂ", allFive: "ਸਾਰੀਆਂ ਪੰਜ ਤਹਿਸੀਲਾਂ", whichOf: "ਕਿਸ ਤਹਿਸੀਲ ਦੀ",
      at: (c) => `${c} ਤਹਿਸੀਲ ਵਿੱਚ`, of: (c) => `${c} ਤਹਿਸੀਲ ਦੀ`, group: (l) => `${l} ਤਹਿਸੀਲਾਂ ਵਿੱਚ` },
  } },
];

const EASY: readonly Di014Task[] = ["DIRECT_APPLICATIONS", "APPROVED_COUNT_FROM_PIE"];
const MEDIUM: readonly Di014Task[] = ["CATEGORY_GAP", "CATEGORY_APPROVAL_RATE", "APPLICATION_TO_APPROVAL_RATIO", "TWO_CATEGORY_APPROVED_TOTAL", "REJECTED_TO_APPROVED_RATIO", "TWO_CATEGORY_REJECTED_TOTAL", "TWO_CATEGORY_APPLICATION_TOTAL"];
const HARD: readonly Di014Task[] = ["GROUP_APPLICATION_TO_APPROVAL_RATIO", "TOTAL_APPLICATION_TO_APPROVAL_RATIO", "CROSS_CATEGORY_APPLICATION_APPROVAL_RATIO", "APPROVAL_RATE_DIFFERENCE", "HIGHEST_APPROVAL_RATE"];
const SLOTS: readonly [readonly Di014Task[], Di014Difficulty][] = [[EASY, "Easy"], [MEDIUM, "Medium"], [MEDIUM, "Medium"], [HARD, "Hard"], [HARD, "Hard"]];

const PARTITIONS = [
  [10, 15, 20, 25, 30], [5, 15, 20, 25, 35], [10, 10, 20, 25, 35], [5, 20, 20, 25, 30], [10, 15, 15, 20, 40],
  [5, 10, 20, 30, 35], [10, 10, 15, 25, 40], [5, 15, 25, 25, 30], [12, 18, 20, 22, 28], [8, 16, 20, 24, 32], [15, 15, 20, 20, 30],
] as const;
const TOTALS = [600, 800, 900, 1000, 1200, 1500, 1600, 1800, 2000, 2400] as const;
const RATES = [20, 25, 40, 50, 60, 75, 80] as const;

type Token = { t: "num"; v: number } | { t: "pct"; v: number } | { t: "pp"; v: number } | { t: "ratio"; p: number; q: number } | { t: "cat"; i: number };
type Data = Readonly<{ T: number; share: readonly number[]; app: readonly number[]; apr: readonly number[]; rate: readonly number[] }>;
type Lines = { stem: string; keyIdea: string; steps: string[] };
type Built = { answer: Token; options: Token[]; categories: number[]; render: (lang: Di014Language, w: Words) => Lines };

const END: Record<Di014Language, string> = { en: ".", hi: "।", pa: "।" };
const AND: Record<Di014Language, string> = { en: "and", hi: "और", pa: "ਅਤੇ" };
const TEXT = (lang: Di014Language, en: string, hi: string, pa: string) => (lang === "en" ? en : lang === "hi" ? hi : pa);

function gcd(a: number, b: number): number { let x = Math.abs(a), y = Math.abs(b); while (y) { const t = x % y; x = y; y = t; } return x || 1; }
function reduce(a: number, b: number): Extract<Token, { t: "ratio" }> { const g = gcd(a, b); return { t: "ratio", p: a / g, q: b / g }; }
function key(t: Token): string { return t.t === "ratio" ? `r${t.p}:${t.q}` : t.t === "cat" ? `c${t.i}` : `${t.t}${t.v}`; }
function show(t: Token, lang: Di014Language, w: Words): string {
  if (t.t === "num") return String(t.v);
  if (t.t === "pct") return `${t.v}%`;
  if (t.t === "pp") return `${t.v} ${TEXT(lang, "percentage points", "प्रतिशत अंक", "ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ")}`;
  if (t.t === "ratio") return `${t.p}:${t.q}`;
  return w.cats[t.i]!;
}
function rint(r: () => number, n: number) { return Math.floor(r() * n); }
function pair(lang: Di014Language, a: string, b: string) { return `${a} ${AND[lang]} ${b}`; }

function uniqueTokens(answer: Token, candidates: readonly Token[]): Token[] {
  const seen = new Set<string>([key(answer)]), out: Token[] = [answer];
  for (const c of candidates) { if (out.length >= 5) break; if (!seen.has(key(c))) { seen.add(key(c)); out.push(c); } }
  return out;
}
function delta(v: number) { return v >= 2000 ? 100 : v >= 400 ? 40 : v >= 100 ? 20 : 10; }
function numberOptions(answer: number, extras: readonly number[]): Token[] {
  const d = delta(answer), pool: Token[] = [];
  for (const e of extras) if (e > 0 && Number.isInteger(e) && e !== answer) pool.push({ t: "num", v: e });
  for (const k of [1, -1, 2, -2, 3, -3, 4, 5, 6]) { const v = answer + k * d; if (v > 0) pool.push({ t: "num", v }); }
  return uniqueTokens({ t: "num", v: answer }, pool);
}
function percentOptions(answer: number, extras: readonly number[], kind: "pct" | "pp" = "pct"): Token[] {
  const pool: Token[] = [];
  for (const e of extras) if (e > 0 && Number.isInteger(e) && e !== answer) pool.push({ t: kind, v: e });
  for (const d of [5, -5, 10, -10, 15, 20, -15, 25, 30]) { const v = answer + d; if (v > 0) pool.push({ t: kind, v }); }
  return uniqueTokens({ t: kind, v: answer }, pool);
}
function ratioOptions(a: number, b: number): Token[] {
  const ans = reduce(a, b), p = ans.p, q = ans.q;
  const tries: [number, number][] = [[q, p], [p + 1, q], [p, q + 1], [p + 1, q + 2], [p + 2, q + 1], [p + 3, q + 2], [p + 2, q + 3]];
  for (let k = 2; k < 12; k += 1) tries.push([p + k, q], [p, q + k]);
  const pool = tries.filter(([m, n]) => m !== n && m > 0 && n > 0).map(([m, n]) => reduce(m, n)).filter((t) => t.p !== t.q);
  return uniqueTokens(ans, pool);
}

/* Shared wording of the steps. */
function recvLine(lang: Di014Language, w: Words, c: number, v: number) {
  const at = w.at(w.cats[c]!);
  return TEXT(lang, `Applications received ${at} = ${v}.`, `${at} प्राप्त आवेदन = ${v}।`, `${at} ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ = ${v}।`);
}
function aprLine(lang: Di014Language, w: Words, d: Data, c: number) {
  const at = w.at(w.cats[c]!), p = d.share[c]!, v = d.apr[c]!;
  return TEXT(lang, `Applications approved ${at} = ${p}% of ${d.T} = ${p} × ${d.T} ÷ 100 = ${v}.`,
    `${at} स्वीकृत आवेदन = ${d.T} का ${p}% = ${p} × ${d.T} ÷ 100 = ${v}।`,
    `${at} ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ = ${d.T} ਦਾ ${p}% = ${p} × ${d.T} ÷ 100 = ${v}।`);
}
function rateLine(lang: Di014Language, w: Words, d: Data, c: number) {
  const a = d.app[c]!, b = d.apr[c]!, r = d.rate[c]!;
  return TEXT(lang, `Approval rate ${w.at(w.cats[c]!)} = ${b} ÷ ${a} × 100 = ${r}%.`,
    `${w.of(w.cats[c]!)} स्वीकृति दर = ${b} ÷ ${a} × 100 = ${r}%।`,
    `${w.of(w.cats[c]!)} ਮਨਜ਼ੂਰੀ ਦਰ = ${b} ÷ ${a} × 100 = ${r}%।`);
}
function ratioLine(lang: Di014Language, a: number, b: number) {
  const g = gcd(a, b), lead = TEXT(lang, "Ratio", "अनुपात", "ਅਨੁਪਾਤ");
  const tail = g > 1 ? TEXT(lang, ` (dividing both by ${g})`, ` (दोनों को ${g} से भाग देकर)`, ` (ਦੋਹਾਂ ਨੂੰ ${g} ਨਾਲ ਵੰਡ ਕੇ)`) : "";
  return `${lead} = ${a} : ${b}${g > 1 ? ` = ${a / g} : ${b / g}` : ""}${tail}${END[lang]}`;
}
const RATIO_KEY = (lang: Di014Language) => TEXT(lang,
  "Write the two figures as a ratio and divide both by their highest common factor.",
  "दोनों आँकड़ों को अनुपात के रूप में लिखकर दोनों को उनके महत्तम समापवर्तक से भाग दीजिए।",
  "ਦੋਹਾਂ ਅੰਕੜਿਆਂ ਨੂੰ ਅਨੁਪਾਤ ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖ ਕੇ ਦੋਹਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮਹੱਤਮ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਨਾਲ ਵੰਡੋ।");
const APPROVED_KEY = (lang: Di014Language) => TEXT(lang,
  "Approved = share in the pie (%) × total approved ÷ 100.",
  "स्वीकृत आवेदन = पाई में हिस्सा (%) × कुल स्वीकृत आवेदन ÷ 100।",
  "ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ = ਪਾਈ ਵਿੱਚ ਹਿੱਸਾ (%) × ਕੁੱਲ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ÷ 100।");
const REJECTED_KEY = (lang: Di014Language) => TEXT(lang,
  "Rejected = received (radar) − approved (pie share × total approved ÷ 100).",
  "अस्वीकृत आवेदन = प्राप्त आवेदन (रडार) − स्वीकृत आवेदन (पाई का हिस्सा × कुल स्वीकृत ÷ 100)।",
  "ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ = ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ (ਰਡਾਰ) − ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ (ਪਾਈ ਦਾ ਹਿੱਸਾ × ਕੁੱਲ ਮਨਜ਼ੂਰ ÷ 100)।");
const RATE_KEY = (lang: Di014Language) => TEXT(lang,
  "Approval rate (%) = approved ÷ received × 100.",
  "स्वीकृति दर (%) = स्वीकृत आवेदन ÷ प्राप्त आवेदन × 100।",
  "ਮਨਜ਼ੂਰੀ ਦਰ (%) = ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ÷ ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ × 100।");
const SUM = (lang: Di014Language) => TEXT(lang, "Total", "योग", "ਜੋੜ");

function twoDistinct(r: () => number): [number, number] {
  const [i, j] = shuffle(r, [0, 1, 2, 3, 4]).slice(0, 2) as [number, number];
  return [i, j];
}

function make(kind: Di014Task, d: Data, r: () => number): Built | null {
  const { app, apr, rate, T } = d;
  const rej = app.map((a, c) => a - apr[c]!);
  switch (kind) {
    case "DIRECT_APPLICATIONS": {
      const c = rint(r, 5), v = app[c]!;
      return { answer: { t: "num", v }, options: numberOptions(v, [apr[c]!, rej[c]!, app[(c + 1) % 5]!]), categories: [c],
        render: (lang, w) => ({
          stem: TEXT(lang, `How many applications were received ${w.at(w.cats[c]!)}?`, `${w.at(w.cats[c]!)} कितने आवेदन प्राप्त हुए?`, `${w.at(w.cats[c]!)} ਕਿੰਨੀਆਂ ਅਰਜ਼ੀਆਂ ਪ੍ਰਾਪਤ ਹੋਈਆਂ?`),
          keyIdea: TEXT(lang, "Applications received come from the radar chart; the pie chart only shares out the approvals.",
            "प्राप्त आवेदन रडार चार्ट से मिलते हैं; पाई चार्ट केवल स्वीकृत आवेदनों का बँटवारा दिखाता है।",
            "ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਰਡਾਰ ਚਾਰਟ ਤੋਂ ਮਿਲਦੀਆਂ ਹਨ; ਪਾਈ ਚਾਰਟ ਸਿਰਫ਼ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਦੀ ਵੰਡ ਦਿਖਾਉਂਦਾ ਹੈ।"),
          steps: [recvLine(lang, w, c, v)] }) };
    }
    case "APPROVED_COUNT_FROM_PIE": {
      const c = rint(r, 5), v = apr[c]!;
      return { answer: { t: "num", v }, options: numberOptions(v, [app[c]!, rej[c]!, d.share[c]!]), categories: [c],
        render: (lang, w) => ({
          stem: TEXT(lang, `How many applications were approved ${w.at(w.cats[c]!)}?`, `${w.at(w.cats[c]!)} कितने आवेदन स्वीकृत हुए?`, `${w.at(w.cats[c]!)} ਕਿੰਨੀਆਂ ਅਰਜ਼ੀਆਂ ਮਨਜ਼ੂਰ ਹੋਈਆਂ?`),
          keyIdea: APPROVED_KEY(lang), steps: [aprLine(lang, w, d, c)] }) };
    }
    case "CATEGORY_GAP": {
      const c = rint(r, 5), v = rej[c]!;
      return { answer: { t: "num", v }, options: numberOptions(v, [apr[c]!, app[c]! + apr[c]!]), categories: [c],
        render: (lang, w) => ({
          stem: TEXT(lang, `How many applications were rejected ${w.at(w.cats[c]!)}?`, `${w.at(w.cats[c]!)} कितने आवेदन अस्वीकृत हुए?`, `${w.at(w.cats[c]!)} ਕਿੰਨੀਆਂ ਅਰਜ਼ੀਆਂ ਨਾਮਨਜ਼ੂਰ ਹੋਈਆਂ?`),
          keyIdea: REJECTED_KEY(lang),
          steps: [recvLine(lang, w, c, app[c]!), aprLine(lang, w, d, c),
            `${TEXT(lang, "Rejected", "अस्वीकृत आवेदन", "ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ")} = ${app[c]} − ${apr[c]} = ${v}${END[lang]}`] }) };
    }
    case "CATEGORY_APPROVAL_RATE": {
      const c = rint(r, 5), v = rate[c]!;
      return { answer: { t: "pct", v }, options: percentOptions(v, [100 - v, ...rate]), categories: [c],
        render: (lang, w) => ({
          stem: TEXT(lang, `What percentage of the applications received ${w.at(w.cats[c]!)} were approved?`,
            `${w.at(w.cats[c]!)} प्राप्त आवेदनों में से कितने प्रतिशत स्वीकृत हुए?`, `${w.at(w.cats[c]!)} ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਮਨਜ਼ੂਰ ਹੋਈਆਂ?`),
          keyIdea: RATE_KEY(lang), steps: [recvLine(lang, w, c, app[c]!), aprLine(lang, w, d, c), rateLine(lang, w, d, c)] }) };
    }
    case "APPLICATION_TO_APPROVAL_RATIO": {
      const c = rint(r, 5), a = app[c]!, b = apr[c]!;
      return { answer: reduce(a, b), options: ratioOptions(a, b), categories: [c],
        render: (lang, w) => ({
          stem: TEXT(lang, `What is the ratio of applications received to applications approved ${w.at(w.cats[c]!)}?`,
            `${w.at(w.cats[c]!)} प्राप्त आवेदनों और स्वीकृत आवेदनों का अनुपात क्या है?`, `${w.at(w.cats[c]!)} ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਅਤੇ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`),
          keyIdea: RATIO_KEY(lang), steps: [recvLine(lang, w, c, a), aprLine(lang, w, d, c), ratioLine(lang, a, b)] }) };
    }
    case "TWO_CATEGORY_APPROVED_TOTAL": {
      const [i, j] = twoDistinct(r), s = d.share[i]! + d.share[j]!, v = apr[i]! + apr[j]!;
      return { answer: { t: "num", v }, options: numberOptions(v, [app[i]! + app[j]!, Math.abs(apr[i]! - apr[j]!), s]), categories: [i, j],
        render: (lang, w) => {
          const g = w.group(pair(lang, w.cats[i]!, w.cats[j]!));
          return { stem: TEXT(lang, `How many applications were approved ${g} together?`, `${g} मिलाकर कितने आवेदन स्वीकृत हुए?`, `${g} ਮਿਲਾ ਕੇ ਕਿੰਨੀਆਂ ਅਰਜ਼ੀਆਂ ਮਨਜ਼ੂਰ ਹੋਈਆਂ?`),
            keyIdea: TEXT(lang, "Shares of the same pie can be added straight away: approved = combined share × total approved ÷ 100.",
              "एक ही पाई के हिस्सों को सीधे जोड़ा जा सकता है: स्वीकृत आवेदन = संयुक्त हिस्सा × कुल स्वीकृत आवेदन ÷ 100।",
              "ਇੱਕੋ ਪਾਈ ਦੇ ਹਿੱਸੇ ਸਿੱਧੇ ਜੋੜੇ ਜਾ ਸਕਦੇ ਹਨ: ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ = ਸਾਂਝਾ ਹਿੱਸਾ × ਕੁੱਲ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ÷ 100।"),
            steps: [TEXT(lang, `Combined share = ${d.share[i]}% + ${d.share[j]}% = ${s}%.`, `संयुक्त हिस्सा = ${d.share[i]}% + ${d.share[j]}% = ${s}%।`, `ਸਾਂਝਾ ਹਿੱਸਾ = ${d.share[i]}% + ${d.share[j]}% = ${s}%।`),
              TEXT(lang, `Approved = ${s} × ${T} ÷ 100 = ${v}.`, `स्वीकृत आवेदन = ${s} × ${T} ÷ 100 = ${v}।`, `ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ = ${s} × ${T} ÷ 100 = ${v}।`)] };
        } };
    }
    case "TWO_CATEGORY_APPLICATION_TOTAL": {
      const [i, j] = twoDistinct(r), v = app[i]! + app[j]!;
      return { answer: { t: "num", v }, options: numberOptions(v, [apr[i]! + apr[j]!, Math.abs(app[i]! - app[j]!)]), categories: [i, j],
        render: (lang, w) => {
          const g = w.group(pair(lang, w.cats[i]!, w.cats[j]!));
          return { stem: TEXT(lang, `How many applications were received ${g} together?`, `${g} मिलाकर कितने आवेदन प्राप्त हुए?`, `${g} ਮਿਲਾ ਕੇ ਕਿੰਨੀਆਂ ਅਰਜ਼ੀਆਂ ਪ੍ਰਾਪਤ ਹੋਈਆਂ?`),
            keyIdea: TEXT(lang, "Total received = sum of the two radar figures.", "कुल प्राप्त आवेदन = रडार के दोनों आँकड़ों का योग।", "ਕੁੱਲ ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ = ਰਡਾਰ ਦੇ ਦੋਹਾਂ ਅੰਕੜਿਆਂ ਦਾ ਜੋੜ।"),
            steps: [recvLine(lang, w, i, app[i]!), recvLine(lang, w, j, app[j]!), `${SUM(lang)} = ${app[i]} + ${app[j]} = ${v}${END[lang]}`] };
        } };
    }
    case "REJECTED_TO_APPROVED_RATIO": {
      const c = rint(r, 5), a = rej[c]!, b = apr[c]!;
      if (a === b) return null;
      return { answer: reduce(a, b), options: ratioOptions(a, b), categories: [c],
        render: (lang, w) => ({
          stem: TEXT(lang, `What is the ratio of rejected applications to approved applications ${w.at(w.cats[c]!)}?`,
            `${w.at(w.cats[c]!)} अस्वीकृत आवेदनों और स्वीकृत आवेदनों का अनुपात क्या है?`, `${w.at(w.cats[c]!)} ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਅਤੇ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`),
          keyIdea: REJECTED_KEY(lang),
          steps: [recvLine(lang, w, c, app[c]!), aprLine(lang, w, d, c),
            `${TEXT(lang, "Rejected", "अस्वीकृत आवेदन", "ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ")} = ${app[c]} − ${b} = ${a}${END[lang]}`, ratioLine(lang, a, b)] }) };
    }
    case "TWO_CATEGORY_REJECTED_TOTAL": {
      const [i, j] = twoDistinct(r), v = rej[i]! + rej[j]!;
      return { answer: { t: "num", v }, options: numberOptions(v, [apr[i]! + apr[j]!, app[i]! + app[j]!]), categories: [i, j],
        render: (lang, w) => {
          const g = w.group(pair(lang, w.cats[i]!, w.cats[j]!));
          const line = (c: number) => TEXT(lang, `Rejected ${w.at(w.cats[c]!)} = ${app[c]} − ${apr[c]} = ${rej[c]}.`,
            `${w.at(w.cats[c]!)} अस्वीकृत आवेदन = ${app[c]} − ${apr[c]} = ${rej[c]}।`, `${w.at(w.cats[c]!)} ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ = ${app[c]} − ${apr[c]} = ${rej[c]}।`);
          return { stem: TEXT(lang, `How many applications were rejected ${g} together?`, `${g} मिलाकर कितने आवेदन अस्वीकृत हुए?`, `${g} ਮਿਲਾ ਕੇ ਕਿੰਨੀਆਂ ਅਰਜ਼ੀਆਂ ਨਾਮਨਜ਼ੂਰ ਹੋਈਆਂ?`),
            keyIdea: REJECTED_KEY(lang),
            steps: [aprLine(lang, w, d, i), aprLine(lang, w, d, j), line(i), line(j), `${SUM(lang)} = ${rej[i]} + ${rej[j]} = ${v}${END[lang]}`] };
        } };
    }
    case "GROUP_APPLICATION_TO_APPROVAL_RATIO": {
      const [i, j] = twoDistinct(r), a = app[i]! + app[j]!, b = apr[i]! + apr[j]!, red = reduce(a, b);
      if (Math.max(red.p, red.q) > 40) return null;
      return { answer: red, options: ratioOptions(a, b), categories: [i, j],
        render: (lang, w) => {
          const g = w.group(pair(lang, w.cats[i]!, w.cats[j]!));
          return { stem: TEXT(lang, `What is the ratio of applications received to applications approved ${g} together?`,
              `${g} मिलाकर प्राप्त आवेदनों और स्वीकृत आवेदनों का अनुपात क्या है?`, `${g} ਮਿਲਾ ਕੇ ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਅਤੇ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`),
            keyIdea: TEXT(lang, "Add the received figures and the approved figures separately, then reduce the ratio of the two totals.",
              "प्राप्त आवेदनों और स्वीकृत आवेदनों का अलग-अलग योग करके दोनों योगों के अनुपात को सरल कीजिए।",
              "ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਅਤੇ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਦਾ ਵੱਖ-ਵੱਖ ਜੋੜ ਕਰਕੇ ਦੋਹਾਂ ਜੋੜਾਂ ਦੇ ਅਨੁਪਾਤ ਨੂੰ ਸਰਲ ਕਰੋ।"),
            steps: [TEXT(lang, `Received = ${app[i]} + ${app[j]} = ${a}.`, `प्राप्त आवेदन = ${app[i]} + ${app[j]} = ${a}।`, `ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ = ${app[i]} + ${app[j]} = ${a}।`),
              TEXT(lang, `Approved = (${d.share[i]}% + ${d.share[j]}%) of ${T} = ${d.share[i]! + d.share[j]!} × ${T} ÷ 100 = ${b}.`,
                `स्वीकृत आवेदन = ${T} का (${d.share[i]}% + ${d.share[j]}%) = ${d.share[i]! + d.share[j]!} × ${T} ÷ 100 = ${b}।`,
                `ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ = ${T} ਦਾ (${d.share[i]}% + ${d.share[j]}%) = ${d.share[i]! + d.share[j]!} × ${T} ÷ 100 = ${b}।`),
              ratioLine(lang, a, b)] };
        } };
    }
    case "TOTAL_APPLICATION_TO_APPROVAL_RATIO": {
      const a = app.reduce((x, y) => x + y, 0), red = reduce(a, T);
      if (Math.max(red.p, red.q) > 40) return null;
      return { answer: red, options: ratioOptions(a, T), categories: [0, 1, 2, 3, 4],
        render: (lang, w) => ({
          stem: TEXT(lang, `Taking all five ${w.plural} together, what is the ratio of applications received to applications approved?`,
            `${w.allFive} को मिलाकर प्राप्त आवेदनों और स्वीकृत आवेदनों का अनुपात क्या है?`, `${w.allFive} ਨੂੰ ਮਿਲਾ ਕੇ ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਅਤੇ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`),
          keyIdea: TEXT(lang, "Total received is the sum of the five radar figures; total approved is printed with the pie chart.",
            "कुल प्राप्त आवेदन रडार के पाँचों आँकड़ों का योग है; कुल स्वीकृत आवेदन पाई चार्ट के साथ दिए गए हैं।",
            "ਕੁੱਲ ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਰਡਾਰ ਦੇ ਪੰਜਾਂ ਅੰਕੜਿਆਂ ਦਾ ਜੋੜ ਹਨ; ਕੁੱਲ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਪਾਈ ਚਾਰਟ ਨਾਲ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ।"),
          steps: [TEXT(lang, `Received = ${app.join(" + ")} = ${a}.`, `प्राप्त आवेदन = ${app.join(" + ")} = ${a}।`, `ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ = ${app.join(" + ")} = ${a}।`),
            TEXT(lang, `Approved = ${T} (from the pie chart).`, `स्वीकृत आवेदन = ${T} (पाई चार्ट से)।`, `ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ = ${T} (ਪਾਈ ਚਾਰਟ ਤੋਂ)।`),
            ratioLine(lang, a, T)] }) };
    }
    case "CROSS_CATEGORY_APPLICATION_APPROVAL_RATIO": {
      const [i, j] = twoDistinct(r), a = app[i]!, b = apr[j]!, red = reduce(a, b);
      if (a === b || Math.max(red.p, red.q) > 40) return null;
      return { answer: red, options: ratioOptions(a, b), categories: [i, j],
        render: (lang, w) => ({
          stem: TEXT(lang, `What is the ratio of applications received ${w.at(w.cats[i]!)} to applications approved ${w.at(w.cats[j]!)}?`,
            `${w.at(w.cats[i]!)} प्राप्त आवेदनों और ${w.at(w.cats[j]!)} स्वीकृत आवेदनों का अनुपात क्या है?`,
            `${w.at(w.cats[i]!)} ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਅਤੇ ${w.at(w.cats[j]!)} ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`),
          keyIdea: TEXT(lang, "Take the received figure from the radar chart and the approved figure from the pie chart, then reduce the ratio.",
            "प्राप्त आवेदन रडार चार्ट से और स्वीकृत आवेदन पाई चार्ट से लेकर अनुपात को सरल कीजिए।",
            "ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ ਰਡਾਰ ਚਾਰਟ ਤੋਂ ਅਤੇ ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ ਪਾਈ ਚਾਰਟ ਤੋਂ ਲੈ ਕੇ ਅਨੁਪਾਤ ਨੂੰ ਸਰਲ ਕਰੋ।"),
          steps: [recvLine(lang, w, i, a), aprLine(lang, w, d, j), ratioLine(lang, a, b)] }) };
    }
    case "APPROVAL_RATE_DIFFERENCE": {
      const pairs: [number, number][] = [];
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (rate[i]! > rate[j]!) pairs.push([i, j]);
      if (!pairs.length) return null;
      const [i, j] = pairs[rint(r, pairs.length)]!, v = rate[i]! - rate[j]!;
      const rel = (v * 100) / rate[j]!, relative = Number.isInteger(rel) && rel <= 100 ? [rel] : [];
      return { answer: { t: "pp", v }, options: percentOptions(v, relative, "pp"), categories: [i, j],
        render: (lang, w) => ({
          stem: TEXT(lang, `By how many percentage points was the approval rate ${w.at(w.cats[i]!)} higher than ${w.at(w.cats[j]!)}?`,
            `${w.of(w.cats[i]!)} स्वीकृति दर ${w.of(w.cats[j]!)} स्वीकृति दर से कितने प्रतिशत अंक अधिक थी?`,
            `${w.of(w.cats[i]!)} ਮਨਜ਼ੂਰੀ ਦਰ ${w.of(w.cats[j]!)} ਮਨਜ਼ੂਰੀ ਦਰ ਨਾਲੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਵੱਧ ਸੀ?`),
          keyIdea: TEXT(lang, "The gap between two percentages is measured in percentage points: subtract one rate from the other.",
            "दो प्रतिशतों का अंतर प्रतिशत अंकों में मापा जाता है: एक दर को दूसरी दर में से घटाइए।",
            "ਦੋ ਪ੍ਰਤੀਸ਼ਤਾਂ ਦਾ ਅੰਤਰ ਪ੍ਰਤੀਸ਼ਤ ਅੰਕਾਂ ਵਿੱਚ ਮਾਪਿਆ ਜਾਂਦਾ ਹੈ: ਇੱਕ ਦਰ ਨੂੰ ਦੂਜੀ ਦਰ ਵਿੱਚੋਂ ਘਟਾਓ।"),
          steps: [aprLine(lang, w, d, i), rateLine(lang, w, d, i), aprLine(lang, w, d, j), rateLine(lang, w, d, j),
            `${TEXT(lang, "Difference", "अंतर", "ਅੰਤਰ")} = ${rate[i]} − ${rate[j]} = ${show({ t: "pp", v }, lang, w)}${END[lang]}`] }) };
    }
    case "HIGHEST_APPROVAL_RATE": {
      const max = Math.max(...rate), best = rate.indexOf(max);
      if (rate.filter((x) => x === max).length !== 1) return null;
      return { answer: { t: "cat", i: best }, options: [best, ...[0, 1, 2, 3, 4].filter((c) => c !== best)].map((i): Token => ({ t: "cat", i })), categories: [0, 1, 2, 3, 4],
        render: (lang, w) => ({
          stem: TEXT(lang, `Which ${w.catWord} had the highest approval rate?`, `${w.whichOf} स्वीकृति दर सबसे अधिक थी?`, `${w.whichOf} ਮਨਜ਼ੂਰੀ ਦਰ ਸਭ ਤੋਂ ਵੱਧ ਸੀ?`),
          keyIdea: RATE_KEY(lang),
          steps: [`${TEXT(lang, "Approval rates", "स्वीकृति दरें", "ਮਨਜ਼ੂਰੀ ਦਰਾਂ")}: ${w.cats.map((c, n) => `${c} ${apr[n]} ÷ ${app[n]} × 100 = ${rate[n]}%`).join("; ")}${END[lang]}`,
            TEXT(lang, `The highest rate, ${max}%, is ${w.at(w.cats[best]!)}.`, `सबसे अधिक दर ${max}% है, जो ${w.of(w.cats[best]!)} है।`, `ਸਭ ਤੋਂ ਵੱਧ ਦਰ ${max}% ਹੈ, ਜੋ ${w.of(w.cats[best]!)} ਹੈ।`)] }) };
    }
  }
}

type Plan = { ctx: Context; data: Data; step: number; attempt: number; questions: { kind: Di014Task; difficulty: Di014Difficulty; built: Built; order: Token[] }[] };

function plan(seed: string): Plan {
  for (let attempt = 0; attempt < 400; attempt++) {
    const r = seededRandom(`${seed}:di014-v2:${attempt}`);
    const ctx = CONTEXTS[rint(r, CONTEXTS.length)]!, T = TOTALS[rint(r, TOTALS.length)]!;
    const share = shuffle(r, [...PARTITIONS[rint(r, PARTITIONS.length)]!]);
    const apr = share.map((p) => (T * p) / 100);
    const rate = apr.map(() => RATES[rint(r, RATES.length)]!);
    const app = apr.map((v, c) => (v * 100) / rate[c]!);
    if ([...apr, ...app].some((v) => !Number.isInteger(v) || v <= 0) || app.some((v) => v % 10 !== 0)) continue;
    if (new Set(rate).size < 3 || new Set(app).size < 5) continue;
    const max = Math.max(...app), step = [100, 200, 250, 500, 1000].find((s) => Math.ceil((max + s) / s) <= 10) ?? 1000;
    const data: Data = { T, share, app, apr, rate };
    const used = new Set<Di014Task>(), questions: Plan["questions"] = [];
    let ok = true;
    SLOTS.forEach(([pool, difficulty], slot) => {
      if (!ok) return;
      for (const kind of shuffle(r, [...pool])) {
        if (used.has(kind)) continue;
        const built = make(kind, data, seededRandom(`${seed}:${attempt}:${slot}:${kind}`));
        if (!built || built.options.length !== 5) continue;
        used.add(kind);
        questions.push({ kind, difficulty, built, order: shuffle(seededRandom(`${seed}:${attempt}:${slot}:opts`), built.options) });
        return;
      }
      ok = false;
    });
    if (ok) return { ctx, data, step, attempt, questions };
  }
  throw new Error(`DI-014 could not build a set for seed ${seed}`);
}

export function generateDi014RadarPieSet(input: { seed: string; language?: Di014Language }): Di014Set {
  const language = input.language ?? "en", p = plan(input.seed), w = p.ctx.words[language], d = p.data;
  const yMax = Math.ceil((Math.max(...d.app) + p.step) / p.step) * p.step;
  const radar: Di014RadarStimulus = {
    kind: "RADAR_SINGLE", contextId: p.ctx.id, language, title: w.radarTitle, instruction: w.instruction, unit: w.unit, caption: w.caption,
    points: w.cats.map((category, i) => ({ category, applications: d.app[i]! })),
    radialTicks: Array.from({ length: yMax / p.step + 1 }, (_, i) => i * p.step),
  };
  const pie: Di005V2Stimulus = {
    kind: "PIE", contextId: `DI014_${p.ctx.id}`, title: w.pieTitle, instruction: w.instruction, totalValue: d.T, totalLabel: w.totalLabel, unit: w.unit,
    description: w.pieDescription,
    slices: w.cats.map((category, i) => ({ category, percent: d.share[i]!, displayPercent: d.share[i]!, angleDegrees: d.share[i]! * 3.6 })),
    hiddenPercentIndex: -1,
  };
  const questions = p.questions.map((q, n) => {
    const lines = q.built.render(language, w), options = q.order.map((t) => show(t, language, w)), answer = show(q.built.answer, language, w);
    const correctIndex = q.order.findIndex((t) => key(t) === key(q.built.answer));
    if (correctIndex < 0 || new Set(options).size !== 5) throw new Error(`DI-014 option build failed for ${q.kind}`);
    return { questionId: `DI-014:${input.seed}:Q${n + 1}`, kind: q.kind, difficulty: q.difficulty, stem: lines.stem, options, correctIndex, answer,
      explanation: { keyIdea: lines.keyIdea, steps: lines.steps }, evidence: { categories: q.built.categories } };
  });
  return { packageId: "DI-014", seed: input.seed, language, generationAttempt: p.attempt, examProfile: "BANKING_MAINS", radar, pie, approvedCounts: [...d.apr], questions };
}

export const DI014_TASKS = Object.freeze([...EASY, ...MEDIUM, ...HARD]);
export const DI014_CONTEXT_IDS = Object.freeze(CONTEXTS.map((c) => c.id));
