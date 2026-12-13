import type { Di007V2ContextId } from "./missing-v2-types";

export type MissingLang = "en" | "hi" | "pa";
export const MISSING_LANGUAGES: readonly MissingLang[] = ["en", "hi", "pa"];

export type MissingRow = Readonly<{ table: string; name: string; at: string }>;

export type MissingWords = Readonly<{
  title: string;
  rowHeader: string;
  colA: string;
  colB: string;
  /** Plural noun phrase for the first column, in the form used before "की संख्या" / "ਦੀ ਗਿਣਤੀ". */
  aPl: string;
  bPl: string;
  /** What is left over (first column minus second column). */
  rPl: string;
  unit: string;
  /** "the five branches" (en) or the oblique "पाँचों शाखाओं" / "ਪੰਜਾਂ ਸ਼ਾਖਾਵਾਂ". */
  all: string;
  per: string;
  rows: readonly MissingRow[];
}>;

export type MissingContext = Readonly<{ id: Di007V2ContextId; words: Readonly<Record<MissingLang, MissingWords>> }>;

function rows(table: readonly string[], name: (t: string) => string, at: (t: string) => string): MissingRow[] {
  return table.map((t) => ({ table: t, name: name(t), at: at(t) }));
}

export const MISSING_CONTEXTS: readonly MissingContext[] = [
  {
    id: "BANK_BRANCH_APPLICATIONS",
    words: {
      en: {
        title: "Home-loan applications received and approved at five branches of a bank",
        rowHeader: "Branch", colA: "Applications received", colB: "Applications approved",
        aPl: "applications received", bPl: "applications approved", rPl: "applications not approved",
        unit: "applications", all: "the five branches", per: "per branch",
        rows: rows(["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"], (t) => `the ${t} branch`, (t) => `at the ${t} branch`),
      },
      hi: {
        title: "एक बैंक की पाँच शाखाओं में प्राप्त और स्वीकृत गृह-ऋण आवेदन",
        rowHeader: "शाखा", colA: "प्राप्त आवेदन", colB: "स्वीकृत आवेदन",
        aPl: "प्राप्त आवेदनों", bPl: "स्वीकृत आवेदनों", rPl: "अस्वीकृत आवेदनों",
        unit: "आवेदन", all: "पाँचों शाखाओं", per: "प्रति शाखा",
        rows: rows(["लुधियाना", "अमृतसर", "जालंधर", "पटियाला", "बठिंडा"], (t) => `${t} शाखा`, (t) => `${t} शाखा में`),
      },
      pa: {
        title: "ਇੱਕ ਬੈਂਕ ਦੀਆਂ ਪੰਜ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਪ੍ਰਾਪਤ ਅਤੇ ਮਨਜ਼ੂਰ ਹੋਈਆਂ ਘਰ-ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ",
        rowHeader: "ਸ਼ਾਖਾ", colA: "ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ", colB: "ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ",
        aPl: "ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ", bPl: "ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ", rPl: "ਨਾਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ",
        unit: "ਅਰਜ਼ੀਆਂ", all: "ਪੰਜਾਂ ਸ਼ਾਖਾਵਾਂ", per: "ਪ੍ਰਤੀ ਸ਼ਾਖਾ",
        rows: rows(["ਲੁਧਿਆਣਾ", "ਅੰਮ੍ਰਿਤਸਰ", "ਜਲੰਧਰ", "ਪਟਿਆਲਾ", "ਬਠਿੰਡਾ"], (t) => `${t} ਸ਼ਾਖਾ`, (t) => `${t} ਸ਼ਾਖਾ ਵਿੱਚ`),
      },
    },
  },
  {
    id: "INSURANCE_POLICIES",
    words: {
      en: {
        title: "Life-insurance policies sold by a company, 2019 to 2023",
        rowHeader: "Year", colA: "Policies sold", colB: "Sold online",
        aPl: "policies sold", bPl: "policies sold online", rPl: "policies sold through agents",
        unit: "policies", all: "the five years", per: "per year",
        rows: rows(["2019", "2020", "2021", "2022", "2023"], (t) => t, (t) => `in ${t}`),
      },
      hi: {
        title: "एक कंपनी द्वारा 2019 से 2023 तक बेची गई जीवन-बीमा पॉलिसियाँ",
        rowHeader: "वर्ष", colA: "बेची गई पॉलिसियाँ", colB: "ऑनलाइन बेची गईं",
        aPl: "बेची गई पॉलिसियों", bPl: "ऑनलाइन बेची गई पॉलिसियों", rPl: "एजेंटों के माध्यम से बेची गई पॉलिसियों",
        unit: "पॉलिसियाँ", all: "पाँचों वर्षों", per: "प्रति वर्ष",
        rows: rows(["2019", "2020", "2021", "2022", "2023"], (t) => `वर्ष ${t}`, (t) => `वर्ष ${t} में`),
      },
      pa: {
        title: "ਇੱਕ ਕੰਪਨੀ ਵੱਲੋਂ 2019 ਤੋਂ 2023 ਤੱਕ ਵੇਚੀਆਂ ਜੀਵਨ-ਬੀਮਾ ਪਾਲਿਸੀਆਂ",
        rowHeader: "ਸਾਲ", colA: "ਵੇਚੀਆਂ ਪਾਲਿਸੀਆਂ", colB: "ਆਨਲਾਈਨ ਵੇਚੀਆਂ",
        aPl: "ਵੇਚੀਆਂ ਗਈਆਂ ਪਾਲਿਸੀਆਂ", bPl: "ਆਨਲਾਈਨ ਵੇਚੀਆਂ ਗਈਆਂ ਪਾਲਿਸੀਆਂ", rPl: "ਏਜੰਟਾਂ ਰਾਹੀਂ ਵੇਚੀਆਂ ਗਈਆਂ ਪਾਲਿਸੀਆਂ",
        unit: "ਪਾਲਿਸੀਆਂ", all: "ਪੰਜਾਂ ਸਾਲਾਂ", per: "ਪ੍ਰਤੀ ਸਾਲ",
        rows: rows(["2019", "2020", "2021", "2022", "2023"], (t) => `ਸਾਲ ${t}`, (t) => `ਸਾਲ ${t} ਵਿੱਚ`),
      },
    },
  },
  {
    id: "FACTORY_OUTPUT",
    words: {
      en: {
        title: "Bicycles made and sent to dealers by a Ludhiana factory, January to May",
        rowHeader: "Month", colA: "Bicycles made", colB: "Sent to dealers",
        aPl: "bicycles made", bPl: "bicycles sent to dealers", rPl: "bicycles left in stock",
        unit: "bicycles", all: "the five months", per: "per month",
        rows: rows(["January", "February", "March", "April", "May"], (t) => t, (t) => `in ${t}`),
      },
      hi: {
        title: "लुधियाना की एक फ़ैक्टरी में जनवरी से मई तक बनी और डीलरों को भेजी गई साइकिलें",
        rowHeader: "महीना", colA: "बनी साइकिलें", colB: "डीलरों को भेजी गईं",
        aPl: "बनी साइकिलों", bPl: "डीलरों को भेजी गई साइकिलों", rPl: "गोदाम में बची साइकिलों",
        unit: "साइकिलें", all: "पाँचों महीनों", per: "प्रति माह",
        rows: rows(["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई"], (t) => t, (t) => `${t} में`),
      },
      pa: {
        title: "ਲੁਧਿਆਣੇ ਦੀ ਇੱਕ ਫ਼ੈਕਟਰੀ ਵਿੱਚ ਜਨਵਰੀ ਤੋਂ ਮਈ ਤੱਕ ਬਣੇ ਅਤੇ ਡੀਲਰਾਂ ਨੂੰ ਭੇਜੇ ਗਏ ਸਾਈਕਲ",
        rowHeader: "ਮਹੀਨਾ", colA: "ਬਣੇ ਸਾਈਕਲ", colB: "ਡੀਲਰਾਂ ਨੂੰ ਭੇਜੇ",
        aPl: "ਬਣੇ ਸਾਈਕਲਾਂ", bPl: "ਡੀਲਰਾਂ ਨੂੰ ਭੇਜੇ ਗਏ ਸਾਈਕਲਾਂ", rPl: "ਗੁਦਾਮ ਵਿੱਚ ਬਚੇ ਸਾਈਕਲਾਂ",
        unit: "ਸਾਈਕਲ", all: "ਪੰਜਾਂ ਮਹੀਨਿਆਂ", per: "ਪ੍ਰਤੀ ਮਹੀਨਾ",
        rows: rows(["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ"], (t) => t, (t) => `${t} ਵਿੱਚ`),
      },
    },
  },
  {
    id: "COURSE_ENROLMENT",
    words: {
      en: {
        title: "Candidates who appeared and qualified in a recruitment test at five centres",
        rowHeader: "Centre", colA: "Appeared", colB: "Qualified",
        aPl: "candidates who appeared", bPl: "candidates who qualified", rPl: "candidates who did not qualify",
        unit: "candidates", all: "the five centres", per: "per centre",
        rows: rows(["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Kharar"], (t) => `the ${t} centre`, (t) => `at the ${t} centre`),
      },
      hi: {
        title: "पाँच केंद्रों पर एक भर्ती परीक्षा में बैठे और उत्तीर्ण हुए उम्मीदवार",
        rowHeader: "केंद्र", colA: "परीक्षा में बैठे", colB: "उत्तीर्ण हुए",
        aPl: "परीक्षा में बैठे उम्मीदवारों", bPl: "उत्तीर्ण उम्मीदवारों", rPl: "अनुत्तीर्ण उम्मीदवारों",
        unit: "उम्मीदवार", all: "पाँचों केंद्रों", per: "प्रति केंद्र",
        rows: rows(["चंडीगढ़", "मोहाली", "पंचकूला", "ज़ीरकपुर", "खरड़"], (t) => `${t} केंद्र`, (t) => `${t} केंद्र पर`),
      },
      pa: {
        title: "ਪੰਜ ਕੇਂਦਰਾਂ ਉੱਤੇ ਇੱਕ ਭਰਤੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠੇ ਅਤੇ ਪਾਸ ਹੋਏ ਉਮੀਦਵਾਰ",
        rowHeader: "ਕੇਂਦਰ", colA: "ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠੇ", colB: "ਪਾਸ ਹੋਏ",
        aPl: "ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਬੈਠੇ ਉਮੀਦਵਾਰਾਂ", bPl: "ਪਾਸ ਹੋਏ ਉਮੀਦਵਾਰਾਂ", rPl: "ਫ਼ੇਲ੍ਹ ਹੋਏ ਉਮੀਦਵਾਰਾਂ",
        unit: "ਉਮੀਦਵਾਰ", all: "ਪੰਜਾਂ ਕੇਂਦਰਾਂ", per: "ਪ੍ਰਤੀ ਕੇਂਦਰ",
        rows: rows(["ਚੰਡੀਗੜ੍ਹ", "ਮੋਹਾਲੀ", "ਪੰਚਕੂਲਾ", "ਜ਼ੀਰਕਪੁਰ", "ਖਰੜ"], (t) => `${t} ਕੇਂਦਰ`, (t) => `${t} ਕੇਂਦਰ ਉੱਤੇ`),
      },
    },
  },
  {
    id: "ONLINE_ORDERS",
    words: {
      en: {
        title: "Orders received and delivered on time by an online grocery store, Monday to Friday",
        rowHeader: "Day", colA: "Orders received", colB: "Delivered on time",
        aPl: "orders received", bPl: "orders delivered on time", rPl: "orders delivered late",
        unit: "orders", all: "the five days", per: "per day",
        rows: rows(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], (t) => t, (t) => `on ${t}`),
      },
      hi: {
        title: "एक ऑनलाइन किराना स्टोर को सोमवार से शुक्रवार तक मिले और समय पर पहुँचाए गए ऑर्डर",
        rowHeader: "दिन", colA: "मिले ऑर्डर", colB: "समय पर पहुँचाए गए",
        aPl: "मिले ऑर्डरों", bPl: "समय पर पहुँचाए गए ऑर्डरों", rPl: "देर से पहुँचाए गए ऑर्डरों",
        unit: "ऑर्डर", all: "पाँचों दिनों", per: "प्रति दिन",
        rows: rows(["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार"], (t) => t, (t) => `${t} को`),
      },
      pa: {
        title: "ਇੱਕ ਆਨਲਾਈਨ ਕਰਿਆਨਾ ਸਟੋਰ ਨੂੰ ਸੋਮਵਾਰ ਤੋਂ ਸ਼ੁੱਕਰਵਾਰ ਤੱਕ ਮਿਲੇ ਅਤੇ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚਾਏ ਗਏ ਆਰਡਰ",
        rowHeader: "ਦਿਨ", colA: "ਮਿਲੇ ਆਰਡਰ", colB: "ਸਮੇਂ ਸਿਰ ਪਹੁੰਚਾਏ",
        aPl: "ਮਿਲੇ ਆਰਡਰਾਂ", bPl: "ਸਮੇਂ ਸਿਰ ਪਹੁੰਚਾਏ ਗਏ ਆਰਡਰਾਂ", rPl: "ਦੇਰ ਨਾਲ ਪਹੁੰਚਾਏ ਗਏ ਆਰਡਰਾਂ",
        unit: "ਆਰਡਰ", all: "ਪੰਜਾਂ ਦਿਨਾਂ", per: "ਪ੍ਰਤੀ ਦਿਨ",
        rows: rows(["ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ"], (t) => t, (t) => `${t} ਨੂੰ`),
      },
    },
  },
  {
    id: "BOOK_ISSUES",
    words: {
      en: {
        title: "Books issued and returned on time at a college library, July to November",
        rowHeader: "Month", colA: "Books issued", colB: "Returned on time",
        aPl: "books issued", bPl: "books returned on time", rPl: "books returned late",
        unit: "books", all: "the five months", per: "per month",
        rows: rows(["July", "August", "September", "October", "November"], (t) => t, (t) => `in ${t}`),
      },
      hi: {
        title: "एक कॉलेज पुस्तकालय से जुलाई से नवंबर तक जारी और समय पर लौटाई गई किताबें",
        rowHeader: "महीना", colA: "जारी किताबें", colB: "समय पर लौटाई गईं",
        aPl: "जारी की गई किताबों", bPl: "समय पर लौटाई गई किताबों", rPl: "देर से लौटाई गई किताबों",
        unit: "किताबें", all: "पाँचों महीनों", per: "प्रति माह",
        rows: rows(["जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर"], (t) => t, (t) => `${t} में`),
      },
      pa: {
        title: "ਇੱਕ ਕਾਲਜ ਲਾਇਬ੍ਰੇਰੀ ਵਿੱਚੋਂ ਜੁਲਾਈ ਤੋਂ ਨਵੰਬਰ ਤੱਕ ਜਾਰੀ ਅਤੇ ਸਮੇਂ ਸਿਰ ਵਾਪਸ ਆਈਆਂ ਕਿਤਾਬਾਂ",
        rowHeader: "ਮਹੀਨਾ", colA: "ਜਾਰੀ ਕਿਤਾਬਾਂ", colB: "ਸਮੇਂ ਸਿਰ ਵਾਪਸ",
        aPl: "ਜਾਰੀ ਕੀਤੀਆਂ ਕਿਤਾਬਾਂ", bPl: "ਸਮੇਂ ਸਿਰ ਵਾਪਸ ਆਈਆਂ ਕਿਤਾਬਾਂ", rPl: "ਦੇਰ ਨਾਲ ਵਾਪਸ ਆਈਆਂ ਕਿਤਾਬਾਂ",
        unit: "ਕਿਤਾਬਾਂ", all: "ਪੰਜਾਂ ਮਹੀਨਿਆਂ", per: "ਪ੍ਰਤੀ ਮਹੀਨਾ",
        rows: rows(["ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ"], (t) => t, (t) => `${t} ਵਿੱਚ`),
      },
    },
  },
];

export function missingWords(contextId: Di007V2ContextId, lang: MissingLang): MissingWords {
  const context = MISSING_CONTEXTS.find((item) => item.id === contextId);
  if (!context) throw new Error(`DI-007 has no wording for ${contextId}.`);
  return context.words[lang];
}

export const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
export const end = (lang: MissingLang) => (lang === "en" ? "." : "।");

/** "the number of X" / "X की संख्या" / "X ਦੀ ਗਿਣਤੀ" */
export function numOf(lang: MissingLang, plural: string): string {
  if (lang === "en") return `the number of ${plural}`;
  if (lang === "hi") return `${plural} की संख्या`;
  return `${plural} ਦੀ ਗਿਣਤੀ`;
}

/** "the total number of X" */
export function totalOf(lang: MissingLang, plural: string): string {
  if (lang === "en") return `the total number of ${plural}`;
  if (lang === "hi") return `${plural} की कुल संख्या`;
  return `${plural} ਦੀ ਕੁੱਲ ਗਿਣਤੀ`;
}

/** "across the five branches" / "पाँचों शाखाओं में" / "ਪੰਜਾਂ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ" */
export function acrossAll(lang: MissingLang, w: MissingWords): string {
  if (lang === "en") return `across ${w.all}`;
  if (lang === "hi") return `${w.all} में`;
  return `${w.all} ਵਿੱਚ`;
}

/** "the total for the five branches" for the second column */
export function allTotalB(lang: MissingLang, w: MissingWords): string {
  if (lang === "en") return `the total for ${w.all}`;
  return `${acrossAll(lang, w)} ${totalOf(lang, w.bPl)}`;
}

export function missingInstruction(lang: MissingLang, w: MissingWords, condition: string): string {
  if (lang === "en") return `Study the table and answer the questions that follow. One entry in the column "${w.colB}" is missing and is shown as ?. ${condition}`;
  if (lang === "hi") return `तालिका का अध्ययन कीजिए और आगे दिए प्रश्नों के उत्तर दीजिए। "${w.colB}" स्तंभ की एक संख्या नहीं दी गई है, उसकी जगह ? लिखा है। ${condition}`;
  return `ਸਾਰਣੀ ਦਾ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਅੱਗੇ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ। "${w.colB}" ਕਾਲਮ ਦੀ ਇੱਕ ਸੰਖਿਆ ਨਹੀਂ ਦਿੱਤੀ ਗਈ, ਉਸ ਦੀ ਥਾਂ ? ਲਿਖਿਆ ਹੈ। ${condition}`;
}
