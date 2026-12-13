import { hashSeed, seededRandom, shuffle } from "../DI-001/exact";
import type {
  Di012Cell, Di012Difficulty, Di012ExamProfile, Di012Language, Di012ModelKind,
  Di012Question, Di012Set, Di012Stimulus, Di012TaskKind,
} from "./types";

/*
 * DI-012 — tables with one or two missing values (x, y) recovered from a condition.
 * The seed alone fixes the data, the unknown cells, the questions and the option order;
 * the language only changes the words. Every table is "total handled" (column A) against
 * "the part that succeeded" (column B), so B < A, and every row's B is an exact
 * percentage of its A. All answers are exact.
 */

const MODELS: readonly Di012ModelKind[] = [
  "SINGLE_X_TOTAL", "X_Y_SUM_DIFFERENCE", "X_Y_RATIO_TOTAL", "TWO_MISSING_COLUMN_TOTALS",
  "MISSING_RATE", "AVERAGE_CONSTRAINED", "CHAINED_RECOVERY",
];

type Words = Readonly<{
  title: string; rowHeader: string; colA: string; colB: string; rows: readonly string[];
  noun: string; nounObl: string; many: string;
  pred: readonly [string, string]; rel: readonly [string, string]; neg: string;
  at: (r: string) => string; rowFull: (r: string) => string; post: string;
  allRows: string; perRow: string;
}>;
type Context = Readonly<{ id: string; words: Readonly<Record<Di012Language, Words>> }>;

const CONTEXTS: readonly Context[] = [
  { id: "BANK_LOANS", words: {
    en: { title: "Loan applications at five branches of a bank", rowHeader: "Branch", colA: "Received", colB: "Approved",
      rows: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"], noun: "loan applications", nounObl: "loan applications", many: "",
      pred: ["were received", "were approved"], rel: ["received", "approved"], neg: "were not approved",
      at: (r) => `at the ${r} branch`, rowFull: (r) => r, post: "", allRows: "across the five branches", perRow: "per branch" },
    hi: { title: "एक बैंक की पाँच शाखाओं में ऋण आवेदन", rowHeader: "शाखा", colA: "प्राप्त आवेदन", colB: "स्वीकृत आवेदन",
      rows: ["लुधियाना", "अमृतसर", "जालंधर", "पटियाला", "बठिंडा"], noun: "ऋण आवेदन", nounObl: "ऋण आवेदनों", many: "कितने",
      pred: ["प्राप्त हुए", "स्वीकृत हुए"], rel: ["प्राप्त", "स्वीकृत"], neg: "स्वीकृत नहीं हुए",
      at: (r) => `${r} शाखा में`, rowFull: (r) => `${r} शाखा`, post: "में", allRows: "सभी पाँच शाखाओं में", perRow: "प्रति शाखा" },
    pa: { title: "ਇੱਕ ਬੈਂਕ ਦੀਆਂ ਪੰਜ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ", rowHeader: "ਸ਼ਾਖਾ", colA: "ਪ੍ਰਾਪਤ ਅਰਜ਼ੀਆਂ", colB: "ਮਨਜ਼ੂਰ ਅਰਜ਼ੀਆਂ",
      rows: ["ਲੁਧਿਆਣਾ", "ਅੰਮ੍ਰਿਤਸਰ", "ਜਲੰਧਰ", "ਪਟਿਆਲਾ", "ਬਠਿੰਡਾ"], noun: "ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ", nounObl: "ਕਰਜ਼ਾ ਅਰਜ਼ੀਆਂ", many: "ਕਿੰਨੀਆਂ",
      pred: ["ਪ੍ਰਾਪਤ ਹੋਈਆਂ", "ਮਨਜ਼ੂਰ ਹੋਈਆਂ"], rel: ["ਪ੍ਰਾਪਤ", "ਮਨਜ਼ੂਰ"], neg: "ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੋਈਆਂ",
      at: (r) => `${r} ਸ਼ਾਖਾ ਵਿੱਚ`, rowFull: (r) => `${r} ਸ਼ਾਖਾ`, post: "ਵਿੱਚ", allRows: "ਸਾਰੀਆਂ ਪੰਜ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ", perRow: "ਪ੍ਰਤੀ ਸ਼ਾਖਾ" },
  } },
  { id: "EXAM_CENTRES", words: {
    en: { title: "Candidates at five centres of a recruitment exam", rowHeader: "Centre", colA: "Appeared", colB: "Qualified",
      rows: ["Delhi", "Jaipur", "Lucknow", "Bhopal", "Patna"], noun: "candidates", nounObl: "candidates", many: "",
      pred: ["appeared", "qualified"], rel: ["who appeared", "who qualified"], neg: "did not qualify",
      at: (r) => `at the ${r} centre`, rowFull: (r) => r, post: "", allRows: "across the five centres", perRow: "per centre" },
    hi: { title: "एक भर्ती परीक्षा के पाँच केंद्रों पर अभ्यर्थी", rowHeader: "केंद्र", colA: "उपस्थित", colB: "उत्तीर्ण",
      rows: ["दिल्ली", "जयपुर", "लखनऊ", "भोपाल", "पटना"], noun: "अभ्यर्थी", nounObl: "अभ्यर्थियों", many: "कितने",
      pred: ["उपस्थित हुए", "उत्तीर्ण हुए"], rel: ["उपस्थित", "उत्तीर्ण"], neg: "उत्तीर्ण नहीं हुए",
      at: (r) => `${r} केंद्र पर`, rowFull: (r) => `${r} केंद्र`, post: "पर", allRows: "सभी पाँच केंद्रों पर", perRow: "प्रति केंद्र" },
    pa: { title: "ਇੱਕ ਭਰਤੀ ਪ੍ਰੀਖਿਆ ਦੇ ਪੰਜ ਕੇਂਦਰਾਂ ਉੱਤੇ ਉਮੀਦਵਾਰ", rowHeader: "ਕੇਂਦਰ", colA: "ਹਾਜ਼ਰ", colB: "ਪਾਸ",
      rows: ["ਦਿੱਲੀ", "ਜੈਪੁਰ", "ਲਖਨਊ", "ਭੋਪਾਲ", "ਪਟਨਾ"], noun: "ਉਮੀਦਵਾਰ", nounObl: "ਉਮੀਦਵਾਰਾਂ", many: "ਕਿੰਨੇ",
      pred: ["ਹਾਜ਼ਰ ਹੋਏ", "ਪਾਸ ਹੋਏ"], rel: ["ਹਾਜ਼ਰ", "ਪਾਸ ਹੋਏ"], neg: "ਪਾਸ ਨਹੀਂ ਹੋਏ",
      at: (r) => `${r} ਕੇਂਦਰ ਉੱਤੇ`, rowFull: (r) => `${r} ਕੇਂਦਰ`, post: "ਉੱਤੇ", allRows: "ਸਾਰੇ ਪੰਜ ਕੇਂਦਰਾਂ ਉੱਤੇ", perRow: "ਪ੍ਰਤੀ ਕੇਂਦਰ" },
  } },
  { id: "BICYCLE_UNIT", words: {
    en: { title: "Bicycles assembled and sold by a Ludhiana workshop, 2019–2023", rowHeader: "Year", colA: "Assembled", colB: "Sold",
      rows: ["2019", "2020", "2021", "2022", "2023"], noun: "bicycles", nounObl: "bicycles", many: "",
      pred: ["were assembled", "were sold"], rel: ["assembled", "sold"], neg: "were not sold",
      at: (r) => `in ${r}`, rowFull: (r) => r, post: "", allRows: "over the five years", perRow: "per year" },
    hi: { title: "लुधियाना की एक कार्यशाला में तैयार और बिकी साइकिलें, 2019–2023", rowHeader: "वर्ष", colA: "तैयार साइकिलें", colB: "बिकी साइकिलें",
      rows: ["2019", "2020", "2021", "2022", "2023"], noun: "साइकिलें", nounObl: "साइकिलों", many: "कितनी",
      pred: ["तैयार हुईं", "बिकीं"], rel: ["तैयार हुई", "बिकी"], neg: "नहीं बिकीं",
      at: (r) => `${r} में`, rowFull: (r) => r, post: "में", allRows: "पाँचों वर्षों में", perRow: "प्रति वर्ष" },
    pa: { title: "ਲੁਧਿਆਣੇ ਦੀ ਇੱਕ ਵਰਕਸ਼ਾਪ ਵਿੱਚ ਤਿਆਰ ਅਤੇ ਵਿਕੇ ਸਾਈਕਲ, 2019–2023", rowHeader: "ਸਾਲ", colA: "ਤਿਆਰ ਸਾਈਕਲ", colB: "ਵਿਕੇ ਸਾਈਕਲ",
      rows: ["2019", "2020", "2021", "2022", "2023"], noun: "ਸਾਈਕਲ", nounObl: "ਸਾਈਕਲਾਂ", many: "ਕਿੰਨੇ",
      pred: ["ਤਿਆਰ ਹੋਏ", "ਵਿਕੇ"], rel: ["ਤਿਆਰ ਹੋਏ", "ਵਿਕੇ"], neg: "ਨਹੀਂ ਵਿਕੇ",
      at: (r) => `${r} ਵਿੱਚ`, rowFull: (r) => r, post: "ਵਿੱਚ", allRows: "ਪੰਜਾਂ ਸਾਲਾਂ ਵਿੱਚ", perRow: "ਪ੍ਰਤੀ ਸਾਲ" },
  } },
  { id: "VILLAGE_SAPLINGS", words: {
    en: { title: "Saplings planted and surviving in five villages", rowHeader: "Village", colA: "Planted", colB: "Survived",
      rows: ["Kotla", "Rampur", "Bhadaur", "Mehna", "Dhanaula"], noun: "saplings", nounObl: "saplings", many: "",
      pred: ["were planted", "survived"], rel: ["planted", "that survived"], neg: "did not survive",
      at: (r) => `in ${r}`, rowFull: (r) => r, post: "", allRows: "across the five villages", perRow: "per village" },
    hi: { title: "पाँच गाँवों में लगाए गए और बचे पौधे", rowHeader: "गाँव", colA: "लगाए गए पौधे", colB: "बचे पौधे",
      rows: ["कोटला", "रामपुर", "भदौड़", "महना", "धनौला"], noun: "पौधे", nounObl: "पौधों", many: "कितने",
      pred: ["लगाए गए", "बचे"], rel: ["लगाए गए", "बचे"], neg: "नहीं बचे",
      at: (r) => `${r} में`, rowFull: (r) => r, post: "में", allRows: "सभी पाँच गाँवों में", perRow: "प्रति गाँव" },
    pa: { title: "ਪੰਜ ਪਿੰਡਾਂ ਵਿੱਚ ਲਾਏ ਗਏ ਅਤੇ ਬਚੇ ਬੂਟੇ", rowHeader: "ਪਿੰਡ", colA: "ਲਾਏ ਗਏ ਬੂਟੇ", colB: "ਬਚੇ ਬੂਟੇ",
      rows: ["ਕੋਟਲਾ", "ਰਾਮਪੁਰ", "ਭਦੌੜ", "ਮਹਿਣਾ", "ਧਨੌਲਾ"], noun: "ਬੂਟੇ", nounObl: "ਬੂਟਿਆਂ", many: "ਕਿੰਨੇ",
      pred: ["ਲਾਏ ਗਏ", "ਬਚੇ"], rel: ["ਲਾਏ ਗਏ", "ਬਚੇ"], neg: "ਨਹੀਂ ਬਚੇ",
      at: (r) => `${r} ਵਿੱਚ`, rowFull: (r) => r, post: "ਵਿੱਚ", allRows: "ਸਾਰੇ ਪੰਜ ਪਿੰਡਾਂ ਵਿੱਚ", perRow: "ਪ੍ਰਤੀ ਪਿੰਡ" },
  } },
  { id: "COURIER_PARCELS", words: {
    en: { title: "Parcels booked and delivered on time at a courier office", rowHeader: "Day", colA: "Booked", colB: "Delivered on time",
      rows: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], noun: "parcels", nounObl: "parcels", many: "",
      pred: ["were booked", "were delivered on time"], rel: ["booked", "delivered on time"], neg: "were not delivered on time",
      at: (r) => `on ${r}`, rowFull: (r) => r, post: "", allRows: "over the five days", perRow: "per day" },
    hi: { title: "एक कूरियर कार्यालय में बुक हुए और समय पर पहुँचे पार्सल", rowHeader: "दिन", colA: "बुक हुए", colB: "समय पर पहुँचे",
      rows: ["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार"], noun: "पार्सल", nounObl: "पार्सलों", many: "कितने",
      pred: ["बुक हुए", "समय पर पहुँचे"], rel: ["बुक हुए", "समय पर पहुँचे"], neg: "समय पर नहीं पहुँचे",
      at: (r) => `${r} को`, rowFull: (r) => r, post: "को", allRows: "पाँचों दिनों में", perRow: "प्रति दिन" },
    pa: { title: "ਇੱਕ ਕੋਰੀਅਰ ਦਫ਼ਤਰ ਵਿੱਚ ਬੁੱਕ ਹੋਏ ਅਤੇ ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੇ ਪਾਰਸਲ", rowHeader: "ਦਿਨ", colA: "ਬੁੱਕ ਹੋਏ", colB: "ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੇ",
      rows: ["ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ"], noun: "ਪਾਰਸਲ", nounObl: "ਪਾਰਸਲਾਂ", many: "ਕਿੰਨੇ",
      pred: ["ਬੁੱਕ ਹੋਏ", "ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੇ"], rel: ["ਬੁੱਕ ਹੋਏ", "ਸਮੇਂ ਸਿਰ ਪਹੁੰਚੇ"], neg: "ਸਮੇਂ ਸਿਰ ਨਹੀਂ ਪਹੁੰਚੇ",
      at: (r) => `${r} ਨੂੰ`, rowFull: (r) => r, post: "ਨੂੰ", allRows: "ਪੰਜਾਂ ਦਿਨਾਂ ਵਿੱਚ", perRow: "ਪ੍ਰਤੀ ਦਿਨ" },
  } },
  { id: "POWER_COMPLAINTS", words: {
    en: { title: "Electricity complaints in five areas of a city", rowHeader: "Area", colA: "Registered", colB: "Resolved",
      rows: ["Model Town", "Sarabha Nagar", "Civil Lines", "Dugri", "Haibowal"], noun: "complaints", nounObl: "complaints", many: "",
      pred: ["were registered", "were resolved"], rel: ["registered", "resolved"], neg: "were not resolved",
      at: (r) => `in ${r}`, rowFull: (r) => r, post: "", allRows: "across the five areas", perRow: "per area" },
    hi: { title: "एक शहर के पाँच क्षेत्रों में बिजली की शिकायतें", rowHeader: "क्षेत्र", colA: "दर्ज शिकायतें", colB: "हल शिकायतें",
      rows: ["मॉडल टाउन", "सराभा नगर", "सिविल लाइंस", "दुगरी", "हैबोवाल"], noun: "शिकायतें", nounObl: "शिकायतों", many: "कितनी",
      pred: ["दर्ज हुईं", "हल हुईं"], rel: ["दर्ज हुई", "हल हुई"], neg: "हल नहीं हुईं",
      at: (r) => `${r} में`, rowFull: (r) => r, post: "में", allRows: "सभी पाँच क्षेत्रों में", perRow: "प्रति क्षेत्र" },
    pa: { title: "ਇੱਕ ਸ਼ਹਿਰ ਦੇ ਪੰਜ ਇਲਾਕਿਆਂ ਵਿੱਚ ਬਿਜਲੀ ਦੀਆਂ ਸ਼ਿਕਾਇਤਾਂ", rowHeader: "ਇਲਾਕਾ", colA: "ਦਰਜ ਸ਼ਿਕਾਇਤਾਂ", colB: "ਹੱਲ ਸ਼ਿਕਾਇਤਾਂ",
      rows: ["ਮਾਡਲ ਟਾਊਨ", "ਸਰਾਭਾ ਨਗਰ", "ਸਿਵਲ ਲਾਈਨਜ਼", "ਦੁੱਗਰੀ", "ਹੈਬੋਵਾਲ"], noun: "ਸ਼ਿਕਾਇਤਾਂ", nounObl: "ਸ਼ਿਕਾਇਤਾਂ", many: "ਕਿੰਨੀਆਂ",
      pred: ["ਦਰਜ ਹੋਈਆਂ", "ਹੱਲ ਹੋਈਆਂ"], rel: ["ਦਰਜ ਹੋਈਆਂ", "ਹੱਲ ਹੋਈਆਂ"], neg: "ਹੱਲ ਨਹੀਂ ਹੋਈਆਂ",
      at: (r) => `${r} ਵਿੱਚ`, rowFull: (r) => r, post: "ਵਿੱਚ", allRows: "ਸਾਰੇ ਪੰਜ ਇਲਾਕਿਆਂ ਵਿੱਚ", perRow: "ਪ੍ਰਤੀ ਇਲਾਕਾ" },
  } },
];

const SYMBOLS: Record<Di012Language, { x: string; y: string }> = { en: { x: "x", y: "y" }, hi: { x: "क", y: "ख" }, pa: { x: "ੳ", y: "ਅ" } };
const END: Record<Di012Language, string> = { en: ".", hi: "।", pa: "।" };
const INSTRUCTION: Record<Di012Language, string> = {
  en: "Study the table and the information below it, and answer the questions that follow.",
  hi: "तालिका और उसके नीचे दी गई जानकारी का अध्ययन कीजिए तथा नीचे दिए गए प्रश्नों के उत्तर दीजिए।",
  pa: "ਸਾਰਣੀ ਅਤੇ ਉਸ ਦੇ ਹੇਠਾਂ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਪੜ੍ਹੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤੇ ਸਵਾਲਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
};
const CONDITION_HEADER: Record<Di012Language, string> = { en: "Additional information", hi: "अतिरिक्त जानकारी", pa: "ਵਾਧੂ ਜਾਣਕਾਰੀ" };
const KEY_IDEA: Record<Di012ModelKind, Record<Di012Language, string>> = {
  SINGLE_X_TOTAL: {
    en: "The given total, minus the four known values of that column, leaves the missing value.",
    hi: "दिए गए योग में से उस स्तंभ के चार ज्ञात मान घटाने पर लुप्त मान मिलता है।",
    pa: "ਦਿੱਤੇ ਜੋੜ ਵਿੱਚੋਂ ਉਸ ਕਾਲਮ ਦੇ ਚਾਰ ਜਾਣੇ ਮੁੱਲ ਘਟਾਉਣ ਨਾਲ ਗੁੰਮ ਮੁੱਲ ਮਿਲਦਾ ਹੈ।",
  },
  X_Y_SUM_DIFFERENCE: {
    en: "Adding the sum and the difference of the two unknowns gives twice the larger one.",
    hi: "दोनों अज्ञात मानों के योग और अंतर को मिलाने पर बड़े मान का दोगुना मिलता है।",
    pa: "ਦੋਵੇਂ ਅਣਜਾਣ ਮੁੱਲਾਂ ਦੇ ਜੋੜ ਅਤੇ ਫ਼ਰਕ ਨੂੰ ਮਿਲਾਉਣ ਨਾਲ ਵੱਡੇ ਮੁੱਲ ਦਾ ਦੁੱਗਣਾ ਮਿਲਦਾ ਹੈ।",
  },
  X_Y_RATIO_TOTAL: {
    en: "The given total is split between the two unknowns in the given ratio.",
    hi: "दिया गया योग दोनों अज्ञात मानों में दिए गए अनुपात में बँटता है।",
    pa: "ਦਿੱਤਾ ਜੋੜ ਦੋਵੇਂ ਅਣਜਾਣ ਮੁੱਲਾਂ ਵਿੱਚ ਦਿੱਤੇ ਅਨੁਪਾਤ ਅਨੁਸਾਰ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ।",
  },
  TWO_MISSING_COLUMN_TOTALS: {
    en: "Each column total, minus its four known values, leaves that column's missing value.",
    hi: "हर स्तंभ के योग में से उसके चार ज्ञात मान घटाने पर उस स्तंभ का लुप्त मान मिलता है।",
    pa: "ਹਰ ਕਾਲਮ ਦੇ ਜੋੜ ਵਿੱਚੋਂ ਉਸ ਦੇ ਚਾਰ ਜਾਣੇ ਮੁੱਲ ਘਟਾਉਣ ਨਾਲ ਉਸ ਕਾਲਮ ਦਾ ਗੁੰਮ ਮੁੱਲ ਮਿਲਦਾ ਹੈ।",
  },
  MISSING_RATE: {
    en: "The given percentage links the two values in the same row.",
    hi: "दिया गया प्रतिशत एक ही पंक्ति के दोनों मानों का संबंध बताता है।",
    pa: "ਦਿੱਤਾ ਪ੍ਰਤੀਸ਼ਤ ਇੱਕੋ ਕਤਾਰ ਦੇ ਦੋਵੇਂ ਮੁੱਲਾਂ ਦਾ ਸੰਬੰਧ ਦੱਸਦਾ ਹੈ।",
  },
  AVERAGE_CONSTRAINED: {
    en: "Average × 5 gives the column total; the four known values account for the rest of it.",
    hi: "औसत × 5 से स्तंभ का योग मिलता है; चार ज्ञात मान उसी योग का हिस्सा हैं।",
    pa: "ਔਸਤ × 5 ਨਾਲ ਕਾਲਮ ਦਾ ਜੋੜ ਮਿਲਦਾ ਹੈ; ਚਾਰ ਜਾਣੇ ਮੁੱਲ ਉਸੇ ਜੋੜ ਦਾ ਹਿੱਸਾ ਹਨ।",
  },
  CHAINED_RECOVERY: {
    en: "Each condition gives one unknown from a value that is already known.",
    hi: "हर शर्त किसी ज्ञात मान की मदद से एक अज्ञात मान देती है।",
    pa: "ਹਰ ਸ਼ਰਤ ਕਿਸੇ ਜਾਣੇ ਮੁੱਲ ਦੀ ਮਦਦ ਨਾਲ ਇੱਕ ਅਣਜਾਣ ਮੁੱਲ ਦਿੰਦੀ ਹੈ।",
  },
};

function gcd(a: number, b: number): number { let x = Math.abs(a), y = Math.abs(b); while (y) { const t = x % y; x = y; y = t; } return x || 1; }
function ratioString(a: number, b: number): string { const g = gcd(a, b); return `${a / g}:${b / g}`; }
/** A well-mixed integer per label (FNV alone keeps neighbouring labels correlated). */
function h(seed: string): number { return Math.floor(seededRandom(seed)() * 2 ** 31) ^ (hashSeed(`${seed}#`) & 0xffff); }

type Col = 0 | 1; // 0 = column A (total handled), 1 = column B (succeeded)
type UnknownCell = Readonly<{ variable: "x" | "y"; row: number; col: Col }>;
type State = Readonly<{
  modelKind: Di012ModelKind; context: Context; table: number[][]; unknowns: readonly UnknownCell[];
  primary: UnknownCell; params: Readonly<Record<string, number>>; attempt: number;
}>;

function baseTable(seed: string): number[][] {
  const rnd = seededRandom(`${seed}:table`);
  return Array.from({ length: 5 }, () => {
    const a = 20 * (10 + Math.floor(rnd() * 11));               // 200..400
    const pct = 5 * (11 + Math.floor(rnd() * 8));               // 55..90
    return [a, (a * pct) / 100];
  });
}

const NICE_RATIOS: readonly (readonly [number, number])[] = [[3, 4], [4, 3], [4, 5], [5, 4], [2, 3], [3, 2], [5, 6], [6, 5], [5, 7], [7, 5], [3, 5], [5, 3], [7, 8], [8, 7]];

function tryBuild(seed: string, attempt: number): State | null {
  const s = `${seed}:A${attempt}`;
  const modelKind = MODELS[h(`${seed}:model`) % MODELS.length]!;
  const context = CONTEXTS[h(`${seed}:ctx`) % CONTEXTS.length]!;
  const table = baseTable(s);
  const rx = h(`${s}:rx`) % 5;
  const ry = (rx + 1 + (h(`${s}:ry`) % 4)) % 5;
  const cx = (h(`${s}:cx`) % 2) as Col;
  let cy = (h(`${s}:cy`) % 2) as Col;
  const params: Record<string, number> = {};
  let unknowns: UnknownCell[];

  if (modelKind === "SINGLE_X_TOTAL" || modelKind === "AVERAGE_CONSTRAINED" || modelKind === "MISSING_RATE") {
    unknowns = [{ variable: "x", row: rx, col: cx }];
    if (modelKind === "MISSING_RATE") params.pct = (table[rx]![1]! * 100) / table[rx]![0]!;
  } else if (modelKind === "TWO_MISSING_COLUMN_TOTALS") {
    cy = (1 - cx) as Col;
    unknowns = [{ variable: "x", row: rx, col: cx }, { variable: "y", row: ry, col: cy }];
  } else if (modelKind === "X_Y_RATIO_TOTAL") {
    const x = table[rx]![cx]!;
    const [p, q] = NICE_RATIOS[h(`${s}:ratio`) % NICE_RATIOS.length]!;
    if ((x * q) % p !== 0) return null;
    const y = (x * q) / p;
    if (cy === 0) {
      if (y % 20 !== 0 || y < 160 || y > 480) return null;
      const pct = table[ry]![1]! * 100 / table[ry]![0]!;
      table[ry] = [y, (y * pct) / 100];
    } else {
      const fit = [55, 60, 65, 70, 75, 80, 85, 90]
        .map((pct) => (y * 100) / pct)
        .find((a) => Number.isInteger(a) && a % 20 === 0 && a >= 160 && a <= 480);
      if (!fit) return null;
      table[ry] = [fit, y];
    }
    unknowns = [{ variable: "x", row: rx, col: cx }, { variable: "y", row: ry, col: cy }];
    params.p = p / gcd(p, q); params.q = q / gcd(p, q);
  } else if (modelKind === "CHAINED_RECOVERY") {
    const r0 = [0, 1, 2, 3, 4].filter((r) => r !== rx && r !== ry)[h(`${s}:r0`) % 3]!;
    params.ref = r0;
    params.d = table[rx]![cx]! - table[r0]![cx]!;
    unknowns = [{ variable: "x", row: rx, col: cx }, { variable: "y", row: ry, col: cy }];
    params.e = table[ry]![cy]! - table[rx]![cx]!;
    if (params.d === 0 || params.e === 0) return null;
  } else {
    unknowns = [{ variable: "x", row: rx, col: cx }, { variable: "y", row: ry, col: cy }];
    if (table[rx]![cx] === table[ry]![cy]) return null;
  }

  // Shared checks: B below A, exact percentages, averages exact in both columns.
  for (const [a, b] of table) {
    if (!(b! > 0 && b! < a!) || (b! * 100) % a! !== 0) return null;
  }
  if (table.reduce((t, r) => t + r[0]!, 0) % 5 !== 0) return null;
  if (table.reduce((t, r) => t + r[1]!, 0) % 5 !== 0) return null;
  const primary = unknowns[h(`${s}:primary`) % unknowns.length]!;
  return { modelKind, context, table, unknowns, primary, params, attempt };
}

function build(seed: string): State {
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const state = tryBuild(seed, attempt);
    if (state) return state;
  }
  throw new Error(`DI-012 could not build a valid table for seed ${seed}`);
}

/* ---------- wording ---------- */

function sentence(lang: Di012Language, text: string) { return `${text}${END[lang]}`; }

function conditionText(state: State, lang: Di012Language): string {
  const w = state.context.words[lang], S = SYMBOLS[lang], t = state.table, u = state.unknowns;
  const colTotal = (c: Col) => t.reduce((acc, r) => acc + r[c]!, 0);
  const more = (n: number) => lang === "en" ? `${Math.abs(n)} ${n > 0 ? "more" : "less"} than` : "";
  switch (state.modelKind) {
    case "SINGLE_X_TOTAL": {
      const c = u[0]!.col, T = colTotal(c);
      if (lang === "en") return `Altogether, ${T} ${w.noun} ${w.pred[c]} ${w.allRows}.`;
      return lang === "hi" ? `${w.allRows} कुल ${T} ${w.noun} ${w.pred[c]}।` : `${w.allRows} ਕੁੱਲ ${T} ${w.noun} ${w.pred[c]}।`;
    }
    case "TWO_MISSING_COLUMN_TOTALS": {
      const TA = colTotal(0), TB = colTotal(1);
      if (lang === "en") return `Altogether, ${TA} ${w.noun} ${w.pred[0]} and ${TB} ${w.pred[1]} ${w.allRows}.`;
      return lang === "hi" ? `${w.allRows} कुल ${TA} ${w.noun} ${w.pred[0]} और ${TB} ${w.pred[1]}।` : `${w.allRows} ਕੁੱਲ ${TA} ${w.noun} ${w.pred[0]} ਅਤੇ ${TB} ${w.pred[1]}।`;
    }
    case "MISSING_RATE": {
      const r = w.rows[u[0]!.row]!, pct = state.params.pct!;
      if (lang === "en") return `${pct}% of the ${w.noun} ${w.rel[0]} ${w.at(r)} ${w.pred[1]}.`;
      return lang === "hi" ? `${w.at(r)} ${w.rel[0]} ${w.nounObl} में से ${pct}% ${w.pred[1]}।` : `${w.at(r)} ${w.rel[0]} ${w.nounObl} ਵਿੱਚੋਂ ${pct}% ${w.pred[1]}।`;
    }
    case "AVERAGE_CONSTRAINED": {
      const c = u[0]!.col, avg = colTotal(c) / 5;
      if (lang === "en") return `On average, ${avg} ${w.noun} ${w.pred[c]} ${w.perRow}.`;
      return lang === "hi" ? `${w.perRow} औसतन ${avg} ${w.noun} ${w.pred[c]}।` : `${w.perRow} ਔਸਤਨ ${avg} ${w.noun} ${w.pred[c]}।`;
    }
    case "X_Y_SUM_DIFFERENCE": {
      const x = t[u[0]!.row]![u[0]!.col]!, y = t[u[1]!.row]![u[1]!.col]!, D = x - y;
      if (lang === "en") return `x + y = ${x + y}, and x is ${more(D)} y.`;
      return lang === "hi"
        ? `${S.x} + ${S.y} = ${x + y} है, और ${S.x}, ${S.y} से ${Math.abs(D)} ${D > 0 ? "अधिक" : "कम"} है।`
        : `${S.x} + ${S.y} = ${x + y} ਹੈ, ਅਤੇ ${S.x}, ${S.y} ਨਾਲੋਂ ${Math.abs(D)} ${D > 0 ? "ਵੱਧ" : "ਘੱਟ"} ਹੈ।`;
    }
    case "X_Y_RATIO_TOTAL": {
      const x = t[u[0]!.row]![u[0]!.col]!, y = t[u[1]!.row]![u[1]!.col]!, p = state.params.p!, q = state.params.q!;
      if (lang === "en") return `x : y = ${p} : ${q}, and x + y = ${x + y}.`;
      return lang === "hi"
        ? `${S.x} : ${S.y} = ${p} : ${q} है, और ${S.x} + ${S.y} = ${x + y} है।`
        : `${S.x} : ${S.y} = ${p} : ${q} ਹੈ, ਅਤੇ ${S.x} + ${S.y} = ${x + y} ਹੈ।`;
    }
    case "CHAINED_RECOVERY": {
      const c = u[0]!.col, r0 = w.rows[state.params.ref!]!, d = state.params.d!, e = state.params.e!;
      if (lang === "en") return `x is ${more(d)} the number of ${w.noun} ${w.rel[c]} ${w.at(r0)}, and y is ${more(e)} x.`;
      if (lang === "hi") {
        const cmp = (n: number) => `${Math.abs(n)} ${n > 0 ? "अधिक" : "कम"}`;
        return `${S.x}, ${w.at(r0)} ${w.rel[c]} ${w.nounObl} की संख्या से ${cmp(d)} है, और ${S.y}, ${S.x} से ${cmp(e)} है।`;
      }
      const cmp = (n: number) => `${Math.abs(n)} ${n > 0 ? "ਵੱਧ" : "ਘੱਟ"}`;
      return `${S.x}, ${w.at(r0)} ${w.rel[c]} ${w.nounObl} ਦੀ ਗਿਣਤੀ ਨਾਲੋਂ ${cmp(d)} ਹੈ, ਅਤੇ ${S.y}, ${S.x} ਨਾਲੋਂ ${cmp(e)} ਹੈ।`;
    }
  }
}

function colName(w: Words, c: Col) { return c === 0 ? w.colA : w.colB; }
function joinPlus(values: readonly number[]) { return values.join(" + "); }

/** Worked lines that recover the requested unknowns; the target's value always appears last. */
function recoverySteps(state: State, lang: Di012Language, wanted: readonly ("x" | "y")[]): string[] {
  const w = state.context.words[lang], S = SYMBOLS[lang], t = state.table, u = state.unknowns;
  const val = (v: "x" | "y") => { const c = u.find((k) => k.variable === v)!; return t[c.row]![c.col]!; };
  const end = END[lang];
  const otherFour = (cell: UnknownCell) => t.filter((_, i) => i !== cell.row).map((r) => r[cell.col]!);
  const otherFourLine = (cell: UnknownCell, list: number[], vis: number) => lang === "en"
    ? `The other four values in the “${colName(w, cell.col)}” column add up to ${joinPlus(list)} = ${vis}.`
    : lang === "hi"
      ? `“${colName(w, cell.col)}” स्तंभ के बाकी चार मानों का योग = ${joinPlus(list)} = ${vis}।`
      : `“${colName(w, cell.col)}” ਕਾਲਮ ਦੇ ਬਾਕੀ ਚਾਰ ਮੁੱਲਾਂ ਦਾ ਜੋੜ = ${joinPlus(list)} = ${vis}।`;
  const fromTotal = (cell: UnknownCell): string[] => {
    const list = otherFour(cell), vis = list.reduce((a, b) => a + b, 0), T = t.reduce((a, r) => a + r[cell.col]!, 0);
    return [otherFourLine(cell, list, vis), `${S[cell.variable]} = ${T} − ${vis} = ${t[cell.row]![cell.col]!}${end}`];
  };
  switch (state.modelKind) {
    case "SINGLE_X_TOTAL": return fromTotal(u[0]!);
    case "TWO_MISSING_COLUMN_TOTALS": return wanted.flatMap((v) => fromTotal(u.find((k) => k.variable === v)!));
    case "AVERAGE_CONSTRAINED": {
      const cell = u[0]!, T = t.reduce((a, r) => a + r[cell.col]!, 0), avg = T / 5;
      const first = lang === "en" ? `Total of the “${colName(w, cell.col)}” column = ${avg} × 5 = ${T}.`
        : lang === "hi" ? `“${colName(w, cell.col)}” स्तंभ का योग = ${avg} × 5 = ${T}।`
          : `“${colName(w, cell.col)}” ਕਾਲਮ ਦਾ ਜੋੜ = ${avg} × 5 = ${T}।`;
      return [first, ...fromTotal(cell)];
    }
    case "MISSING_RATE": {
      const cell = u[0]!, pct = state.params.pct!, [a, b] = t[cell.row]!;
      if (cell.col === 0) {
        const first = lang === "en" ? `${pct}% of x = ${b}.` : lang === "hi" ? `${S.x} का ${pct}% = ${b}।` : `${S.x} ਦਾ ${pct}% = ${b}।`;
        return [first, `${S.x} = ${b} × 100 ÷ ${pct} = ${a}${end}`];
      }
      return [`${S.x} = ${a} × ${pct} ÷ 100 = ${b}${end}`];
    }
    case "X_Y_SUM_DIFFERENCE": {
      const x = val("x"), y = val("y"), big = x > y ? "x" : "y", small = big === "x" ? "y" : "x";
      const bv = Math.max(x, y), sv = Math.min(x, y), sum = x + y, diff = bv - sv;
      const lines = lang === "en"
        ? [`x + y = ${sum} and ${big} − ${small} = ${diff}.`, `Adding the two equations, 2${big} = ${sum + diff}, so ${big} = ${bv}.`, `${small} = ${sum} − ${bv} = ${sv}.`]
        : lang === "hi"
          ? [`${S.x} + ${S.y} = ${sum} और ${S[big]} − ${S[small]} = ${diff}।`, `दोनों समीकरणों को मिलाने पर 2${S[big]} = ${sum + diff}, इसलिए ${S[big]} = ${bv}।`, `${S[small]} = ${sum} − ${bv} = ${sv}।`]
          : [`${S.x} + ${S.y} = ${sum} ਅਤੇ ${S[big]} − ${S[small]} = ${diff}।`, `ਦੋਹਾਂ ਸਮੀਕਰਨਾਂ ਨੂੰ ਮਿਲਾਉਣ ਨਾਲ 2${S[big]} = ${sum + diff}, ਇਸ ਲਈ ${S[big]} = ${bv}।`, `${S[small]} = ${sum} − ${bv} = ${sv}।`];
      if (wanted.length === 1 && wanted[0] === big) return lines.slice(0, 2);
      return lines;
    }
    case "X_Y_RATIO_TOTAL": {
      const x = val("x"), y = val("y"), p = state.params.p!, q = state.params.q!, n = p + q, part = (x + y) / n;
      const last = wanted.length === 1
        ? `${S[wanted[0]!]} = ${wanted[0] === "x" ? p : q} × ${part} = ${wanted[0] === "x" ? x : y}${end}`
        : lang === "en" ? `x = ${p} × ${part} = ${x}, and y = ${q} × ${part} = ${y}.`
          : `${S.x} = ${p} × ${part} = ${x}, ${lang === "hi" ? "और" : "ਅਤੇ"} ${S.y} = ${q} × ${part} = ${y}।`;
      const head = lang === "en"
        ? [`x : y = ${p} : ${q}, so ${x + y} is made of ${n} equal parts.`, `One part = ${x + y} ÷ ${n} = ${part}.`]
        : lang === "hi"
          ? [`${S.x} : ${S.y} = ${p} : ${q}, यानी ${x + y} में ${n} बराबर भाग हैं।`, `एक भाग = ${x + y} ÷ ${n} = ${part}।`]
          : [`${S.x} : ${S.y} = ${p} : ${q}, ਭਾਵ ${x + y} ਵਿੱਚ ${n} ਬਰਾਬਰ ਹਿੱਸੇ ਹਨ।`, `ਇੱਕ ਹਿੱਸਾ = ${x + y} ÷ ${n} = ${part}।`];
      return [...head, last];
    }
    case "CHAINED_RECOVERY": {
      const x = val("x"), y = val("y"), d = state.params.d!, e = state.params.e!;
      const ref = t[state.params.ref!]![u[0]!.col]!;
      const sign = (n: number) => (n > 0 ? `+ ${n}` : `− ${-n}`);
      const xLine = `${S.x} = ${ref} ${sign(d)} = ${x}${end}`;
      const yLine = `${S.y} = ${x} ${sign(e)} = ${y}${end}`;
      return wanted.includes("y") ? [xLine, yLine] : [xLine];
    }
  }
}

/* ---------- questions ---------- */

type Draft = Readonly<{
  kind: Di012TaskKind; stem: string; answer: string; options: string[]; steps: string[];
  evidence: Record<string, number | string>;
}>;

function numberOptions(answer: number, seed: string, extra: readonly number[] = []): string[] {
  const step = answer >= 200 ? 20 : answer >= 60 ? 10 : answer >= 20 ? 4 : 1;
  const vals = new Set<number>([answer]);
  for (const e of extra) if (e > 0 && Number.isInteger(e) && vals.size < 5) vals.add(e);
  for (const k of [1, -1, 2, -2, 3, -3, 4, 5, 6]) { if (vals.size >= 5) break; const v = answer + k * step; if (v > 0) vals.add(v); }
  return shuffle(seededRandom(`${seed}:opts`), [...vals].slice(0, 5).map(String));
}
function percentOptions(answer: number, seed: string): string[] {
  const vals = new Set<number>([answer]);
  for (const v of [100 - answer, answer + 5, answer - 5, answer + 10, answer - 10, answer + 15]) { if (vals.size >= 5) break; if (v > 0 && v < 100) vals.add(v); }
  return shuffle(seededRandom(`${seed}:opts`), [...vals].slice(0, 5).map((v) => `${v}%`));
}
function ratioOptions(a: number, b: number, seed: string): string[] {
  const g = gcd(a, b), p = a / g, q = b / g, answer = `${p}:${q}`;
  const vals = new Set<string>([answer]);
  const tries: [number, number][] = [[q, p], [p + 1, q], [p, q + 1], [p + 1, q + 2], [p + 2, q + 1], [p + 3, q + 2], [p + 2, q + 3]];
  for (let k = 2; k < 12; k += 1) tries.push([p + k, q], [p, q + k]);
  for (const [m, n] of tries) {
    if (vals.size >= 5) break; const s = ratioString(m, n); if (s !== answer && m !== n) vals.add(s);
  }
  return shuffle(seededRandom(`${seed}:opts`), [...vals].slice(0, 5));
}

function ratioLine(lang: Di012Language, lead: string, a: number, b: number): string {
  const g = gcd(a, b), tail = g > 1
    ? (lang === "en" ? ` (dividing both by ${g})` : lang === "hi" ? ` (दोनों को ${g} से भाग देकर)` : ` (ਦੋਹਾਂ ਨੂੰ ${g} ਨਾਲ ਵੰਡ ਕੇ)`)
    : "";
  return `${lead} = ${a} : ${b}${g > 1 ? ` = ${a / g} : ${b / g}` : ""}${tail}${END[lang]}`;
}

function pickOtherRow(state: State, seed: string, exclude: number, col: Col, ratio: boolean): number {
  const t = state.table;
  const rows = [0, 1, 2, 3, 4].filter((r) => r !== exclude && t[r]![col] !== t[exclude]![col]);
  if (!ratio) return rows[h(`${seed}:other`) % rows.length]!;
  // For a ratio, prefer the row that gives the simplest ratio (exam ratios reduce well).
  return [...rows].sort((r1, r2) => gcd(t[r2]![col]!, t[exclude]![col]!) - gcd(t[r1]![col]!, t[exclude]![col]!) || r1 - r2)[0]!;
}

function draftQuestion(state: State, kind: Di012TaskKind, lang: Di012Language, seed: string): Draft {
  const w = state.context.words[lang], S = SYMBOLS[lang], t = state.table, u = state.unknowns, end = END[lang];
  const val = (v: "x" | "y") => { const c = u.find((k) => k.variable === v)!; return t[c.row]![c.col]!; };
  const pc = state.primary, prow = w.rows[pc.row]!;
  const rec = (vars: readonly ("x" | "y")[]) => recoverySteps(state, lang, vars);
  const both = u.map((k) => k.variable);
  const L = (en: string, hi: string, pa: string) => (lang === "en" ? en : lang === "hi" ? hi : pa);

  switch (kind) {
    case "RECOVER_X":
    case "RECOVER_Y": {
      const v = kind === "RECOVER_X" ? "x" : "y", cell = u.find((k) => k.variable === v)!, r = w.rows[cell.row]!, c = cell.col;
      const stem = L(`How many ${w.noun} ${w.pred[c]} ${w.at(r)}?`, `${w.at(r)} ${w.many} ${w.noun} ${w.pred[c]}?`, `${w.at(r)} ${w.many} ${w.noun} ${w.pred[c]}?`);
      const answer = val(v);
      return { kind, stem, answer: String(answer), options: numberOptions(answer, seed), steps: rec([v]), evidence: { variable: v, row: cell.row, column: c } };
    }
    case "UNKNOWN_SUM": {
      const x = val("x"), y = val("y"), s = x + y;
      const stem = L(`What is x + y?`, `${S.x} + ${S.y} कितना है?`, `${S.x} + ${S.y} ਕਿੰਨਾ ਹੈ?`);
      return { kind, stem, answer: String(s), options: numberOptions(s, seed, [Math.abs(x - y)]), steps: [...rec(both), `${S.x} + ${S.y} = ${x} + ${y} = ${s}${end}`], evidence: { x, y } };
    }
    case "UNKNOWN_DIFFERENCE": {
      const x = val("x"), y = val("y"), big = x >= y ? "x" : "y", small = big === "x" ? "y" : "x", d = Math.abs(x - y);
      const stem = L(`What is the difference between x and y?`, `${S.x} और ${S.y} में कितना अंतर है?`, `${S.x} ਅਤੇ ${S.y} ਵਿੱਚ ਕਿੰਨਾ ਫ਼ਰਕ ਹੈ?`);
      return { kind, stem, answer: String(d), options: numberOptions(d, seed), steps: [...rec(both), `${S[big]} − ${S[small]} = ${Math.max(x, y)} − ${Math.min(x, y)} = ${d}${end}`], evidence: { x, y } };
    }
    case "UNKNOWN_RATIO": {
      const x = val("x"), y = val("y");
      const stem = L(`What is the ratio of x to y?`, `${S.x} और ${S.y} का अनुपात क्या है?`, `${S.x} ਅਤੇ ${S.y} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
      return { kind, stem, answer: ratioString(x, y), options: ratioOptions(x, y, seed), steps: [...rec(both), ratioLine(lang, `${S.x} : ${S.y}`, x, y)], evidence: { x, y } };
    }
    case "ROW_GAP": {
      const [a, b] = t[pc.row]!, g = a! - b!;
      const stem = L(`How many of the ${w.noun} ${w.rel[0]} ${w.at(prow)} ${w.neg}?`,
        `${w.at(prow)} ${w.rel[0]} ${w.nounObl} में से ${w.many} ${w.neg}?`,
        `${w.at(prow)} ${w.rel[0]} ${w.nounObl} ਵਿੱਚੋਂ ${w.many} ${w.neg}?`);
      const last = L(`Required number = ${a} − ${b} = ${g}.`, `अभीष्ट संख्या = ${a} − ${b} = ${g}।`, `ਲੋੜੀਂਦੀ ਗਿਣਤੀ = ${a} − ${b} = ${g}।`);
      return { kind, stem, answer: String(g), options: numberOptions(g, seed, [b!]), steps: [...rec([pc.variable]), last], evidence: { row: pc.row } };
    }
    case "CROSS_ROW_DIFFERENCE": {
      const c = pc.col, other = pickOtherRow(state, seed, pc.row, c, false);
      const [r1, r2] = t[pc.row]![c]! > t[other]![c]! ? [pc.row, other] : [other, pc.row];
      const v1 = t[r1]![c]!, v2 = t[r2]![c]!, d = v1 - v2, n1 = w.rows[r1]!, n2 = w.rows[r2]!;
      const stem = L(`How many more ${w.noun} ${w.pred[c]} ${w.at(n1)} than ${w.at(n2)}?`,
        `${w.rowFull(n2)} की तुलना में ${w.at(n1)} ${w.many} अधिक ${w.noun} ${w.pred[c]}?`,
        `${w.rowFull(n2)} ਦੇ ਮੁਕਾਬਲੇ ${w.at(n1)} ${w.many} ਵੱਧ ${w.noun} ${w.pred[c]}?`);
      const last = L(`Required difference = ${v1} − ${v2} = ${d}.`, `अभीष्ट अंतर = ${v1} − ${v2} = ${d}।`, `ਲੋੜੀਂਦਾ ਫ਼ਰਕ = ${v1} − ${v2} = ${d}।`);
      return { kind, stem, answer: String(d), options: numberOptions(d, seed), steps: [...rec([pc.variable]), last], evidence: { column: c, larger: r1, smaller: r2 } };
    }
    case "COLUMN_TOTAL": {
      const c = pc.col, list = t.map((r) => r[c]!), T = list.reduce((a, b) => a + b, 0);
      const stem = L(`In all, how many ${w.noun} ${w.pred[c]} ${w.allRows}?`, `${w.allRows} कुल ${w.many} ${w.noun} ${w.pred[c]}?`, `${w.allRows} ਕੁੱਲ ${w.many} ${w.noun} ${w.pred[c]}?`);
      const last = `${L("Total", "कुल", "ਕੁੱਲ")} = ${joinPlus(list)} = ${T}${end}`;
      return { kind, stem, answer: String(T), options: numberOptions(T, seed, [T - t[pc.row]![c]!]), steps: [...rec([pc.variable]), last], evidence: { column: c } };
    }
    case "ROW_PERCENT": {
      const [a, b] = t[pc.row]!, p = (b! * 100) / a!;
      const stem = L(`What percentage of the ${w.noun} ${w.rel[0]} ${w.at(prow)} ${w.pred[1]}?`,
        `${w.at(prow)} ${w.rel[0]} ${w.nounObl} में से कितने प्रतिशत ${w.pred[1]}?`,
        `${w.at(prow)} ${w.rel[0]} ${w.nounObl} ਵਿੱਚੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${w.pred[1]}?`);
      const last = L(`Required percentage = ${b} ÷ ${a} × 100 = ${p}%.`, `अभीष्ट प्रतिशत = ${b} ÷ ${a} × 100 = ${p}%।`, `ਲੋੜੀਂਦਾ ਪ੍ਰਤੀਸ਼ਤ = ${b} ÷ ${a} × 100 = ${p}%।`);
      return { kind, stem, answer: `${p}%`, options: percentOptions(p, seed), steps: [...rec([pc.variable]), last], evidence: { row: pc.row } };
    }
    case "CROSS_ROW_RATIO": {
      const c = pc.col, other = pickOtherRow(state, seed, pc.row, c, true);
      const [r1, r2] = h(`${seed}:order`) % 2 ? [pc.row, other] : [other, pc.row];
      const v1 = t[r1]![c]!, v2 = t[r2]![c]!, n1 = w.rows[r1]!, n2 = w.rows[r2]!;
      const stem = L(`What is the ratio of the number of ${w.noun} ${w.rel[c]} ${w.at(n1)} to the number ${w.rel[c]} ${w.at(n2)}?`,
        `${w.rowFull(n1)} और ${w.rowFull(n2)} ${w.post} ${w.rel[c]} ${w.nounObl} की संख्या का अनुपात क्या है?`,
        `${w.rowFull(n1)} ਅਤੇ ${w.rowFull(n2)} ${w.post} ${w.rel[c]} ${w.nounObl} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`);
      const last = ratioLine(lang, L("Required ratio", "अभीष्ट अनुपात", "ਲੋੜੀਂਦਾ ਅਨੁਪਾਤ"), v1, v2);
      return { kind, stem, answer: ratioString(v1, v2), options: ratioOptions(v1, v2, seed), steps: [...rec([pc.variable]), last], evidence: { column: c, first: r1, second: r2 } };
    }
    case "COLUMN_AVERAGE": {
      const c = pc.col, list = t.map((r) => r[c]!), T = list.reduce((a, b) => a + b, 0), avg = T / 5;
      const stem = L(`On average, how many ${w.noun} ${w.pred[c]} ${w.perRow}?`, `${w.perRow} औसतन ${w.many} ${w.noun} ${w.pred[c]}?`, `${w.perRow} ਔਸਤਨ ${w.many} ${w.noun} ${w.pred[c]}?`);
      const steps = [...rec([pc.variable]), `${L("Total", "कुल", "ਕੁੱਲ")} = ${joinPlus(list)} = ${T}${end}`, `${L("Average", "औसत", "ਔਸਤ")} = ${T} ÷ 5 = ${avg}${end}`];
      return { kind, stem, answer: String(avg), options: numberOptions(avg, seed), steps, evidence: { column: c } };
    }
  }
}

/** Questions whose answer the condition already states are left out of that model's pools. */
function pools(state: State): { easy: Di012TaskKind[]; medium: Di012TaskKind[]; hard: Di012TaskKind[] } {
  const m = state.modelKind, two = state.unknowns.length === 2;
  const columnGiven = m === "SINGLE_X_TOTAL" || m === "TWO_MISSING_COLUMN_TOTALS" || m === "AVERAGE_CONSTRAINED";
  const medium: Di012TaskKind[] = [];
  if (two && m !== "X_Y_SUM_DIFFERENCE" && m !== "X_Y_RATIO_TOTAL") medium.push("UNKNOWN_SUM");
  if (two && m !== "X_Y_SUM_DIFFERENCE") medium.push("UNKNOWN_DIFFERENCE");
  if (two && m !== "X_Y_RATIO_TOTAL") {
    const x = state.table[state.unknowns[0]!.row]![state.unknowns[0]!.col]!, y = state.table[state.unknowns[1]!.row]![state.unknowns[1]!.col]!;
    const g = gcd(x, y); if (x / g <= 30 && y / g <= 30) medium.push("UNKNOWN_RATIO");
  }
  medium.push("ROW_GAP", "CROSS_ROW_DIFFERENCE");
  if (!columnGiven) medium.push("COLUMN_TOTAL");
  const hard: Di012TaskKind[] = [];
  if (m !== "MISSING_RATE") hard.push("ROW_PERCENT");
  hard.push("CROSS_ROW_RATIO");
  if (!columnGiven) hard.push("COLUMN_AVERAGE");
  return { easy: two ? ["RECOVER_X", "RECOVER_Y"] : ["RECOVER_X"], medium, hard };
}

export type Di012GenerateInput = Readonly<{ seed: string; examProfile?: Di012ExamProfile; language?: Di012Language }>;

export function generateDi012Set(input: Di012GenerateInput): Di012Set {
  const examProfile = input.examProfile ?? "BANKING_MAINS";
  const lang: Di012Language = input.language ?? "en";
  const state = build(input.seed);
  const w = state.context.words[lang], S = SYMBOLS[lang];
  const pool = pools(state);
  const rnd = seededRandom(`${input.seed}:tasks`);
  const easy = shuffle(rnd, pool.easy)[0]!;
  const [m1, m2] = shuffle(rnd, pool.medium);
  const [h1, h2] = shuffle(rnd, pool.hard);
  const plan: [Di012TaskKind, Di012Difficulty][] = [[easy, "Easy"], [m1!, "Medium"], [m2!, "Medium"], [h1!, "Hard"], [h2!, "Hard"]];

  const rows = state.table.map((r, i) => {
    const cell = (c: Col): Di012Cell => state.unknowns.find((k) => k.row === i && k.col === c)?.variable ?? r[c]!;
    return { label: w.rows[i]!, a: cell(0), b: cell(1) };
  });
  const stimulus: Di012Stimulus = {
    kind: "ADVANCED_MISSING_VARIABLE_TABLE", modelKind: state.modelKind, contextId: state.context.id, language: lang,
    title: w.title, instruction: INSTRUCTION[lang], columnA: w.colA, columnB: w.colB, categoryHeader: w.rowHeader,
    conditionHeader: CONDITION_HEADER[lang], unknownSymbols: S, rows, condition: conditionText(state, lang),
  };
  const questions: Di012Question[] = plan.map(([kind, difficulty], i) => {
    const qSeed = `${input.seed}:${kind}:${i}`;
    const d = draftQuestion(state, kind, lang, qSeed);
    const correctIndex = d.options.indexOf(d.answer);
    if (correctIndex < 0 || new Set(d.options).size !== 5) throw new Error(`DI-012 option build failed for ${kind} (${input.seed})`);
    return {
      questionId: `DI-012:${input.seed}:Q${i + 1}`, kind, difficulty, stem: d.stem, options: d.options, correctIndex, answer: d.answer,
      explanation: { keyIdea: KEY_IDEA[state.modelKind][lang], steps: d.steps }, evidence: d.evidence,
    };
  });
  const val = (v: "x" | "y") => { const c = state.unknowns.find((k) => k.variable === v); return c ? state.table[c.row]![c.col]! : undefined; };
  return {
    packageId: "DI-012", setId: `DI-012:${input.seed}`, seed: input.seed, examProfile, language: lang, generationAttempt: state.attempt,
    stimulus, fullTable: state.table.map((r) => [r[0]!, r[1]!] as const),
    solution: { x: val("x")!, y: val("y") }, questions,
  };
}

export const DI012_MODEL_KINDS = Object.freeze([...MODELS]);
export const DI012_TASK_KINDS: readonly Di012TaskKind[] = Object.freeze([
  "RECOVER_X", "RECOVER_Y", "UNKNOWN_SUM", "UNKNOWN_DIFFERENCE", "UNKNOWN_RATIO", "ROW_GAP",
  "CROSS_ROW_DIFFERENCE", "COLUMN_TOTAL", "ROW_PERCENT", "CROSS_ROW_RATIO", "COLUMN_AVERAGE",
] as Di012TaskKind[]);
export const DI012_CONTEXT_IDS = Object.freeze(CONTEXTS.map((c) => c.id));
