import { hashSeed, pick, seededRandom, shuffle } from "../DI-001/exact";
import { indianNumber } from "./arithmetic-set-v2";
import { joinNames, type SalesLang } from "./arithmetic-language-v2";
import type {
  Di008AdvancedDifficulty,
  Di008AdvancedDomain,
  Di008AdvancedExamProfile,
  Di008AdvancedQuestion,
  Di008AdvancedRow,
  Di008AdvancedSet,
  Di008AdvancedStimulus,
  Di008AdvancedTask,
} from "./advanced-arithmetic-types";

/*
 * DI-008 advanced tables: work, travel, partnership, milk purity, simple interest and recruitment.
 * Each table has five named rows (towns, routes, people, collection centres), and every question first works out a
 * value for each row from the rule printed under the table. The seed alone fixes the table, the rows asked about and
 * the option order; English, Hindi and Punjabi are written separately from the same plan.
 */

type L3 = Readonly<Record<SalesLang, string>>;
type Name = L3;
type Phrase = (lang: SalesLang, group: string, unit: boolean) => string;

type DomainSpec = Readonly<{
  id: Di008AdvancedDomain;
  names: readonly Name[];
  title: L3;
  rowHeader: L3;
  columnA: L3;
  columnB: L3;
  columnC?: L3;
  /** Hindi and Punjabi gender of the quantity asked about, for कितना/कितनी and ਕਿੰਨਾ/ਕਿੰਨੀ. */
  feminine: boolean;
  /** The quantity for one row or a named group of rows. */
  one: Phrase;
  many: Phrase;
  average: Phrase;
  rest: (lang: SalesLang) => string;
  most: L3;
  build: (random: () => number) => { rows: Omit<Di008AdvancedRow, "label">[]; extra?: number } | null;
  value: (row: Di008AdvancedRow, extra: number) => number;
  note: (lang: SalesLang, extra: number) => string;
  line: (lang: SalesLang, name: string, row: Di008AdvancedRow, value: number, extra: number) => string;
  /** Steps that every question on this table starts with, if the rule needs a shared figure first. */
  preface?: (lang: SalesLang, rows: readonly Di008AdvancedRow[], names: readonly string[], extra: number) => string[];
}>;

const n = indianNumber;
const L = (lang: SalesLang, en: string, hi: string, pa: string) => (lang === "en" ? en : lang === "hi" ? hi : pa);

function rowsFrom(random: () => number, make: () => Omit<Di008AdvancedRow, "label"> | null) {
  const rows: Omit<Di008AdvancedRow, "label">[] = [];
  for (let guard = 0; rows.length < 5 && guard < 200; guard += 1) {
    const row = make();
    if (row) rows.push(row);
  }
  return rows.length === 5 ? rows : null;
}

/** Oblique form of a masculine noun phrase before a postposition or in "X और Y का". */
function obl(lang: string, s: string): string {
  if (lang === "hi") return s.replace("किया गया", "किए गए").replace("दिया गया", "दिए गए").replace(/का (कुल )?हिस्सा/u, "के $1हिस्से");
  if (lang === "pa") return s.replace("ਕੀਤਾ ਗਿਆ", "ਕੀਤੇ ਗਏ").replace("ਦਿੱਤਾ", "ਦਿੱਤੇ").replace(/ਦਾ (ਕੁੱਲ )?ਹਿੱਸਾ/u, "ਦੇ $1ਹਿੱਸੇ");
  return s;
}

const DOMAINS: readonly DomainSpec[] = [
  {
    id: "TIME_WORK",
    names: [
      { en: "Kharar", hi: "खरड़", pa: "ਖਰੜ" }, { en: "Rajpura", hi: "राजपुरा", pa: "ਰਾਜਪੁਰਾ" },
      { en: "Nabha", hi: "नाभा", pa: "ਨਾਭਾ" }, { en: "Moga", hi: "मोगा", pa: "ਮੋਗਾ" },
      { en: "Phagwara", hi: "फगवाड़ा", pa: "ਫਗਵਾੜਾ" }, { en: "Sangrur", hi: "संगरूर", pa: "ਸੰਗਰੂਰ" },
      { en: "Barnala", hi: "बरनाला", pa: "ਬਰਨਾਲਾ" }, { en: "Hoshiarpur", hi: "होशियारपुर", pa: "ਹੁਸ਼ਿਆਰਪੁਰ" },
    ],
    title: { en: "Road repair work at five sites", hi: "पाँच स्थलों पर सड़क मरम्मत का कार्य", pa: "ਪੰਜ ਥਾਵਾਂ ਉੱਤੇ ਸੜਕ ਮੁਰੰਮਤ ਦਾ ਕੰਮ" },
    rowHeader: { en: "Site", hi: "स्थल", pa: "ਥਾਂ" },
    columnA: { en: "Workers", hi: "श्रमिक", pa: "ਮਜ਼ਦੂਰ" },
    columnB: { en: "Days worked", hi: "काम के दिन", pa: "ਕੰਮ ਦੇ ਦਿਨ" },
    feminine: false,
    one: (lang, g, u) => L(lang, `the work done at ${g}${u ? " (in worker-days)" : ""}`, `${g} में किया गया कार्य${u ? " (श्रमिक-दिवस में)" : ""}`, `${g} ਵਿੱਚ ਕੀਤਾ ਗਿਆ ਕੰਮ${u ? " (ਮਜ਼ਦੂਰ-ਦਿਨਾਂ ਵਿੱਚ)" : ""}`),
    many: (lang, g, u) => L(lang, `the total work done at ${g}${u ? " (in worker-days)" : ""}`, `${g} में किया गया कुल कार्य${u ? " (श्रमिक-दिवस में)" : ""}`, `${g} ਵਿੱਚ ਕੀਤਾ ਗਿਆ ਕੁੱਲ ਕੰਮ${u ? " (ਮਜ਼ਦੂਰ-ਦਿਨਾਂ ਵਿੱਚ)" : ""}`),
    average: (lang, g) => L(lang, `the average work done per site at ${g} (in worker-days)`, `${g} में प्रति स्थल औसत कार्य (श्रमिक-दिवस में)`, `${g} ਵਿੱਚ ਪ੍ਰਤੀ ਥਾਂ ਔਸਤ ਕੰਮ (ਮਜ਼ਦੂਰ-ਦਿਨਾਂ ਵਿੱਚ)`),
    rest: (lang) => L(lang, "the total work done at the other three sites (in worker-days)", "बाकी तीन स्थलों पर किया गया कुल कार्य (श्रमिक-दिवस में)", "ਬਾਕੀ ਤਿੰਨ ਥਾਵਾਂ ਉੱਤੇ ਕੀਤਾ ਗਿਆ ਕੁੱਲ ਕੰਮ (ਮਜ਼ਦੂਰ-ਦਿਨਾਂ ਵਿੱਚ)"),
    most: { en: "At which site was the most work done?", hi: "किस स्थल पर सबसे अधिक कार्य किया गया?", pa: "ਕਿਸ ਥਾਂ ਉੱਤੇ ਸਭ ਤੋਂ ਵੱਧ ਕੰਮ ਕੀਤਾ ਗਿਆ?" },
    build: (random) => ({ rows: rowsFrom(random, () => ({ a: pick(random, [6, 8, 10, 12, 14, 15, 16, 18, 20, 24]), b: pick(random, [5, 6, 8, 9, 10, 12, 15, 18, 20]) }))! }),
    value: (row) => row.a * row.b,
    note: (lang) => L(lang, "Work done (in worker-days) = workers × days worked.", "किया गया कार्य (श्रमिक-दिवस में) = श्रमिक × काम के दिन।", "ਕੀਤਾ ਗਿਆ ਕੰਮ (ਮਜ਼ਦੂਰ-ਦਿਨਾਂ ਵਿੱਚ) = ਮਜ਼ਦੂਰ × ਕੰਮ ਦੇ ਦਿਨ।"),
    line: (lang, name, row, v) => L(lang, `${name}: ${row.a} workers × ${row.b} days = ${n(v)} worker-days.`, `${name}: ${row.a} श्रमिक × ${row.b} दिन = ${n(v)} श्रमिक-दिवस।`, `${name}: ${row.a} ਮਜ਼ਦੂਰ × ${row.b} ਦਿਨ = ${n(v)} ਮਜ਼ਦੂਰ-ਦਿਨ।`),
  },
  {
    id: "TIME_SPEED_DISTANCE",
    names: [
      { en: "Shimla", hi: "शिमला", pa: "ਸ਼ਿਮਲਾ" }, { en: "Amritsar", hi: "अमृतसर", pa: "ਅੰਮ੍ਰਿਤਸਰ" },
      { en: "Delhi", hi: "दिल्ली", pa: "ਦਿੱਲੀ" }, { en: "Jaipur", hi: "जयपुर", pa: "ਜੈਪੁਰ" },
      { en: "Dehradun", hi: "देहरादून", pa: "ਦੇਹਰਾਦੂਨ" }, { en: "Jammu", hi: "जम्मू", pa: "ਜੰਮੂ" },
      { en: "Manali", hi: "मनाली", pa: "ਮਨਾਲੀ" }, { en: "Hisar", hi: "हिसार", pa: "ਹਿਸਾਰ" },
    ],
    title: { en: "Buses leaving Chandigarh for five cities", hi: "चंडीगढ़ से पाँच शहरों को जाने वाली बसें", pa: "ਚੰਡੀਗੜ੍ਹ ਤੋਂ ਪੰਜ ਸ਼ਹਿਰਾਂ ਨੂੰ ਜਾਣ ਵਾਲੀਆਂ ਬੱਸਾਂ" },
    rowHeader: { en: "Bus to", hi: "बस का गंतव्य", pa: "ਬੱਸ ਦੀ ਮੰਜ਼ਿਲ" },
    columnA: { en: "Average speed (km/h)", hi: "औसत चाल (किमी/घंटा)", pa: "ਔਸਤ ਰਫ਼ਤਾਰ (ਕਿਲੋਮੀਟਰ/ਘੰਟਾ)" },
    columnB: { en: "Travel time (hours)", hi: "यात्रा का समय (घंटे)", pa: "ਸਫ਼ਰ ਦਾ ਸਮਾਂ (ਘੰਟੇ)" },
    feminine: true,
    one: (lang, g, u) => L(lang, `the distance covered by the bus to ${g}${u ? " (in km)" : ""}`, `${g} जाने वाली बस द्वारा तय की गई दूरी${u ? " (किमी में)" : ""}`, `${g} ਜਾਣ ਵਾਲੀ ਬੱਸ ਵੱਲੋਂ ਤੈਅ ਕੀਤੀ ਦੂਰੀ${u ? " (ਕਿਲੋਮੀਟਰ ਵਿੱਚ)" : ""}`),
    many: (lang, g, u) => L(lang, `the total distance covered by the buses to ${g}${u ? " (in km)" : ""}`, `${g} जाने वाली बसों द्वारा तय की गई कुल दूरी${u ? " (किमी में)" : ""}`, `${g} ਜਾਣ ਵਾਲੀਆਂ ਬੱਸਾਂ ਵੱਲੋਂ ਤੈਅ ਕੀਤੀ ਕੁੱਲ ਦੂਰੀ${u ? " (ਕਿਲੋਮੀਟਰ ਵਿੱਚ)" : ""}`),
    average: (lang, g) => L(lang, `the average distance covered by the buses to ${g} (in km)`, `${g} जाने वाली बसों द्वारा तय की गई औसत दूरी (किमी में)`, `${g} ਜਾਣ ਵਾਲੀਆਂ ਬੱਸਾਂ ਵੱਲੋਂ ਤੈਅ ਕੀਤੀ ਔਸਤ ਦੂਰੀ (ਕਿਲੋਮੀਟਰ ਵਿੱਚ)`),
    rest: (lang) => L(lang, "the total distance covered by the other three buses (in km)", "बाकी तीन बसों द्वारा तय की गई कुल दूरी (किमी में)", "ਬਾਕੀ ਤਿੰਨ ਬੱਸਾਂ ਵੱਲੋਂ ਤੈਅ ਕੀਤੀ ਕੁੱਲ ਦੂਰੀ (ਕਿਲੋਮੀਟਰ ਵਿੱਚ)"),
    most: { en: "The bus to which city covers the greatest distance?", hi: "किस शहर जाने वाली बस सबसे अधिक दूरी तय करती है?", pa: "ਕਿਸ ਸ਼ਹਿਰ ਜਾਣ ਵਾਲੀ ਬੱਸ ਸਭ ਤੋਂ ਵੱਧ ਦੂਰੀ ਤੈਅ ਕਰਦੀ ਹੈ?" },
    build: (random) => ({ rows: rowsFrom(random, () => ({ a: pick(random, [36, 40, 42, 45, 48, 50, 54, 55, 60]), b: pick(random, [2, 3, 4, 5, 6, 7, 8]) }))! }),
    value: (row) => row.a * row.b,
    note: (lang) => L(lang, "Distance = average speed × travel time.", "दूरी = औसत चाल × यात्रा का समय।", "ਦੂਰੀ = ਔਸਤ ਰਫ਼ਤਾਰ × ਸਫ਼ਰ ਦਾ ਸਮਾਂ।"),
    line: (lang, name, row, v) => L(lang, `${name}: ${row.a} km/h × ${row.b} hours = ${n(v)} km.`, `${name}: ${row.a} किमी/घंटा × ${row.b} घंटे = ${n(v)} किमी।`, `${name}: ${row.a} ਕਿਲੋਮੀਟਰ/ਘੰਟਾ × ${row.b} ਘੰਟੇ = ${n(v)} ਕਿਲੋਮੀਟਰ।`),
  },
  {
    id: "PARTNERSHIP",
    names: [
      { en: "Aman", hi: "अमन", pa: "ਅਮਨ" }, { en: "Bhavna", hi: "भावना", pa: "ਭਾਵਨਾ" },
      { en: "Charanjit", hi: "चरणजीत", pa: "ਚਰਨਜੀਤ" }, { en: "Deepika", hi: "दीपिका", pa: "ਦੀਪਿਕਾ" },
      { en: "Farhan", hi: "फ़रहान", pa: "ਫ਼ਰਹਾਨ" }, { en: "Gagandeep", hi: "गगनदीप", pa: "ਗਗਨਦੀਪ" },
      { en: "Harleen", hi: "हरलीन", pa: "ਹਰਲੀਨ" }, { en: "Imran", hi: "इमरान", pa: "ਇਮਰਾਨ" },
    ],
    title: { en: "Capital put into a business by five partners", hi: "पाँच साझेदारों द्वारा एक व्यापार में लगाई गई पूँजी", pa: "ਪੰਜ ਹਿੱਸੇਦਾਰਾਂ ਵੱਲੋਂ ਇੱਕ ਕਾਰੋਬਾਰ ਵਿੱਚ ਲਾਈ ਪੂੰਜੀ" },
    rowHeader: { en: "Partner", hi: "साझेदार", pa: "ਹਿੱਸੇਦਾਰ" },
    columnA: { en: "Capital (₹ thousand)", hi: "पूँजी (हज़ार ₹)", pa: "ਪੂੰਜੀ (ਹਜ਼ਾਰ ₹)" },
    columnB: { en: "Months invested", hi: "निवेश के महीने", pa: "ਨਿਵੇਸ਼ ਦੇ ਮਹੀਨੇ" },
    feminine: false,
    one: (lang, g, u) => L(lang, `${g}'s share of the profit${u ? " (in ₹)" : ""}`, `लाभ में ${g} का हिस्सा${u ? " (₹ में)" : ""}`, `ਲਾਭ ਵਿੱਚ ${g} ਦਾ ਹਿੱਸਾ${u ? " (₹ ਵਿੱਚ)" : ""}`),
    many: (lang, g, u) => L(lang, `the combined share of the profit of ${g}${u ? " (in ₹)" : ""}`, `लाभ में ${g} का कुल हिस्सा${u ? " (₹ में)" : ""}`, `ਲਾਭ ਵਿੱਚ ${g} ਦਾ ਕੁੱਲ ਹਿੱਸਾ${u ? " (₹ ਵਿੱਚ)" : ""}`),
    average: (lang, g) => L(lang, `the average share of the profit of ${g} (in ₹)`, `लाभ में ${g} का औसत हिस्सा (₹ में)`, `ਲਾਭ ਵਿੱਚ ${g} ਦਾ ਔਸਤ ਹਿੱਸਾ (₹ ਵਿੱਚ)`),
    rest: (lang) => L(lang, "the combined share of the profit of the other three partners (in ₹)", "लाभ में बाकी तीन साझेदारों का कुल हिस्सा (₹ में)", "ਲਾਭ ਵਿੱਚ ਬਾਕੀ ਤਿੰਨ ਹਿੱਸੇਦਾਰਾਂ ਦਾ ਕੁੱਲ ਹਿੱਸਾ (₹ ਵਿੱਚ)"),
    most: { en: "Which partner gets the largest share of the profit?", hi: "लाभ में किस साझेदार का हिस्सा सबसे बड़ा है?", pa: "ਲਾਭ ਵਿੱਚ ਕਿਸ ਹਿੱਸੇਦਾਰ ਦਾ ਹਿੱਸਾ ਸਭ ਤੋਂ ਵੱਡਾ ਹੈ?" },
    build: (random) => {
      const rows = rowsFrom(random, () => ({ a: pick(random, [20, 25, 30, 40, 45, 50, 60]), b: pick(random, [3, 4, 6, 8, 9, 10, 12]) }));
      if (!rows) return null;
      const parts = rows.reduce((s, r) => s + r.a * r.b, 0);
      return { rows, extra: pick(random, [20, 25, 40, 50, 100]) * parts };
    },
    value: (row) => row.a * row.b,
    note: (lang, profit) => L(lang, `The profit for the year, ₹${n(profit)}, is shared in the ratio of capital × months.`, `वर्ष का ₹${n(profit)} का लाभ पूँजी × महीनों के अनुपात में बाँटा जाता है।`, `ਸਾਲ ਦਾ ₹${n(profit)} ਦਾ ਲਾਭ ਪੂੰਜੀ × ਮਹੀਨਿਆਂ ਦੇ ਅਨੁਪਾਤ ਵਿੱਚ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ।`),
    line: (lang, name, row, v) => {
      const parts = row.a * row.b;
      const rate = v / parts;
      return L(lang, `${name}: ${row.a} × ${row.b} = ${n(parts)} parts, so the share = ${n(parts)} × ₹${n(rate)} = ₹${n(v)}.`, `${name}: ${row.a} × ${row.b} = ${n(parts)} भाग, इसलिए हिस्सा = ${n(parts)} × ₹${n(rate)} = ₹${n(v)}।`, `${name}: ${row.a} × ${row.b} = ${n(parts)} ਭਾਗ, ਇਸ ਲਈ ਹਿੱਸਾ = ${n(parts)} × ₹${n(rate)} = ₹${n(v)}।`);
    },
    preface: (lang, rows, _names, profit) => {
      const parts = rows.map((r) => r.a * r.b);
      const total = parts.reduce((s, v) => s + v, 0);
      const sumText = parts.map(n).join(" + ");
      return [L(lang,
        `Capital × months for the five partners: ${sumText} = ${n(total)} parts, so one part = ₹${n(profit)} ÷ ${n(total)} = ₹${n(profit / total)}.`,
        `पाँचों साझेदारों के पूँजी × महीने: ${sumText} = ${n(total)} भाग, इसलिए एक भाग = ₹${n(profit)} ÷ ${n(total)} = ₹${n(profit / total)}।`,
        `ਪੰਜਾਂ ਹਿੱਸੇਦਾਰਾਂ ਦੇ ਪੂੰਜੀ × ਮਹੀਨੇ: ${sumText} = ${n(total)} ਭਾਗ, ਇਸ ਲਈ ਇੱਕ ਭਾਗ = ₹${n(profit)} ÷ ${n(total)} = ₹${n(profit / total)}।`)];
    },
  },
  {
    id: "MIXTURE_ALLIGATION",
    names: [
      { en: "Dhuri", hi: "धूरी", pa: "ਧੂਰੀ" }, { en: "Kotkapura", hi: "कोटकपूरा", pa: "ਕੋਟਕਪੂਰਾ" },
      { en: "Malout", hi: "मलोट", pa: "ਮਲੋਟ" }, { en: "Samana", hi: "समाना", pa: "ਸਮਾਣਾ" },
      { en: "Zira", hi: "ज़ीरा", pa: "ਜ਼ੀਰਾ" }, { en: "Banga", hi: "बंगा", pa: "ਬੰਗਾ" },
      { en: "Patti", hi: "पट्टी", pa: "ਪੱਟੀ" }, { en: "Sunam", hi: "सुनाम", pa: "ਸੁਨਾਮ" },
    ],
    title: { en: "Milk collected at five collection centres in one day", hi: "एक दिन में पाँच संग्रह केंद्रों पर एकत्र दूध", pa: "ਇੱਕ ਦਿਨ ਵਿੱਚ ਪੰਜ ਸੰਗ੍ਰਹਿ ਕੇਂਦਰਾਂ ਉੱਤੇ ਇਕੱਠਾ ਕੀਤਾ ਦੁੱਧ" },
    rowHeader: { en: "Collection centre", hi: "संग्रह केंद्र", pa: "ਸੰਗ੍ਰਹਿ ਕੇਂਦਰ" },
    columnA: { en: "Milk collected (litres)", hi: "एकत्र दूध (लीटर)", pa: "ਇਕੱਠਾ ਦੁੱਧ (ਲੀਟਰ)" },
    columnB: { en: "Pure milk (%)", hi: "शुद्ध दूध (%)", pa: "ਸ਼ੁੱਧ ਦੁੱਧ (%)" },
    feminine: true,
    one: (lang, g, u) => L(lang, `the amount of pure milk in the milk collected at ${g}${u ? " (in litres)" : ""}`, `${g} में एकत्र दूध में शुद्ध दूध की मात्रा${u ? " (लीटर में)" : ""}`, `${g} ਵਿੱਚ ਇਕੱਠੇ ਕੀਤੇ ਦੁੱਧ ਵਿੱਚ ਸ਼ੁੱਧ ਦੁੱਧ ਦੀ ਮਾਤਰਾ${u ? " (ਲੀਟਰ ਵਿੱਚ)" : ""}`),
    many: (lang, g, u) => L(lang, `the total amount of pure milk in the milk collected at ${g}${u ? " (in litres)" : ""}`, `${g} में एकत्र दूध में शुद्ध दूध की कुल मात्रा${u ? " (लीटर में)" : ""}`, `${g} ਵਿੱਚ ਇਕੱਠੇ ਕੀਤੇ ਦੁੱਧ ਵਿੱਚ ਸ਼ੁੱਧ ਦੁੱਧ ਦੀ ਕੁੱਲ ਮਾਤਰਾ${u ? " (ਲੀਟਰ ਵਿੱਚ)" : ""}`),
    average: (lang, g) => L(lang, `the average amount of pure milk per centre at ${g} (in litres)`, `${g} में प्रति केंद्र शुद्ध दूध की औसत मात्रा (लीटर में)`, `${g} ਵਿੱਚ ਪ੍ਰਤੀ ਕੇਂਦਰ ਸ਼ੁੱਧ ਦੁੱਧ ਦੀ ਔਸਤ ਮਾਤਰਾ (ਲੀਟਰ ਵਿੱਚ)`),
    rest: (lang) => L(lang, "the total amount of pure milk collected at the other three centres (in litres)", "बाकी तीन केंद्रों पर एकत्र शुद्ध दूध की कुल मात्रा (लीटर में)", "ਬਾਕੀ ਤਿੰਨ ਕੇਂਦਰਾਂ ਉੱਤੇ ਇਕੱਠੇ ਕੀਤੇ ਸ਼ੁੱਧ ਦੁੱਧ ਦੀ ਕੁੱਲ ਮਾਤਰਾ (ਲੀਟਰ ਵਿੱਚ)"),
    most: { en: "At which centre was the largest amount of pure milk collected?", hi: "किस केंद्र पर सबसे अधिक शुद्ध दूध एकत्र हुआ?", pa: "ਕਿਸ ਕੇਂਦਰ ਉੱਤੇ ਸਭ ਤੋਂ ਵੱਧ ਸ਼ੁੱਧ ਦੁੱਧ ਇਕੱਠਾ ਹੋਇਆ?" },
    build: (random) => ({
      rows: rowsFrom(random, () => {
        const a = pick(random, [120, 150, 160, 180, 200, 240, 250, 300, 320, 400]);
        const b = pick(random, [60, 64, 70, 75, 80, 85, 90]);
        return (a * b) % 100 === 0 ? { a, b } : null;
      })!,
    }),
    value: (row) => (row.a * row.b) / 100,
    note: (lang) => L(lang, "Pure milk (in litres) = milk collected × pure milk percentage ÷ 100.", "शुद्ध दूध (लीटर में) = एकत्र दूध × शुद्ध दूध का प्रतिशत ÷ 100।", "ਸ਼ੁੱਧ ਦੁੱਧ (ਲੀਟਰ ਵਿੱਚ) = ਇਕੱਠਾ ਦੁੱਧ × ਸ਼ੁੱਧ ਦੁੱਧ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ÷ 100।"),
    line: (lang, name, row, v) => L(lang, `${name}: ${row.a} litres × ${row.b}% = ${n(v)} litres of pure milk.`, `${name}: ${row.a} लीटर × ${row.b}% = ${n(v)} लीटर शुद्ध दूध।`, `${name}: ${row.a} ਲੀਟਰ × ${row.b}% = ${n(v)} ਲੀਟਰ ਸ਼ੁੱਧ ਦੁੱਧ।`),
  },
  {
    id: "INTEREST_LOAN",
    names: [
      { en: "Gurpreet", hi: "गुरप्रीत", pa: "ਗੁਰਪ੍ਰੀਤ" }, { en: "Neha", hi: "नेहा", pa: "ਨੇਹਾ" },
      { en: "Rakesh", hi: "राकेश", pa: "ਰਾਕੇਸ਼" }, { en: "Simran", hi: "सिमरन", pa: "ਸਿਮਰਨ" },
      { en: "Tarun", hi: "तरुण", pa: "ਤਰੁਣ" }, { en: "Jaspreet", hi: "जसप्रीत", pa: "ਜਸਪ੍ਰੀਤ" },
      { en: "Kavita", hi: "कविता", pa: "ਕਵਿਤਾ" }, { en: "Manoj", hi: "मनोज", pa: "ਮਨੋਜ" },
    ],
    title: { en: "Loans taken by five people at simple interest", hi: "पाँच लोगों द्वारा साधारण ब्याज पर लिए गए ऋण", pa: "ਪੰਜ ਲੋਕਾਂ ਵੱਲੋਂ ਸਾਧਾਰਨ ਵਿਆਜ ਉੱਤੇ ਲਏ ਕਰਜ਼ੇ" },
    rowHeader: { en: "Borrower", hi: "ऋण लेने वाला", pa: "ਕਰਜ਼ਾ ਲੈਣ ਵਾਲਾ" },
    columnA: { en: "Loan amount (₹)", hi: "ऋण राशि (₹)", pa: "ਕਰਜ਼ੇ ਦੀ ਰਕਮ (₹)" },
    columnB: { en: "Rate (% per year)", hi: "दर (% प्रति वर्ष)", pa: "ਦਰ (% ਪ੍ਰਤੀ ਸਾਲ)" },
    columnC: { en: "Time (years)", hi: "समय (वर्ष)", pa: "ਸਮਾਂ (ਸਾਲ)" },
    feminine: false,
    one: (lang, g, u) => L(lang, `the simple interest paid by ${g}${u ? " (in ₹)" : ""}`, `${g} द्वारा दिया गया साधारण ब्याज${u ? " (₹ में)" : ""}`, `${g} ਵੱਲੋਂ ਦਿੱਤਾ ਸਾਧਾਰਨ ਵਿਆਜ${u ? " (₹ ਵਿੱਚ)" : ""}`),
    many: (lang, g, u) => L(lang, `the total simple interest paid by ${g}${u ? " (in ₹)" : ""}`, `${g} द्वारा दिया गया कुल साधारण ब्याज${u ? " (₹ में)" : ""}`, `${g} ਵੱਲੋਂ ਦਿੱਤਾ ਕੁੱਲ ਸਾਧਾਰਨ ਵਿਆਜ${u ? " (₹ ਵਿੱਚ)" : ""}`),
    average: (lang, g) => L(lang, `the average simple interest paid by ${g} (in ₹)`, `${g} द्वारा दिया गया औसत साधारण ब्याज (₹ में)`, `${g} ਵੱਲੋਂ ਦਿੱਤਾ ਔਸਤ ਸਾਧਾਰਨ ਵਿਆਜ (₹ ਵਿੱਚ)`),
    rest: (lang) => L(lang, "the total simple interest paid by the other three borrowers (in ₹)", "बाकी तीन लोगों द्वारा दिया गया कुल साधारण ब्याज (₹ में)", "ਬਾਕੀ ਤਿੰਨ ਲੋਕਾਂ ਵੱਲੋਂ ਦਿੱਤਾ ਕੁੱਲ ਸਾਧਾਰਨ ਵਿਆਜ (₹ ਵਿੱਚ)"),
    most: { en: "Who paid the most simple interest?", hi: "सबसे अधिक साधारण ब्याज किसने दिया?", pa: "ਸਭ ਤੋਂ ਵੱਧ ਸਾਧਾਰਨ ਵਿਆਜ ਕਿਸ ਨੇ ਦਿੱਤਾ?" },
    build: (random) => ({ rows: rowsFrom(random, () => ({ a: pick(random, [20000, 25000, 30000, 40000, 50000, 60000, 75000, 80000]), b: pick(random, [5, 6, 8, 9, 10, 12]), c: pick(random, [2, 3, 4, 5]) }))! }),
    value: (row) => (row.a * row.b * row.c!) / 100,
    note: (lang) => L(lang, "Simple interest = loan amount × rate × time ÷ 100.", "साधारण ब्याज = ऋण राशि × दर × समय ÷ 100।", "ਸਾਧਾਰਨ ਵਿਆਜ = ਕਰਜ਼ੇ ਦੀ ਰਕਮ × ਦਰ × ਸਮਾਂ ÷ 100।"),
    line: (lang, name, row, v) => L(lang, `${name}: ₹${n(row.a)} × ${row.b} × ${row.c} ÷ 100 = ₹${n(v)}.`, `${name}: ₹${n(row.a)} × ${row.b} × ${row.c} ÷ 100 = ₹${n(v)}।`, `${name}: ₹${n(row.a)} × ${row.b} × ${row.c} ÷ 100 = ₹${n(v)}।`),
  },
  {
    id: "PROBABILITY_SELECTION",
    names: [
      { en: "Ludhiana", hi: "लुधियाना", pa: "ਲੁਧਿਆਣਾ" }, { en: "Patiala", hi: "पटियाला", pa: "ਪਟਿਆਲਾ" },
      { en: "Jalandhar", hi: "जालंधर", pa: "ਜਲੰਧਰ" }, { en: "Bathinda", hi: "बठिंडा", pa: "ਬਠਿੰਡਾ" },
      { en: "Mohali", hi: "मोहाली", pa: "ਮੋਹਾਲੀ" }, { en: "Ferozepur", hi: "फ़िरोज़पुर", pa: "ਫ਼ਿਰੋਜ਼ਪੁਰ" },
      { en: "Pathankot", hi: "पठानकोट", pa: "ਪਠਾਨਕੋਟ" }, { en: "Ropar", hi: "रोपड़", pa: "ਰੋਪੜ" },
    ],
    title: { en: "A recruitment drive at five centres", hi: "पाँच केंद्रों पर एक भर्ती अभियान", pa: "ਪੰਜ ਕੇਂਦਰਾਂ ਉੱਤੇ ਇੱਕ ਭਰਤੀ ਮੁਹਿੰਮ" },
    rowHeader: { en: "Centre", hi: "केंद्र", pa: "ਕੇਂਦਰ" },
    columnA: { en: "Candidates who appeared", hi: "उपस्थित उम्मीदवार", pa: "ਹਾਜ਼ਰ ਉਮੀਦਵਾਰ" },
    columnB: { en: "Selected (%)", hi: "चयनित (%)", pa: "ਚੁਣੇ ਗਏ (%)" },
    feminine: true,
    one: (lang, g) => L(lang, `the number of candidates selected at ${g}`, `${g} केंद्र पर चुने गए उम्मीदवारों की संख्या`, `${g} ਕੇਂਦਰ ਉੱਤੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ`),
    many: (lang, g) => L(lang, `the total number of candidates selected at ${g}`, `${g} केंद्रों पर चुने गए उम्मीदवारों की कुल संख्या`, `${g} ਕੇਂਦਰਾਂ ਉੱਤੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ`),
    average: (lang, g) => L(lang, `the average number of candidates selected per centre at ${g}`, `${g} केंद्रों पर प्रति केंद्र चुने गए उम्मीदवारों की औसत संख्या`, `${g} ਕੇਂਦਰਾਂ ਉੱਤੇ ਪ੍ਰਤੀ ਕੇਂਦਰ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਔਸਤ ਗਿਣਤੀ`),
    rest: (lang) => L(lang, "the total number of candidates selected at the other three centres", "बाकी तीन केंद्रों पर चुने गए उम्मीदवारों की कुल संख्या", "ਬਾਕੀ ਤਿੰਨ ਕੇਂਦਰਾਂ ਉੱਤੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ"),
    most: { en: "At which centre were the most candidates selected?", hi: "किस केंद्र पर सबसे अधिक उम्मीदवार चुने गए?", pa: "ਕਿਸ ਕੇਂਦਰ ਉੱਤੇ ਸਭ ਤੋਂ ਵੱਧ ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ?" },
    build: (random) => ({
      rows: rowsFrom(random, () => {
        const a = pick(random, [240, 300, 360, 400, 450, 480, 500, 600, 640, 720]);
        const b = pick(random, [10, 12, 15, 20, 24, 25, 30, 35, 40]);
        return (a * b) % 100 === 0 ? { a, b } : null;
      })!,
    }),
    value: (row) => (row.a * row.b) / 100,
    note: (lang) => L(lang, "Candidates selected = candidates who appeared × selection percentage ÷ 100.", "चुने गए उम्मीदवार = उपस्थित उम्मीदवार × चयन प्रतिशत ÷ 100।", "ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ = ਹਾਜ਼ਰ ਉਮੀਦਵਾਰ × ਚੋਣ ਪ੍ਰਤੀਸ਼ਤ ÷ 100।"),
    line: (lang, name, row, v) => L(lang, `${name}: ${row.a} × ${row.b}% = ${n(v)} candidates selected.`, `${name}: ${row.a} × ${row.b}% = ${n(v)} उम्मीदवार चुने गए।`, `${name}: ${row.a} × ${row.b}% = ${n(v)} ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ।`),
  },
];

const EASY: readonly Di008AdvancedTask[] = ["ROW_DERIVED_VALUE", "TWO_ROW_DERIVED_TOTAL"];
const MEDIUM: readonly Di008AdvancedTask[] = ["DERIVED_DIFFERENCE", "DERIVED_RATIO", "MAXIMUM_DERIVED_VALUE", "THREE_ROW_DERIVED_TOTAL"];
const HARD: readonly Di008AdvancedTask[] = ["GROUP_DERIVED_RATIO", "FOUR_ROW_DERIVED_TOTAL", "AVERAGE_DERIVED_VALUE", "REMAINDER_DERIVED_TOTAL"];

function gcd(a: number, b: number) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) [x, y] = [y, x % y];
  return x || 1;
}
const ratio = (a: number, b: number) => `${a / gcd(a, b)}:${b / gcd(a, b)}`;

type State = Readonly<{
  spec: DomainSpec;
  rows: readonly Di008AdvancedRow[];
  derived: readonly number[];
  names: readonly Name[];
  extra: number;
  /** Rows each question asks about, fixed per seed and task so all three languages ask the same thing. */
}>;

function buildState(seed: string): State {
  const spec = pick(seededRandom(seed + ":domain"), DOMAINS);
  for (let attempt = 0; attempt < 300; attempt += 1) {
    const random = seededRandom(`${seed}:table:${attempt}`);
    const built = spec.build(random);
    if (!built?.rows) continue;
    const names = shuffle(random, spec.names).slice(0, 5);
    const rows = built.rows.map((row, i) => ({ ...row, label: names[i]!.en }));
    const extra = built.extra ?? 0;
    let derived = rows.map((row) => spec.value(row, extra));
    if (spec.id === "PARTNERSHIP") {
      const total = derived.reduce((s, v) => s + v, 0);
      derived = derived.map((v) => (v * extra) / total);
    }
    if (!derived.every((v) => Number.isSafeInteger(v) && v > 0)) continue;
    if (new Set(derived).size !== 5) continue;
    let hasAverage = false;
    for (let a = 0; a < 5; a += 1) for (let b = a + 1; b < 5; b += 1) for (let c = b + 1; c < 5; c += 1) if ((derived[a]! + derived[b]! + derived[c]!) % 3 === 0) hasAverage = true;
    if (!hasAverage) continue;
    return { spec, rows, derived, names, extra };
  }
  throw new Error(`DI-008 advanced could not build an exact table for ${seed}.`);
}

/** Five numeric options: the answer, likely slips, then nearby values. */
function numberOptions(answer: number, slips: readonly number[], seed: string) {
  const out: number[] = [answer];
  const add = (v: number) => { if (Number.isSafeInteger(v) && v > 0 && !out.includes(v) && out.length < 5) out.push(v); };
  for (const v of slips) add(v);
  const step = Math.max(1, Math.round(answer / 10));
  for (let k = 1; out.length < 5 && k <= 30; k += 1) { add(answer + k * step); add(answer - k * step); }
  return shuffle(seededRandom(seed + ":options"), out.map(n));
}

function ratioOptions(a: number, b: number, extras: readonly [number, number][], seed: string) {
  const answer = ratio(a, b);
  const out = [answer];
  const add = (text: string) => { if (!out.includes(text) && out.length < 5) out.push(text); };
  add(ratio(b, a));
  for (const [x, y] of extras) if (x > 0 && y > 0 && x !== y) add(ratio(x, y));
  const p = a / gcd(a, b);
  const q = b / gcd(a, b);
  for (let d = 1; out.length < 5 && d < 10; d += 1) for (const [x, y] of [[p + d, q], [p, q + d], [p + d, q + d]] as const) if (x !== y && gcd(x, y) === 1) add(`${x}:${y}`);
  return shuffle(seededRandom(seed + ":options"), out);
}

function ask(lang: SalesLang, feminine: boolean) {
  return lang === "hi" ? (feminine ? "कितनी" : "कितना") : feminine ? "ਕਿੰਨੀ" : "ਕਿੰਨਾ";
}

function keyIdea(task: Di008AdvancedTask, lang: SalesLang, note: string) {
  const action: Record<Di008AdvancedTask, L3> = {
    ROW_DERIVED_VALUE: { en: "Apply it to the row asked about.", hi: "इसे पूछी गई पंक्ति पर लागू कीजिए।", pa: "ਇਸ ਨੂੰ ਪੁੱਛੀ ਗਈ ਪੰਕਤੀ ਉੱਤੇ ਲਾਗੂ ਕਰੋ।" },
    TWO_ROW_DERIVED_TOTAL: { en: "Work it out for each row named and add the results.", hi: "बताई गई हर पंक्ति का मान लेकर उनका योग कीजिए।", pa: "ਦੱਸੀ ਹਰ ਪੰਕਤੀ ਦਾ ਮੁੱਲ ਲੈ ਕੇ ਉਨ੍ਹਾਂ ਦਾ ਜੋੜ ਕਰੋ।" },
    THREE_ROW_DERIVED_TOTAL: { en: "Work it out for each row named and add the results.", hi: "बताई गई हर पंक्ति का मान लेकर उनका योग कीजिए।", pa: "ਦੱਸੀ ਹਰ ਪੰਕਤੀ ਦਾ ਮੁੱਲ ਲੈ ਕੇ ਉਨ੍ਹਾਂ ਦਾ ਜੋੜ ਕਰੋ।" },
    FOUR_ROW_DERIVED_TOTAL: { en: "Work it out for each row named and add the results.", hi: "बताई गई हर पंक्ति का मान लेकर उनका योग कीजिए।", pa: "ਦੱਸੀ ਹਰ ਪੰਕਤੀ ਦਾ ਮੁੱਲ ਲੈ ਕੇ ਉਨ੍ਹਾਂ ਦਾ ਜੋੜ ਕਰੋ।" },
    DERIVED_DIFFERENCE: { en: "Work out both values and subtract the smaller from the larger.", hi: "दोनों मान लेकर बड़े में से छोटा घटाइए।", pa: "ਦੋਵੇਂ ਮੁੱਲ ਲੈ ਕੇ ਵੱਡੇ ਵਿੱਚੋਂ ਛੋਟਾ ਘਟਾਓ।" },
    DERIVED_RATIO: { en: "Work out both values, write them in the order asked and divide both by their HCF.", hi: "दोनों मान पूछे गए क्रम में लिखकर उन्हें उनके म.स.प. से भाग दीजिए।", pa: "ਦੋਵੇਂ ਮੁੱਲ ਪੁੱਛੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖ ਕੇ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਵੰਡੋ।" },
    MAXIMUM_DERIVED_VALUE: { en: "Work it out for all five rows and compare.", hi: "पाँचों पंक्तियों के मान लेकर उनकी तुलना कीजिए।", pa: "ਪੰਜਾਂ ਪੰਕਤੀਆਂ ਦੇ ਮੁੱਲ ਲੈ ਕੇ ਉਨ੍ਹਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।" },
    GROUP_DERIVED_RATIO: { en: "Add the values inside each group, then write the two totals as a ratio in the order asked.", hi: "हर समूह के मानों का योग लेकर दोनों योगों का अनुपात पूछे गए क्रम में लिखिए।", pa: "ਹਰ ਸਮੂਹ ਦੇ ਮੁੱਲਾਂ ਦਾ ਜੋੜ ਲੈ ਕੇ ਦੋਹਾਂ ਜੋੜਾਂ ਦਾ ਅਨੁਪਾਤ ਪੁੱਛੇ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ।" },
    AVERAGE_DERIVED_VALUE: { en: "Add the values for the rows named and divide by how many rows there are.", hi: "बताई गई पंक्तियों के मानों के योग को पंक्तियों की संख्या से भाग दीजिए।", pa: "ਦੱਸੀਆਂ ਪੰਕਤੀਆਂ ਦੇ ਮੁੱਲਾਂ ਦੇ ਜੋੜ ਨੂੰ ਪੰਕਤੀਆਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਵੰਡੋ।" },
    REMAINDER_DERIVED_TOTAL: { en: "Find the total of all five rows and subtract the two rows left out.", hi: "पाँचों पंक्तियों के योग में से छोड़ी गई दो पंक्तियों के मान घटाइए।", pa: "ਪੰਜਾਂ ਪੰਕਤੀਆਂ ਦੇ ਜੋੜ ਵਿੱਚੋਂ ਛੱਡੀਆਂ ਦੋ ਪੰਕਤੀਆਂ ਦੇ ਮੁੱਲ ਘਟਾਓ।" },
  };
  return `${note} ${action[task][lang]}`;
}

function makeQuestion(task: Di008AdvancedTask, difficulty: Di008AdvancedDifficulty, state: State, lang: SalesLang, seed: string, index: number): Di008AdvancedQuestion {
  const { spec, rows, derived, extra } = state;
  const name = (i: number) => state.names[i]![lang];
  const group = (ix: readonly number[]) => joinNames(lang, ix.map(name));
  const line = (i: number) => spec.line(lang, name(i), rows[i]!, derived[i]!, extra);
  const preface = spec.preface ? spec.preface(lang, rows, state.names.map((x) => x[lang]), extra) : [];
  const q = ask(lang, spec.feminine);
  const end = lang === "en" ? "." : "।";
  const ids = shuffle(seededRandom(seed + ":rows"), [0, 1, 2, 3, 4]);
  // For a difference or a single ratio, ask about the larger value first so the difference is positive.
  const [p0, p1] = derived[ids[0]!]! >= derived[ids[1]!]! ? [ids[0]!, ids[1]!] : [ids[1]!, ids[0]!];
  const sum = (ix: readonly number[]) => ix.reduce((s, i) => s + derived[i]!, 0);
  const plus = (ix: readonly number[]) => ix.map((i) => n(derived[i]!)).join(" + ");
  let stem = "";
  let answer = "";
  let options: string[] = [];
  let steps: string[] = [];

  const total = (ix: readonly number[]) => {
    const v = sum(ix);
    stem = L(lang, `What is ${spec.many(lang, group(ix), true)}?`, `${spec.many(lang, group(ix), true)} ${q} है?`, `${spec.many(lang, group(ix), true)} ${q} ਹੈ?`);
    answer = n(v);
    const others = [0, 1, 2, 3, 4].filter((i) => !ix.includes(i));
    options = numberOptions(v, [v - derived[ix[0]!]!, v + derived[others[0]!]!, sum([0, 1, 2, 3, 4])], seed);
    steps = [...preface, ...ix.map(line), L(lang, `Total = ${plus(ix)} = ${n(v)}.`, `योग = ${plus(ix)} = ${n(v)}।`, `ਜੋੜ = ${plus(ix)} = ${n(v)}।`)];
  };

  switch (task) {
    case "ROW_DERIVED_VALUE": {
      const i = ids[0]!;
      const v = derived[i]!;
      stem = L(lang, `What is ${spec.one(lang, name(i), true)}?`, `${spec.one(lang, name(i), true)} ${q} है?`, `${spec.one(lang, name(i), true)} ${q} ਹੈ?`);
      answer = n(v);
      options = numberOptions(v, [rows[i]!.a + rows[i]!.b, derived[ids[1]!]!], seed);
      const row = rows[i]!;
      const cells = [`${spec.columnA[lang]} = ${n(row.a)}`, `${spec.columnB[lang]} = ${n(row.b)}`, ...(spec.columnC && row.c !== undefined ? [`${spec.columnC[lang]} = ${n(row.c)}`] : [])].join(", ");
      const read = L(lang, `From the table, ${name(i)}: ${cells}.`, `तालिका से, ${name(i)}: ${cells}।`, `ਸਾਰਣੀ ਤੋਂ, ${name(i)}: ${cells}।`);
      steps = preface.length ? [...preface, line(i)] : [read, line(i)];
      break;
    }
    case "TWO_ROW_DERIVED_TOTAL": total(ids.slice(0, 2)); break;
    case "THREE_ROW_DERIVED_TOTAL": total(ids.slice(0, 3)); break;
    case "FOUR_ROW_DERIVED_TOTAL": total(ids.slice(0, 4)); break;
    case "DERIVED_DIFFERENCE": {
      const v = derived[p0]! - derived[p1]!;
      const big = spec.one(lang, name(p0), true);
      const small = obl(lang, spec.one(lang, name(p1), false));
      stem = L(lang, `By how much is ${big} more than ${small}?`, `${big}, ${small} से ${q} अधिक है?`, `${big}, ${small} ਨਾਲੋਂ ${q} ਵੱਧ ਹੈ?`);
      answer = n(v);
      options = numberOptions(v, [derived[p0]! + derived[p1]!, derived[p1]!], seed);
      steps = [...preface, line(p0), line(p1), L(lang, `Difference = ${n(derived[p0]!)} − ${n(derived[p1]!)} = ${n(v)}.`, `अंतर = ${n(derived[p0]!)} − ${n(derived[p1]!)} = ${n(v)}।`, `ਅੰਤਰ = ${n(derived[p0]!)} − ${n(derived[p1]!)} = ${n(v)}।`)];
      break;
    }
    case "DERIVED_RATIO": {
      const [i, j] = [ids[0]!, ids[1]!];
      const a = derived[i]!;
      const b = derived[j]!;
      answer = ratio(a, b);
      stem = L(lang, `What is the ratio of ${spec.one(lang, name(i), false)} to ${spec.one(lang, name(j), false)}?`, `${obl(lang, spec.one(lang, name(i), false))} और ${obl(lang, spec.one(lang, name(j), false))} का अनुपात क्या है?`, `${obl(lang, spec.one(lang, name(i), false))} ਅਤੇ ${obl(lang, spec.one(lang, name(j), false))} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
      options = ratioOptions(a, b, [[rows[i]!.a, rows[j]!.a], [rows[i]!.b, rows[j]!.b]], seed);
      steps = [...preface, line(i), line(j), ratioStep(lang, a, b)];
      break;
    }
    case "MAXIMUM_DERIVED_VALUE": {
      const best = derived.reduce((p, v, idx) => (v > derived[p]! ? idx : p), 0);
      stem = spec.most[lang];
      answer = name(best);
      options = shuffle(seededRandom(seed + ":options"), [0, 1, 2, 3, 4].map(name));
      steps = [...preface, ...[0, 1, 2, 3, 4].map(line), L(lang, `The largest value is ${n(derived[best]!)}, for ${answer}.`, `सबसे बड़ा मान ${n(derived[best]!)} है, जो ${answer} का है।`, `ਸਭ ਤੋਂ ਵੱਡਾ ਮੁੱਲ ${n(derived[best]!)} ਹੈ, ਜੋ ${answer} ਦਾ ਹੈ।`)];
      break;
    }
    case "GROUP_DERIVED_RATIO": {
      const left = ids.slice(0, 2);
      const right = ids.slice(2, 4);
      const a = sum(left);
      const b = sum(right);
      answer = ratio(a, b);
      stem = L(lang, `What is the ratio of ${spec.many(lang, group(left), false)} to ${spec.many(lang, group(right), false)}?`, `${obl(lang, spec.many(lang, group(left), false))} और ${obl(lang, spec.many(lang, group(right), false))} का अनुपात क्या है?`, `${obl(lang, spec.many(lang, group(left), false))} ਅਤੇ ${obl(lang, spec.many(lang, group(right), false))} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
      options = ratioOptions(a, b, [[derived[left[0]!]!, derived[right[0]!]!], [a, b + derived[ids[4]!]!]], seed);
      steps = [
        ...preface,
        ...[...left, ...right].map(line),
        L(lang, `${group(left)}: ${plus(left)} = ${n(a)}; ${group(right)}: ${plus(right)} = ${n(b)}.`, `${group(left)}: ${plus(left)} = ${n(a)}; ${group(right)}: ${plus(right)} = ${n(b)}।`, `${group(left)}: ${plus(left)} = ${n(a)}; ${group(right)}: ${plus(right)} = ${n(b)}।`),
        ratioStep(lang, a, b),
      ];
      break;
    }
    case "AVERAGE_DERIVED_VALUE": {
      const triples: number[][] = [];
      for (let a = 0; a < 5; a += 1) for (let b = a + 1; b < 5; b += 1) for (let c = b + 1; c < 5; c += 1) if ((derived[a]! + derived[b]! + derived[c]!) % 3 === 0) triples.push([a, b, c]);
      const ix = triples[hashSeed(seed + ":avg") % triples.length]!;
      const s = sum(ix);
      const v = s / 3;
      stem = L(lang, `What is ${spec.average(lang, group(ix), true)}?`, `${spec.average(lang, group(ix), true)} ${q} है?`, `${spec.average(lang, group(ix), true)} ${q} ਹੈ?`);
      answer = n(v);
      options = numberOptions(v, [s, s % 2 === 0 ? s / 2 : 0, s % 4 === 0 ? s / 4 : 0], seed);
      steps = [...preface, ...ix.map(line), L(lang, `Sum = ${plus(ix)} = ${n(s)}; average = ${n(s)} ÷ 3 = ${n(v)}.`, `योग = ${plus(ix)} = ${n(s)}; औसत = ${n(s)} ÷ 3 = ${n(v)}।`, `ਜੋੜ = ${plus(ix)} = ${n(s)}; ਔਸਤ = ${n(s)} ÷ 3 = ${n(v)}।`)];
      break;
    }
    case "REMAINDER_DERIVED_TOTAL": {
      const out = ids.slice(0, 2);
      const all = sum([0, 1, 2, 3, 4]);
      const excluded = sum(out);
      const v = all - excluded;
      const lead = L(lang, `Leaving out ${group(out)}, what is ${spec.rest(lang)}?`, `${group(out)} को छोड़कर, ${spec.rest(lang)} ${q} है?`, `${group(out)} ਨੂੰ ਛੱਡ ਕੇ, ${spec.rest(lang)} ${q} ਹੈ?`);
      stem = lead;
      answer = n(v);
      options = numberOptions(v, [all, excluded, all - derived[out[0]!]!], seed);
      steps = [
        ...preface,
        ...[0, 1, 2, 3, 4].map(line),
        L(lang, `Total of all five = ${plus([0, 1, 2, 3, 4])} = ${n(all)}.`, `पाँचों का योग = ${plus([0, 1, 2, 3, 4])} = ${n(all)}।`, `ਪੰਜਾਂ ਦਾ ਜੋੜ = ${plus([0, 1, 2, 3, 4])} = ${n(all)}।`),
        L(lang, `Remaining = ${n(all)} − (${plus(out)}) = ${n(all)} − ${n(excluded)} = ${n(v)}.`, `शेष = ${n(all)} − (${plus(out)}) = ${n(all)} − ${n(excluded)} = ${n(v)}।`, `ਬਾਕੀ = ${n(all)} − (${plus(out)}) = ${n(all)} − ${n(excluded)} = ${n(v)}।`),
      ];
      break;
    }
  }
  void end;
  const correctIndex = options.indexOf(answer);
  if (correctIndex < 0 || options.length !== 5 || new Set(options).size !== 5) throw new Error(`DI-008 advanced built bad options for ${task} (${seed}).`);
  if (!steps[steps.length - 1]!.includes(answer)) throw new Error(`DI-008 advanced last step does not state the answer for ${task} (${seed}).`);
  return {
    questionId: `DI-008-ADV:${seed}:Q${index + 1}`,
    kind: task,
    difficulty,
    stem,
    options,
    correctIndex,
    answer,
    explanation: { keyIdea: keyIdea(task, lang, spec.note(lang, extra)), steps },
  };
}

function ratioStep(lang: SalesLang, a: number, b: number) {
  const g = gcd(a, b);
  const r = ratio(a, b);
  const note = g > 1 ? L(lang, ` (dividing both by ${n(g)})`, ` (दोनों को ${n(g)} से भाग देकर)`, ` (ਦੋਹਾਂ ਨੂੰ ${n(g)} ਨਾਲ ਵੰਡ ਕੇ)`) : "";
  return L(lang, `Required ratio = ${n(a)}:${n(b)} = ${r}${note}.`, `अभीष्ट अनुपात = ${n(a)}:${n(b)} = ${r}${note}।`, `ਲੋੜੀਂਦਾ ਅਨੁਪਾਤ = ${n(a)}:${n(b)} = ${r}${note}।`);
}

export function generateDi008AdvancedArithmeticSet(input: { seed: string; examProfile?: Di008AdvancedExamProfile; language?: SalesLang }): Di008AdvancedSet {
  const lang = input.language ?? "en";
  if (!["en", "hi", "pa"].includes(lang)) throw new Error(`Unsupported native DI language '${String(lang)}'.`);
  const state = buildState(input.seed);
  const examProfile = input.examProfile ?? "BANKING_MAINS";
  const choose = (list: readonly Di008AdvancedTask[], key: string) => list[hashSeed(`${input.seed}:${key}`) % list.length]!;
  const m1 = choose(MEDIUM, "m1");
  let m2 = choose(MEDIUM, "m2");
  if (m1 === m2) m2 = MEDIUM[(MEDIUM.indexOf(m1) + 1) % MEDIUM.length]!;
  const h1 = choose(HARD, "h1");
  let h2 = choose(HARD, "h2");
  if (h1 === h2) h2 = HARD[(HARD.indexOf(h1) + 1) % HARD.length]!;
  const tasks: [Di008AdvancedTask, Di008AdvancedDifficulty][] = [[choose(EASY, "e"), "Easy"], [m1, "Medium"], [m2, "Medium"], [h1, "Hard"], [h2, "Hard"]];
  const { spec, extra } = state;
  const stimulus: Di008AdvancedStimulus = {
    kind: "ADVANCED_ARITHMETIC_DI",
    domain: spec.id,
    title: spec.title[lang],
    instruction: L(lang, "Study the table and answer the questions that follow.", "तालिका का अध्ययन कीजिए और आगे दिए प्रश्नों के उत्तर दीजिए।", "ਸਾਰਣੀ ਦਾ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਅੱਗੇ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।"),
    rowHeader: spec.rowHeader[lang],
    columnA: spec.columnA[lang],
    columnB: spec.columnB[lang],
    ...(spec.columnC ? { columnC: spec.columnC[lang] } : {}),
    rows: state.rows.map((row, i) => ({ ...row, label: state.names[i]![lang] })),
    note: spec.note(lang, extra),
  };
  const questions = tasks.map(([task, difficulty], i) => makeQuestion(task, difficulty, state, lang, `${input.seed}:${task}:${i}`, i));
  return { packageId: "DI-008", mode: "ADVANCED_ARITHMETIC_DOMAINS_V1", seed: input.seed, examProfile, stimulus, derivedValues: state.derived, questions };
}

export const DI008_ADVANCED_DOMAINS = Object.freeze(DOMAINS.map((d) => d.id));
export const DI008_ADVANCED_TASKS = Object.freeze([...EASY, ...MEDIUM, ...HARD]);
