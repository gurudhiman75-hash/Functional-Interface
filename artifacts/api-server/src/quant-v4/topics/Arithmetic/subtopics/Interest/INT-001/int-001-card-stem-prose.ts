/**
 * Some frozen Interest stems state their givens as a data card ("Principal: ₹1,250; Annual rate: 8%;
 * Time: 2 years.") or a ledger line, often under a lead that points at a table the learner never
 * sees ("Complete the compound-interest record."). Exam papers state the same givens as one plain
 * question. This turns those cards into that question, in English, Hindi and Punjabi.
 *
 * Presentation only: every amount, rate and period is copied from the card as written, and the
 * numbers keep the order they had (money before money, rate before rate), because the native
 * steps read the stem's numbers in order. A stem that does not match its pattern is returned
 * unchanged.
 */
export type CardStemLanguage = "en" | "hi" | "pa";

const MONEY = /₹\s?\d[\d,]*(?:\.\d+)?/gu;
const RATE = /\$[^$]*?\\%\$|\\\([^)]*?\\%\\\)|\d+(?:\.\d+)?\s?%/gu;
const CARD = /(?:^|[.।?]\s|\n)[^.।\n:;]{1,80}: [^;\n]+;|(?:^|\n)\d+: ₹|(?:^|\n)\?: ₹|ledger:|लेखा[: ]|ਲੇਖਾ[: ]|rate schedule is:/u;
const PAISE: Readonly<Record<CardStemLanguage, RegExp>> = {
  en: /\s*Give monetary answers to the nearest paise\.\s*$/u,
  hi: /\s*उत्तर निकटतम पैसे तक दें।\s*$/u,
  pa: /\s*ਉੱਤਰ ਸਭ ਤੋਂ ਨੇੜਲੇ ਪੈਸੇ ਤੱਕ ਦਿਓ।\s*$/u,
};

const HI_C = "ब्याज हर वर्ष मूलधन में जोड़ दिया जाता है।";
const PA_C = "ਵਿਆਜ ਹਰ ਸਾਲ ਮੂਲਧਨ ਵਿੱਚ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ।";

const HI_ORD = ["", "पहले", "दूसरे", "तीसरे", "चौथे", "पाँचवें", "छठे", "सातवें", "आठवें"];
const PA_ORD = ["", "ਪਹਿਲੇ", "ਦੂਜੇ", "ਤੀਜੇ", "ਚੌਥੇ", "ਪੰਜਵੇਂ", "ਛੇਵੇਂ", "ਸੱਤਵੇਂ", "ਅੱਠਵੇਂ"];

type Ctx = Readonly<{
  text: string;
  lang: CardStemLanguage;
  money: readonly string[];
  rate: readonly string[];
  /** Every "N years", "N वर्ष", "N ਸਾਲ" (and "and M months") in order, as written. */
  dur: readonly string[];
  /** The year named by an ordinal ("3rd", "तीसरे वर्ष", "ਤੀਜੇ ਸਾਲ"). */
  ord?: number;
  /** The whole numbers that open each card key ("3: ₹…", "Amount after 2 years: ₹…"). */
  keyYears: readonly number[];
  /** "year", "half-year" … as the ledger rate says ("20% per half-year"). */
  per?: string;
}>;

function durations(text: string, lang: CardStemLanguage): string[] {
  const re = lang === "en"
    ? /\d+ years?(?: and \d+ months?)?|\d+ months?/gu
    : lang === "hi"
      ? /\d+ (?:वर्षों|वर्ष)(?: और \d+ (?:महीने|महीनों))?|\d+ (?:महीने|महीनों)/gu
      : /\d+ (?:ਸਾਲਾਂ|ਸਾਲ)(?: ਅਤੇ \d+ (?:ਮਹੀਨੇ|ਮਹੀਨਿਆਂ))?|\d+ (?:ਮਹੀਨੇ|ਮਹੀਨਿਆਂ)/gu;
  return [...text.matchAll(re)].map((m) => m[0]);
}

/** A card that writes "Years: 2" instead of "2 years". */
function bareYears(text: string, lang: CardStemLanguage): string[] {
  const n = numberField(text, lang === "en" ? /^(?:Years|Term)$/u : lang === "hi" ? /^(?:वर्ष|समय)$/u : /^(?:ਸਾਲ|ਸਮਾਂ)$/u);
  if (n === undefined) return [];
  return [lang === "en" ? enYears(n) : lang === "hi" ? `${n} वर्ष` : `${n} ਸਾਲ`];
}

function ordinal(text: string, lang: CardStemLanguage): number | undefined {
  if (lang === "en") {
    const m = /\b(\d+)(?:st|nd|rd|th)\b/u.exec(text);
    return m ? Number(m[1]) : undefined;
  }
  const words = lang === "hi" ? HI_ORD : PA_ORD;
  for (let i = words.length - 1; i > 0; i -= 1) if (text.includes(`${words[i]} ${lang === "hi" ? "वर्ष" : "ਸਾਲ"}`)) return i;
  return undefined;
}

function period(text: string, lang: CardStemLanguage): string | undefined {
  const m = lang === "en"
    ? /per (year|half-year|quarter|month)\b/u.exec(text)
    : lang === "hi"
      ? /प्रति (वर्ष|छमाही|तिमाही|माह)/u.exec(text)
      : /ਪ੍ਰਤੀ (ਸਾਲ|ਛਿਮਾਹੀ|ਤਿਮਾਹੀ|ਮਹੀਨਾ)/u.exec(text);
  return m?.[1];
}

function context(text: string, lang: CardStemLanguage): Ctx {
  const keyYears = [...text.matchAll(/(?:^|; |\n|[.।] )([^:;\n]*?)(\d+)([^:;\n\d]*): (?:₹|to be)/gu)].map((m) => Number(m[2]));
  return {
    text,
    lang,
    money: [...text.matchAll(MONEY)].map((m) => m[0]),
    rate: [...text.matchAll(RATE)].map((m) => m[0].replace(/\s(?=%)/u, "")),
    dur: durations(text, lang).concat(bareYears(text, lang)),
    ord: ordinal(text, lang),
    keyYears,
    per: period(text, lang),
  };
}

const enOrd = (n: number): string => `${n}${n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
const enYears = (n: number): string => `${n} ${n === 1 ? "year" : "years"}`;
const enAdverb = (word: string): string => ({ annual: "annually", annually: "annually", yearly: "annually" }[word.trim().toLowerCase()] ?? word.trim().toLowerCase());
/** "twice a year" → "half-yearly": the frequency the card spells out, as an exam paper names it. */
function enFrequency(word: string): string {
  const w = word.trim().toLowerCase();
  if (/twice a year|half-year/u.test(w)) return "half-yearly";
  if (/four times a year|quarter/u.test(w)) return "quarterly";
  if (/every month|twelve times|month/u.test(w)) return "monthly";
  if (/once a year|annual|year/u.test(w)) return "annually";
  return w;
}

/** The value of the card key that matches, as written. */
function field(text: string, key: RegExp): string | undefined {
  for (const m of text.matchAll(/(?:^|; |\n|[.।?] )([^:;\n.।?]{1,80}): ([^;\n]+?)(?=; |[.।](?:\s|$)|\n|$)/gu)) {
    if (key.test(m[1]!.trim())) return m[2]!.trim();
  }
  return undefined;
}

type Build = (c: Ctx) => string | undefined;
type Builders = Partial<Record<CardStemLanguage, Build>>;

const need = (...xs: readonly (string | number | undefined)[]): boolean => xs.every((x) => x !== undefined && x !== "");

/** Simple- or compound-interest card with principal, annual rate and time. */
function prt(make: (p: string, r: string, t: string, c: Ctx) => string): Build {
  return (c) => (need(c.money[0], c.rate[0], c.dur[0]) ? make(c.money[0]!, c.rate[0]!, c.dur[0]!, c) : undefined);
}

const BY_QL: Readonly<Record<string, Builders>> = {
  "INT-QL-023": {
    en: (c) => {
      const m = /^(.*?)The rate schedule is: Period 1 — (\S+) for ([^;]+); Period 2 — (\S+) for ([^.;]+)\.\s*(.*)$/su.exec(c.text);
      if (!m) return undefined;
      return `${m[1]}It earns ${m[2]} simple interest per annum for ${m[3]} and ${m[4]} per annum for the next ${m[5]}. ${m[6]}`.trim();
    },
  },
  "INT-QL-053": {
    en: prt((p, r, t) => `Find the amount on ${p} at ${r} per annum for ${t}, compounded annually.`),
    hi: prt((p, r, t) => `${p} को ${r} वार्षिक दर से ${t} के लिए निवेश किया जाता है। ${HI_C} अवधि पूरी होने पर कुल राशि कितनी होगी?`),
    pa: prt((p, r, t) => `${p} ਨੂੰ ${r} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${t} ਲਈ ਨਿਵੇਸ਼ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ${PA_C} ਮਿਆਦ ਪੂਰੀ ਹੋਣ 'ਤੇ ਕੁੱਲ ਰਕਮ ਕਿੰਨੀ ਹੋਵੇਗੀ?`),
  },
  "INT-QL-054": {
    en: prt((p, r, t) => `Find the compound interest on ${p} at ${r} per annum for ${t}, compounded annually.`),
    hi: prt((p, r, t) => `${p} पर ${r} वार्षिक दर से ${t} के लिए कुल चक्रवृद्धि ब्याज कितना होगा? ${HI_C}`),
    pa: prt((p, r, t) => `${p} ਉੱਤੇ ${r} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${t} ਲਈ ਕੁੱਲ ਮਿਸ਼ਰਤ ਵਿਆਜ ਕਿੰਨਾ ਹੋਵੇਗਾ? ${PA_C}`),
  },
  "INT-QL-055": {
    en: prt((a, r, t) => `A sum amounts to ${a} in ${t} at ${r} per annum, compounded annually. Find the original sum.`),
    hi: prt((a, r, t) => `एक राशि ${r} वार्षिक दर से ${t} में बढ़कर ${a} हो जाती है। ${HI_C} शुरुआती मूल राशि कितनी थी?`),
    pa: prt((a, r, t) => `ਇੱਕ ਰਕਮ ${r} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${t} ਵਿੱਚ ਵੱਧ ਕੇ ${a} ਹੋ ਜਾਂਦੀ ਹੈ। ${PA_C} ਸ਼ੁਰੂਆਤੀ ਮੂਲ ਰਕਮ ਕਿੰਨੀ ਸੀ?`),
  },
  "INT-QL-056": {
    en: prt((ci, r, t) => `The compound interest on a sum for ${t} at ${r} per annum, compounded annually, is ${ci}. Find the sum.`),
    hi: prt((ci, r, t) => `एक मूलधन पर ${r} वार्षिक दर से ${t} का चक्रवृद्धि ब्याज ${ci} है। ${HI_C} शुरुआती मूलधन कितना था?`),
    pa: prt((ci, r, t) => `ਇੱਕ ਮੂਲਧਨ ਉੱਤੇ ${r} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${t} ਦਾ ਮਿਸ਼ਰਤ ਵਿਆਜ ${ci} ਹੈ। ${PA_C} ਸ਼ੁਰੂਆਤੀ ਮੂਲਧਨ ਕਿੰਨਾ ਸੀ?`),
  },
  "INT-QL-057": {
    en: (c) => (need(c.money[1], c.dur[0]) ? `${c.money[0]} amounts to ${c.money[1]} in ${c.dur[0]} at annual compound interest. Find the rate per annum.` : undefined),
    hi: (c) => (need(c.money[1], c.dur[0]) ? `${c.money[0]} की राशि ${c.dur[0]} में बढ़कर ${c.money[1]} हो जाती है। ${HI_C} वार्षिक ब्याज दर कितनी थी?` : undefined),
    pa: (c) => (need(c.money[1], c.dur[0]) ? `${c.money[0]} ਦੀ ਰਕਮ ${c.dur[0]} ਵਿੱਚ ਵੱਧ ਕੇ ${c.money[1]} ਹੋ ਜਾਂਦੀ ਹੈ। ${PA_C} ਸਾਲਾਨਾ ਵਿਆਜ ਦਰ ਕਿੰਨੀ ਸੀ?` : undefined),
  },
  "INT-QL-058": {
    en: (c) => (need(c.money[1], c.rate[0]) ? `${c.money[0]} grows to ${c.money[1]} at ${c.rate[0]} per annum, compounded annually. Find the time.` : undefined),
    hi: (c) => (need(c.money[1], c.rate[0]) ? `${c.money[0]} की राशि ${c.rate[0]} वार्षिक दर पर बढ़कर ${c.money[1]} हो जाती है। ${HI_C} निवेश की अवधि कितनी थी?` : undefined),
    pa: (c) => (need(c.money[1], c.rate[0]) ? `${c.money[0]} ਦੀ ਰਕਮ ${c.rate[0]} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਵੱਧ ਕੇ ${c.money[1]} ਹੋ ਜਾਂਦੀ ਹੈ। ${PA_C} ਨਿਵੇਸ਼ ਦੀ ਮਿਆਦ ਕਿੰਨੀ ਸੀ?` : undefined),
  },
  "INT-QL-059": {
    en: (c) => (need(c.money[0], c.rate[0], c.ord) ? `${c.money[0]} is invested at ${c.rate[0]} per annum, compounded annually. Find the interest earned during the ${enOrd(c.ord!)} year.` : undefined),
    hi: (c) => (need(c.money[0], c.rate[0], HI_ORD[c.ord ?? 0]) ? `${c.money[0]} को ${c.rate[0]} वार्षिक दर से निवेश किया गया है। ${HI_C} ${HI_ORD[c.ord!]} वर्ष में प्राप्त ब्याज कितना होगा?` : undefined),
    pa: (c) => (need(c.money[0], c.rate[0], PA_ORD[c.ord ?? 0]) ? `${c.money[0]} ਨੂੰ ${c.rate[0]} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਨਿਵੇਸ਼ ਕੀਤਾ ਗਿਆ ਹੈ। ${PA_C} ${PA_ORD[c.ord!]} ਸਾਲ ਵਿੱਚ ਮਿਲਣ ਵਾਲਾ ਵਿਆਜ ਕਿੰਨਾ ਹੋਵੇਗਾ?` : undefined),
  },
  "INT-QL-060": {
    en: (c) => (need(c.money[0], c.rate[0], c.ord) ? `At ${c.rate[0]} per annum, compounded annually, the interest earned in the ${enOrd(c.ord!)} year is ${c.money[0]}. Find the principal.` : undefined),
    hi: (c) => (need(c.money[0], c.rate[0], HI_ORD[c.ord ?? 0]) ? `${c.rate[0]} वार्षिक दर पर ${HI_ORD[c.ord!]} वर्ष का ब्याज ${c.money[0]} है। ${HI_C} शुरुआती मूलधन कितना था?` : undefined),
    pa: (c) => (need(c.money[0], c.rate[0], PA_ORD[c.ord ?? 0]) ? `${c.rate[0]} ਸਾਲਾਨਾ ਦਰ ਉੱਤੇ ${PA_ORD[c.ord!]} ਸਾਲ ਦਾ ਵਿਆਜ ${c.money[0]} ਹੈ। ${PA_C} ਸ਼ੁਰੂਆਤੀ ਮੂਲਧਨ ਕਿੰਨਾ ਸੀ?` : undefined),
  },
  "INT-QL-061": {
    en: (c) => (need(c.money[1], c.ord) ? `Under annual compounding, the interest earned in the ${enOrd(c.ord!)} year on ${c.money[0]} is ${c.money[1]}. Find the annual rate.` : undefined),
    hi: (c) => (need(c.money[1], HI_ORD[c.ord ?? 0]) ? `${c.money[0]} पर ${HI_ORD[c.ord!]} वर्ष का ब्याज ${c.money[1]} है। ${HI_C} वार्षिक ब्याज दर कितनी थी?` : undefined),
    pa: (c) => (need(c.money[1], PA_ORD[c.ord ?? 0]) ? `${c.money[0]} ਉੱਤੇ ${PA_ORD[c.ord!]} ਸਾਲ ਦਾ ਵਿਆਜ ${c.money[1]} ਹੈ। ${PA_C} ਸਾਲਾਨਾ ਵਿਆਜ ਦਰ ਕਿੰਨੀ ਸੀ?` : undefined),
  },
  "INT-QL-062": {
    en: (c) => {
      if (!need(c.money[0], c.rate[0])) return undefined;
      const year = c.keyYears[0] ?? numberField(c.text, /^Year$/u);
      const balance = year === undefined ? `The year-end balance of an account is ${c.money[0]}.` : `A balance is ${c.money[0]} at the end of year ${year}.`;
      return `${balance} At ${c.rate[0]} per annum, compounded annually, find the balance one year earlier.`;
    },
    hi: (c) => {
      const year = numberField(c.text, /^वर्ष$/u);
      return need(c.money[0], c.rate[0], year) ? `${year} वर्ष के अंत में शेष राशि ${c.money[0]} है। वार्षिक दर ${c.rate[0]} है और ब्याज हर वर्ष मूलधन में जोड़ दिया जाता है। इससे एक वर्ष पहले की शेष राशि कितनी थी?` : undefined;
    },
    pa: (c) => {
      const year = numberField(c.text, /^ਸਾਲ$/u);
      return need(c.money[0], c.rate[0], year) ? `${year} ਸਾਲ ਦੇ ਅੰਤ ਵਿੱਚ ਬਕਾਇਆ ਰਕਮ ${c.money[0]} ਹੈ। ਸਾਲਾਨਾ ਦਰ ${c.rate[0]} ਹੈ ਅਤੇ ਵਿਆਜ ਹਰ ਸਾਲ ਮੂਲਧਨ ਵਿੱਚ ਜੋੜਿਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਤੋਂ ਇੱਕ ਸਾਲ ਪਹਿਲਾਂ ਦੀ ਬਕਾਇਆ ਰਕਮ ਕਿੰਨੀ ਸੀ?` : undefined;
    },
  },
  "INT-QL-063": {
    en: (c) => {
      if (c.money.length === 3) {
        const year = numberField(c.text, /^Year$/u);
        const during = year === undefined ? "During one year" : `During year ${year}`;
        return `${during}, a balance of ${c.money[0]} earns ${c.money[1]} interest and closes at ${c.money[2]}. Find the annual compound rate.`;
      }
      if (c.money.length !== 2) return undefined;
      const year = c.keyYears[0];
      if (year !== undefined) {
        return `Under annual compounding, a balance is ${c.money[0]} at the end of year ${year} and ${c.money[1]} at the end of year ${year + 1}. Find the annual rate.`;
      }
      return `A balance grows from ${c.money[0]} to ${c.money[1]} in one year under annual compounding. Find the annual rate.`;
    },
    hi: (c) => (c.money.length === 2 ? `एक वर्ष में शेष राशि ${c.money[0]} से बढ़कर ${c.money[1]} हो जाती है। ${HI_C} वार्षिक ब्याज दर कितनी थी?` : undefined),
    pa: (c) => (c.money.length === 2 ? `ਇੱਕ ਸਾਲ ਵਿੱਚ ਬਕਾਇਆ ਰਕਮ ${c.money[0]} ਤੋਂ ਵੱਧ ਕੇ ${c.money[1]} ਹੋ ਜਾਂਦੀ ਹੈ। ${PA_C} ਸਾਲਾਨਾ ਵਿਆਜ ਦਰ ਕਿੰਨੀ ਸੀ?` : undefined),
  },
  "INT-QL-064": {
    en: (c) => {
      const n = c.keyYears[0];
      return c.money.length === 2 && n !== undefined
        ? `Under annual compounding, a sum amounts to ${c.money[0]} after ${enYears(n)} and ${c.money[1]} after ${enYears(n + 1)}. Find the original sum.`
        : undefined;
    },
    hi: (c) => {
      const n = c.keyYears[0];
      return c.money.length === 2 && n !== undefined ? `एक राशि ${n} वर्ष बाद ${c.money[0]} तथा ${n + 1} वर्ष बाद ${c.money[1]} हो जाती है। ${HI_C} शुरुआती मूल राशि कितनी थी?` : undefined;
    },
    pa: (c) => {
      const n = c.keyYears[0];
      return c.money.length === 2 && n !== undefined ? `ਇੱਕ ਰਕਮ ${n} ਸਾਲ ਬਾਅਦ ${c.money[0]} ਅਤੇ ${n + 1} ਸਾਲ ਬਾਅਦ ${c.money[1]} ਹੋ ਜਾਂਦੀ ਹੈ। ${PA_C} ਸ਼ੁਰੂਆਤੀ ਮੂਲ ਰਕਮ ਕਿੰਨੀ ਸੀ?` : undefined;
    },
  },
  "INT-QL-065": {
    en: (c) => {
      const m = /after (\d+) and (\d+) years/u.exec(c.text);
      return m && need(c.money[0], c.rate[0])
        ? `${c.money[0]} is invested at ${c.rate[0]} per annum, compounded annually. Find the difference between the amounts after ${m[1]} and ${m[2]} years.`
        : undefined;
    },
    hi: (c) => {
      const ys = c.dur.map((d) => Number(/\d+/u.exec(d)![0]));
      return need(c.money[0], c.rate[0], ys[0], ys[1]) ? `${c.money[0]} को ${c.rate[0]} वार्षिक दर से निवेश किया गया है। ${HI_C} ${ys[0]} वर्ष और ${ys[1]} वर्ष बाद की दोनों राशियों का अंतर कितना होगा?` : undefined;
    },
    pa: (c) => {
      const ys = c.dur.map((d) => Number(/\d+/u.exec(d)![0]));
      return need(c.money[0], c.rate[0], ys[0], ys[1]) ? `${c.money[0]} ਨੂੰ ${c.rate[0]} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਨਿਵੇਸ਼ ਕੀਤਾ ਗਿਆ ਹੈ। ${PA_C} ${ys[0]} ਸਾਲ ਅਤੇ ${ys[1]} ਸਾਲ ਬਾਅਦ ਦੀਆਂ ਦੋਵੇਂ ਰਕਮਾਂ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੋਵੇਗਾ?` : undefined;
    },
  },
  "INT-QL-069": {
    en: (c) => {
      const how = field(c.text, /^Compounding$/u);
      return how && need(c.money[0], c.rate[0], c.dur[0]) ? `A sum amounts to ${c.money[0]} in ${c.dur[0]} at ${c.rate[0]} per annum, compounded ${enFrequency(how)}. Find the original sum.` : undefined;
    },
  },
  "INT-QL-071": {
    en: (c) => {
      const how = field(c.text, /^Compounding$/u);
      return how && need(c.money[1], c.dur[0]) ? `${c.money[0]} amounts to ${c.money[1]} in ${c.dur[0]} when interest is compounded ${enFrequency(how)}. Find the nominal annual rate.` : undefined;
    },
  },
  "INT-QL-075": {
    en: (c) => {
      const a = field(c.text, /^First schedule$/u);
      const b = field(c.text, /^Second schedule$/u);
      return a && b && need(c.money[0], c.rate[0], c.dur[0])
        ? `${c.money[0]} is invested at ${c.rate[0]} per annum for ${c.dur[0]}. One scheme compounds the interest ${enFrequency(a)} and the other compounds it ${enFrequency(b)}. Find the difference between the two amounts.`
        : undefined;
    },
  },
  "INT-QL-076": {
    en: (c) => {
      const how = field(c.text, /^Interest added$/u);
      return how && need(c.rate[0]) ? `A nominal rate of ${c.rate[0]} per annum is compounded ${enFrequency(how)}. Find the effective annual rate, correct to two decimal places.` : undefined;
    },
  },
  "INT-QL-078": {
    en: (c) => (need(c.money[1], c.rate[0], c.dur[0])
      ? `An investment of ${c.money[0]} grows to ${c.money[1]} in ${c.dur[0]} at a nominal annual rate of ${c.rate[0]}. Which compounding schedule was used?`
      : undefined),
  },
  "INT-QL-081": {
    en: (c) => {
      const split = splitTime(c.dur[0]);
      return split && need(c.money[0], c.rate[0])
        ? `A sum amounts to ${c.money[0]} in ${c.dur[0]} at ${c.rate[0]} per annum. Interest is compounded annually for the first ${split.lead}, and simple interest is charged for the remaining ${split.months} on the amount after ${split.after}. Find the principal.`
        : undefined;
    },
  },
  "INT-QL-082": {
    en: (c) => {
      const split = splitTime(c.dur[0]);
      return split && need(c.money[1])
        ? `${c.money[0]} amounts to ${c.money[1]} in ${c.dur[0]}. Interest is compounded annually for the first ${split.lead}, and simple interest is charged for the remaining ${split.months} on the amount after ${split.after}. Find the annual rate.`
        : undefined;
    },
  },
  "INT-QL-083": {
    en: (c) => {
      const months = field(c.text, /^Final part of the time$/u);
      return months && need(c.money[1], c.rate[0])
        ? `${c.money[0]} is invested at ${c.rate[0]} per annum and amounts to ${c.money[1]}. Interest is compounded annually for some whole years, and simple interest is charged for the final ${months} on the amount at that point. Find the number of whole years.`
        : undefined;
    },
  },
  "INT-QL-084": { en: (c) => twoIntervals(c, "Find the amount after 2 years.") },
  "INT-QL-085": { en: (c) => twoIntervals(c, "Find the compound interest earned in the 2 years.") },
  "INT-QL-097": {
    en: prt((p, r, t) => `Find the difference between the compound interest and the simple interest on ${p} at ${r} per annum for ${t}, interest being compounded annually.`),
    hi: prt((p, r, t) => `${p} पर ${r} वार्षिक दर से ${t} के वार्षिक चक्रवृद्धि ब्याज और साधारण ब्याज का अंतर ज्ञात कीजिए।`),
    pa: prt((p, r, t) => `${p} ਉੱਤੇ ${r} ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${t} ਦੇ ਸਾਲਾਨਾ ਮਿਸ਼ਰਤ ਵਿਆਜ ਅਤੇ ਸਧਾਰਣ ਵਿਆਜ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।`),
  },
  "INT-QL-100": siCi("rate"),
  "INT-QL-101": siCi("principal"),
  "INT-QL-103": ciSiGap("rate"),
  "INT-QL-104": ciSiGap("principal"),
  "INT-QL-105": yearInterest("rate"),
  "INT-QL-106": yearInterest("principal"),
  "INT-QL-116": {
    en: (c) => (need(c.money[0], c.rate[0], c.per, eqCount(c))
      ? `A loan of ${c.money[0]} carries interest at ${c.rate[0]} per ${c.per}. It is to be repaid by ${eqCount(c)} equal payments, one at the end of each ${c.per}. Find each payment.`
      : undefined),
    hi: (c) => (need(c.money[0], c.rate[0], c.per, eqCount(c))
      ? `${c.money[0]} का ऋण ${c.rate[0]} प्रति ${c.per} ब्याज पर है। इसे ${eqCount(c)} बराबर किस्तों में चुकाना है, प्रत्येक किस्त हर ${c.per} के अंत में दी जाएगी। प्रत्येक किस्त ज्ञात कीजिए।`
      : undefined),
    pa: (c) => (need(c.money[0], c.rate[0], c.per, eqCount(c))
      ? `${c.money[0]} ਦਾ ਕਰਜ਼ਾ ${c.rate[0]} ਪ੍ਰਤੀ ${c.per} ਵਿਆਜ ਤੇ ਹੈ। ਇਸ ਨੂੰ ${eqCount(c)} ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਵਿੱਚ ਚੁਕਾਉਣਾ ਹੈ ਅਤੇ ਹਰ ਕਿਸ਼ਤ ਹਰ ${c.per} ਦੇ ਅੰਤ ਵਿੱਚ ਦਿੱਤੀ ਜਾਵੇਗੀ। ਹਰ ਕਿਸ਼ਤ ਪਤਾ ਕਰੋ।`
      : undefined),
  },
  "INT-QL-117": {
    en: (c) => {
      const n = afterWord(c.text, /number of instalments (\d+)/u);
      return need(c.money[0], c.rate[0], c.per, n)
        ? `A debt is cleared by ${n} equal instalments of ${c.money[0]}, one at the end of each ${c.per}. The rate is ${c.rate[0]} per ${c.per}. Find the original debt.`
        : undefined;
    },
    hi: (c) => {
      const n = afterWord(c.text, /किस्तों की संख्या (\d+)/u);
      return need(c.money[0], c.rate[0], c.per, n)
        ? `एक बकाया राशि ${c.money[0]} की ${n} बराबर किस्तों से चुकती है, प्रत्येक किस्त हर ${c.per} के अंत में दी जाती है। दर ${c.rate[0]} प्रति ${c.per} है। शुरुआती बकाया ज्ञात कीजिए।`
        : undefined;
    },
    pa: (c) => {
      const n = afterWord(c.text, /ਕਿਸ਼ਤਾਂ ਦੀ ਗਿਣਤੀ (\d+)/u);
      return need(c.money[0], c.rate[0], c.per, n)
        ? `ਇੱਕ ਬਕਾਇਆ ਰਕਮ ${c.money[0]} ਦੀਆਂ ${n} ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਨਾਲ ਚੁਕਦੀ ਹੈ ਅਤੇ ਹਰ ਕਿਸ਼ਤ ਹਰ ${c.per} ਦੇ ਅੰਤ ਵਿੱਚ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਦਰ ${c.rate[0]} ਪ੍ਰਤੀ ${c.per} ਹੈ। ਸ਼ੁਰੂਆਤੀ ਬਕਾਇਆ ਪਤਾ ਕਰੋ।`
        : undefined;
    },
  },
  "INT-QL-118": {
    en: (c) => {
      const k = afterWord(c.text, /after payment (\d+)/u);
      return need(c.money[1], c.rate[0], c.per, k)
        ? `A loan of ${c.money[0]} is being repaid by equal instalments of ${c.money[1]}, one at the end of each ${c.per}. The rate is ${c.rate[0]} per ${c.per}. How much is still due immediately after instalment ${k}?`
        : undefined;
    },
    hi: (c) => {
      const k = afterWord(c.text, /भुगतान (\d+) के तुरंत बाद/u);
      return need(c.money[1], c.rate[0], c.per, k)
        ? `${c.money[0]} का ऋण ${c.money[1]} की बराबर किस्तों से चुकाया जा रहा है, प्रत्येक किस्त हर ${c.per} के अंत में दी जाती है। दर ${c.rate[0]} प्रति ${c.per} है। किस्त ${k} के तुरंत बाद कितनी राशि बाकी है?`
        : undefined;
    },
    pa: (c) => {
      const k = afterWord(c.text, /ਅਦਾਇਗੀ (\d+) ਦੇ ਤੁਰੰਤ ਬਾਅਦ/u);
      return need(c.money[1], c.rate[0], c.per, k)
        ? `${c.money[0]} ਦਾ ਕਰਜ਼ਾ ${c.money[1]} ਦੀਆਂ ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਨਾਲ ਚੁਕਾਇਆ ਜਾ ਰਿਹਾ ਹੈ ਅਤੇ ਹਰ ਕਿਸ਼ਤ ਹਰ ${c.per} ਦੇ ਅੰਤ ਵਿੱਚ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਦਰ ${c.rate[0]} ਪ੍ਰਤੀ ${c.per} ਹੈ। ਕਿਸ਼ਤ ${k} ਦੇ ਤੁਰੰਤ ਬਾਅਦ ਕਿੰਨੀ ਰਕਮ ਬਾਕੀ ਹੈ?`
        : undefined;
    },
  },
  "INT-QL-119": {
    en: (c) => {
      if (!need(c.money[1], c.rate[0], c.per)) return undefined;
      const n = afterWord(c.text, /first (\d+) payments/u);
      const known = n === undefined ? `The first payment is ${c.money[1]}` : `The first ${n} payments are ${c.money[1]} each`;
      return `A loan of ${c.money[0]} at ${c.rate[0]} per ${c.per} is repaid by payments made at the end of each ${c.per}. ${known}, and one last payment clears the loan. Find the last payment.`;
    },
    hi: (c) => {
      if (!need(c.money[1], c.rate[0], c.per)) return undefined;
      const n = afterWord(c.text, /पहले (\d+) भुगतान/u);
      const known = n === undefined ? `पहला भुगतान ${c.money[1]} का है` : `पहले ${n} भुगतान ${c.money[1]} के हैं`;
      return `${c.money[0]} का ऋण ${c.rate[0]} प्रति ${c.per} पर है और हर ${c.per} के अंत में भुगतान किया जाता है। ${known} और एक अंतिम भुगतान से ऋण पूरा चुक जाता है। अंतिम भुगतान ज्ञात कीजिए।`;
    },
    pa: (c) => {
      if (!need(c.money[1], c.rate[0], c.per)) return undefined;
      const n = afterWord(c.text, /ਪਹਿਲੀਆਂ (\d+) ਅਦਾਇਗੀਆਂ/u);
      const known = n === undefined ? `ਪਹਿਲੀ ਅਦਾਇਗੀ ${c.money[1]} ਦੀ ਹੈ` : `ਪਹਿਲੀਆਂ ${n} ਅਦਾਇਗੀਆਂ ${c.money[1]} ਦੀਆਂ ਹਨ`;
      return `${c.money[0]} ਦਾ ਕਰਜ਼ਾ ${c.rate[0]} ਪ੍ਰਤੀ ${c.per} ਤੇ ਹੈ ਅਤੇ ਹਰ ${c.per} ਦੇ ਅੰਤ ਵਿੱਚ ਅਦਾਇਗੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ${known} ਅਤੇ ਇੱਕ ਆਖਰੀ ਅਦਾਇਗੀ ਨਾਲ ਕਰਜ਼ਾ ਪੂਰਾ ਚੁਕ ਜਾਂਦਾ ਹੈ। ਆਖਰੀ ਅਦਾਇਗੀ ਪਤਾ ਕਰੋ।`;
    },
  },
  "INT-QL-120": {
    hi: (c) => (need(c.money[0], c.rate[0], c.per, eqCount(c))
      ? `${c.money[0]} की बकाया राशि ${eqCount(c)} बराबर किस्तों से चुकती है और पहली किस्त तुरंत देनी है। ब्याज ${c.rate[0]} प्रति ${c.per} है। प्रत्येक किस्त ज्ञात कीजिए।`
      : undefined),
    pa: (c) => (need(c.money[0], c.rate[0], c.per, eqCount(c))
      ? `${c.money[0]} ਦੀ ਬਕਾਇਆ ਰਕਮ ${eqCount(c)} ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਨਾਲ ਚੁਕਦੀ ਹੈ ਅਤੇ ਪਹਿਲੀ ਕਿਸ਼ਤ ਤੁਰੰਤ ਦੇਣੀ ਹੈ। ਵਿਆਜ ${c.rate[0]} ਪ੍ਰਤੀ ${c.per} ਹੈ। ਹਰ ਕਿਸ਼ਤ ਪਤਾ ਕਰੋ।`
      : undefined),
  },
  "INT-QL-121": {
    en: (c) => {
      const n = afterWord(c.text, /count (\d+)/u);
      return need(c.money[1], n) ? `A loan of ${c.money[0]} is repaid by ${n} equal payments of ${c.money[1]}, one at the end of each period. Find the interest rate per period.` : undefined;
    },
    hi: (c) => {
      const n = afterWord(c.text, /संख्या (\d+)/u);
      return need(c.money[1], n) ? `${c.money[0]} का ऋण ${c.money[1]} की ${n} बराबर किस्तों से चुकता है, प्रत्येक किस्त हर अवधि के अंत में दी जाती है। प्रति अवधि ब्याज दर ज्ञात कीजिए।` : undefined;
    },
    pa: (c) => {
      const n = afterWord(c.text, /ਗਿਣਤੀ (\d+)/u);
      return need(c.money[1], n) ? `${c.money[0]} ਦਾ ਕਰਜ਼ਾ ${c.money[1]} ਦੀਆਂ ${n} ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਨਾਲ ਚੁਕਦਾ ਹੈ ਅਤੇ ਹਰ ਕਿਸ਼ਤ ਹਰ ਮਿਆਦ ਦੇ ਅੰਤ ਵਿੱਚ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਪ੍ਰਤੀ ਮਿਆਦ ਵਿਆਜ ਦਰ ਪਤਾ ਕਰੋ।` : undefined;
    },
  },
  "INT-QL-122": {
    en: (c) => {
      const n = afterWord(c.text, /(\d+) deposits in all/u);
      return need(c.money[1], c.rate[0], c.per, n)
        ? `A fund starts empty and earns ${c.rate[0]} per ${c.per}. A deposit of ${c.money[1]} is made at the end of each ${c.per}, ${n} deposits in all. Find the value of the fund just after the last deposit.`
        : undefined;
    },
    hi: (c) => {
      const n = afterWord(c.text, /कुल (\d+) जमा/u);
      return need(c.money[1], c.rate[0], c.per, n)
        ? `एक खाली कोष पर ${c.rate[0]} प्रति ${c.per} ब्याज मिलता है। हर ${c.per} के अंत में ${c.money[1]} जमा किए जाते हैं, कुल ${n} जमा। अंतिम जमा के तुरंत बाद कोष में कितनी राशि होगी?`
        : undefined;
    },
    pa: (c) => {
      const n = afterWord(c.text, /ਕੁੱਲ (\d+) ਜਮ੍ਹਾਂ/u);
      return need(c.money[1], c.rate[0], c.per, n)
        ? `ਇੱਕ ਖਾਲੀ ਫੰਡ ਉੱਤੇ ${c.rate[0]} ਪ੍ਰਤੀ ${c.per} ਵਿਆਜ ਮਿਲਦਾ ਹੈ। ਹਰ ${c.per} ਦੇ ਅੰਤ ਵਿੱਚ ${c.money[1]} ਜਮ੍ਹਾਂ ਕੀਤੇ ਜਾਂਦੇ ਹਨ, ਕੁੱਲ ${n} ਜਮ੍ਹਾਂ। ਆਖਰੀ ਜਮ੍ਹਾਂ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਫੰਡ ਵਿੱਚ ਕਿੰਨੀ ਰਕਮ ਹੋਵੇਗੀ?`
        : undefined;
    },
  },
  "INT-QL-123": {
    en: (c) => {
      const n = afterWord(c.text, /(\d+) scheduled payments/u);
      const k = afterWord(c.text, /payment (\d+) omitted/u);
      return need(c.money[0], c.rate[0], c.per, n, k)
        ? `A loan is to be repaid by ${n} equal payments of ${c.money[0]}, one at the end of each ${c.per}, at ${c.rate[0]} per ${c.per}. Payment ${k} is missed, and every later payment is made on time. How much extra must be added to the last payment to clear the loan?`
        : undefined;
    },
    hi: (c) => {
      const n = afterWord(c.text, /के (\d+) तय भुगतान/u);
      const k = afterWord(c.text, /भुगतान (\d+) छूटा/u);
      return need(c.money[0], c.rate[0], c.per, n, k)
        ? `एक ऋण ${c.money[0]} के ${n} बराबर भुगतानों से हर ${c.per} के अंत में चुकाया जाना है और दर ${c.rate[0]} प्रति ${c.per} है। भुगतान ${k} छूट जाता है और बाद के सभी भुगतान समय पर किए जाते हैं। ऋण पूरा चुकाने के लिए अंतिम भुगतान में कितनी अतिरिक्त राशि जोड़नी होगी?`
        : undefined;
    },
    pa: (c) => {
      const n = afterWord(c.text, /ਦੀਆਂ (\d+) ਨਿਯਤ ਅਦਾਇਗੀਆਂ/u);
      const k = afterWord(c.text, /ਅਦਾਇਗੀ (\d+) ਛੁੱਟੀ/u);
      return need(c.money[0], c.rate[0], c.per, n, k)
        ? `ਇੱਕ ਕਰਜ਼ਾ ${c.money[0]} ਦੀਆਂ ${n} ਬਰਾਬਰ ਅਦਾਇਗੀਆਂ ਨਾਲ ਹਰ ${c.per} ਦੇ ਅੰਤ ਵਿੱਚ ਚੁਕਾਇਆ ਜਾਣਾ ਹੈ ਅਤੇ ਦਰ ${c.rate[0]} ਪ੍ਰਤੀ ${c.per} ਹੈ। ਅਦਾਇਗੀ ${k} ਛੁੱਟ ਜਾਂਦੀ ਹੈ ਅਤੇ ਬਾਅਦ ਦੀਆਂ ਸਾਰੀਆਂ ਅਦਾਇਗੀਆਂ ਸਮੇਂ ਤੇ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਕਰਜ਼ਾ ਪੂਰਾ ਚੁਕਾਉਣ ਲਈ ਆਖਰੀ ਅਦਾਇਗੀ ਵਿੱਚ ਕਿੰਨੀ ਵਾਧੂ ਰਕਮ ਜੋੜਨੀ ਪਵੇਗੀ?`
        : undefined;
    },
  },
  "INT-QL-124": {
    en: (c) => {
      const n = afterWord(c.text, /(\d+) end-of-(?:year|half-year|quarter) payments/u);
      return need(c.money[0], c.rate[0], c.rate[1], c.per, n)
        ? `A loan of ${c.money[0]} is to be repaid by ${n} equal payments, one at the end of each ${c.per}. Find the difference between the payment needed at ${c.rate[0]} per ${c.per} and the payment needed at ${c.rate[1]} per ${c.per}.`
        : undefined;
    },
    hi: (c) => {
      const n = afterWord(c.text, /(\d+) अवधि-अंत भुगतान/u);
      return need(c.money[0], c.rate[0], c.rate[1], c.per, n)
        ? `${c.money[0]} का ऋण ${n} बराबर किस्तों में हर ${c.per} के अंत में चुकाना है। ${c.rate[0]} प्रति ${c.per} और ${c.rate[1]} प्रति ${c.per} की दरों पर बनने वाली किस्तों का अंतर ज्ञात कीजिए।`
        : undefined;
    },
    pa: (c) => {
      const n = afterWord(c.text, /(\d+) ਮਿਆਦ-ਅੰਤ ਅਦਾਇਗੀਆਂ/u);
      return need(c.money[0], c.rate[0], c.rate[1], c.per, n)
        ? `${c.money[0]} ਦਾ ਕਰਜ਼ਾ ${n} ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਵਿੱਚ ਹਰ ${c.per} ਦੇ ਅੰਤ ਵਿੱਚ ਚੁਕਾਉਣਾ ਹੈ। ${c.rate[0]} ਪ੍ਰਤੀ ${c.per} ਅਤੇ ${c.rate[1]} ਪ੍ਰਤੀ ${c.per} ਦੀਆਂ ਦਰਾਂ ਉੱਤੇ ਬਣਨ ਵਾਲੀਆਂ ਕਿਸ਼ਤਾਂ ਦਾ ਅੰਤਰ ਪਤਾ ਕਰੋ।`
        : undefined;
    },
  },
};

function numberField(text: string, key: RegExp): number | undefined {
  const v = field(text, key);
  return v !== undefined && /^\d+$/u.test(v) ? Number(v) : undefined;
}

function afterWord(text: string, re: RegExp): string | undefined {
  return re.exec(text)?.[1];
}

function eqCount(c: Ctx): string | undefined {
  return afterWord(c.text, /(\d+) (?:equal|बराबर|ਬਰਾਬਰ)/u);
}

/** "3 years and 6 months" → the whole-year part and the leftover months, for a mixed CI-then-SI stem. */
function splitTime(t: string | undefined): { lead: string; after: string; months: string } | undefined {
  const m = t === undefined ? null : /^(\d+) years? and (\d+ months?)$/u.exec(t);
  if (!m) return undefined;
  const y = Number(m[1]);
  return { lead: y === 1 ? "year" : `${y} years`, after: enYears(y), months: m[2]! };
}

function twoIntervals(c: Ctx, question: string): string | undefined {
  const first = field(c.text, /^First interval$/u);
  const second = field(c.text, /^Second interval$/u);
  const a = first && /^1 year, (\S+)$/u.exec(first);
  const b = second && /^1 year, (\S+)$/u.exec(second);
  if (!a || !b || !need(c.money[0], c.rate[0])) return undefined;
  return `${c.money[0]} is invested at ${c.rate[0]} per annum. Interest is compounded ${enAdverb(a[1]!)} in the first year and ${enAdverb(b[1]!)} in the second year. ${question}`;
}

function siCi(find: "rate" | "principal"): Builders {
  const years = (c: Ctx) => c.keyYears[0];
  return {
    en: (c) => (c.money.length === 2 && years(c) !== undefined
      ? `For the same sum and the same annual rate over ${enYears(years(c)!)}, the simple interest is ${c.money[0]} and the compound interest is ${c.money[1]}. Find the ${find === "rate" ? "annual rate" : "principal"}.`
      : undefined),
    hi: (c) => (c.money.length === 2 && years(c) !== undefined
      ? `एक ही राशि पर एक ही वार्षिक दर से ${years(c)} वर्षों का साधारण ब्याज ${c.money[0]} और चक्रवृद्धि ब्याज ${c.money[1]} है। ${find === "rate" ? "वार्षिक ब्याज दर" : "मूलधन"} ज्ञात कीजिए।`
      : undefined),
    pa: (c) => (c.money.length === 2 && years(c) !== undefined
      ? `ਇੱਕੋ ਰਕਮ ਉੱਤੇ ਇੱਕੋ ਸਾਲਾਨਾ ਦਰ ਨਾਲ ${years(c)} ਸਾਲਾਂ ਦਾ ਸਧਾਰਣ ਵਿਆਜ ${c.money[0]} ਅਤੇ ਮਿਸ਼ਰਤ ਵਿਆਜ ${c.money[1]} ਹੈ। ${find === "rate" ? "ਸਾਲਾਨਾ ਵਿਆਜ ਦਰ" : "ਮੂਲਧਨ"} ਪਤਾ ਕਰੋ।`
      : undefined),
  };
}

function ciSiGap(find: "rate" | "principal"): Builders {
  return {
    en: (c) => {
      const n = c.keyYears[0];
      return c.money.length === 2 && n !== undefined
        ? `For the same principal and annual rate, the compound interest exceeds the simple interest by ${c.money[0]} in ${enYears(n)} and by ${c.money[1]} in ${enYears(n + 1)}. Find the ${find === "rate" ? "annual rate" : "principal"}.`
        : undefined;
    },
    hi: (c) => {
      const n = c.keyYears[0];
      return c.money.length === 2 && n !== undefined
        ? `एक ही मूलधन और वार्षिक दर पर ${n} वर्षों के लिए चक्रवृद्धि ब्याज, साधारण ब्याज से ${c.money[0]} अधिक है और ${n + 1} वर्षों के लिए यह अंतर ${c.money[1]} है। ${find === "rate" ? "वार्षिक ब्याज दर" : "मूलधन"} ज्ञात कीजिए।`
        : undefined;
    },
    pa: (c) => {
      const n = c.keyYears[0];
      return c.money.length === 2 && n !== undefined
        ? `ਇੱਕੋ ਮੂਲਧਨ ਅਤੇ ਸਾਲਾਨਾ ਦਰ ਉੱਤੇ ${n} ਸਾਲਾਂ ਲਈ ਮਿਸ਼ਰਤ ਵਿਆਜ, ਸਧਾਰਣ ਵਿਆਜ ਨਾਲੋਂ ${c.money[0]} ਵੱਧ ਹੈ ਅਤੇ ${n + 1} ਸਾਲਾਂ ਲਈ ਇਹ ਅੰਤਰ ${c.money[1]} ਹੈ। ${find === "rate" ? "ਸਾਲਾਨਾ ਵਿਆਜ ਦਰ" : "ਮੂਲਧਨ"} ਪਤਾ ਕਰੋ।`
        : undefined;
    },
  };
}

function yearInterest(find: "rate" | "principal"): Builders {
  return {
    en: (c) => {
      const n = c.keyYears[0];
      return c.money.length === 2 && n !== undefined
        ? `Under annual compounding at a fixed rate, the interest earned in year ${n} is ${c.money[0]} and in year ${n + 1} it is ${c.money[1]}. Find the ${find === "rate" ? "annual rate" : "original principal"}.`
        : undefined;
    },
    hi: (c) => {
      const n = c.keyYears[0];
      return c.money.length === 2 && n !== undefined
        ? `एक स्थिर दर के वार्षिक चक्रवृद्धि ब्याज में वर्ष ${n} का ब्याज ${c.money[0]} और वर्ष ${n + 1} का ब्याज ${c.money[1]} है। ${find === "rate" ? "वार्षिक चक्रवृद्धि ब्याज दर" : "मूलधन"} ज्ञात कीजिए।`
        : undefined;
    },
    pa: (c) => {
      const n = c.keyYears[0];
      return c.money.length === 2 && n !== undefined
        ? `ਇੱਕ ਸਥਿਰ ਦਰ ਦੇ ਸਾਲਾਨਾ ਮਿਸ਼ਰਤ ਵਿਆਜ ਵਿੱਚ ਸਾਲ ${n} ਦਾ ਵਿਆਜ ${c.money[0]} ਅਤੇ ਸਾਲ ${n + 1} ਦਾ ਵਿਆਜ ${c.money[1]} ਹੈ। ${find === "rate" ? "ਸਾਲਾਨਾ ਮਿਸ਼ਰਤ ਵਿਆਜ ਦੀ ਦਰ" : "ਮੂਲਧਨ"} ਪਤਾ ਕਰੋ।`
        : undefined;
    },
  };
}

/** Turns a card-style Interest stem into one plain exam question; any other stem comes back unchanged. */
export function cardStemToProse(stem: string, language: CardStemLanguage, qlId?: string): string {
  if (!qlId) return stem;
  const builders = BY_QL[qlId] ?? (qlId === "INT-QL-024" ? BY_QL["INT-QL-023"] : undefined);
  const build = builders?.[language];
  if (!build || !CARD.test(stem)) return stem;
  const paise = PAISE[language].exec(stem);
  const body = paise ? stem.slice(0, paise.index) : stem;
  const prose = build(context(body, language));
  if (!prose) return stem;
  return paise ? `${prose} ${paise[0].trim()}` : prose;
}
