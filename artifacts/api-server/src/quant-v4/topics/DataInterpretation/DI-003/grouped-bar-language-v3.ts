import { ratioDisplay } from "../DI-001/exact";
import type { Di003V2BarPoint, Di003V2Explanation, Di003V2TaskKind } from "./grouped-bar-v2-types";

/**
 * DI-003 grouped bar chart, written separately in English, Hindi and Punjabi.
 *
 * Every context is a real-looking exam scenario with named series and
 * categories. Stems and explanations are built per language from the same
 * evidence, so the three languages ask the same thing without one being a
 * translation of another.
 */

export type GroupedLanguage = "en" | "hi" | "pa";
type Gender = "m" | "f";

type Pack = Readonly<{
  title: string;
  instruction: string;
  categories: readonly string[];
  /** Category with its own preposition: "in 2023", "2023 में", "2023 ਵਿੱਚ". */
  at: readonly string[];
  /** Category used as the point of comparison: "than in 2021", "2021 की तुलना में". */
  cmp: readonly string[];
  names: readonly [string, string];
  /** Series with its own preposition: "by Sharma Motors", "शर्मा मोटर्स द्वारा". */
  sp: readonly [string, string];
  /** Series used as the point of comparison (hi/pa); English uses "than" + sp. */
  spCmp: readonly [string, string];
  bothNames: string;
  both: string;
  yAxisLabel: string;
  unit: string;
  gender: Gender;
  verb: string;
  adj: string;
  unitObl: string;
  whichCat: string;
  catWord: string;
  catWords: string;
  perCat: string;
  five: string;
  pairWord: string;
}>;

export type GroupedContext = Readonly<{
  id: string;
  step: number;
  en: Pack;
  hi: Pack;
  pa: Pack;
}>;

const YEARS = ["2021", "2022", "2023", "2024", "2025"] as const;

function ctx(id: string, step: number, en: Pack, hi: Pack, pa: Pack): GroupedContext {
  return { id, step, en, hi, pa };
}

const EN_INSTRUCTION = "Study the chart and answer the questions that follow.";
const HI_INSTRUCTION = "ग्राफ़ का अध्ययन कीजिए और नीचे दिए गए प्रश्नों के उत्तर दीजिए।";
const PA_INSTRUCTION = "ਗ੍ਰਾਫ਼ ਦਾ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।";

const hiAt = (labels: readonly string[], post: string) => labels.map((label) => `${label} ${post}`);
const hiCmp = (labels: readonly string[]) => labels.map((label) => `${label} की तुलना में`);
const paCmp = (labels: readonly string[]) => labels.map((label) => `${label} ਦੇ ਮੁਕਾਬਲੇ`);

function enPack(input: Omit<Pack, "instruction" | "cmp" | "spCmp" | "adj" | "unitObl" | "gender" | "five"> & { at: readonly string[] }): Pack {
  return {
    ...input,
    instruction: EN_INSTRUCTION,
    cmp: input.at.map((at) => `than ${at}`),
    spCmp: [`than ${input.sp[0]}`, `than ${input.sp[1]}`],
    adj: input.verb,
    unitObl: input.unit,
    gender: "m",
    five: `the five ${input.catWords}`,
  };
}

export const GROUPED_CONTEXTS: readonly GroupedContext[] = [
  ctx(
    "ANNUAL_SALES",
    20,
    enPack({
      title: "Cars sold by Sharma Motors and Gill Motors, 2021–2025",
      categories: YEARS, at: YEARS.map((y) => `in ${y}`),
      names: ["Sharma Motors", "Gill Motors"], sp: ["by Sharma Motors", "by Gill Motors"],
      bothNames: "by Sharma Motors and Gill Motors", both: "by the two dealers",
      yAxisLabel: "Cars sold", unit: "cars", verb: "sold",
      whichCat: "In which year", catWord: "year", catWords: "years", perCat: "per year", pairWord: "dealers",
    }),
    {
      title: "शर्मा मोटर्स और गिल मोटर्स द्वारा बेची गई कारें, 2021–2025", instruction: HI_INSTRUCTION,
      categories: YEARS, at: hiAt(YEARS, "में"), cmp: hiCmp(YEARS),
      names: ["शर्मा मोटर्स", "गिल मोटर्स"], sp: ["शर्मा मोटर्स द्वारा", "गिल मोटर्स द्वारा"], spCmp: ["शर्मा मोटर्स की तुलना में", "गिल मोटर्स की तुलना में"],
      bothNames: "शर्मा मोटर्स और गिल मोटर्स द्वारा", both: "दोनों डीलरों द्वारा",
      yAxisLabel: "बेची गई कारें", unit: "कारें", gender: "f", verb: "बेची गईं", adj: "बेची गई", unitObl: "कारों",
      whichCat: "किस वर्ष", catWord: "वर्ष", catWords: "वर्षों", perCat: "प्रति वर्ष", five: "पाँच वर्षों", pairWord: "डीलरों",
    },
    {
      title: "ਸ਼ਰਮਾ ਮੋਟਰਜ਼ ਅਤੇ ਗਿੱਲ ਮੋਟਰਜ਼ ਵੱਲੋਂ ਵੇਚੀਆਂ ਕਾਰਾਂ, 2021–2025", instruction: PA_INSTRUCTION,
      categories: YEARS, at: hiAt(YEARS, "ਵਿੱਚ"), cmp: paCmp(YEARS),
      names: ["ਸ਼ਰਮਾ ਮੋਟਰਜ਼", "ਗਿੱਲ ਮੋਟਰਜ਼"], sp: ["ਸ਼ਰਮਾ ਮੋਟਰਜ਼ ਵੱਲੋਂ", "ਗਿੱਲ ਮੋਟਰਜ਼ ਵੱਲੋਂ"], spCmp: ["ਸ਼ਰਮਾ ਮੋਟਰਜ਼ ਦੇ ਮੁਕਾਬਲੇ", "ਗਿੱਲ ਮੋਟਰਜ਼ ਦੇ ਮੁਕਾਬਲੇ"],
      bothNames: "ਸ਼ਰਮਾ ਮੋਟਰਜ਼ ਅਤੇ ਗਿੱਲ ਮੋਟਰਜ਼ ਵੱਲੋਂ", both: "ਦੋਵਾਂ ਡੀਲਰਾਂ ਵੱਲੋਂ",
      yAxisLabel: "ਵੇਚੀਆਂ ਕਾਰਾਂ", unit: "ਕਾਰਾਂ", gender: "f", verb: "ਵੇਚੀਆਂ ਗਈਆਂ", adj: "ਵੇਚੀਆਂ ਗਈਆਂ", unitObl: "ਕਾਰਾਂ",
      whichCat: "ਕਿਹੜੇ ਸਾਲ", catWord: "ਸਾਲ", catWords: "ਸਾਲਾਂ", perCat: "ਪ੍ਰਤੀ ਸਾਲ", five: "ਪੰਜ ਸਾਲਾਂ", pairWord: "ਡੀਲਰਾਂ",
    },
  ),
  ctx(
    "MONTHLY_PRODUCTION",
    25,
    enPack({
      title: "Tractors made at the Mohali and Rajpura plants, January–May",
      categories: ["January", "February", "March", "April", "May"], at: ["in January", "in February", "in March", "in April", "in May"],
      names: ["Mohali plant", "Rajpura plant"], sp: ["at the Mohali plant", "at the Rajpura plant"],
      bothNames: "at the Mohali and Rajpura plants", both: "at the two plants",
      yAxisLabel: "Tractors made", unit: "tractors", verb: "made",
      whichCat: "In which month", catWord: "month", catWords: "months", perCat: "per month", pairWord: "plants",
    }),
    {
      title: "मोहाली और राजपुरा संयंत्रों में बने ट्रैक्टर, जनवरी से मई", instruction: HI_INSTRUCTION,
      categories: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई"], at: hiAt(["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई"], "में"), cmp: hiCmp(["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई"]),
      names: ["मोहाली संयंत्र", "राजपुरा संयंत्र"], sp: ["मोहाली संयंत्र में", "राजपुरा संयंत्र में"], spCmp: ["मोहाली संयंत्र की तुलना में", "राजपुरा संयंत्र की तुलना में"],
      bothNames: "मोहाली और राजपुरा संयंत्रों में", both: "दोनों संयंत्रों में",
      yAxisLabel: "बने ट्रैक्टर", unit: "ट्रैक्टर", gender: "m", verb: "बनाए गए", adj: "बनाए गए", unitObl: "ट्रैक्टरों",
      whichCat: "किस महीने", catWord: "महीने", catWords: "महीनों", perCat: "प्रति माह", five: "पाँच महीनों", pairWord: "संयंत्रों",
    },
    {
      title: "ਮੋਹਾਲੀ ਅਤੇ ਰਾਜਪੁਰਾ ਪਲਾਂਟਾਂ ਵਿੱਚ ਬਣੇ ਟਰੈਕਟਰ, ਜਨਵਰੀ ਤੋਂ ਮਈ", instruction: PA_INSTRUCTION,
      categories: ["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ"], at: hiAt(["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ"], "ਵਿੱਚ"), cmp: paCmp(["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ"]),
      names: ["ਮੋਹਾਲੀ ਪਲਾਂਟ", "ਰਾਜਪੁਰਾ ਪਲਾਂਟ"], sp: ["ਮੋਹਾਲੀ ਪਲਾਂਟ ਵਿੱਚ", "ਰਾਜਪੁਰਾ ਪਲਾਂਟ ਵਿੱਚ"], spCmp: ["ਮੋਹਾਲੀ ਪਲਾਂਟ ਦੇ ਮੁਕਾਬਲੇ", "ਰਾਜਪੁਰਾ ਪਲਾਂਟ ਦੇ ਮੁਕਾਬਲੇ"],
      bothNames: "ਮੋਹਾਲੀ ਅਤੇ ਰਾਜਪੁਰਾ ਪਲਾਂਟਾਂ ਵਿੱਚ", both: "ਦੋਵਾਂ ਪਲਾਂਟਾਂ ਵਿੱਚ",
      yAxisLabel: "ਬਣੇ ਟਰੈਕਟਰ", unit: "ਟਰੈਕਟਰ", gender: "m", verb: "ਬਣਾਏ ਗਏ", adj: "ਬਣਾਏ ਗਏ", unitObl: "ਟਰੈਕਟਰਾਂ",
      whichCat: "ਕਿਹੜੇ ਮਹੀਨੇ", catWord: "ਮਹੀਨੇ", catWords: "ਮਹੀਨਿਆਂ", perCat: "ਪ੍ਰਤੀ ਮਹੀਨਾ", five: "ਪੰਜ ਮਹੀਨਿਆਂ", pairWord: "ਪਲਾਂਟਾਂ",
    },
  ),
  ctx(
    "TEST_SELECTIONS",
    15,
    enPack({
      title: "Candidates selected in the Clerk and PO exams at five centres",
      categories: ["Amritsar", "Ludhiana", "Jalandhar", "Patiala", "Bathinda"], at: ["at Amritsar", "at Ludhiana", "at Jalandhar", "at Patiala", "at Bathinda"],
      names: ["Clerk exam", "PO exam"], sp: ["in the Clerk exam", "in the PO exam"],
      bothNames: "in the Clerk and PO exams", both: "in the two exams",
      yAxisLabel: "Candidates selected", unit: "candidates", verb: "selected",
      whichCat: "At which centre", catWord: "centre", catWords: "centres", perCat: "per centre", pairWord: "exams",
    }),
    {
      title: "पाँच केंद्रों पर क्लर्क और पीओ परीक्षाओं में चुने गए अभ्यर्थी", instruction: HI_INSTRUCTION,
      categories: ["अमृतसर", "लुधियाना", "जालंधर", "पटियाला", "बठिंडा"], at: hiAt(["अमृतसर", "लुधियाना", "जालंधर", "पटियाला", "बठिंडा"], "केंद्र पर"), cmp: hiCmp(["अमृतसर", "लुधियाना", "जालंधर", "पटियाला", "बठिंडा"]),
      names: ["क्लर्क परीक्षा", "पीओ परीक्षा"], sp: ["क्लर्क परीक्षा में", "पीओ परीक्षा में"], spCmp: ["क्लर्क परीक्षा की तुलना में", "पीओ परीक्षा की तुलना में"],
      bothNames: "क्लर्क और पीओ परीक्षाओं में", both: "दोनों परीक्षाओं में",
      yAxisLabel: "चुने गए अभ्यर्थी", unit: "अभ्यर्थी", gender: "m", verb: "चुने गए", adj: "चुने गए", unitObl: "अभ्यर्थियों",
      whichCat: "किस केंद्र पर", catWord: "केंद्र", catWords: "केंद्रों", perCat: "प्रति केंद्र", five: "पाँच केंद्रों", pairWord: "परीक्षाओं",
    },
    {
      title: "ਪੰਜ ਕੇਂਦਰਾਂ ਉੱਤੇ ਕਲਰਕ ਅਤੇ ਪੀਓ ਪ੍ਰੀਖਿਆਵਾਂ ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ", instruction: PA_INSTRUCTION,
      categories: ["ਅੰਮ੍ਰਿਤਸਰ", "ਲੁਧਿਆਣਾ", "ਜਲੰਧਰ", "ਪਟਿਆਲਾ", "ਬਠਿੰਡਾ"], at: hiAt(["ਅੰਮ੍ਰਿਤਸਰ", "ਲੁਧਿਆਣਾ", "ਜਲੰਧਰ", "ਪਟਿਆਲਾ", "ਬਠਿੰਡਾ"], "ਕੇਂਦਰ ਉੱਤੇ"), cmp: paCmp(["ਅੰਮ੍ਰਿਤਸਰ", "ਲੁਧਿਆਣਾ", "ਜਲੰਧਰ", "ਪਟਿਆਲਾ", "ਬਠਿੰਡਾ"]),
      names: ["ਕਲਰਕ ਪ੍ਰੀਖਿਆ", "ਪੀਓ ਪ੍ਰੀਖਿਆ"], sp: ["ਕਲਰਕ ਪ੍ਰੀਖਿਆ ਵਿੱਚ", "ਪੀਓ ਪ੍ਰੀਖਿਆ ਵਿੱਚ"], spCmp: ["ਕਲਰਕ ਪ੍ਰੀਖਿਆ ਦੇ ਮੁਕਾਬਲੇ", "ਪੀਓ ਪ੍ਰੀਖਿਆ ਦੇ ਮੁਕਾਬਲੇ"],
      bothNames: "ਕਲਰਕ ਅਤੇ ਪੀਓ ਪ੍ਰੀਖਿਆਵਾਂ ਵਿੱਚ", both: "ਦੋਵਾਂ ਪ੍ਰੀਖਿਆਵਾਂ ਵਿੱਚ",
      yAxisLabel: "ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ", unit: "ਉਮੀਦਵਾਰ", gender: "m", verb: "ਚੁਣੇ ਗਏ", adj: "ਚੁਣੇ ਗਏ", unitObl: "ਉਮੀਦਵਾਰਾਂ",
      whichCat: "ਕਿਹੜੇ ਕੇਂਦਰ ਉੱਤੇ", catWord: "ਕੇਂਦਰ", catWords: "ਕੇਂਦਰਾਂ", perCat: "ਪ੍ਰਤੀ ਕੇਂਦਰ", five: "ਪੰਜ ਕੇਂਦਰਾਂ", pairWord: "ਪ੍ਰੀਖਿਆਵਾਂ",
    },
  ),
  ctx(
    "LIBRARY_ISSUES",
    30,
    enPack({
      title: "Books issued from the story-book and textbook sections of a library, July–November",
      categories: ["July", "August", "September", "October", "November"], at: ["in July", "in August", "in September", "in October", "in November"],
      names: ["Story-book section", "Textbook section"], sp: ["from the story-book section", "from the textbook section"],
      bothNames: "from the story-book and textbook sections", both: "from the two sections",
      yAxisLabel: "Books issued", unit: "books", verb: "issued",
      whichCat: "In which month", catWord: "month", catWords: "months", perCat: "per month", pairWord: "sections",
    }),
    {
      title: "पुस्तकालय के कहानी अनुभाग और पाठ्यपुस्तक अनुभाग से जारी पुस्तकें, जुलाई से नवंबर", instruction: HI_INSTRUCTION,
      categories: ["जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर"], at: hiAt(["जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर"], "में"), cmp: hiCmp(["जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर"]),
      names: ["कहानी अनुभाग", "पाठ्यपुस्तक अनुभाग"], sp: ["कहानी अनुभाग से", "पाठ्यपुस्तक अनुभाग से"], spCmp: ["कहानी अनुभाग की तुलना में", "पाठ्यपुस्तक अनुभाग की तुलना में"],
      bothNames: "कहानी अनुभाग और पाठ्यपुस्तक अनुभाग से", both: "दोनों अनुभागों से",
      yAxisLabel: "जारी पुस्तकें", unit: "पुस्तकें", gender: "f", verb: "जारी की गईं", adj: "जारी की गई", unitObl: "पुस्तकों",
      whichCat: "किस महीने", catWord: "महीने", catWords: "महीनों", perCat: "प्रति माह", five: "पाँच महीनों", pairWord: "अनुभागों",
    },
    {
      title: "ਲਾਇਬ੍ਰੇਰੀ ਦੇ ਕਹਾਣੀ ਭਾਗ ਅਤੇ ਪਾਠ-ਪੁਸਤਕ ਭਾਗ ਤੋਂ ਜਾਰੀ ਕਿਤਾਬਾਂ, ਜੁਲਾਈ ਤੋਂ ਨਵੰਬਰ", instruction: PA_INSTRUCTION,
      categories: ["ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ"], at: hiAt(["ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ"], "ਵਿੱਚ"), cmp: paCmp(["ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ"]),
      names: ["ਕਹਾਣੀ ਭਾਗ", "ਪਾਠ-ਪੁਸਤਕ ਭਾਗ"], sp: ["ਕਹਾਣੀ ਭਾਗ ਤੋਂ", "ਪਾਠ-ਪੁਸਤਕ ਭਾਗ ਤੋਂ"], spCmp: ["ਕਹਾਣੀ ਭਾਗ ਦੇ ਮੁਕਾਬਲੇ", "ਪਾਠ-ਪੁਸਤਕ ਭਾਗ ਦੇ ਮੁਕਾਬਲੇ"],
      bothNames: "ਕਹਾਣੀ ਭਾਗ ਅਤੇ ਪਾਠ-ਪੁਸਤਕ ਭਾਗ ਤੋਂ", both: "ਦੋਵਾਂ ਭਾਗਾਂ ਤੋਂ",
      yAxisLabel: "ਜਾਰੀ ਕਿਤਾਬਾਂ", unit: "ਕਿਤਾਬਾਂ", gender: "f", verb: "ਜਾਰੀ ਕੀਤੀਆਂ ਗਈਆਂ", adj: "ਜਾਰੀ ਕੀਤੀਆਂ ਗਈਆਂ", unitObl: "ਕਿਤਾਬਾਂ",
      whichCat: "ਕਿਹੜੇ ਮਹੀਨੇ", catWord: "ਮਹੀਨੇ", catWords: "ਮਹੀਨਿਆਂ", perCat: "ਪ੍ਰਤੀ ਮਹੀਨਾ", five: "ਪੰਜ ਮਹੀਨਿਆਂ", pairWord: "ਭਾਗਾਂ",
    },
  ),
  ctx(
    "TICKET_SALES",
    40,
    enPack({
      title: "Bus tickets sold on the Chandigarh and Delhi routes, Monday–Friday",
      categories: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], at: ["on Monday", "on Tuesday", "on Wednesday", "on Thursday", "on Friday"],
      names: ["Chandigarh route", "Delhi route"], sp: ["on the Chandigarh route", "on the Delhi route"],
      bothNames: "on the Chandigarh and Delhi routes", both: "on the two routes",
      yAxisLabel: "Tickets sold", unit: "tickets", verb: "sold",
      whichCat: "On which day", catWord: "day", catWords: "days", perCat: "per day", pairWord: "routes",
    }),
    {
      title: "चंडीगढ़ और दिल्ली मार्गों पर बेचे गए बस टिकट, सोमवार से शुक्रवार", instruction: HI_INSTRUCTION,
      categories: ["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार"], at: hiAt(["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार"], "को"), cmp: hiCmp(["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार"]),
      names: ["चंडीगढ़ मार्ग", "दिल्ली मार्ग"], sp: ["चंडीगढ़ मार्ग पर", "दिल्ली मार्ग पर"], spCmp: ["चंडीगढ़ मार्ग की तुलना में", "दिल्ली मार्ग की तुलना में"],
      bothNames: "चंडीगढ़ और दिल्ली मार्गों पर", both: "दोनों मार्गों पर",
      yAxisLabel: "बेचे गए टिकट", unit: "टिकट", gender: "m", verb: "बेचे गए", adj: "बेचे गए", unitObl: "टिकटों",
      whichCat: "किस दिन", catWord: "दिन", catWords: "दिनों", perCat: "प्रति दिन", five: "पाँच दिनों", pairWord: "मार्गों",
    },
    {
      title: "ਚੰਡੀਗੜ੍ਹ ਅਤੇ ਦਿੱਲੀ ਰੂਟਾਂ ਉੱਤੇ ਵੇਚੀਆਂ ਬੱਸ ਟਿਕਟਾਂ, ਸੋਮਵਾਰ ਤੋਂ ਸ਼ੁੱਕਰਵਾਰ", instruction: PA_INSTRUCTION,
      categories: ["ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ"], at: hiAt(["ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ"], "ਨੂੰ"), cmp: paCmp(["ਸੋਮਵਾਰ", "ਮੰਗਲਵਾਰ", "ਬੁੱਧਵਾਰ", "ਵੀਰਵਾਰ", "ਸ਼ੁੱਕਰਵਾਰ"]),
      names: ["ਚੰਡੀਗੜ੍ਹ ਰੂਟ", "ਦਿੱਲੀ ਰੂਟ"], sp: ["ਚੰਡੀਗੜ੍ਹ ਰੂਟ ਉੱਤੇ", "ਦਿੱਲੀ ਰੂਟ ਉੱਤੇ"], spCmp: ["ਚੰਡੀਗੜ੍ਹ ਰੂਟ ਦੇ ਮੁਕਾਬਲੇ", "ਦਿੱਲੀ ਰੂਟ ਦੇ ਮੁਕਾਬਲੇ"],
      bothNames: "ਚੰਡੀਗੜ੍ਹ ਅਤੇ ਦਿੱਲੀ ਰੂਟਾਂ ਉੱਤੇ", both: "ਦੋਵਾਂ ਰੂਟਾਂ ਉੱਤੇ",
      yAxisLabel: "ਵੇਚੀਆਂ ਟਿਕਟਾਂ", unit: "ਟਿਕਟਾਂ", gender: "f", verb: "ਵੇਚੀਆਂ ਗਈਆਂ", adj: "ਵੇਚੀਆਂ ਗਈਆਂ", unitObl: "ਟਿਕਟਾਂ",
      whichCat: "ਕਿਹੜੇ ਦਿਨ", catWord: "ਦਿਨ", catWords: "ਦਿਨਾਂ", perCat: "ਪ੍ਰਤੀ ਦਿਨ", five: "ਪੰਜ ਦਿਨਾਂ", pairWord: "ਰੂਟਾਂ",
    },
  ),
  ctx(
    "PACKAGE_DISPATCH",
    50,
    enPack({
      title: "Parcels dispatched from the Mohali and Zirakpur warehouses over five weeks",
      categories: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"], at: ["in Week 1", "in Week 2", "in Week 3", "in Week 4", "in Week 5"],
      names: ["Mohali warehouse", "Zirakpur warehouse"], sp: ["from the Mohali warehouse", "from the Zirakpur warehouse"],
      bothNames: "from the Mohali and Zirakpur warehouses", both: "from the two warehouses",
      yAxisLabel: "Parcels dispatched", unit: "parcels", verb: "dispatched",
      whichCat: "In which week", catWord: "week", catWords: "weeks", perCat: "per week", pairWord: "warehouses",
    }),
    {
      title: "पाँच सप्ताहों में मोहाली और ज़ीरकपुर गोदामों से भेजे गए पार्सल", instruction: HI_INSTRUCTION,
      categories: ["सप्ताह 1", "सप्ताह 2", "सप्ताह 3", "सप्ताह 4", "सप्ताह 5"], at: hiAt(["सप्ताह 1", "सप्ताह 2", "सप्ताह 3", "सप्ताह 4", "सप्ताह 5"], "में"), cmp: hiCmp(["सप्ताह 1", "सप्ताह 2", "सप्ताह 3", "सप्ताह 4", "सप्ताह 5"]),
      names: ["मोहाली गोदाम", "ज़ीरकपुर गोदाम"], sp: ["मोहाली गोदाम से", "ज़ीरकपुर गोदाम से"], spCmp: ["मोहाली गोदाम की तुलना में", "ज़ीरकपुर गोदाम की तुलना में"],
      bothNames: "मोहाली और ज़ीरकपुर गोदामों से", both: "दोनों गोदामों से",
      yAxisLabel: "भेजे गए पार्सल", unit: "पार्सल", gender: "m", verb: "भेजे गए", adj: "भेजे गए", unitObl: "पार्सलों",
      whichCat: "किस सप्ताह", catWord: "सप्ताह", catWords: "सप्ताहों", perCat: "प्रति सप्ताह", five: "पाँच सप्ताहों", pairWord: "गोदामों",
    },
    {
      title: "ਪੰਜ ਹਫ਼ਤਿਆਂ ਵਿੱਚ ਮੋਹਾਲੀ ਅਤੇ ਜ਼ੀਰਕਪੁਰ ਗੋਦਾਮਾਂ ਤੋਂ ਭੇਜੇ ਗਏ ਪਾਰਸਲ", instruction: PA_INSTRUCTION,
      categories: ["ਹਫ਼ਤਾ 1", "ਹਫ਼ਤਾ 2", "ਹਫ਼ਤਾ 3", "ਹਫ਼ਤਾ 4", "ਹਫ਼ਤਾ 5"], at: hiAt(["ਹਫ਼ਤਾ 1", "ਹਫ਼ਤਾ 2", "ਹਫ਼ਤਾ 3", "ਹਫ਼ਤਾ 4", "ਹਫ਼ਤਾ 5"], "ਵਿੱਚ"), cmp: paCmp(["ਹਫ਼ਤਾ 1", "ਹਫ਼ਤਾ 2", "ਹਫ਼ਤਾ 3", "ਹਫ਼ਤਾ 4", "ਹਫ਼ਤਾ 5"]),
      names: ["ਮੋਹਾਲੀ ਗੋਦਾਮ", "ਜ਼ੀਰਕਪੁਰ ਗੋਦਾਮ"], sp: ["ਮੋਹਾਲੀ ਗੋਦਾਮ ਤੋਂ", "ਜ਼ੀਰਕਪੁਰ ਗੋਦਾਮ ਤੋਂ"], spCmp: ["ਮੋਹਾਲੀ ਗੋਦਾਮ ਦੇ ਮੁਕਾਬਲੇ", "ਜ਼ੀਰਕਪੁਰ ਗੋਦਾਮ ਦੇ ਮੁਕਾਬਲੇ"],
      bothNames: "ਮੋਹਾਲੀ ਅਤੇ ਜ਼ੀਰਕਪੁਰ ਗੋਦਾਮਾਂ ਤੋਂ", both: "ਦੋਵਾਂ ਗੋਦਾਮਾਂ ਤੋਂ",
      yAxisLabel: "ਭੇਜੇ ਗਏ ਪਾਰਸਲ", unit: "ਪਾਰਸਲ", gender: "m", verb: "ਭੇਜੇ ਗਏ", adj: "ਭੇਜੇ ਗਏ", unitObl: "ਪਾਰਸਲਾਂ",
      whichCat: "ਕਿਹੜੇ ਹਫ਼ਤੇ", catWord: "ਹਫ਼ਤੇ", catWords: "ਹਫ਼ਤਿਆਂ", perCat: "ਪ੍ਰਤੀ ਹਫ਼ਤਾ", five: "ਪੰਜ ਹਫ਼ਤਿਆਂ", pairWord: "ਗੋਦਾਮਾਂ",
    },
  ),
];

export function groupedContext(id: string): GroupedContext {
  const found = GROUPED_CONTEXTS.find((context) => context.id === id);
  if (!found) throw new Error(`DI-003 grouped bar has no context '${id}'.`);
  return found;
}

export function groupedPack(id: string, language: GroupedLanguage): Pack {
  return groupedContext(id)[language];
}

export function groupedDescription(id: string, language: GroupedLanguage) {
  const p = groupedPack(id, language);
  if (language === "en") return `${p.title}. Each ${p.catWord} shows the ${p.names[0]} and ${p.names[1]} figures side by side.`;
  if (language === "hi") return `${p.title}। ग्राफ़ में हर ${p.catWord} के लिए ${p.names[0]} और ${p.names[1]} के आँकड़े साथ-साथ दिखाए गए हैं।`;
  return `${p.title}। ਗ੍ਰਾਫ਼ ਵਿੱਚ ਹਰ ${p.catWord} ਲਈ ${p.names[0]} ਅਤੇ ${p.names[1]} ਦੇ ਅੰਕੜੇ ਨਾਲ-ਨਾਲ ਦਿਖਾਏ ਗਏ ਹਨ।`;
}

// ---------------------------------------------------------------------------
// Shared arithmetic helpers
// ---------------------------------------------------------------------------

type Evidence = Readonly<Record<string, string | number>>;
const SERIES_INDEX = (seriesId: unknown) => (seriesId === "SERIES_A" ? 0 : 1);
const valueOf = (points: readonly Di003V2BarPoint[], series: number, index: number) => (series === 0 ? points[index]!.seriesA : points[index]!.seriesB);
const seriesTotal = (points: readonly Di003V2BarPoint[], series: number) => points.reduce((sum, _p, index) => sum + valueOf(points, series, index), 0);
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const isExactPercent = (numerator: number, denominator: number) => (numerator * 100) % denominator === 0;
const percentText = (numerator: number, denominator: number) => `${Math.round((numerator * 100) / denominator)}%`;
function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

/** Whether the percentage asked by a question is a whole number (so no "approximately"). */
export function groupedPercentIsExact(kind: Di003V2TaskKind, points: readonly Di003V2BarPoint[], e: Evidence) {
  if (kind === "PERCENT_CHANGE_WITHIN_SERIES") {
    const lower = valueOf(points, 0, Number(e.lowerIndex));
    const higher = valueOf(points, 0, Number(e.higherIndex));
    return isExactPercent(higher - lower, lower);
  }
  if (kind === "CATEGORY_SHARE_OF_SERIES_TOTAL") {
    const series = SERIES_INDEX(e.seriesId);
    return isExactPercent(valueOf(points, series, Number(e.categoryIndex)), seriesTotal(points, series));
  }
  if (kind === "TOTAL_SERIES_PERCENT_EXCESS") {
    const a = seriesTotal(points, 0);
    const b = seriesTotal(points, 1);
    return isExactPercent(a - b, b);
  }
  return true;
}

// ---------------------------------------------------------------------------
// Stems
// ---------------------------------------------------------------------------

/**
 * Three stem wordings for a question, in one language. The caller picks one
 * by surface index, so all three languages use the same surface.
 */
export function groupedStems(kind: Di003V2TaskKind, language: GroupedLanguage, contextId: string, points: readonly Di003V2BarPoint[], e: Evidence): readonly [string, string, string] {
  const p = groupedPack(contextId, language);
  const u = p.unit;
  const v = p.verb;
  const K = language === "hi" ? (p.gender === "f" ? "कितनी" : "कितने") : language === "pa" ? (p.gender === "f" ? "ਕਿੰਨੀਆਂ" : "ਕਿੰਨੇ") : "";
  const exact = groupedPercentIsExact(kind, points, e);
  const apEn = exact ? "" : "approximately ";
  const apHi = exact ? "" : "लगभग ";
  const apPa = exact ? "" : "ਲਗਭਗ ";
  const pick = (en: readonly [string, string, string], hi: readonly [string, string, string], pa: readonly [string, string, string]) => (language === "en" ? en : language === "hi" ? hi : pa);

  switch (kind) {
    case "DIRECT_BAR_VALUE": {
      const s = SERIES_INDEX(e.seriesId);
      const c = Number(e.categoryIndex);
      return pick(
        [`How many ${u} were ${v} ${p.sp[s]} ${p.at[c]}?`, `According to the chart, how many ${u} were ${v} ${p.sp[s]} ${p.at[c]}?`, `${capital(p.at[c]!)}, how many ${u} were ${v} ${p.sp[s]}?`],
        [`${p.at[c]} ${p.sp[s]} ${K} ${u} ${v}?`, `ग्राफ़ के अनुसार, ${p.at[c]} ${p.sp[s]} ${K} ${u} ${v}?`, `${p.at[c]} ${p.sp[s]} कुल ${K} ${u} ${v}?`],
        [`${p.at[c]} ${p.sp[s]} ${K} ${u} ${v}?`, `ਗ੍ਰਾਫ਼ ਅਨੁਸਾਰ, ${p.at[c]} ${p.sp[s]} ${K} ${u} ${v}?`, `${p.at[c]} ${p.sp[s]} ਕੁੱਲ ${K} ${u} ${v}?`],
      );
    }
    case "HIGHEST_CATEGORY_FOR_SERIES":
    case "LOWEST_CATEGORY_FOR_SERIES": {
      const s = SERIES_INDEX(e.seriesId);
      const high = kind === "HIGHEST_CATEGORY_FOR_SERIES";
      const enMost = high ? "the most" : "the fewest";
      const enPeak = high ? "highest" : "lowest";
      const hiMost = high ? "सबसे अधिक" : "सबसे कम";
      const paMost = high ? "ਸਭ ਤੋਂ ਵੱਧ" : "ਸਭ ਤੋਂ ਘੱਟ";
      return pick(
        [`${p.whichCat} were ${enMost} ${u} ${v} ${p.sp[s]}?`, `${p.whichCat} was the number of ${u} ${v} ${p.sp[s]} at its ${enPeak}?`, `According to the chart, ${p.whichCat.charAt(0).toLowerCase()}${p.whichCat.slice(1)} were ${enMost} ${u} ${v} ${p.sp[s]}?`],
        [`${p.whichCat} ${p.sp[s]} ${hiMost} ${u} ${v}?`, `${p.sp[s]} ${hiMost} ${u} ${p.whichCat} ${v}?`, `ग्राफ़ के अनुसार, ${p.whichCat} ${p.sp[s]} ${hiMost} ${u} ${v}?`],
        [`${p.whichCat} ${p.sp[s]} ${paMost} ${u} ${v}?`, `${p.sp[s]} ${paMost} ${u} ${p.whichCat} ${v}?`, `ਗ੍ਰਾਫ਼ ਅਨੁਸਾਰ, ${p.whichCat} ${p.sp[s]} ${paMost} ${u} ${v}?`],
      );
    }
    case "CROSS_SERIES_DIFFERENCE": {
      const c = Number(e.categoryIndex);
      const L = points[c]!.seriesA >= points[c]!.seriesB ? 0 : 1;
      const S = 1 - L;
      return pick(
        [`How many more ${u} were ${v} ${p.sp[L]} than ${p.sp[S]} ${p.at[c]}?`, `What is the difference between the numbers of ${u} ${v} ${p.sp[0]} and ${p.sp[1]} ${p.at[c]}?`, `${capital(p.at[c]!)}, how many fewer ${u} were ${v} ${p.sp[S]} than ${p.sp[L]}?`],
        [`${p.at[c]} ${p.sp[L]} ${p.spCmp[S]} ${K} अधिक ${u} ${v}?`, `${p.at[c]} ${p.bothNames} ${p.adj} ${p.unitObl} की संख्या में कितना अंतर है?`, `${p.at[c]} ${p.sp[S]} ${p.spCmp[L]} ${K} कम ${u} ${v}?`],
        [`${p.at[c]} ${p.sp[L]} ${p.spCmp[S]} ${K} ਵੱਧ ${u} ${v}?`, `${p.at[c]} ${p.bothNames} ${p.adj} ${p.unitObl} ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੈ?`, `${p.at[c]} ${p.sp[S]} ${p.spCmp[L]} ${K} ਘੱਟ ${u} ${v}?`],
      );
    }
    case "COMBINED_CATEGORY_TOTAL": {
      const c = Number(e.categoryIndex);
      return pick(
        [`How many ${u} were ${v} ${p.both} together ${p.at[c]}?`, `What was the total number of ${u} ${v} ${p.bothNames} ${p.at[c]}?`, `${capital(p.at[c]!)}, how many ${u} were ${v} ${p.bothNames} in all?`],
        [`${p.at[c]} ${p.both} कुल ${K} ${u} ${v}?`, `${p.at[c]} ${p.bothNames} मिलाकर ${K} ${u} ${v}?`, `${p.at[c]} ${p.both} ${p.adj} ${p.unitObl} की कुल संख्या कितनी है?`],
        [`${p.at[c]} ${p.both} ਕੁੱਲ ${K} ${u} ${v}?`, `${p.at[c]} ${p.bothNames} ਮਿਲਾ ਕੇ ${K} ${u} ${v}?`, `${p.at[c]} ${p.both} ${p.adj} ${p.unitObl} ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`],
      );
    }
    case "WITHIN_SERIES_DIFFERENCE": {
      const s = SERIES_INDEX(e.seriesId);
      const c1 = Number(e.firstIndex);
      const c2 = Number(e.secondIndex);
      const [L, S] = valueOf(points, s, c1) >= valueOf(points, s, c2) ? [c1, c2] : [c2, c1];
      return pick(
        [`How many more ${u} were ${v} ${p.sp[s]} ${p.at[L]} than ${p.at[S]}?`, `What is the difference between the numbers of ${u} ${v} ${p.sp[s]} ${p.at[c1]} and ${p.at[c2]}?`, `How many fewer ${u} were ${v} ${p.sp[s]} ${p.at[S]} than ${p.at[L]}?`],
        [`${p.sp[s]} ${p.at[L]} ${p.cmp[S]} ${K} अधिक ${u} ${v}?`, `${p.sp[s]} ${p.at[c1]} और ${p.at[c2]} ${p.adj} ${p.unitObl} की संख्या में कितना अंतर है?`, `${p.sp[s]} ${p.at[S]} ${p.cmp[L]} ${K} कम ${u} ${v}?`],
        [`${p.sp[s]} ${p.at[L]} ${p.cmp[S]} ${K} ਵੱਧ ${u} ${v}?`, `${p.sp[s]} ${p.at[c1]} ਅਤੇ ${p.at[c2]} ${p.adj} ${p.unitObl} ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੈ?`, `${p.sp[s]} ${p.at[S]} ${p.cmp[L]} ${K} ਘੱਟ ${u} ${v}?`],
      );
    }
    case "CATEGORY_RATIO_WITHIN_SERIES": {
      const s = SERIES_INDEX(e.seriesId);
      const c1 = Number(e.firstIndex);
      const c2 = Number(e.secondIndex);
      return pick(
        [`What is the ratio of the number of ${u} ${v} ${p.sp[s]} ${p.at[c1]} to the number ${v} ${p.at[c2]}?`, `In what ratio are the numbers of ${u} ${v} ${p.sp[s]} ${p.at[c1]} and ${p.at[c2]}?`, `What is the ratio of ${u} ${v} ${p.sp[s]} ${p.at[c1]} to those ${v} ${p.at[c2]}?`],
        [`${p.sp[s]} ${p.at[c1]} और ${p.at[c2]} ${p.adj} ${p.unitObl} की संख्या का अनुपात क्या है?`, `${p.sp[s]} ${p.adj} ${p.unitObl} की संख्या ${p.at[c1]} और ${p.at[c2]} किस अनुपात में थी?`, `${p.sp[s]} ${p.at[c1]} ${p.adj} ${p.unitObl} और ${p.at[c2]} ${p.adj} ${p.unitObl} की संख्या का अनुपात क्या है?`],
        [`${p.sp[s]} ${p.at[c1]} ਅਤੇ ${p.at[c2]} ${p.adj} ${p.unitObl} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, `${p.sp[s]} ${p.adj} ${p.unitObl} ਦੀ ਗਿਣਤੀ ${p.at[c1]} ਅਤੇ ${p.at[c2]} ਕਿਹੜੇ ਅਨੁਪਾਤ ਵਿੱਚ ਸੀ?`, `${p.sp[s]} ${p.at[c1]} ${p.adj} ${p.unitObl} ਅਤੇ ${p.at[c2]} ${p.adj} ${p.unitObl} ਦੀ ਗਿਣਤੀ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`],
      );
    }
    case "SERIES_AVERAGE": {
      const s = SERIES_INDEX(e.seriesId);
      return pick(
        [`On average, how many ${u} were ${v} ${p.sp[s]} ${p.perCat}?`, `What was the average number of ${u} ${v} ${p.sp[s]} ${p.perCat}?`, `Over ${p.five}, how many ${u} were ${v} ${p.sp[s]} ${p.perCat} on average?`],
        [`${p.sp[s]} ${p.perCat} औसतन ${K} ${u} ${v}?`, `${p.five} में ${p.sp[s]} ${p.adj} ${p.unitObl} की औसत संख्या कितनी है?`, `${p.five} में ${p.sp[s]} औसतन ${p.perCat} ${K} ${u} ${v}?`],
        [`${p.sp[s]} ${p.perCat} ਔਸਤਨ ${K} ${u} ${v}?`, `${p.five} ਵਿੱਚ ${p.sp[s]} ${p.adj} ${p.unitObl} ਦੀ ਔਸਤ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`, `${p.five} ਵਿੱਚ ${p.sp[s]} ਔਸਤਨ ${p.perCat} ${K} ${u} ${v}?`],
      );
    }
    case "COMBINED_CATEGORY_RATIO": {
      const c1 = Number(e.firstIndex);
      const c2 = Number(e.secondIndex);
      return pick(
        [`What is the ratio of the total number of ${u} ${v} ${p.both} ${p.at[c1]} to the total ${v} ${p.at[c2]}?`, `In what ratio are the combined numbers of ${u} ${v} ${p.both} ${p.at[c1]} and ${p.at[c2]}?`, `Taking both ${p.pairWord} together, what is the ratio of ${u} ${v} ${p.at[c1]} to those ${v} ${p.at[c2]}?`],
        [`${p.at[c1]} और ${p.at[c2]} ${p.both} ${p.adj} कुल ${p.unitObl} का अनुपात क्या है?`, `${p.both} ${p.adj} कुल ${p.unitObl} की संख्या ${p.at[c1]} और ${p.at[c2]} किस अनुपात में थी?`, `दोनों ${p.pairWord} को मिलाकर, ${p.at[c1]} ${p.adj} ${p.unitObl} और ${p.at[c2]} ${p.adj} ${p.unitObl} का अनुपात क्या है?`],
        [`${p.at[c1]} ਅਤੇ ${p.at[c2]} ${p.both} ${p.adj} ਕੁੱਲ ${p.unitObl} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, `${p.both} ${p.adj} ਕੁੱਲ ${p.unitObl} ਦੀ ਗਿਣਤੀ ${p.at[c1]} ਅਤੇ ${p.at[c2]} ਕਿਹੜੇ ਅਨੁਪਾਤ ਵਿੱਚ ਸੀ?`, `ਦੋਵਾਂ ${p.pairWord} ਨੂੰ ਮਿਲਾ ਕੇ, ${p.at[c1]} ${p.adj} ${p.unitObl} ਅਤੇ ${p.at[c2]} ${p.adj} ${p.unitObl} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`],
      );
    }
    case "PERCENT_CHANGE_WITHIN_SERIES": {
      const lo = Number(e.lowerIndex);
      const hi = Number(e.higherIndex);
      const ApEn = exact ? "What" : "Approximately what";
      return pick(
        [`By ${apEn}what percent was the number of ${u} ${v} ${p.sp[0]} ${p.at[hi]} more than the number ${v} ${p.at[lo]}?`, `${ApEn} percent more ${u} were ${v} ${p.sp[0]} ${p.at[hi]} than ${p.at[lo]}?`, `The number of ${u} ${v} ${p.sp[0]} ${p.at[hi]} was ${apEn}what percent more than the number ${v} ${p.at[lo]}?`],
        [`${p.sp[0]} ${p.at[hi]} ${p.cmp[lo]} ${apHi}कितने प्रतिशत अधिक ${u} ${v}?`, `${p.sp[0]} ${p.at[hi]} ${p.adj} ${p.unitObl} की संख्या, ${p.cmp[lo]} ${apHi}कितने प्रतिशत अधिक थी?`, `${p.cmp[lo]} ${p.at[hi]} ${p.sp[0]} ${apHi}कितने प्रतिशत अधिक ${u} ${v}?`],
        [`${p.sp[0]} ${p.at[hi]} ${p.cmp[lo]} ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ${u} ${v}?`, `${p.sp[0]} ${p.at[hi]} ${p.adj} ${p.unitObl} ਦੀ ਗਿਣਤੀ, ${p.cmp[lo]} ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`, `${p.cmp[lo]} ${p.at[hi]} ${p.sp[0]} ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ${u} ${v}?`],
      );
    }
    case "CATEGORY_SHARE_OF_SERIES_TOTAL": {
      const s = SERIES_INDEX(e.seriesId);
      const c = Number(e.categoryIndex);
      const ApEn = exact ? "What" : "Approximately what";
      return pick(
        [`${ApEn} percent of all the ${u} ${v} ${p.sp[s]} over ${p.five} were ${v} ${p.at[c]}?`, `The ${u} ${v} ${p.sp[s]} ${p.at[c]} make up ${apEn}what percent of the five-${p.catWord} total?`, `Out of all the ${u} ${v} ${p.sp[s]} over ${p.five}, ${apEn}what percent were ${v} ${p.at[c]}?`],
        [`${p.five} में ${p.sp[s]} ${p.adj} कुल ${p.unitObl} में से ${apHi}कितने प्रतिशत ${p.at[c]} ${v}?`, `${p.sp[s]} ${p.adj} कुल ${p.unitObl} में ${p.categories[c]} का हिस्सा ${apHi}कितने प्रतिशत है?`, `${p.sp[s]} ${p.at[c]} ${p.adj} ${p.unitObl} की संख्या, ${p.five} के कुल का ${apHi}कितने प्रतिशत है?`],
        [`${p.five} ਵਿੱਚ ${p.sp[s]} ${p.adj} ਕੁੱਲ ${p.unitObl} ਵਿੱਚੋਂ ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${p.at[c]} ${v}?`, `${p.sp[s]} ${p.adj} ਕੁੱਲ ${p.unitObl} ਵਿੱਚ ${p.categories[c]} ਦਾ ਹਿੱਸਾ ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`, `${p.sp[s]} ${p.at[c]} ${p.adj} ${p.unitObl} ਦੀ ਗਿਣਤੀ, ${p.five} ਦੇ ਕੁੱਲ ਦਾ ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`],
      );
    }
    case "TOTAL_SERIES_PERCENT_EXCESS": {
      const ApEn = exact ? "What" : "Approximately what";
      return pick(
        [`Over ${p.five}, by ${apEn}what percent was the total number of ${u} ${v} ${p.sp[0]} more than the total ${v} ${p.sp[1]}?`, `${ApEn} percent more ${u} were ${v} ${p.sp[0]} than ${p.sp[1]} over ${p.five}?`, `Taking all five ${p.catWords} together, the ${u} ${v} ${p.sp[0]} were ${apEn}what percent more than those ${v} ${p.sp[1]}?`],
        [`${p.five} में ${p.sp[0]} ${p.spCmp[1]} ${apHi}कितने प्रतिशत अधिक ${u} ${v}?`, `${p.five} में ${p.sp[0]} ${p.adj} कुल ${p.unitObl} की संख्या, ${p.sp[1]} ${p.adj} कुल ${p.unitObl} की संख्या से ${apHi}कितने प्रतिशत अधिक है?`, `कुल मिलाकर, ${p.five} में ${p.sp[0]} ${p.spCmp[1]} ${apHi}कितने प्रतिशत अधिक ${u} ${v}?`],
        [`${p.five} ਵਿੱਚ ${p.sp[0]} ${p.spCmp[1]} ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ${u} ${v}?`, `${p.five} ਵਿੱਚ ${p.sp[0]} ${p.adj} ਕੁੱਲ ${p.unitObl} ਦੀ ਗਿਣਤੀ, ${p.sp[1]} ${p.adj} ਕੁੱਲ ${p.unitObl} ਦੀ ਗਿਣਤੀ ਤੋਂ ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਹੈ?`, `ਕੁੱਲ ਮਿਲਾ ਕੇ, ${p.five} ਵਿੱਚ ${p.sp[0]} ${p.spCmp[1]} ${apPa}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ${u} ${v}?`],
      );
    }
  }
}

// ---------------------------------------------------------------------------
// Explanations
// ---------------------------------------------------------------------------

/**
 * A short, plain explanation in one language. The last step always shows the
 * answer, and "≈" appears only when the percentage is not a whole number.
 */
export function groupedExplanation(kind: Di003V2TaskKind, language: GroupedLanguage, contextId: string, points: readonly Di003V2BarPoint[], e: Evidence, answer: string): Di003V2Explanation {
  const p = groupedPack(contextId, language);
  const L3 = <T,>(en: T, hi: T, pa: T) => (language === "en" ? en : language === "hi" ? hi : pa);
  const end = L3(".", "।", "।");
  const exact = groupedPercentIsExact(kind, points, e);
  const eq = exact ? "=" : "≈";
  const list = (series: number) => points.map((_point, index) => `${p.categories[index]}: ${valueOf(points, series, index)}`).join(", ");

  switch (kind) {
    case "DIRECT_BAR_VALUE": {
      const s = SERIES_INDEX(e.seriesId);
      const c = Number(e.categoryIndex);
      const value = valueOf(points, s, c);
      return {
        keyIdea: L3(
          `On the chart, go to ${p.categories[c]} and match the top of the ${p.names[s]} column with the scale.`,
          `ग्राफ़ में ${p.categories[c]} पर जाइए और ${p.names[s]} के आँकड़े को बाईं ओर के पैमाने से मिलाइए।`,
          `ਗ੍ਰਾਫ਼ ਵਿੱਚ ${p.categories[c]} ਉੱਤੇ ਜਾਓ ਅਤੇ ${p.names[s]} ਦੇ ਅੰਕੜੇ ਨੂੰ ਖੱਬੇ ਪਾਸੇ ਦੇ ਪੈਮਾਨੇ ਨਾਲ ਮਿਲਾਓ।`,
        ),
        steps: L3(
          [`The ${p.names[s]} figure for ${p.categories[c]} lines up with ${value} on the scale.`, `So ${value} ${p.unit} were ${p.verb} ${p.sp[s]} ${p.at[c]}.`],
          [`${p.categories[c]} के लिए ${p.names[s]} का आँकड़ा पैमाने पर ${value} के सामने है।`, `इसलिए ${p.at[c]} ${p.sp[s]} ${value} ${p.unit} ${p.verb}।`],
          [`${p.categories[c]} ਲਈ ${p.names[s]} ਦਾ ਅੰਕੜਾ ਪੈਮਾਨੇ ਉੱਤੇ ${value} ਦੇ ਸਾਹਮਣੇ ਹੈ।`, `ਇਸ ਲਈ ${p.at[c]} ${p.sp[s]} ${value} ${p.unit} ${p.verb}।`],
        ),
      };
    }
    case "HIGHEST_CATEGORY_FOR_SERIES":
    case "LOWEST_CATEGORY_FOR_SERIES": {
      const s = SERIES_INDEX(e.seriesId);
      const c = Number(e.categoryIndex);
      const value = valueOf(points, s, c);
      const high = kind === "HIGHEST_CATEGORY_FOR_SERIES";
      return {
        keyIdea: L3(
          `Compare the five ${p.names[s]} figures and pick the ${p.catWord} with the ${high ? "largest" : "smallest"} one.`,
          `${p.names[s]} के पाँचों आँकड़ों की तुलना कीजिए और सबसे ${high ? "बड़ा" : "छोटा"} आँकड़ा चुनिए।`,
          `${p.names[s]} ਦੇ ਪੰਜਾਂ ਅੰਕੜਿਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ ਅਤੇ ਸਭ ਤੋਂ ${high ? "ਵੱਡਾ" : "ਛੋਟਾ"} ਅੰਕੜਾ ਚੁਣੋ।`,
        ),
        steps: L3(
          [`${p.names[s]}: ${list(s)}.`, `The ${high ? "largest" : "smallest"} figure is ${value}, for ${answer}.`],
          [`${p.names[s]}: ${list(s)}।`, `सबसे ${high ? "बड़ा" : "छोटा"} आँकड़ा ${value} है, जो ${answer} का है।`],
          [`${p.names[s]}: ${list(s)}।`, `ਸਭ ਤੋਂ ${high ? "ਵੱਡਾ" : "ਛੋਟਾ"} ਅੰਕੜਾ ${value} ਹੈ, ਜੋ ${answer} ਦਾ ਹੈ।`],
        ),
      };
    }
    case "CROSS_SERIES_DIFFERENCE": {
      const c = Number(e.categoryIndex);
      const a = points[c]!.seriesA;
      const b = points[c]!.seriesB;
      const big = Math.max(a, b);
      const small = Math.min(a, b);
      return {
        keyIdea: L3(
          `Take both figures for ${p.categories[c]} and subtract the smaller from the larger.`,
          `${p.categories[c]} के दोनों आँकड़े लीजिए और बड़े में से छोटा घटाइए।`,
          `${p.categories[c]} ਦੇ ਦੋਵੇਂ ਅੰਕੜੇ ਲਓ ਅਤੇ ਵੱਡੇ ਵਿੱਚੋਂ ਛੋਟਾ ਘਟਾਓ।`,
        ),
        steps: [`${p.names[0]}: ${a}, ${p.names[1]}: ${b}${end}`, `${big} − ${small} = ${big - small}${end}`],
      };
    }
    case "COMBINED_CATEGORY_TOTAL": {
      const c = Number(e.categoryIndex);
      const a = points[c]!.seriesA;
      const b = points[c]!.seriesB;
      return {
        keyIdea: L3(
          `Add the ${p.names[0]} and ${p.names[1]} figures for ${p.categories[c]}.`,
          `${p.categories[c]} के लिए ${p.names[0]} और ${p.names[1]} के आँकड़े जोड़िए।`,
          `${p.categories[c]} ਲਈ ${p.names[0]} ਅਤੇ ${p.names[1]} ਦੇ ਅੰਕੜੇ ਜੋੜੋ।`,
        ),
        steps: [`${p.names[0]}: ${a}, ${p.names[1]}: ${b}${end}`, `${a} + ${b} = ${a + b}${end}`],
      };
    }
    case "WITHIN_SERIES_DIFFERENCE": {
      const s = SERIES_INDEX(e.seriesId);
      const c1 = Number(e.firstIndex);
      const c2 = Number(e.secondIndex);
      const v1 = valueOf(points, s, c1);
      const v2 = valueOf(points, s, c2);
      return {
        keyIdea: L3(
          `Use only the ${p.names[s]} figures for ${p.categories[c1]} and ${p.categories[c2]}, then subtract.`,
          `केवल ${p.names[s]} के ${p.categories[c1]} और ${p.categories[c2]} वाले आँकड़े लीजिए और घटाइए।`,
          `ਸਿਰਫ਼ ${p.names[s]} ਦੇ ${p.categories[c1]} ਅਤੇ ${p.categories[c2]} ਵਾਲੇ ਅੰਕੜੇ ਲਓ ਅਤੇ ਘਟਾਓ।`,
        ),
        steps: [`${p.categories[c1]}: ${v1}, ${p.categories[c2]}: ${v2}${end}`, `${Math.max(v1, v2)} − ${Math.min(v1, v2)} = ${Math.abs(v1 - v2)}${end}`],
      };
    }
    case "CATEGORY_RATIO_WITHIN_SERIES": {
      const s = SERIES_INDEX(e.seriesId);
      const v1 = valueOf(points, s, Number(e.firstIndex));
      const v2 = valueOf(points, s, Number(e.secondIndex));
      const g = gcd(v1, v2);
      const r = ratioDisplay(v1, v2);
      return {
        keyIdea: L3(
          `Write the two ${p.names[s]} figures in the order asked, then divide both by their HCF.`,
          `${p.names[s]} के दोनों आँकड़े पूछे गए क्रम में लिखिए, फिर दोनों को उनके म.स.प. से भाग दीजिए।`,
          `${p.names[s]} ਦੇ ਦੋਵੇਂ ਅੰਕੜੇ ਪੁੱਛੇ ਗਏ ਕ੍ਰਮ ਵਿੱਚ ਲਿਖੋ, ਫਿਰ ਦੋਵਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮ.ਸ.ਵ. ਨਾਲ ਭਾਗ ਦਿਓ।`,
        ),
        steps: [
          `${p.categories[Number(e.firstIndex)]} : ${p.categories[Number(e.secondIndex)]} = ${v1} : ${v2}${end}`,
          g > 1
            ? L3(`Dividing both by ${g} gives ${r}.`, `दोनों को ${g} से भाग देने पर ${r} मिलता है।`, `ਦੋਵਾਂ ਨੂੰ ${g} ਨਾਲ ਭਾਗ ਦੇਣ ਉੱਤੇ ${r} ਮਿਲਦਾ ਹੈ।`)
            : L3(`The two figures share no common factor, so the ratio stays ${r}.`, `दोनों आँकड़ों का कोई साझा गुणनखंड नहीं है, इसलिए अनुपात ${r} ही रहता है।`, `ਦੋਵਾਂ ਅੰਕੜਿਆਂ ਦਾ ਕੋਈ ਸਾਂਝਾ ਗੁਣਨਖੰਡ ਨਹੀਂ, ਇਸ ਲਈ ਅਨੁਪਾਤ ${r} ਹੀ ਰਹਿੰਦਾ ਹੈ।`),
        ],
      };
    }
    case "SERIES_AVERAGE": {
      const s = SERIES_INDEX(e.seriesId);
      const values = points.map((_point, index) => valueOf(points, s, index));
      const total = values.reduce((sum, value) => sum + value, 0);
      return {
        keyIdea: L3(
          `Add the five ${p.names[s]} figures and divide the total by 5.`,
          `${p.names[s]} के पाँचों आँकड़े जोड़िए और योग को 5 से भाग दीजिए।`,
          `${p.names[s]} ਦੇ ਪੰਜਾਂ ਅੰਕੜਿਆਂ ਨੂੰ ਜੋੜੋ ਅਤੇ ਜੋੜ ਨੂੰ 5 ਨਾਲ ਭਾਗ ਦਿਓ।`,
        ),
        steps: [`${values.join(" + ")} = ${total}${end}`, `${total} ÷ 5 = ${answer}${end}`],
        workingTable: {
          headers: L3([`${p.names[s]} total`, `Number of ${p.catWords}`, "Average"], [`${p.names[s]} का कुल`, `${p.catWords} की संख्या`, "औसत"], [`${p.names[s]} ਦਾ ਕੁੱਲ`, `${p.catWords} ਦੀ ਗਿਣਤੀ`, "ਔਸਤ"]),
          rows: [[String(total), "5", answer]],
        },
      };
    }
    case "COMBINED_CATEGORY_RATIO": {
      const c1 = Number(e.firstIndex);
      const c2 = Number(e.secondIndex);
      const t1 = points[c1]!.seriesA + points[c1]!.seriesB;
      const t2 = points[c2]!.seriesA + points[c2]!.seriesB;
      return {
        keyIdea: L3(
          `First add both figures for ${p.categories[c1]} and for ${p.categories[c2]}, then compare the two totals in the order asked.`,
          `पहले ${p.categories[c1]} और ${p.categories[c2]} के दोनों-दोनों आँकड़े जोड़िए, फिर दोनों योगों का पूछे गए क्रम में अनुपात लीजिए।`,
          `ਪਹਿਲਾਂ ${p.categories[c1]} ਅਤੇ ${p.categories[c2]} ਦੇ ਦੋਵੇਂ-ਦੋਵੇਂ ਅੰਕੜੇ ਜੋੜੋ, ਫਿਰ ਦੋਵਾਂ ਜੋੜਾਂ ਦਾ ਪੁੱਛੇ ਗਏ ਕ੍ਰਮ ਵਿੱਚ ਅਨੁਪਾਤ ਲਓ।`,
        ),
        steps: [
          `${p.categories[c1]}: ${points[c1]!.seriesA} + ${points[c1]!.seriesB} = ${t1}${end}`,
          `${p.categories[c2]}: ${points[c2]!.seriesA} + ${points[c2]!.seriesB} = ${t2}${end}`,
          `${t1} : ${t2} = ${answer}${end}`,
        ],
        workingTable: {
          headers: [L3(capital(p.catWord), p.catWord, p.catWord), p.names[0], p.names[1], L3("Total", "योग", "ਜੋੜ")],
          rows: [
            [p.categories[c1]!, String(points[c1]!.seriesA), String(points[c1]!.seriesB), String(t1)],
            [p.categories[c2]!, String(points[c2]!.seriesA), String(points[c2]!.seriesB), String(t2)],
          ],
        },
      };
    }
    case "PERCENT_CHANGE_WITHIN_SERIES": {
      const lo = Number(e.lowerIndex);
      const hi = Number(e.higherIndex);
      const lower = points[lo]!.seriesA;
      const higher = points[hi]!.seriesA;
      const diff = higher - lower;
      return {
        keyIdea: L3(
          `"Percent more" compares the increase with the smaller figure: increase ÷ smaller figure × 100.`,
          `कितने प्रतिशत अधिक, यह जानने के लिए अंतर को छोटे आँकड़े से भाग देकर 100 से गुणा कीजिए।`,
          `ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ, ਇਹ ਜਾਣਨ ਲਈ ਅੰਤਰ ਨੂੰ ਛੋਟੇ ਅੰਕੜੇ ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
        ),
        steps: [
          `${p.categories[hi]}: ${higher}, ${p.categories[lo]}: ${lower}${end}`,
          L3(`Increase = ${higher} − ${lower} = ${diff}.`, `अंतर = ${higher} − ${lower} = ${diff}।`, `ਅੰਤਰ = ${higher} − ${lower} = ${diff}।`),
          `${diff} ÷ ${lower} × 100 ${eq} ${answer}${end}`,
        ],
        workingTable: {
          headers: L3(["Smaller figure", "Larger figure", "Increase", "Percent more"], ["छोटा आँकड़ा", "बड़ा आँकड़ा", "अंतर", "प्रतिशत अधिक"], ["ਛੋਟਾ ਅੰਕੜਾ", "ਵੱਡਾ ਅੰਕੜਾ", "ਅੰਤਰ", "ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ"]),
          rows: [[String(lower), String(higher), String(diff), answer]],
        },
      };
    }
    case "CATEGORY_SHARE_OF_SERIES_TOTAL": {
      const s = SERIES_INDEX(e.seriesId);
      const c = Number(e.categoryIndex);
      const value = valueOf(points, s, c);
      const values = points.map((_point, index) => valueOf(points, s, index));
      const total = values.reduce((sum, item) => sum + item, 0);
      return {
        keyIdea: L3(
          `The ${p.categories[c]} figure is the part, and the ${p.names[s]} total for all ${p.five} is the whole: part ÷ whole × 100.`,
          `${p.categories[c]} का आँकड़ा भाग है और ${p.five} में ${p.names[s]} का कुल योग पूरा है: भाग ÷ पूरा × 100।`,
          `${p.categories[c]} ਦਾ ਅੰਕੜਾ ਹਿੱਸਾ ਹੈ ਅਤੇ ${p.five} ਵਿੱਚ ${p.names[s]} ਦਾ ਕੁੱਲ ਜੋੜ ਪੂਰਾ ਹੈ: ਹਿੱਸਾ ÷ ਪੂਰਾ × 100।`,
        ),
        steps: [
          L3(`${p.names[s]} total = ${values.join(" + ")} = ${total}.`, `${p.names[s]} का योग = ${values.join(" + ")} = ${total}।`, `${p.names[s]} ਦਾ ਜੋੜ = ${values.join(" + ")} = ${total}।`),
          `${value} ÷ ${total} × 100 ${eq} ${answer}${end}`,
        ],
        workingTable: {
          headers: L3([`${p.categories[c]} figure`, `${p.names[s]} total`, "Share"], [`${p.categories[c]} का आँकड़ा`, `${p.names[s]} का योग`, "हिस्सा"], [`${p.categories[c]} ਦਾ ਅੰਕੜਾ`, `${p.names[s]} ਦਾ ਜੋੜ`, "ਹਿੱਸਾ"]),
          rows: [[String(value), String(total), answer]],
        },
      };
    }
    case "TOTAL_SERIES_PERCENT_EXCESS": {
      const a = seriesTotal(points, 0);
      const b = seriesTotal(points, 1);
      const diff = a - b;
      return {
        keyIdea: L3(
          `Find both five-${p.catWord} totals, then divide the difference by the ${p.names[1]} total and multiply by 100.`,
          `दोनों के पाँचों आँकड़ों का योग निकालिए, फिर अंतर को ${p.names[1]} के योग से भाग देकर 100 से गुणा कीजिए।`,
          `ਦੋਵਾਂ ਦੇ ਪੰਜਾਂ ਅੰਕੜਿਆਂ ਦਾ ਜੋੜ ਕੱਢੋ, ਫਿਰ ਅੰਤਰ ਨੂੰ ${p.names[1]} ਦੇ ਜੋੜ ਨਾਲ ਭਾਗ ਦੇ ਕੇ 100 ਨਾਲ ਗੁਣਾ ਕਰੋ।`,
        ),
        steps: [
          L3(`${p.names[0]} total = ${a}; ${p.names[1]} total = ${b}.`, `${p.names[0]} का योग = ${a}, ${p.names[1]} का योग = ${b}।`, `${p.names[0]} ਦਾ ਜੋੜ = ${a}, ${p.names[1]} ਦਾ ਜੋੜ = ${b}।`),
          L3(`Difference = ${a} − ${b} = ${diff}.`, `अंतर = ${a} − ${b} = ${diff}।`, `ਅੰਤਰ = ${a} − ${b} = ${diff}।`),
          `${diff} ÷ ${b} × 100 ${eq} ${answer}${end}`,
        ],
        workingTable: {
          headers: [p.names[0], p.names[1], L3("Difference", "अंतर", "ਅੰਤਰ"), L3("Percent more", "प्रतिशत अधिक", "ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ")],
          rows: [[String(a), String(b), String(diff), answer]],
        },
      };
    }
  }
}

export { percentText as groupedPercentText };
