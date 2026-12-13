import { seededRandom, shuffle } from "../DI-001/exact";
import type {
  Di013Difficulty, Di013ExamProfile, Di013Language, Di013Question, Di013Set, Di013Stimulus, Di013TaskKind,
} from "./types";

/*
 * DI-013 — radar (web) chart with six axes and two lines (two years or two months).
 * The seed alone fixes the context, the data, the questions and the option order; the
 * language only changes the words, so the Hindi and Punjabi sets are written natively and
 * still match the English set figure for figure. Every plotted point sits on a labelled
 * ring, and every answer is exact.
 */

type Words = Readonly<{
  title: string; instruction: string; unit: string; series: readonly [string, string]; cats: readonly string[];
  catWord: string; plural: string;
  name: (c: string) => string; at: (c: string) => string; group: (list: string) => string;
  hm: string; qty: string; total: string; allSix: string; whichCat: string; howManyCats: string; perCat: string;
}>;
type Context = Readonly<{ id: string; step: number; words: Readonly<Record<Di013Language, Words>> }>;

const INSTRUCTION: Record<Di013Language, string> = {
  en: "Study the radar chart and answer the questions that follow.",
  hi: "रडार चार्ट का अध्ययन करके नीचे दिए गए प्रश्नों के उत्तर दीजिए।",
  pa: "ਰਡਾਰ ਚਾਰਟ ਦਾ ਅਧਿਐਨ ਕਰਕੇ ਹੇਠਾਂ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
};

const CONTEXTS: readonly Context[] = [
  { id: "BANK_ACCOUNTS", step: 20, words: {
    en: { title: "New savings accounts opened at six branches of a bank", instruction: INSTRUCTION.en, unit: "accounts", series: ["2024", "2025"],
      cats: ["Mohali", "Kharar", "Zirakpur", "Rupnagar", "Kurali", "Banur"], catWord: "branch", plural: "branches",
      name: (c) => `the ${c} branch`, at: (c) => `at the ${c} branch`, group: (l) => `at the ${l} branches`,
      hm: "How many new savings accounts were opened", qty: "number of new savings accounts opened", total: "total number of new savings accounts opened",
      allSix: "all six branches", whichCat: "", howManyCats: "", perCat: "per branch" },
    hi: { title: "एक बैंक की छह शाखाओं में खोले गए नए बचत खाते", instruction: INSTRUCTION.hi, unit: "खाते", series: ["2024", "2025"],
      cats: ["मोहाली", "खरड़", "ज़ीरकपुर", "रूपनगर", "कुराली", "बनूड़"], catWord: "शाखा", plural: "शाखाओं",
      name: (c) => `${c} शाखा`, at: (c) => `${c} शाखा में`, group: (l) => `${l} शाखाओं में`,
      hm: "कितने नए बचत खाते खोले गए", qty: "खोले गए नए बचत खातों की संख्या", total: "खोले गए नए बचत खातों की कुल संख्या",
      allSix: "सभी छह शाखाओं", whichCat: "किस शाखा में", howManyCats: "कितनी शाखाओं में", perCat: "प्रति शाखा" },
    pa: { title: "ਇੱਕ ਬੈਂਕ ਦੀਆਂ ਛੇ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ ਖੋਲ੍ਹੇ ਗਏ ਨਵੇਂ ਬੱਚਤ ਖਾਤੇ", instruction: INSTRUCTION.pa, unit: "ਖਾਤੇ", series: ["2024", "2025"],
      cats: ["ਮੋਹਾਲੀ", "ਖਰੜ", "ਜ਼ੀਰਕਪੁਰ", "ਰੂਪਨਗਰ", "ਕੁਰਾਲੀ", "ਬਨੂੜ"], catWord: "ਸ਼ਾਖਾ", plural: "ਸ਼ਾਖਾਵਾਂ",
      name: (c) => `${c} ਸ਼ਾਖਾ`, at: (c) => `${c} ਸ਼ਾਖਾ ਵਿੱਚ`, group: (l) => `${l} ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ`,
      hm: "ਕਿੰਨੇ ਨਵੇਂ ਬੱਚਤ ਖਾਤੇ ਖੋਲ੍ਹੇ ਗਏ", qty: "ਖੋਲ੍ਹੇ ਗਏ ਨਵੇਂ ਬੱਚਤ ਖਾਤਿਆਂ ਦੀ ਗਿਣਤੀ", total: "ਖੋਲ੍ਹੇ ਗਏ ਨਵੇਂ ਬੱਚਤ ਖਾਤਿਆਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ",
      allSix: "ਸਾਰੀਆਂ ਛੇ ਸ਼ਾਖਾਵਾਂ", whichCat: "ਕਿਸ ਸ਼ਾਖਾ ਵਿੱਚ", howManyCats: "ਕਿੰਨੀਆਂ ਸ਼ਾਖਾਵਾਂ ਵਿੱਚ", perCat: "ਪ੍ਰਤੀ ਸ਼ਾਖਾ" },
  } },
  { id: "EXAM_APPLICANTS", step: 500, words: {
    en: { title: "Candidates from six states who applied for a clerk exam", instruction: INSTRUCTION.en, unit: "candidates", series: ["2024", "2025"],
      cats: ["Punjab", "Haryana", "Rajasthan", "Bihar", "Odisha", "Kerala"], catWord: "state", plural: "states",
      name: (c) => c, at: (c) => `from ${c}`, group: (l) => `from ${l}`,
      hm: "How many candidates applied", qty: "number of candidates who applied", total: "total number of candidates who applied",
      allSix: "all six states", whichCat: "", howManyCats: "", perCat: "per state" },
    hi: { title: "एक लिपिक परीक्षा के लिए छह राज्यों से आवेदन करने वाले उम्मीदवार", instruction: INSTRUCTION.hi, unit: "उम्मीदवार", series: ["2024", "2025"],
      cats: ["पंजाब", "हरियाणा", "राजस्थान", "बिहार", "ओडिशा", "केरल"], catWord: "राज्य", plural: "राज्यों",
      name: (c) => c, at: (c) => `${c} से`, group: (l) => `${l} से`,
      hm: "कितने उम्मीदवारों ने आवेदन किया", qty: "आवेदन करने वाले उम्मीदवारों की संख्या", total: "आवेदन करने वाले उम्मीदवारों की कुल संख्या",
      allSix: "सभी छह राज्यों", whichCat: "किस राज्य से", howManyCats: "कितने राज्यों से", perCat: "प्रति राज्य" },
    pa: { title: "ਇੱਕ ਕਲਰਕ ਪ੍ਰੀਖਿਆ ਲਈ ਛੇ ਰਾਜਾਂ ਤੋਂ ਅਰਜ਼ੀ ਦੇਣ ਵਾਲੇ ਉਮੀਦਵਾਰ", instruction: INSTRUCTION.pa, unit: "ਉਮੀਦਵਾਰ", series: ["2024", "2025"],
      cats: ["ਪੰਜਾਬ", "ਹਰਿਆਣਾ", "ਰਾਜਸਥਾਨ", "ਬਿਹਾਰ", "ਓਡੀਸ਼ਾ", "ਕੇਰਲ"], catWord: "ਰਾਜ", plural: "ਰਾਜਾਂ",
      name: (c) => c, at: (c) => `${c} ਤੋਂ`, group: (l) => `${l} ਤੋਂ`,
      hm: "ਕਿੰਨੇ ਉਮੀਦਵਾਰਾਂ ਨੇ ਅਰਜ਼ੀ ਦਿੱਤੀ", qty: "ਅਰਜ਼ੀ ਦੇਣ ਵਾਲੇ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ", total: "ਅਰਜ਼ੀ ਦੇਣ ਵਾਲੇ ਉਮੀਦਵਾਰਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ",
      allSix: "ਸਾਰੇ ਛੇ ਰਾਜਾਂ", whichCat: "ਕਿਸ ਰਾਜ ਤੋਂ", howManyCats: "ਕਿੰਨੇ ਰਾਜਾਂ ਤੋਂ", perCat: "ਪ੍ਰਤੀ ਰਾਜ" },
  } },
  { id: "LIBRARY_ISSUES", step: 10, words: {
    en: { title: "Books issued from six sections of a library", instruction: INSTRUCTION.en, unit: "books", series: ["January", "February"],
      cats: ["History", "Science", "Fiction", "Mathematics", "Geography", "Economics"], catWord: "section", plural: "sections",
      name: (c) => `the ${c} section`, at: (c) => `from the ${c} section`, group: (l) => `from the ${l} sections`,
      hm: "How many books were issued", qty: "number of books issued", total: "total number of books issued",
      allSix: "all six sections", whichCat: "", howManyCats: "", perCat: "per section" },
    hi: { title: "एक पुस्तकालय के छह अनुभागों से जारी की गई पुस्तकें", instruction: INSTRUCTION.hi, unit: "पुस्तकें", series: ["जनवरी", "फ़रवरी"],
      cats: ["इतिहास", "विज्ञान", "कथा साहित्य", "गणित", "भूगोल", "अर्थशास्त्र"], catWord: "अनुभाग", plural: "अनुभागों",
      name: (c) => `${c} अनुभाग`, at: (c) => `${c} अनुभाग से`, group: (l) => `${l} अनुभागों से`,
      hm: "कितनी पुस्तकें जारी की गईं", qty: "जारी की गई पुस्तकों की संख्या", total: "जारी की गई पुस्तकों की कुल संख्या",
      allSix: "सभी छह अनुभागों", whichCat: "किस अनुभाग से", howManyCats: "कितने अनुभागों से", perCat: "प्रति अनुभाग" },
    pa: { title: "ਇੱਕ ਲਾਇਬ੍ਰੇਰੀ ਦੇ ਛੇ ਭਾਗਾਂ ਵਿੱਚੋਂ ਜਾਰੀ ਕੀਤੀਆਂ ਕਿਤਾਬਾਂ", instruction: INSTRUCTION.pa, unit: "ਕਿਤਾਬਾਂ", series: ["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ"],
      cats: ["ਇਤਿਹਾਸ", "ਵਿਗਿਆਨ", "ਕਥਾ ਸਾਹਿਤ", "ਗਣਿਤ", "ਭੂਗੋਲ", "ਅਰਥ ਸ਼ਾਸਤਰ"], catWord: "ਭਾਗ", plural: "ਭਾਗਾਂ",
      name: (c) => `${c} ਭਾਗ`, at: (c) => `${c} ਭਾਗ ਵਿੱਚੋਂ`, group: (l) => `${l} ਭਾਗਾਂ ਵਿੱਚੋਂ`,
      hm: "ਕਿੰਨੀਆਂ ਕਿਤਾਬਾਂ ਜਾਰੀ ਕੀਤੀਆਂ ਗਈਆਂ", qty: "ਜਾਰੀ ਕੀਤੀਆਂ ਕਿਤਾਬਾਂ ਦੀ ਗਿਣਤੀ", total: "ਜਾਰੀ ਕੀਤੀਆਂ ਕਿਤਾਬਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ",
      allSix: "ਸਾਰੇ ਛੇ ਭਾਗਾਂ", whichCat: "ਕਿਸ ਭਾਗ ਵਿੱਚੋਂ", howManyCats: "ਕਿੰਨੇ ਭਾਗਾਂ ਵਿੱਚੋਂ", perCat: "ਪ੍ਰਤੀ ਭਾਗ" },
  } },
  { id: "HOSPITAL_OPD", step: 50, words: {
    en: { title: "Patients seen in six departments of a district hospital", instruction: INSTRUCTION.en, unit: "patients", series: ["March", "April"],
      cats: ["Medicine", "Surgery", "Paediatrics", "Orthopaedics", "Eye", "Dental"], catWord: "department", plural: "departments",
      name: (c) => `the ${c} department`, at: (c) => `in the ${c} department`, group: (l) => `in the ${l} departments`,
      hm: "How many patients were seen", qty: "number of patients seen", total: "total number of patients seen",
      allSix: "all six departments", whichCat: "", howManyCats: "", perCat: "per department" },
    hi: { title: "एक ज़िला अस्पताल के छह विभागों में देखे गए मरीज़", instruction: INSTRUCTION.hi, unit: "मरीज़", series: ["मार्च", "अप्रैल"],
      cats: ["सामान्य चिकित्सा", "शल्य चिकित्सा", "बाल रोग", "हड्डी रोग", "नेत्र रोग", "दंत रोग"], catWord: "विभाग", plural: "विभागों",
      name: (c) => `${c} विभाग`, at: (c) => `${c} विभाग में`, group: (l) => `${l} विभागों में`,
      hm: "कितने मरीज़ देखे गए", qty: "देखे गए मरीज़ों की संख्या", total: "देखे गए मरीज़ों की कुल संख्या",
      allSix: "सभी छह विभागों", whichCat: "किस विभाग में", howManyCats: "कितने विभागों में", perCat: "प्रति विभाग" },
    pa: { title: "ਇੱਕ ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ ਦੇ ਛੇ ਵਿਭਾਗਾਂ ਵਿੱਚ ਦੇਖੇ ਗਏ ਮਰੀਜ਼", instruction: INSTRUCTION.pa, unit: "ਮਰੀਜ਼", series: ["ਮਾਰਚ", "ਅਪ੍ਰੈਲ"],
      cats: ["ਆਮ ਇਲਾਜ", "ਸਰਜਰੀ", "ਬਾਲ ਰੋਗ", "ਹੱਡੀ ਰੋਗ", "ਨੇਤਰ ਰੋਗ", "ਦੰਦ ਰੋਗ"], catWord: "ਵਿਭਾਗ", plural: "ਵਿਭਾਗਾਂ",
      name: (c) => `${c} ਵਿਭਾਗ`, at: (c) => `${c} ਵਿਭਾਗ ਵਿੱਚ`, group: (l) => `${l} ਵਿਭਾਗਾਂ ਵਿੱਚ`,
      hm: "ਕਿੰਨੇ ਮਰੀਜ਼ ਦੇਖੇ ਗਏ", qty: "ਦੇਖੇ ਗਏ ਮਰੀਜ਼ਾਂ ਦੀ ਗਿਣਤੀ", total: "ਦੇਖੇ ਗਏ ਮਰੀਜ਼ਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ",
      allSix: "ਸਾਰੇ ਛੇ ਵਿਭਾਗਾਂ", whichCat: "ਕਿਸ ਵਿਭਾਗ ਵਿੱਚ", howManyCats: "ਕਿੰਨੇ ਵਿਭਾਗਾਂ ਵਿੱਚ", perCat: "ਪ੍ਰਤੀ ਵਿਭਾਗ" },
  } },
  { id: "COACHING_ENROLMENT", step: 25, words: {
    en: { title: "Students enrolled in six courses at a coaching institute", instruction: INSTRUCTION.en, unit: "students", series: ["2024", "2025"],
      cats: ["Banking", "SSC", "Railways", "Teaching", "Defence", "Police"], catWord: "course", plural: "courses",
      name: (c) => `the ${c} course`, at: (c) => `in the ${c} course`, group: (l) => `in the ${l} courses`,
      hm: "How many students enrolled", qty: "number of students who enrolled", total: "total number of students who enrolled",
      allSix: "all six courses", whichCat: "", howManyCats: "", perCat: "per course" },
    hi: { title: "एक कोचिंग संस्थान के छह पाठ्यक्रमों में प्रवेश लेने वाले विद्यार्थी", instruction: INSTRUCTION.hi, unit: "विद्यार्थी", series: ["2024", "2025"],
      cats: ["बैंकिंग", "एसएससी", "रेलवे", "शिक्षक भर्ती", "रक्षा सेवा", "पुलिस भर्ती"], catWord: "पाठ्यक्रम", plural: "पाठ्यक्रमों",
      name: (c) => `${c} पाठ्यक्रम`, at: (c) => `${c} पाठ्यक्रम में`, group: (l) => `${l} पाठ्यक्रमों में`,
      hm: "कितने विद्यार्थियों ने प्रवेश लिया", qty: "प्रवेश लेने वाले विद्यार्थियों की संख्या", total: "प्रवेश लेने वाले विद्यार्थियों की कुल संख्या",
      allSix: "सभी छह पाठ्यक्रमों", whichCat: "किस पाठ्यक्रम में", howManyCats: "कितने पाठ्यक्रमों में", perCat: "प्रति पाठ्यक्रम" },
    pa: { title: "ਇੱਕ ਕੋਚਿੰਗ ਸੰਸਥਾ ਦੇ ਛੇ ਕੋਰਸਾਂ ਵਿੱਚ ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀ", instruction: INSTRUCTION.pa, unit: "ਵਿਦਿਆਰਥੀ", series: ["2024", "2025"],
      cats: ["ਬੈਂਕਿੰਗ", "ਐੱਸਐੱਸਸੀ", "ਰੇਲਵੇ", "ਅਧਿਆਪਕ ਭਰਤੀ", "ਰੱਖਿਆ ਸੇਵਾ", "ਪੁਲਿਸ ਭਰਤੀ"], catWord: "ਕੋਰਸ", plural: "ਕੋਰਸਾਂ",
      name: (c) => `${c} ਕੋਰਸ`, at: (c) => `${c} ਕੋਰਸ ਵਿੱਚ`, group: (l) => `${l} ਕੋਰਸਾਂ ਵਿੱਚ`,
      hm: "ਕਿੰਨੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਦਾਖ਼ਲਾ ਲਿਆ", qty: "ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ", total: "ਦਾਖ਼ਲਾ ਲੈਣ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ",
      allSix: "ਸਾਰੇ ਛੇ ਕੋਰਸਾਂ", whichCat: "ਕਿਸ ਕੋਰਸ ਵਿੱਚ", howManyCats: "ਕਿੰਨੇ ਕੋਰਸਾਂ ਵਿੱਚ", perCat: "ਪ੍ਰਤੀ ਕੋਰਸ" },
  } },
  { id: "MANDI_WHEAT", step: 100, words: {
    en: { title: "Wheat arriving at six grain markets (in tonnes)", instruction: INSTRUCTION.en, unit: "tonnes", series: ["2024", "2025"],
      cats: ["Khanna", "Rajpura", "Moga", "Sunam", "Malerkotla", "Fazilka"], catWord: "grain market", plural: "grain markets",
      name: (c) => `the ${c} grain market`, at: (c) => `at the ${c} grain market`, group: (l) => `at the ${l} grain markets`,
      hm: "How many tonnes of wheat arrived", qty: "quantity of wheat (in tonnes) that arrived", total: "total quantity of wheat (in tonnes) that arrived",
      allSix: "all six grain markets", whichCat: "", howManyCats: "", perCat: "per grain market" },
    hi: { title: "छह अनाज मंडियों में गेहूँ की आवक (टन में)", instruction: INSTRUCTION.hi, unit: "टन", series: ["2024", "2025"],
      cats: ["खन्ना", "राजपुरा", "मोगा", "सुनाम", "मलेरकोटला", "फ़ाज़िल्का"], catWord: "मंडी", plural: "मंडियों",
      name: (c) => `${c} अनाज मंडी`, at: (c) => `${c} अनाज मंडी में`, group: (l) => `${l} अनाज मंडियों में`,
      hm: "कितने टन गेहूँ पहुँचा", qty: "पहुँचे गेहूँ की मात्रा (टन में)", total: "पहुँचे गेहूँ की कुल मात्रा (टन में)",
      allSix: "सभी छह मंडियों", whichCat: "किस मंडी में", howManyCats: "कितनी मंडियों में", perCat: "प्रति मंडी" },
    pa: { title: "ਛੇ ਅਨਾਜ ਮੰਡੀਆਂ ਵਿੱਚ ਕਣਕ ਦੀ ਆਮਦ (ਟਨਾਂ ਵਿੱਚ)", instruction: INSTRUCTION.pa, unit: "ਟਨ", series: ["2024", "2025"],
      cats: ["ਖੰਨਾ", "ਰਾਜਪੁਰਾ", "ਮੋਗਾ", "ਸੁਨਾਮ", "ਮਲੇਰਕੋਟਲਾ", "ਫ਼ਾਜ਼ਿਲਕਾ"], catWord: "ਮੰਡੀ", plural: "ਮੰਡੀਆਂ",
      name: (c) => `${c} ਅਨਾਜ ਮੰਡੀ`, at: (c) => `${c} ਅਨਾਜ ਮੰਡੀ ਵਿੱਚ`, group: (l) => `${l} ਅਨਾਜ ਮੰਡੀਆਂ ਵਿੱਚ`,
      hm: "ਕਿੰਨੇ ਟਨ ਕਣਕ ਪਹੁੰਚੀ", qty: "ਪਹੁੰਚੀ ਕਣਕ ਦੀ ਮਾਤਰਾ (ਟਨਾਂ ਵਿੱਚ)", total: "ਪਹੁੰਚੀ ਕਣਕ ਦੀ ਕੁੱਲ ਮਾਤਰਾ (ਟਨਾਂ ਵਿੱਚ)",
      allSix: "ਸਾਰੀਆਂ ਛੇ ਮੰਡੀਆਂ", whichCat: "ਕਿਸ ਮੰਡੀ ਵਿੱਚ", howManyCats: "ਕਿੰਨੀਆਂ ਮੰਡੀਆਂ ਵਿੱਚ", perCat: "ਪ੍ਰਤੀ ਮੰਡੀ" },
  } },
];

const EASY: readonly Di013TaskKind[] = ["DIRECT_VALUE", "SAME_CATEGORY_DIFFERENCE", "SERIES_MAXIMUM"];
const MEDIUM: readonly Di013TaskKind[] = ["SAME_CATEGORY_TOTAL", "WITHIN_SERIES_RATIO", "CROSS_SERIES_RATIO", "PERCENT_CHANGE", "SUBSET_AVERAGE", "COUNT_INCREASED"];
const HARD: readonly Di013TaskKind[] = ["PERCENT_MORE_THAN", "SERIES_TOTAL_DIFFERENCE", "TOTAL_SERIES_RATIO", "GROUP_RATIO", "SHARE_OF_TOTAL", "TOTAL_PERCENT_CHANGE"];
const SLOTS: readonly [readonly Di013TaskKind[], Di013Difficulty][] = [[EASY, "Easy"], [MEDIUM, "Medium"], [MEDIUM, "Medium"], [HARD, "Hard"], [HARD, "Hard"]];

type S = "A" | "B";
type Token = { t: "num"; v: number } | { t: "pct"; v: number } | { t: "ratio"; p: number; q: number } | { t: "cat"; i: number };
type Data = Readonly<{ ctx: Context; step: number; A: readonly number[]; B: readonly number[] }>;
type Lines = { stem: string; keyIdea: string; steps: string[] };
type Built = { answer: Token; options: Token[]; evidence: Di013Question["evidence"]; render: (lang: Di013Language, w: Words) => Lines };

const END: Record<Di013Language, string> = { en: ".", hi: "।", pa: "।" };
const AND: Record<Di013Language, string> = { en: "and", hi: "और", pa: "ਅਤੇ" };
const TEXT = (lang: Di013Language, en: string, hi: string, pa: string) => (lang === "en" ? en : lang === "hi" ? hi : pa);

function gcd(a: number, b: number): number { let x = Math.abs(a), y = Math.abs(b); while (y) { const t = x % y; x = y; y = t; } return x || 1; }
function reduce(a: number, b: number): Token { const g = gcd(a, b); return { t: "ratio", p: a / g, q: b / g }; }
function key(t: Token): string { return t.t === "num" ? `n${t.v}` : t.t === "pct" ? `p${t.v}` : t.t === "ratio" ? `r${t.p}:${t.q}` : `c${t.i}`; }
function show(t: Token, w: Words): string { return t.t === "num" ? String(t.v) : t.t === "pct" ? `${t.v}%` : t.t === "ratio" ? `${t.p}:${t.q}` : w.cats[t.i]!; }
function rint(r: () => number, n: number) { return Math.floor(r() * n); }
function list(lang: Di013Language, names: readonly string[]) {
  return names.length === 1 ? names[0]! : `${names.slice(0, -1).join(", ")} ${AND[lang]} ${names[names.length - 1]}`;
}
function cap(s: string) { return s.charAt(0).toUpperCase() + s.slice(1); }
function low(s: string) { return s.charAt(0).toLowerCase() + s.slice(1); }

function uniqueTokens(answer: Token, candidates: readonly Token[]): Token[] {
  const seen = new Set<string>([key(answer)]), out: Token[] = [answer];
  for (const c of candidates) { if (out.length >= 5) break; if (!seen.has(key(c))) { seen.add(key(c)); out.push(c); } }
  return out;
}
function numberOptions(answer: number, step: number, extras: readonly number[]): Token[] {
  const pool: Token[] = [];
  for (const e of extras) if (e > 0 && Number.isInteger(e) && e !== answer) pool.push({ t: "num", v: e });
  for (const k of [1, -1, 2, -2, 3, 4, -3, 5, 6]) { const v = answer + k * step; if (v > 0) pool.push({ t: "num", v }); }
  return uniqueTokens({ t: "num", v: answer }, pool.slice(0, Math.min(2, pool.length)).concat(pool));
}
function percentOptions(answer: number, extras: readonly number[]): Token[] {
  const pool: Token[] = [];
  for (const e of extras) if (e > 0 && Number.isInteger(e) && e !== answer) pool.push({ t: "pct", v: e });
  for (const d of [5, -5, 10, -10, 15, 20, -15, 25, 30]) { const v = answer + d; if (v > 0) pool.push({ t: "pct", v }); }
  return uniqueTokens({ t: "pct", v: answer }, pool);
}
function ratioOptions(a: number, b: number): Token[] {
  const ans = reduce(a, b) as Extract<Token, { t: "ratio" }>, p = ans.p, q = ans.q;
  const tries: [number, number][] = [[q, p], [p + 1, q], [p, q + 1], [p + 1, q + 2], [p + 2, q + 1], [p + 3, q + 2], [p + 2, q + 3]];
  for (let k = 2; k < 12; k += 1) tries.push([p + k, q], [p, q + k]);
  const pool = tries.filter(([m, n]) => m !== n && m > 0 && n > 0).map(([m, n]) => reduce(m, n)).filter((t) => (t as any).p !== (t as any).q);
  return uniqueTokens(ans, pool);
}

/* Shared wording of the steps. */
function fig(lang: Di013Language, w: Words, s: S, c: number, v: number) {
  const S = w.series[s === "A" ? 0 : 1], n = w.name(w.cats[c]!);
  return TEXT(lang, `In ${S}, the figure for ${n} is ${v}.`, `${S} में ${n} का आँकड़ा ${v} है।`, `${S} ਵਿੱਚ ${n} ਦਾ ਅੰਕੜਾ ${v} ਹੈ।`);
}
function ratioLine(lang: Di013Language, a: number, b: number) {
  const g = gcd(a, b), lead = TEXT(lang, "Ratio", "अनुपात", "ਅਨੁਪਾਤ");
  const tail = g > 1 ? TEXT(lang, ` (dividing both by ${g})`, ` (दोनों को ${g} से भाग देकर)`, ` (ਦੋਹਾਂ ਨੂੰ ${g} ਨਾਲ ਵੰਡ ਕੇ)`) : "";
  return `${lead} = ${a} : ${b}${g > 1 ? ` = ${a / g} : ${b / g}` : ""}${tail}${END[lang]}`;
}
function totalLine(lang: Di013Language, w: Words, s: S, vals: readonly number[]) {
  const S = w.series[s === "A" ? 0 : 1], sum = vals.reduce((x, y) => x + y, 0);
  return `${TEXT(lang, `${S} total`, `${S} का योग`, `${S} ਦਾ ਜੋੜ`)} = ${vals.join(" + ")} = ${sum}${END[lang]}`;
}
const RATIO_KEY = (lang: Di013Language) => TEXT(lang,
  "Write the two figures as a ratio and divide both by their highest common factor.",
  "दोनों आँकड़ों को अनुपात के रूप में लिखकर दोनों को उनके महत्तम समापवर्तक से भाग दीजिए।",
  "ਦੋਹਾਂ ਅੰਕੜਿਆਂ ਨੂੰ ਅਨੁਪਾਤ ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖ ਕੇ ਦੋਹਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਮਹੱਤਮ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਨਾਲ ਵੰਡੋ।");
const CHANGE_KEY = (lang: Di013Language) => TEXT(lang,
  "Percentage change = change ÷ earlier figure × 100.",
  "प्रतिशत परिवर्तन = परिवर्तन ÷ आरंभिक आँकड़ा × 100।",
  "ਪ੍ਰਤੀਸ਼ਤ ਤਬਦੀਲੀ = ਤਬਦੀਲੀ ÷ ਸ਼ੁਰੂਆਤੀ ਅੰਕੜਾ × 100।");
function changeLines(lang: Di013Language, a: number, b: number, p: number) {
  const rise = b > a, d = Math.abs(b - a);
  return [
    `${TEXT(lang, rise ? "Increase" : "Decrease", rise ? "वृद्धि" : "कमी", rise ? "ਵਾਧਾ" : "ਕਮੀ")} = ${Math.max(a, b)} − ${Math.min(a, b)} = ${d}${END[lang]}`,
    `${TEXT(lang, `Percentage ${rise ? "increase" : "decrease"}`, `प्रतिशत ${rise ? "वृद्धि" : "कमी"}`, `ਪ੍ਰਤੀਸ਼ਤ ${rise ? "ਵਾਧਾ" : "ਕਮੀ"}`)} = ${d} ÷ ${a} × 100 = ${p}%${END[lang]}`,
  ];
}
const RISE = (lang: Di013Language, rise: boolean) => TEXT(lang, rise ? "increase" : "decrease", rise ? "बढ़ी" : "घटी", rise ? "ਵਧੀ" : "ਘਟੀ");

function make(kind: Di013TaskKind, d: Data, r: () => number): Built | null {
  const { A, B, step } = d, val = (s: S, c: number) => (s === "A" ? A[c]! : B[c]!);
  const lab = (w: Words, s: S) => w.series[s === "A" ? 0 : 1];
  const sumA = A.reduce((x, y) => x + y, 0), sumB = B.reduce((x, y) => x + y, 0);
  const ev = (categories: number[], series: S[], values: number[]) => ({ categories, series, values });
  const anyS = (): S => (r() < 0.5 ? "A" : "B");

  switch (kind) {
    case "DIRECT_VALUE": {
      const c = rint(r, 6), s = anyS(), v = val(s, c), o: S = s === "A" ? "B" : "A";
      return { answer: { t: "num", v }, options: numberOptions(v, step, [val(o, c), val(s, (c + 1) % 6)]), evidence: ev([c], [s], [v]),
        render: (lang, w) => {
          const at = w.at(w.cats[c]!), S = lab(w, s);
          return { stem: TEXT(lang, `${w.hm} ${at} in ${S}?`, `${S} में ${at} ${w.hm}?`, `${S} ਵਿੱਚ ${at} ${w.hm}?`),
            keyIdea: TEXT(lang, `Neighbouring rings are ${step} apart, so each point can be read exactly from the ring it sits on.`,
              `पास-पास के दो घेरों में ${step} का अंतर है, इसलिए हर बिंदु का आँकड़ा उसके घेरे से ठीक-ठीक मिल जाता है।`,
              `ਨੇੜਲੇ ਦੋ ਘੇਰਿਆਂ ਵਿੱਚ ${step} ਦਾ ਫ਼ਰਕ ਹੈ, ਇਸ ਲਈ ਹਰ ਬਿੰਦੂ ਦਾ ਅੰਕੜਾ ਉਸ ਦੇ ਘੇਰੇ ਤੋਂ ਠੀਕ-ਠੀਕ ਮਿਲ ਜਾਂਦਾ ਹੈ।`),
            steps: [fig(lang, w, s, c, v)] };
        } };
    }
    case "SAME_CATEGORY_DIFFERENCE": {
      const cs = [0, 1, 2, 3, 4, 5].filter((c) => A[c] !== B[c]); if (!cs.length) return null;
      const c = cs[rint(r, cs.length)]!, a = A[c]!, b = B[c]!, v = Math.abs(a - b);
      return { answer: { t: "num", v }, options: numberOptions(v, step, [a + b]), evidence: ev([c, c], ["A", "B"], [a, b]),
        render: (lang, w) => {
          const at = w.at(w.cats[c]!), SA = w.series[0], SB = w.series[1];
          return { stem: TEXT(lang, `What is the difference between the ${w.qty} ${at} in ${SA} and in ${SB}?`,
              `${SA} और ${SB} में ${at} ${w.qty} का अंतर कितना है?`, `${SA} ਅਤੇ ${SB} ਵਿੱਚ ${at} ${w.qty} ਦਾ ਅੰਤਰ ਕਿੰਨਾ ਹੈ?`),
            keyIdea: TEXT(lang, "Difference = larger figure − smaller figure.", "अंतर = बड़ा आँकड़ा − छोटा आँकड़ा।", "ਅੰਤਰ = ਵੱਡਾ ਅੰਕੜਾ − ਛੋਟਾ ਅੰਕੜਾ।"),
            steps: [fig(lang, w, "A", c, a), fig(lang, w, "B", c, b), `${TEXT(lang, "Difference", "अंतर", "ਅੰਤਰ")} = ${Math.max(a, b)} − ${Math.min(a, b)} = ${v}${END[lang]}`] };
        } };
    }
    case "SERIES_MAXIMUM": {
      const s = anyS(), vals = s === "A" ? A : B, max = Math.max(...vals), best = vals.indexOf(max);
      if (vals.filter((v) => v === max).length !== 1) return null;
      const others = shuffle(r, [0, 1, 2, 3, 4, 5].filter((c) => c !== best)).slice(0, 4);
      return { answer: { t: "cat", i: best }, options: [{ t: "cat", i: best }, ...others.map((i): Token => ({ t: "cat", i }))],
        evidence: ev([0, 1, 2, 3, 4, 5], Array(6).fill(s), [...vals]),
        render: (lang, w) => {
          const S = lab(w, s), listed = w.cats.map((c, i) => `${c} ${vals[i]}`).join(", ");
          return { stem: TEXT(lang, `In ${S}, which ${w.catWord} had the highest ${w.qty}?`, `${S} में ${w.qty} ${w.whichCat} सबसे अधिक थी?`, `${S} ਵਿੱਚ ${w.qty} ${w.whichCat} ਸਭ ਤੋਂ ਵੱਧ ਸੀ?`),
            keyIdea: TEXT(lang, `The highest figure belongs to the point of the ${S} line that lies farthest from the centre.`,
              `${S} वाली रेखा का जो बिंदु केंद्र से सबसे दूर है, उसी का आँकड़ा सबसे बड़ा है।`,
              `${S} ਵਾਲੀ ਰੇਖਾ ਦਾ ਜੋ ਬਿੰਦੂ ਕੇਂਦਰ ਤੋਂ ਸਭ ਤੋਂ ਦੂਰ ਹੈ, ਉਸੇ ਦਾ ਅੰਕੜਾ ਸਭ ਤੋਂ ਵੱਡਾ ਹੈ।`),
            steps: [`${S}: ${listed}${END[lang]}`,
              TEXT(lang, `The highest is ${max}, for ${w.name(w.cats[best]!)}.`, `सबसे बड़ा आँकड़ा ${max} है, जो ${w.name(w.cats[best]!)} का है।`, `ਸਭ ਤੋਂ ਵੱਡਾ ਅੰਕੜਾ ${max} ਹੈ, ਜੋ ${w.name(w.cats[best]!)} ਦਾ ਹੈ।`)] };
        } };
    }
    case "SAME_CATEGORY_TOTAL": {
      const c = rint(r, 6), a = A[c]!, b = B[c]!, v = a + b;
      return { answer: { t: "num", v }, options: numberOptions(v, step, [Math.abs(a - b)]), evidence: ev([c, c], ["A", "B"], [a, b]),
        render: (lang, w) => {
          const at = w.at(w.cats[c]!), SA = w.series[0], SB = w.series[1];
          return { stem: TEXT(lang, `What is the ${w.total} ${at} in ${SA} and ${SB} together?`,
              `${SA} और ${SB} को मिलाकर ${at} ${w.total} कितनी है?`, `${SA} ਅਤੇ ${SB} ਨੂੰ ਮਿਲਾ ਕੇ ${at} ${w.total} ਕਿੰਨੀ ਹੈ?`),
            keyIdea: TEXT(lang, `Add the two figures for the same ${w.catWord}.`, `एक ही ${w.catWord} के दोनों आँकड़ों का योग कीजिए।`, `ਇੱਕੋ ${w.catWord} ਦੇ ਦੋਹਾਂ ਅੰਕੜਿਆਂ ਦਾ ਜੋੜ ਕਰੋ।`),
            steps: [fig(lang, w, "A", c, a), fig(lang, w, "B", c, b), `${TEXT(lang, "Total", "योग", "ਜੋੜ")} = ${a} + ${b} = ${v}${END[lang]}`] };
        } };
    }
    case "WITHIN_SERIES_RATIO": {
      const s = anyS(), vals = s === "A" ? A : B;
      const pairs: [number, number][] = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (i !== j && vals[i] !== vals[j]) pairs.push([i, j]);
      if (!pairs.length) return null;
      const [i, j] = pairs[rint(r, pairs.length)]!, a = vals[i]!, b = vals[j]!;
      return { answer: reduce(a, b), options: ratioOptions(a, b), evidence: ev([i, j], [s, s], [a, b]),
        render: (lang, w) => {
          const S = lab(w, s), ai = w.at(w.cats[i]!), aj = w.at(w.cats[j]!);
          return { stem: TEXT(lang, `In ${S}, what was the ratio of the ${w.qty} ${ai} to that ${aj}?`,
              `${S} में ${ai} और ${aj} ${w.qty} का अनुपात क्या था?`, `${S} ਵਿੱਚ ${ai} ਅਤੇ ${aj} ${w.qty} ਦਾ ਅਨੁਪਾਤ ਕੀ ਸੀ?`),
            keyIdea: RATIO_KEY(lang), steps: [fig(lang, w, s, i, a), fig(lang, w, s, j, b), ratioLine(lang, a, b)] };
        } };
    }
    case "CROSS_SERIES_RATIO": {
      const pairs: [number, number][] = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (i !== j && A[i] !== B[j]) pairs.push([i, j]);
      if (!pairs.length) return null;
      const [i, j] = pairs[rint(r, pairs.length)]!, a = A[i]!, b = B[j]!;
      return { answer: reduce(a, b), options: ratioOptions(a, b), evidence: ev([i, j], ["A", "B"], [a, b]),
        render: (lang, w) => {
          const SA = w.series[0], SB = w.series[1], ai = w.at(w.cats[i]!), aj = w.at(w.cats[j]!);
          return { stem: TEXT(lang, `What is the ratio of the ${w.qty} ${ai} in ${SA} to that ${aj} in ${SB}?`,
              `${SA} में ${ai} और ${SB} में ${aj} ${w.qty} का अनुपात क्या है?`, `${SA} ਵਿੱਚ ${ai} ਅਤੇ ${SB} ਵਿੱਚ ${aj} ${w.qty} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`),
            keyIdea: RATIO_KEY(lang), steps: [fig(lang, w, "A", i, a), fig(lang, w, "B", j, b), ratioLine(lang, a, b)] };
        } };
    }
    case "PERCENT_CHANGE": {
      const cs = [0, 1, 2, 3, 4, 5].filter((c) => A[c] !== B[c] && (Math.abs(B[c]! - A[c]!) * 100) % A[c]! === 0);
      if (!cs.length) return null;
      const c = cs[rint(r, cs.length)]!, a = A[c]!, b = B[c]!, diff = Math.abs(b - a), p = (diff * 100) / a, rise = b > a;
      const wrong = (diff * 100) % b === 0 ? [(diff * 100) / b] : [];
      return { answer: { t: "pct", v: p }, options: percentOptions(p, wrong), evidence: ev([c, c], ["A", "B"], [a, b]),
        render: (lang, w) => {
          const at = w.at(w.cats[c]!), SA = w.series[0], SB = w.series[1];
          return { stem: TEXT(lang, `By what percentage did the ${w.qty} ${at} ${RISE(lang, rise)} from ${SA} to ${SB}?`,
              `${SA} की तुलना में ${SB} में ${at} ${w.qty} कितने प्रतिशत ${RISE(lang, rise)}?`,
              `${SA} ਦੇ ਮੁਕਾਬਲੇ ${SB} ਵਿੱਚ ${at} ${w.qty} ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${RISE(lang, rise)}?`),
            keyIdea: CHANGE_KEY(lang), steps: [fig(lang, w, "A", c, a), fig(lang, w, "B", c, b), ...changeLines(lang, a, b, p)] };
        } };
    }
    case "SUBSET_AVERAGE": {
      const s = anyS(), vals = s === "A" ? A : B;
      for (let t = 0; t < 40; t++) {
        const m = r() < 0.5 ? 3 : 4, pickC = shuffle(r, [0, 1, 2, 3, 4, 5]).slice(0, m).sort((x, y) => x - y);
        const nums = pickC.map((c) => vals[c]!), sum = nums.reduce((x, y) => x + y, 0);
        if (sum % m !== 0) continue;
        const avg = sum / m, wrongs = [sum % (m + 1) === 0 ? sum / (m + 1) : -1, sum % (m - 1) === 0 ? sum / (m - 1) : -1];
        return { answer: { t: "num", v: avg }, options: numberOptions(avg, step, wrongs), evidence: ev(pickC, pickC.map(() => s), nums),
          render: (lang, w) => {
            const S = lab(w, s), names = pickC.map((c) => w.cats[c]!), grp = w.group(list(lang, names));
            return { stem: TEXT(lang, `On average, ${low(w.hm)} ${w.perCat} ${grp} in ${S}?`,
                `${S} में ${grp} ${w.perCat} औसतन ${w.hm}?`, `${S} ਵਿੱਚ ${grp} ${w.perCat} ਔਸਤਨ ${w.hm}?`),
              keyIdea: TEXT(lang, "Average = sum of the figures ÷ number of figures.", "औसत = आँकड़ों का योग ÷ आँकड़ों की संख्या।", "ਔਸਤ = ਅੰਕੜਿਆਂ ਦਾ ਜੋੜ ÷ ਅੰਕੜਿਆਂ ਦੀ ਗਿਣਤੀ।"),
              steps: [`${TEXT(lang, `In ${S}`, `${S} में`, `${S} ਵਿੱਚ`)}: ${names.map((n, k) => `${n} ${nums[k]}`).join(", ")}${END[lang]}`,
                `${TEXT(lang, "Sum", "योग", "ਜੋੜ")} = ${nums.join(" + ")} = ${sum}${END[lang]}`,
                `${TEXT(lang, "Average", "औसत", "ਔਸਤ")} = ${sum} ÷ ${m} = ${avg}${END[lang]}`] };
          } };
      }
      return null;
    }
    case "COUNT_INCREASED": {
      const up = [0, 1, 2, 3, 4, 5].filter((c) => B[c]! > A[c]!), n = up.length;
      const start = Math.max(0, Math.min(2, n - rint(r, 5)));
      const opts = [0, 1, 2, 3, 4].map((k) => start + k);
      return { answer: { t: "num", v: n }, options: [{ t: "num", v: n }, ...opts.filter((x) => x !== n).map((v): Token => ({ t: "num", v }))].slice(0, 5),
        evidence: ev([0, 1, 2, 3, 4, 5], ["A", "B"], [...A, ...B]),
        render: (lang, w) => {
          const SA = w.series[0], SB = w.series[1], names = up.map((c) => w.cats[c]!);
          return { stem: TEXT(lang, `In how many ${w.plural} was the ${w.qty} higher in ${SB} than in ${SA}?`,
              `${w.howManyCats} ${SB} में ${w.qty} ${SA} की तुलना में अधिक थी?`, `${w.howManyCats} ${SB} ਵਿੱਚ ${w.qty} ${SA} ਦੇ ਮੁਕਾਬਲੇ ਵੱਧ ਸੀ?`),
            keyIdea: TEXT(lang, `For each ${w.catWord}, compare the ${SB} figure with the ${SA} figure.`,
              `हर ${w.catWord} के लिए ${SB} के आँकड़े की तुलना ${SA} के आँकड़े से कीजिए।`, `ਹਰ ${w.catWord} ਲਈ ${SB} ਦੇ ਅੰਕੜੇ ਦੀ ਤੁਲਨਾ ${SA} ਦੇ ਅੰਕੜੇ ਨਾਲ ਕਰੋ।`),
            steps: [`${SA} → ${SB}: ${w.cats.map((c, i) => `${c} ${A[i]} → ${B[i]}`).join("; ")}${END[lang]}`,
              TEXT(lang, `Higher in ${SB}: ${names.length ? list(lang, names) : "none"}. Count = ${n}.`,
                `${SB} में अधिक: ${names.length ? list(lang, names) : "कोई नहीं"}। गिनती = ${n}।`,
                `${SB} ਵਿੱਚ ਵੱਧ: ${names.length ? list(lang, names) : "ਕੋਈ ਨਹੀਂ"}। ਗਿਣਤੀ = ${n}।`)] };
        } };
    }
    case "PERCENT_MORE_THAN": {
      const cands: [S, number, number][] = [];
      for (const s of ["A", "B"] as const) for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
        const vi = val(s, i), vj = val(s, j); if (vi > vj && ((vi - vj) * 100) % vj === 0) cands.push([s, i, j]);
      }
      if (!cands.length) return null;
      const [s, i, j] = cands[rint(r, cands.length)]!, vi = val(s, i), vj = val(s, j), diff = vi - vj, p = (diff * 100) / vj;
      const wrong = (diff * 100) % vi === 0 ? [(diff * 100) / vi] : [];
      return { answer: { t: "pct", v: p }, options: percentOptions(p, wrong), evidence: ev([i, j], [s, s], [vi, vj]),
        render: (lang, w) => {
          const S = lab(w, s), ai = w.at(w.cats[i]!), aj = w.at(w.cats[j]!), nj = w.name(w.cats[j]!);
          return { stem: TEXT(lang, `In ${S}, the ${w.qty} ${ai} was what percentage more than that ${aj}?`,
              `${S} में ${ai} ${w.qty}, ${nj} की तुलना में कितने प्रतिशत अधिक थी?`, `${S} ਵਿੱਚ ${ai} ${w.qty}, ${nj} ਦੇ ਮੁਕਾਬਲੇ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ ਸੀ?`),
            keyIdea: TEXT(lang, "For ‘what percentage more than’, divide the excess by the figure it is compared with.",
              "“कितने प्रतिशत अधिक” में अंतर को उस आँकड़े से भाग देते हैं जिससे तुलना की जा रही है।",
              "“ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਵੱਧ” ਵਿੱਚ ਫ਼ਰਕ ਨੂੰ ਉਸ ਅੰਕੜੇ ਨਾਲ ਵੰਡਦੇ ਹਾਂ ਜਿਸ ਨਾਲ ਤੁਲਨਾ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।"),
            steps: [fig(lang, w, s, i, vi), fig(lang, w, s, j, vj),
              `${TEXT(lang, "Excess", "अंतर", "ਫ਼ਰਕ")} = ${vi} − ${vj} = ${diff}${END[lang]}`,
              `${TEXT(lang, "Percentage", "प्रतिशत", "ਪ੍ਰਤੀਸ਼ਤ")} = ${diff} ÷ ${vj} × 100 = ${p}%${END[lang]}`] };
        } };
    }
    case "SERIES_TOTAL_DIFFERENCE": {
      if (sumA === sumB) return null;
      const v = Math.abs(sumA - sumB), c = rint(r, 6), miss = Math.abs(sumA - A[c]! - (sumB - B[c]!));
      return { answer: { t: "num", v }, options: numberOptions(v, step, [miss]), evidence: ev([0, 1, 2, 3, 4, 5], ["A", "B"], [...A, ...B]),
        render: (lang, w) => {
          const SA = w.series[0], SB = w.series[1];
          return { stem: TEXT(lang, `Taking all six ${w.plural} together, what is the difference between the ${w.total} in ${SA} and in ${SB}?`,
              `${w.allSix} को मिलाकर ${SA} और ${SB} में ${w.total} का अंतर कितना है?`, `${w.allSix} ਨੂੰ ਮਿਲਾ ਕੇ ${SA} ਅਤੇ ${SB} ਵਿੱਚ ${w.total} ਦਾ ਅੰਤਰ ਕਿੰਨਾ ਹੈ?`),
            keyIdea: TEXT(lang, "Add the six figures of each line and subtract the smaller total from the larger.",
              "हर रेखा के छह आँकड़ों का योग करके बड़े योग में से छोटा योग घटाइए।", "ਹਰ ਰੇਖਾ ਦੇ ਛੇ ਅੰਕੜਿਆਂ ਦਾ ਜੋੜ ਕਰਕੇ ਵੱਡੇ ਜੋੜ ਵਿੱਚੋਂ ਛੋਟਾ ਜੋੜ ਘਟਾਓ।"),
            steps: [totalLine(lang, w, "A", A), totalLine(lang, w, "B", B),
              `${TEXT(lang, "Difference", "अंतर", "ਅੰਤਰ")} = ${Math.max(sumA, sumB)} − ${Math.min(sumA, sumB)} = ${v}${END[lang]}`] };
        } };
    }
    case "TOTAL_SERIES_RATIO": {
      const t = reduce(sumA, sumB) as Extract<Token, { t: "ratio" }>;
      if (sumA === sumB || Math.max(t.p, t.q) > 40) return null;
      return { answer: t, options: ratioOptions(sumA, sumB), evidence: ev([0, 1, 2, 3, 4, 5], ["A", "B"], [...A, ...B]),
        render: (lang, w) => {
          const SA = w.series[0], SB = w.series[1];
          return { stem: TEXT(lang, `Taking all six ${w.plural} together, what is the ratio of the ${w.total} in ${SA} to that in ${SB}?`,
              `${w.allSix} को मिलाकर ${SA} और ${SB} में ${w.total} का अनुपात क्या है?`, `${w.allSix} ਨੂੰ ਮਿਲਾ ਕੇ ${SA} ਅਤੇ ${SB} ਵਿੱਚ ${w.total} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`),
            keyIdea: TEXT(lang, "Find the six-figure total of each line and write the two totals as a ratio in lowest terms.",
              "हर रेखा के छह आँकड़ों का योग करके दोनों योगों का अनुपात सरलतम रूप में लिखिए।", "ਹਰ ਰੇਖਾ ਦੇ ਛੇ ਅੰਕੜਿਆਂ ਦਾ ਜੋੜ ਕਰਕੇ ਦੋਹਾਂ ਜੋੜਾਂ ਦਾ ਅਨੁਪਾਤ ਸਭ ਤੋਂ ਸਰਲ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।"),
            steps: [totalLine(lang, w, "A", A), totalLine(lang, w, "B", B), ratioLine(lang, sumA, sumB)] };
        } };
    }
    case "GROUP_RATIO": {
      for (let t = 0; t < 40; t++) {
        const [i, j] = shuffle(r, [0, 1, 2, 3, 4, 5]).slice(0, 2).sort((x, y) => x - y) as [number, number];
        const [k, l] = shuffle(r, [0, 1, 2, 3, 4, 5]).slice(0, 2).sort((x, y) => x - y) as [number, number];
        if (i === k && j === l) continue;
        const X = A[i]! + A[j]!, Y = B[k]! + B[l]!, red = reduce(X, Y) as Extract<Token, { t: "ratio" }>;
        if (X === Y || Math.max(red.p, red.q) > 30) continue;
        return { answer: red, options: ratioOptions(X, Y), evidence: ev([i, j, k, l], ["A", "A", "B", "B"], [A[i]!, A[j]!, B[k]!, B[l]!]),
          render: (lang, w) => {
            const SA = w.series[0], SB = w.series[1], c = w.cats;
            const g1 = w.group(list(lang, [c[i]!, c[j]!])), g2 = w.group(list(lang, [c[k]!, c[l]!]));
            return { stem: TEXT(lang, `What is the ratio of the ${w.total} ${g1} in ${SA} to that ${g2} in ${SB}?`,
                `${SA} में ${g1} और ${SB} में ${g2} ${w.total} का अनुपात क्या है?`, `${SA} ਵਿੱਚ ${g1} ਅਤੇ ${SB} ਵਿੱਚ ${g2} ${w.total} ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`),
              keyIdea: TEXT(lang, "Add the two figures on each side and reduce the ratio.",
                "दोनों ओर के दो-दो आँकड़ों का योग करके अनुपात को सरल कीजिए।", "ਦੋਹਾਂ ਪਾਸਿਆਂ ਦੇ ਦੋ-ਦੋ ਅੰਕੜਿਆਂ ਦਾ ਜੋੜ ਕਰਕੇ ਅਨੁਪਾਤ ਨੂੰ ਸਰਲ ਕਰੋ।"),
              steps: [`${SA}: ${c[i]} + ${c[j]} = ${A[i]} + ${A[j]} = ${X}${END[lang]}`, `${SB}: ${c[k]} + ${c[l]} = ${B[k]} + ${B[l]} = ${Y}${END[lang]}`, ratioLine(lang, X, Y)] };
          } };
      }
      return null;
    }
    case "SHARE_OF_TOTAL": {
      const cands: [S, number][] = [];
      for (const s of ["A", "B"] as const) for (let c = 0; c < 6; c++) if ((val(s, c) * 100) % (s === "A" ? sumA : sumB) === 0) cands.push([s, c]);
      if (!cands.length) return null;
      const [s, c] = cands[rint(r, cands.length)]!, v = val(s, c), T = s === "A" ? sumA : sumB, p = (v * 100) / T;
      const other = s === "A" ? sumB : sumA, wrong = (v * 100) % other === 0 ? [(v * 100) / other] : [];
      return { answer: { t: "pct", v: p }, options: percentOptions(p, wrong), evidence: ev([0, 1, 2, 3, 4, 5], Array(6).fill(s), [...(s === "A" ? A : B)]),
        render: (lang, w) => {
          const S = lab(w, s), at = w.at(w.cats[c]!);
          return { stem: TEXT(lang, `In ${S}, what percentage of the ${w.total} across all six ${w.plural} was ${at}?`,
              `${S} में ${w.allSix} को मिलाकर ${w.total} का कितना प्रतिशत ${at} था?`, `${S} ਵਿੱਚ ${w.allSix} ਨੂੰ ਮਿਲਾ ਕੇ ${w.total} ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ${at} ਸੀ?`),
            keyIdea: TEXT(lang, "Share (%) = part ÷ whole × 100.", "हिस्सा (%) = भाग ÷ पूरा योग × 100।", "ਹਿੱਸਾ (%) = ਹਿੱਸੇ ਦਾ ਅੰਕੜਾ ÷ ਪੂਰਾ ਜੋੜ × 100।"),
            steps: [totalLine(lang, w, s, s === "A" ? A : B), fig(lang, w, s, c, v),
              `${TEXT(lang, "Share", "हिस्सा", "ਹਿੱਸਾ")} = ${v} ÷ ${T} × 100 = ${p}%${END[lang]}`] };
        } };
    }
    case "TOTAL_PERCENT_CHANGE": {
      if (sumA === sumB || (Math.abs(sumB - sumA) * 100) % sumA !== 0) return null;
      const diff = Math.abs(sumB - sumA), p = (diff * 100) / sumA, rise = sumB > sumA;
      const wrong = (diff * 100) % sumB === 0 ? [(diff * 100) / sumB] : [];
      return { answer: { t: "pct", v: p }, options: percentOptions(p, wrong), evidence: ev([0, 1, 2, 3, 4, 5], ["A", "B"], [...A, ...B]),
        render: (lang, w) => {
          const SA = w.series[0], SB = w.series[1];
          return { stem: TEXT(lang, `Taking all six ${w.plural} together, by what percentage did the ${w.total} ${RISE(lang, rise)} from ${SA} to ${SB}?`,
              `${w.allSix} को मिलाकर ${SA} की तुलना में ${SB} में ${w.total} कितने प्रतिशत ${RISE(lang, rise)}?`,
              `${w.allSix} ਨੂੰ ਮਿਲਾ ਕੇ ${SA} ਦੇ ਮੁਕਾਬਲੇ ${SB} ਵਿੱਚ ${w.total} ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ${RISE(lang, rise)}?`),
            keyIdea: CHANGE_KEY(lang), steps: [totalLine(lang, w, "A", A), totalLine(lang, w, "B", B), ...changeLines(lang, sumA, sumB, p)] };
        } };
    }
  }
}

type Plan = { ctx: Context; data: Data; attempt: number; questions: { kind: Di013TaskKind; difficulty: Di013Difficulty; built: Built; order: Token[] }[] };

function plan(seed: string): Plan {
  for (let attempt = 0; attempt < 400; attempt++) {
    const r = seededRandom(`${seed}:di013-v2:${attempt}`);
    const ctx = CONTEXTS[Math.floor(r() * CONTEXTS.length)]!, step = ctx.step;
    const kA = Array.from({ length: 6 }, () => 3 + rint(r, 8)), kB = Array.from({ length: 6 }, () => 3 + rint(r, 8));
    const uniqueMax = (k: number[]) => k.filter((x) => x === Math.max(...k)).length === 1;
    const changed = kA.filter((x, i) => x !== kB[i]).length;
    if (!uniqueMax(kA) || !uniqueMax(kB) || changed < 4 || kA.reduce((x, y) => x + y) === kB.reduce((x, y) => x + y)) continue;
    const data: Data = { ctx, step, A: kA.map((k) => k * step), B: kB.map((k) => k * step) };
    const used = new Set<Di013TaskKind>(), questions: Plan["questions"] = [];
    let ok = true;
    SLOTS.forEach(([pool, difficulty], slot) => {
      if (!ok) return;
      for (const kind of shuffle(r, pool)) {
        if (used.has(kind)) continue;
        const built = make(kind, data, seededRandom(`${seed}:${attempt}:${slot}:${kind}`));
        if (!built || built.options.length !== 5) continue;
        used.add(kind);
        questions.push({ kind, difficulty, built, order: shuffle(seededRandom(`${seed}:${attempt}:${slot}:opts`), built.options) });
        return;
      }
      ok = false;
    });
    if (ok) return { ctx, data, attempt, questions };
  }
  throw new Error(`DI-013 could not build a set for seed ${seed}`);
}

export function generateDi013RadarSet(input: { seed: string; examProfile?: Di013ExamProfile; language?: Di013Language }): Di013Set {
  const language = input.language ?? "en", examProfile = input.examProfile ?? "BANKING_MAINS";
  const p = plan(input.seed), w = p.ctx.words[language], step = p.data.step;
  const stimulus: Di013Stimulus = {
    kind: "RADAR", contextId: p.ctx.id, language, title: w.title, instruction: w.instruction,
    seriesALabel: w.series[0], seriesBLabel: w.series[1], unit: w.unit, step,
    points: w.cats.map((category, i) => ({ category, seriesA: p.data.A[i]!, seriesB: p.data.B[i]! })),
    radialTicks: Array.from({ length: 11 }, (_, k) => k * step),
  };
  const questions: Di013Question[] = p.questions.map((q, n) => {
    const lines = q.built.render(language, w), options = q.order.map((t) => show(t, w)), answer = show(q.built.answer, w);
    const correctIndex = q.order.findIndex((t) => key(t) === key(q.built.answer));
    if (correctIndex < 0 || new Set(options).size !== 5) throw new Error(`DI-013 option build failed for ${q.kind}`);
    return { questionId: `DI-013:${input.seed}:Q${n + 1}`, kind: q.kind, difficulty: q.difficulty, stem: lines.stem, options, correctIndex, answer,
      explanation: { keyIdea: lines.keyIdea, steps: lines.steps }, evidence: q.built.evidence };
  });
  return { packageId: "DI-013", seed: input.seed, language, examProfile, generationAttempt: p.attempt, stimulus, questions };
}

export const DI013_TASKS = Object.freeze([...EASY, ...MEDIUM, ...HARD]);
export const DI013_CONTEXT_IDS = Object.freeze(CONTEXTS.map((c) => c.id));
