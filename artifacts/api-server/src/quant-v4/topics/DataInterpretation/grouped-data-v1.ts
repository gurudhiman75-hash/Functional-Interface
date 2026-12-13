/**
 * Shared grouped-data contexts and exact frequency tables for the histogram
 * (DI-009) and frequency-polygon (DI-010) families.
 *
 * The seed alone fixes the context, the classes and the frequencies. The
 * language only changes the words. Frequencies are searched so that the mean
 * is a whole number, and where possible the mode, the median and at least one
 * class percentage are whole numbers too, so every printed answer is exact.
 */
import { pick, seededRandom } from "./DI-001/exact";

export type GroupedLang = "en" | "hi" | "pa";

export type GroupedShape =
  | "UNIMODAL"
  | "RIGHT_SKEWED"
  | "LEFT_SKEWED"
  | "ASCENDING"
  | "DESCENDING"
  | "CONTROLLED_IRREGULAR";

export type GroupedTier = "TIER_I" | "TIER_II";

type Words = Readonly<{
  title: string;
  description: string;
  xAxisLabel: string;
  yAxisLabel: string;
  /** Plural noun in the direct case: students, विद्यार्थी, ਵਿਦਿਆਰਥੀ. */
  unit: string;
  /** Plural noun in the oblique case (Hindi and Punjabi): विद्यार्थियों, ਵਿਦਿਆਰਥੀਆਂ. */
  unitOblique: string;
  /** What is measured, as a noun phrase owned by the group: the marks of the students / विद्यार्थियों के अंकों. */
  measure: string;
  /** Short measure word for English stems: mark, height. */
  measureShort: string;
  /** Unit of the measured value, shown with mean, median and mode answers. */
  valueUnit: string;
  /** Plural of the measured value for the ordered-list question: marks, heights. */
  measurePlural: string;
  /** Singular measured value for the ordered-list question: mark, height. */
  measureSingular: string;
}>;

export type GroupedContext = Readonly<{
  id: string;
  start: number;
  width: number;
  /** Hindi and Punjabi counting word agrees with a feminine noun (गायें, ਗਾਵਾਂ). */
  feminine: boolean;
  words: Readonly<Record<GroupedLang, Words>>;
  /** "How many X are below b" in each language. q is the question word (How many / What percentage of the; कितने / कितने प्रतिशत). */
  below: Readonly<Record<GroupedLang, (q: string, b: number) => string>>;
  atLeast: Readonly<Record<GroupedLang, (q: string, b: number) => string>>;
  /** The same groups as plain noun phrases, used in explanation steps. */
  belowPhrase: Readonly<Record<GroupedLang, (b: number) => string>>;
  atLeastPhrase: Readonly<Record<GroupedLang, (b: number) => string>>;
}>;

export const GROUPED_CONTEXTS: readonly GroupedContext[] = [
  {
    id: "MATHS_MARKS",
    start: 0,
    width: 10,
    feminine: false,
    words: {
      en: { title: "Marks scored by Class 10 students in a mathematics test", description: "Histogram of the marks scored by Class 10 students.", xAxisLabel: "Marks", yAxisLabel: "Number of students", unit: "students", unitOblique: "students", measure: "marks of the students", measureShort: "mark", valueUnit: "", measurePlural: "marks", measureSingular: "mark" },
      hi: { title: "गणित की परीक्षा में कक्षा 10 के विद्यार्थियों के अंक", description: "कक्षा 10 के विद्यार्थियों के अंकों का हिस्टोग्राम।", xAxisLabel: "अंक", yAxisLabel: "विद्यार्थियों की संख्या", unit: "विद्यार्थी", unitOblique: "विद्यार्थियों", measure: "विद्यार्थियों के अंकों", measureShort: "अंक", valueUnit: "", measurePlural: "अंकों", measureSingular: "अंक" },
      pa: { title: "ਗਣਿਤ ਦੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ ਦਸਵੀਂ ਜਮਾਤ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਅੰਕ", description: "ਦਸਵੀਂ ਜਮਾਤ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਅੰਕਾਂ ਦਾ ਹਿਸਟੋਗ੍ਰਾਮ।", xAxisLabel: "ਅੰਕ", yAxisLabel: "ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ", unit: "ਵਿਦਿਆਰਥੀ", unitOblique: "ਵਿਦਿਆਰਥੀਆਂ", measure: "ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਅੰਕਾਂ", measureShort: "ਅੰਕ", valueUnit: "", measurePlural: "ਅੰਕਾਂ", measureSingular: "ਅੰਕ" },
    },
    below: {
      en: (q, b) => `${q} students scored less than ${b} marks?`,
      hi: (q, b) => `${q} विद्यार्थियों ने ${b} से कम अंक प्राप्त किए?`,
      pa: (q, b) => `${q} ਵਿਦਿਆਰਥੀਆਂ ਨੇ ${b} ਤੋਂ ਘੱਟ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ?`,
    },
    atLeast: {
      en: (q, b) => `${q} students scored ${b} marks or more?`,
      hi: (q, b) => `${q} विद्यार्थियों ने ${b} या उससे अधिक अंक प्राप्त किए?`,
      pa: (q, b) => `${q} ਵਿਦਿਆਰਥੀਆਂ ਨੇ ${b} ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਅੰਕ ਪ੍ਰਾਪਤ ਕੀਤੇ?`,
    },
    belowPhrase: { en: (b) => `students with less than ${b} marks`, hi: (b) => `${b} से कम अंक वाले विद्यार्थी`, pa: (b) => `${b} ਤੋਂ ਘੱਟ ਅੰਕਾਂ ਵਾਲੇ ਵਿਦਿਆਰਥੀ` },
    atLeastPhrase: { en: (b) => `students with ${b} marks or more`, hi: (b) => `${b} या उससे अधिक अंक वाले विद्यार्थी`, pa: (b) => `${b} ਜਾਂ ਵੱਧ ਅੰਕਾਂ ਵਾਲੇ ਵਿਦਿਆਰਥੀ` },
  },
  {
    id: "SPORTS_CAMP_HEIGHTS",
    start: 140,
    width: 6,
    feminine: false,
    words: {
      en: { title: "Heights of students at a school sports camp", description: "Histogram of the heights of students at a sports camp.", xAxisLabel: "Height (cm)", yAxisLabel: "Number of students", unit: "students", unitOblique: "students", measure: "heights of the students", measureShort: "height", valueUnit: "cm", measurePlural: "heights", measureSingular: "height" },
      hi: { title: "विद्यालय के खेल शिविर में विद्यार्थियों की लंबाई", description: "खेल शिविर के विद्यार्थियों की लंबाई का हिस्टोग्राम।", xAxisLabel: "लंबाई (सेमी)", yAxisLabel: "विद्यार्थियों की संख्या", unit: "विद्यार्थी", unitOblique: "विद्यार्थियों", measure: "विद्यार्थियों की लंबाई", measureShort: "लंबाई", valueUnit: "सेमी", measurePlural: "लंबाइयों", measureSingular: "लंबाई" },
      pa: { title: "ਸਕੂਲ ਦੇ ਖੇਡ ਕੈਂਪ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਲੰਬਾਈ", description: "ਖੇਡ ਕੈਂਪ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਲੰਬਾਈ ਦਾ ਹਿਸਟੋਗ੍ਰਾਮ।", xAxisLabel: "ਲੰਬਾਈ (ਸੈਂਟੀਮੀਟਰ)", yAxisLabel: "ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਗਿਣਤੀ", unit: "ਵਿਦਿਆਰਥੀ", unitOblique: "ਵਿਦਿਆਰਥੀਆਂ", measure: "ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਲੰਬਾਈ", measureShort: "ਲੰਬਾਈ", valueUnit: "ਸੈਂਟੀਮੀਟਰ", measurePlural: "ਲੰਬਾਈਆਂ", measureSingular: "ਲੰਬਾਈ" },
    },
    below: {
      en: (q, b) => `${q} students are shorter than ${b} cm?`,
      hi: (q, b) => `${q} विद्यार्थियों की लंबाई ${b} सेमी से कम है?`,
      pa: (q, b) => `${q} ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਲੰਬਾਈ ${b} ਸੈਂਟੀਮੀਟਰ ਤੋਂ ਘੱਟ ਹੈ?`,
    },
    atLeast: {
      en: (q, b) => `${q} students are ${b} cm or taller?`,
      hi: (q, b) => `${q} विद्यार्थियों की लंबाई ${b} सेमी या उससे अधिक है?`,
      pa: (q, b) => `${q} ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਲੰਬਾਈ ${b} ਸੈਂਟੀਮੀਟਰ ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਹੈ?`,
    },
    belowPhrase: { en: (b) => `students shorter than ${b} cm`, hi: (b) => `${b} सेमी से कम लंबाई वाले विद्यार्थी`, pa: (b) => `${b} ਸੈਂਟੀਮੀਟਰ ਤੋਂ ਘੱਟ ਲੰਬਾਈ ਵਾਲੇ ਵਿਦਿਆਰਥੀ` },
    atLeastPhrase: { en: (b) => `students ${b} cm or taller`, hi: (b) => `${b} सेमी या अधिक लंबाई वाले विद्यार्थी`, pa: (b) => `${b} ਸੈਂਟੀਮੀਟਰ ਜਾਂ ਵੱਧ ਲੰਬਾਈ ਵਾਲੇ ਵਿਦਿਆਰਥੀ` },
  },
  {
    id: "GYM_WEIGHTS",
    start: 40,
    width: 10,
    feminine: false,
    words: {
      en: { title: "Weights of members at a city gym", description: "Histogram of the weights of gym members.", xAxisLabel: "Weight (kg)", yAxisLabel: "Number of members", unit: "members", unitOblique: "members", measure: "weights of the members", measureShort: "weight", valueUnit: "kg", measurePlural: "weights", measureSingular: "weight" },
      hi: { title: "शहर के एक जिम के सदस्यों का भार", description: "जिम के सदस्यों के भार का हिस्टोग्राम।", xAxisLabel: "भार (किलोग्राम)", yAxisLabel: "सदस्यों की संख्या", unit: "सदस्य", unitOblique: "सदस्यों", measure: "सदस्यों के भार", measureShort: "भार", valueUnit: "किलोग्राम", measurePlural: "भारों", measureSingular: "भार" },
      pa: { title: "ਸ਼ਹਿਰ ਦੇ ਇੱਕ ਜਿਮ ਦੇ ਮੈਂਬਰਾਂ ਦਾ ਭਾਰ", description: "ਜਿਮ ਦੇ ਮੈਂਬਰਾਂ ਦੇ ਭਾਰ ਦਾ ਹਿਸਟੋਗ੍ਰਾਮ।", xAxisLabel: "ਭਾਰ (ਕਿਲੋਗ੍ਰਾਮ)", yAxisLabel: "ਮੈਂਬਰਾਂ ਦੀ ਗਿਣਤੀ", unit: "ਮੈਂਬਰ", unitOblique: "ਮੈਂਬਰਾਂ", measure: "ਮੈਂਬਰਾਂ ਦੇ ਭਾਰ", measureShort: "ਭਾਰ", valueUnit: "ਕਿਲੋਗ੍ਰਾਮ", measurePlural: "ਭਾਰਾਂ", measureSingular: "ਭਾਰ" },
    },
    below: {
      en: (q, b) => `${q} members weigh less than ${b} kg?`,
      hi: (q, b) => `${q} सदस्यों का भार ${b} किलोग्राम से कम है?`,
      pa: (q, b) => `${q} ਮੈਂਬਰਾਂ ਦਾ ਭਾਰ ${b} ਕਿਲੋਗ੍ਰਾਮ ਤੋਂ ਘੱਟ ਹੈ?`,
    },
    atLeast: {
      en: (q, b) => `${q} members weigh ${b} kg or more?`,
      hi: (q, b) => `${q} सदस्यों का भार ${b} किलोग्राम या उससे अधिक है?`,
      pa: (q, b) => `${q} ਮੈਂਬਰਾਂ ਦਾ ਭਾਰ ${b} ਕਿਲੋਗ੍ਰਾਮ ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਹੈ?`,
    },
    belowPhrase: { en: (b) => `members lighter than ${b} kg`, hi: (b) => `${b} किलोग्राम से कम भार वाले सदस्य`, pa: (b) => `${b} ਕਿਲੋਗ੍ਰਾਮ ਤੋਂ ਘੱਟ ਭਾਰ ਵਾਲੇ ਮੈਂਬਰ` },
    atLeastPhrase: { en: (b) => `members weighing ${b} kg or more`, hi: (b) => `${b} किलोग्राम या अधिक भार वाले सदस्य`, pa: (b) => `${b} ਕਿਲੋਗ੍ਰਾਮ ਜਾਂ ਵੱਧ ਭਾਰ ਵਾਲੇ ਮੈਂਬਰ` },
  },
  {
    id: "OFFICE_TRAVEL_TIME",
    start: 10,
    width: 10,
    feminine: false,
    words: {
      en: { title: "Time taken by employees of a Mohali office to reach work", description: "Histogram of the daily travel time of office employees.", xAxisLabel: "Travel time (minutes)", yAxisLabel: "Number of employees", unit: "employees", unitOblique: "employees", measure: "travel times of the employees", measureShort: "travel time", valueUnit: "minutes", measurePlural: "travel times", measureSingular: "travel time" },
      hi: { title: "मोहाली के एक कार्यालय के कर्मचारियों का काम पर पहुँचने का समय", description: "कर्मचारियों के दैनिक यात्रा समय का हिस्टोग्राम।", xAxisLabel: "यात्रा समय (मिनट)", yAxisLabel: "कर्मचारियों की संख्या", unit: "कर्मचारी", unitOblique: "कर्मचारियों", measure: "कर्मचारियों के यात्रा समय", measureShort: "यात्रा समय", valueUnit: "मिनट", measurePlural: "यात्रा समयों", measureSingular: "यात्रा समय" },
      pa: { title: "ਮੋਹਾਲੀ ਦੇ ਇੱਕ ਦਫ਼ਤਰ ਦੇ ਕਰਮਚਾਰੀਆਂ ਦਾ ਕੰਮ ਉੱਤੇ ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ", description: "ਕਰਮਚਾਰੀਆਂ ਦੇ ਰੋਜ਼ਾਨਾ ਸਫ਼ਰ ਦੇ ਸਮੇਂ ਦਾ ਹਿਸਟੋਗ੍ਰਾਮ।", xAxisLabel: "ਸਫ਼ਰ ਦਾ ਸਮਾਂ (ਮਿੰਟ)", yAxisLabel: "ਕਰਮਚਾਰੀਆਂ ਦੀ ਗਿਣਤੀ", unit: "ਕਰਮਚਾਰੀ", unitOblique: "ਕਰਮਚਾਰੀਆਂ", measure: "ਕਰਮਚਾਰੀਆਂ ਦੇ ਸਫ਼ਰ ਦੇ ਸਮੇਂ", measureShort: "ਸਫ਼ਰ ਦਾ ਸਮਾਂ", valueUnit: "ਮਿੰਟ", measurePlural: "ਸਫ਼ਰ ਦੇ ਸਮਿਆਂ", measureSingular: "ਸਫ਼ਰ ਦਾ ਸਮਾਂ" },
    },
    below: {
      en: (q, b) => `${q} employees take less than ${b} minutes to reach work?`,
      hi: (q, b) => `${q} कर्मचारियों को काम पर पहुँचने में ${b} मिनट से कम लगते हैं?`,
      pa: (q, b) => `${q} ਕਰਮਚਾਰੀਆਂ ਨੂੰ ਕੰਮ ਉੱਤੇ ਪਹੁੰਚਣ ਵਿੱਚ ${b} ਮਿੰਟ ਤੋਂ ਘੱਟ ਲੱਗਦੇ ਹਨ?`,
    },
    atLeast: {
      en: (q, b) => `${q} employees take ${b} minutes or more to reach work?`,
      hi: (q, b) => `${q} कर्मचारियों को काम पर पहुँचने में ${b} मिनट या उससे अधिक लगते हैं?`,
      pa: (q, b) => `${q} ਕਰਮਚਾਰੀਆਂ ਨੂੰ ਕੰਮ ਉੱਤੇ ਪਹੁੰਚਣ ਵਿੱਚ ${b} ਮਿੰਟ ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਲੱਗਦੇ ਹਨ?`,
    },
    belowPhrase: { en: (b) => `employees taking less than ${b} minutes`, hi: (b) => `${b} मिनट से कम समय लेने वाले कर्मचारी`, pa: (b) => `${b} ਮਿੰਟ ਤੋਂ ਘੱਟ ਸਮਾਂ ਲੈਣ ਵਾਲੇ ਕਰਮਚਾਰੀ` },
    atLeastPhrase: { en: (b) => `employees taking ${b} minutes or more`, hi: (b) => `${b} मिनट या अधिक समय लेने वाले कर्मचारी`, pa: (b) => `${b} ਮਿੰਟ ਜਾਂ ਵੱਧ ਸਮਾਂ ਲੈਣ ਵਾਲੇ ਕਰਮਚਾਰੀ` },
  },
  {
    id: "HOSIERY_WORKER_AGES",
    start: 18,
    width: 6,
    feminine: false,
    words: {
      en: { title: "Ages of workers in a Ludhiana hosiery unit", description: "Histogram of the ages of hosiery workers.", xAxisLabel: "Age (years)", yAxisLabel: "Number of workers", unit: "workers", unitOblique: "workers", measure: "ages of the workers", measureShort: "age", valueUnit: "years", measurePlural: "ages", measureSingular: "age" },
      hi: { title: "लुधियाना की एक होज़री इकाई के कामगारों की आयु", description: "होज़री इकाई के कामगारों की आयु का हिस्टोग्राम।", xAxisLabel: "आयु (वर्ष)", yAxisLabel: "कामगारों की संख्या", unit: "कामगार", unitOblique: "कामगारों", measure: "कामगारों की आयु", measureShort: "आयु", valueUnit: "वर्षों", measurePlural: "आयुओं", measureSingular: "आयु" },
      pa: { title: "ਲੁਧਿਆਣਾ ਦੀ ਇੱਕ ਹੌਜ਼ਰੀ ਇਕਾਈ ਦੇ ਕਾਮਿਆਂ ਦੀ ਉਮਰ", description: "ਹੌਜ਼ਰੀ ਇਕਾਈ ਦੇ ਕਾਮਿਆਂ ਦੀ ਉਮਰ ਦਾ ਹਿਸਟੋਗ੍ਰਾਮ।", xAxisLabel: "ਉਮਰ (ਸਾਲ)", yAxisLabel: "ਕਾਮਿਆਂ ਦੀ ਗਿਣਤੀ", unit: "ਕਾਮੇ", unitOblique: "ਕਾਮਿਆਂ", measure: "ਕਾਮਿਆਂ ਦੀ ਉਮਰ", measureShort: "ਉਮਰ", valueUnit: "ਸਾਲਾਂ", measurePlural: "ਉਮਰਾਂ", measureSingular: "ਉਮਰ" },
    },
    below: {
      en: (q, b) => `${q} workers are younger than ${b} years?`,
      hi: (q, b) => `${q} कामगारों की आयु ${b} वर्ष से कम है?`,
      pa: (q, b) => `${q} ਕਾਮਿਆਂ ਦੀ ਉਮਰ ${b} ਸਾਲ ਤੋਂ ਘੱਟ ਹੈ?`,
    },
    atLeast: {
      en: (q, b) => `${q} workers are ${b} years or older?`,
      hi: (q, b) => `${q} कामगारों की आयु ${b} वर्ष या उससे अधिक है?`,
      pa: (q, b) => `${q} ਕਾਮਿਆਂ ਦੀ ਉਮਰ ${b} ਸਾਲ ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਹੈ?`,
    },
    belowPhrase: { en: (b) => `workers younger than ${b} years`, hi: (b) => `${b} वर्ष से कम आयु वाले कामगार`, pa: (b) => `${b} ਸਾਲ ਤੋਂ ਘੱਟ ਉਮਰ ਵਾਲੇ ਕਾਮੇ` },
    atLeastPhrase: { en: (b) => `workers aged ${b} years or more`, hi: (b) => `${b} वर्ष या अधिक आयु वाले कामगार`, pa: (b) => `${b} ਸਾਲ ਜਾਂ ਵੱਧ ਉਮਰ ਵਾਲੇ ਕਾਮੇ` },
  },
  {
    id: "SITE_DAILY_WAGES",
    start: 200,
    width: 50,
    feminine: false,
    words: {
      en: { title: "Daily wages of labourers at a construction site", description: "Histogram of the daily wages of construction labourers.", xAxisLabel: "Daily wage (₹)", yAxisLabel: "Number of labourers", unit: "labourers", unitOblique: "labourers", measure: "daily wages of the labourers", measureShort: "daily wage", valueUnit: "₹", measurePlural: "daily wages", measureSingular: "wage" },
      hi: { title: "एक निर्माण स्थल पर मज़दूरों की दैनिक मज़दूरी", description: "निर्माण स्थल के मज़दूरों की दैनिक मज़दूरी का हिस्टोग्राम।", xAxisLabel: "दैनिक मज़दूरी (₹)", yAxisLabel: "मज़दूरों की संख्या", unit: "मज़दूर", unitOblique: "मज़दूरों", measure: "मज़दूरों की दैनिक मज़दूरी", measureShort: "दैनिक मज़दूरी", valueUnit: "₹", measurePlural: "मज़दूरियों", measureSingular: "मज़दूरी" },
      pa: { title: "ਇੱਕ ਉਸਾਰੀ ਵਾਲੀ ਥਾਂ ਤੇ ਮਜ਼ਦੂਰਾਂ ਦੀ ਰੋਜ਼ਾਨਾ ਦਿਹਾੜੀ", description: "ਉਸਾਰੀ ਵਾਲੀ ਥਾਂ ਦੇ ਮਜ਼ਦੂਰਾਂ ਦੀ ਦਿਹਾੜੀ ਦਾ ਹਿਸਟੋਗ੍ਰਾਮ।", xAxisLabel: "ਰੋਜ਼ਾਨਾ ਦਿਹਾੜੀ (₹)", yAxisLabel: "ਮਜ਼ਦੂਰਾਂ ਦੀ ਗਿਣਤੀ", unit: "ਮਜ਼ਦੂਰ", unitOblique: "ਮਜ਼ਦੂਰਾਂ", measure: "ਮਜ਼ਦੂਰਾਂ ਦੀ ਰੋਜ਼ਾਨਾ ਦਿਹਾੜੀ", measureShort: "ਰੋਜ਼ਾਨਾ ਦਿਹਾੜੀ", valueUnit: "₹", measurePlural: "ਦਿਹਾੜੀਆਂ", measureSingular: "ਦਿਹਾੜੀ" },
    },
    below: {
      en: (q, b) => `${q} labourers earn less than ₹${b} a day?`,
      hi: (q, b) => `${q} मज़दूरों की दैनिक मज़दूरी ₹${b} से कम है?`,
      pa: (q, b) => `${q} ਮਜ਼ਦੂਰਾਂ ਦੀ ਰੋਜ਼ਾਨਾ ਦਿਹਾੜੀ ₹${b} ਤੋਂ ਘੱਟ ਹੈ?`,
    },
    atLeast: {
      en: (q, b) => `${q} labourers earn ₹${b} or more a day?`,
      hi: (q, b) => `${q} मज़दूरों की दैनिक मज़दूरी ₹${b} या उससे अधिक है?`,
      pa: (q, b) => `${q} ਮਜ਼ਦੂਰਾਂ ਦੀ ਰੋਜ਼ਾਨਾ ਦਿਹਾੜੀ ₹${b} ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਹੈ?`,
    },
    belowPhrase: { en: (b) => `labourers earning less than ₹${b}`, hi: (b) => `₹${b} से कम कमाने वाले मज़दूर`, pa: (b) => `₹${b} ਤੋਂ ਘੱਟ ਕਮਾਉਣ ਵਾਲੇ ਮਜ਼ਦੂਰ` },
    atLeastPhrase: { en: (b) => `labourers earning ₹${b} or more`, hi: (b) => `₹${b} या अधिक कमाने वाले मज़दूर`, pa: (b) => `₹${b} ਜਾਂ ਵੱਧ ਕਮਾਉਣ ਵਾਲੇ ਮਜ਼ਦੂਰ` },
  },
  {
    id: "COLONY_ELECTRICITY_UNITS",
    start: 50,
    width: 50,
    feminine: false,
    words: {
      en: { title: "Electricity used in one month by households of a Patiala colony", description: "Histogram of the monthly electricity use of households.", xAxisLabel: "Electricity used (units)", yAxisLabel: "Number of households", unit: "households", unitOblique: "households", measure: "monthly electricity use of the households", measureShort: "monthly electricity use", valueUnit: "units", measurePlural: "electricity readings", measureSingular: "reading" },
      hi: { title: "पटियाला की एक कॉलोनी के घरों की एक महीने की बिजली खपत", description: "घरों की मासिक बिजली खपत का हिस्टोग्राम।", xAxisLabel: "बिजली खपत (यूनिट)", yAxisLabel: "घरों की संख्या", unit: "घर", unitOblique: "घरों", measure: "घरों की मासिक बिजली खपत", measureShort: "मासिक बिजली खपत", valueUnit: "यूनिट", measurePlural: "बिजली खपत के आँकड़ों", measureSingular: "आँकड़ा" },
      pa: { title: "ਪਟਿਆਲਾ ਦੀ ਇੱਕ ਕਲੋਨੀ ਦੇ ਘਰਾਂ ਦੀ ਇੱਕ ਮਹੀਨੇ ਦੀ ਬਿਜਲੀ ਖਪਤ", description: "ਘਰਾਂ ਦੀ ਮਹੀਨਾਵਾਰ ਬਿਜਲੀ ਖਪਤ ਦਾ ਹਿਸਟੋਗ੍ਰਾਮ।", xAxisLabel: "ਬਿਜਲੀ ਖਪਤ (ਯੂਨਿਟ)", yAxisLabel: "ਘਰਾਂ ਦੀ ਗਿਣਤੀ", unit: "ਘਰ", unitOblique: "ਘਰਾਂ", measure: "ਘਰਾਂ ਦੀ ਮਹੀਨਾਵਾਰ ਬਿਜਲੀ ਖਪਤ", measureShort: "ਮਹੀਨਾਵਾਰ ਬਿਜਲੀ ਖਪਤ", valueUnit: "ਯੂਨਿਟ", measurePlural: "ਬਿਜਲੀ ਖਪਤ ਦੇ ਅੰਕੜਿਆਂ", measureSingular: "ਅੰਕੜਾ" },
    },
    below: {
      en: (q, b) => `${q} households used fewer than ${b} units in the month?`,
      hi: (q, b) => `${q} घरों की मासिक बिजली खपत ${b} यूनिट से कम है?`,
      pa: (q, b) => `${q} ਘਰਾਂ ਦੀ ਮਹੀਨਾਵਾਰ ਬਿਜਲੀ ਖਪਤ ${b} ਯੂਨਿਟ ਤੋਂ ਘੱਟ ਹੈ?`,
    },
    atLeast: {
      en: (q, b) => `${q} households used ${b} units or more in the month?`,
      hi: (q, b) => `${q} घरों की मासिक बिजली खपत ${b} यूनिट या उससे अधिक है?`,
      pa: (q, b) => `${q} ਘਰਾਂ ਦੀ ਮਹੀਨਾਵਾਰ ਬਿਜਲੀ ਖਪਤ ${b} ਯੂਨਿਟ ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਹੈ?`,
    },
    belowPhrase: { en: (b) => `households using fewer than ${b} units`, hi: (b) => `${b} यूनिट से कम खपत वाले घर`, pa: (b) => `${b} ਯੂਨਿਟ ਤੋਂ ਘੱਟ ਖਪਤ ਵਾਲੇ ਘਰ` },
    atLeastPhrase: { en: (b) => `households using ${b} units or more`, hi: (b) => `${b} यूनिट या अधिक खपत वाले घर`, pa: (b) => `${b} ਯੂਨਿਟ ਜਾਂ ਵੱਧ ਖਪਤ ਵਾਲੇ ਘਰ` },
  },
  {
    id: "DAIRY_MILK_YIELD",
    start: 2,
    width: 2,
    feminine: true,
    words: {
      en: { title: "Daily milk yield of cows at a dairy farm near Moga", description: "Histogram of the daily milk yield of dairy cows.", xAxisLabel: "Milk per day (litres)", yAxisLabel: "Number of cows", unit: "cows", unitOblique: "cows", measure: "daily milk yields of the cows", measureShort: "daily milk yield", valueUnit: "litres", measurePlural: "daily yields", measureSingular: "yield" },
      hi: { title: "मोगा के पास एक डेयरी फार्म की गायों का दैनिक दूध उत्पादन", description: "डेयरी फार्म की गायों के दैनिक दूध उत्पादन का हिस्टोग्राम।", xAxisLabel: "प्रतिदिन दूध (लीटर)", yAxisLabel: "गायों की संख्या", unit: "गायें", unitOblique: "गायों", measure: "गायों के दैनिक दूध उत्पादन", measureShort: "दैनिक दूध उत्पादन", valueUnit: "लीटर", measurePlural: "दूध उत्पादन के आँकड़ों", measureSingular: "आँकड़ा" },
      pa: { title: "ਮੋਗਾ ਨੇੜੇ ਇੱਕ ਡੇਅਰੀ ਫਾਰਮ ਦੀਆਂ ਗਾਵਾਂ ਦਾ ਰੋਜ਼ਾਨਾ ਦੁੱਧ", description: "ਡੇਅਰੀ ਫਾਰਮ ਦੀਆਂ ਗਾਵਾਂ ਦੇ ਰੋਜ਼ਾਨਾ ਦੁੱਧ ਦਾ ਹਿਸਟੋਗ੍ਰਾਮ।", xAxisLabel: "ਰੋਜ਼ਾਨਾ ਦੁੱਧ (ਲੀਟਰ)", yAxisLabel: "ਗਾਵਾਂ ਦੀ ਗਿਣਤੀ", unit: "ਗਾਵਾਂ", unitOblique: "ਗਾਵਾਂ", measure: "ਗਾਵਾਂ ਦੇ ਰੋਜ਼ਾਨਾ ਦੁੱਧ", measureShort: "ਰੋਜ਼ਾਨਾ ਦੁੱਧ", valueUnit: "ਲੀਟਰ", measurePlural: "ਦੁੱਧ ਦੇ ਅੰਕੜਿਆਂ", measureSingular: "ਅੰਕੜਾ" },
    },
    below: {
      en: (q, b) => `${q} cows give less than ${b} litres of milk a day?`,
      hi: (q, b) => `${q} गायों का दैनिक दूध उत्पादन ${b} लीटर से कम है?`,
      pa: (q, b) => `${q} ਗਾਵਾਂ ਦਾ ਰੋਜ਼ਾਨਾ ਦੁੱਧ ${b} ਲੀਟਰ ਤੋਂ ਘੱਟ ਹੈ?`,
    },
    atLeast: {
      en: (q, b) => `${q} cows give ${b} litres of milk or more a day?`,
      hi: (q, b) => `${q} गायों का दैनिक दूध उत्पादन ${b} लीटर या उससे अधिक है?`,
      pa: (q, b) => `${q} ਗਾਵਾਂ ਦਾ ਰੋਜ਼ਾਨਾ ਦੁੱਧ ${b} ਲੀਟਰ ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਹੈ?`,
    },
    belowPhrase: { en: (b) => `cows giving less than ${b} litres`, hi: (b) => `${b} लीटर से कम दूध देने वाली गायें`, pa: (b) => `${b} ਲੀਟਰ ਤੋਂ ਘੱਟ ਦੁੱਧ ਦੇਣ ਵਾਲੀਆਂ ਗਾਵਾਂ` },
    atLeastPhrase: { en: (b) => `cows giving ${b} litres or more`, hi: (b) => `${b} लीटर या अधिक दूध देने वाली गायें`, pa: (b) => `${b} ਲੀਟਰ ਜਾਂ ਵੱਧ ਦੁੱਧ ਦੇਣ ਵਾਲੀਆਂ ਗਾਵਾਂ` },
  },
];

const CONTEXT_BY_ID = new Map(GROUPED_CONTEXTS.map((context) => [context.id, context] as const));

export function groupedContext(id: string): GroupedContext {
  const context = CONTEXT_BY_ID.get(id);
  if (!context) throw new Error(`Unknown grouped-data context '${id}'.`);
  return context;
}

/** "How many" in each language, agreeing with the counted noun. */
export function howMany(lang: GroupedLang, context: GroupedContext): string {
  if (lang === "en") return "How many";
  if (lang === "hi") return context.feminine ? "कितनी" : "कितने";
  return context.feminine ? "ਕਿੰਨੀਆਂ" : "ਕਿੰਨੇ";
}

export function whatPercent(lang: GroupedLang): string {
  if (lang === "en") return "What percentage of the";
  if (lang === "hi") return "कितने प्रतिशत";
  return "ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ";
}

export function joinList(lang: GroupedLang, items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  const and = lang === "en" ? "and" : lang === "hi" ? "और" : "ਅਤੇ";
  return `${items.slice(0, -1).join(", ")} ${and} ${items.at(-1)}`;
}

export function ordinalEn(value: number): string {
  const mod100 = value % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${value}th`;
  if (value % 10 === 1) return `${value}st`;
  if (value % 10 === 2) return `${value}nd`;
  if (value % 10 === 3) return `${value}rd`;
  return `${value}th`;
}

export function ordinal(lang: GroupedLang, value: number): string {
  if (lang === "en") return ordinalEn(value);
  if (lang === "hi") return `${value}वाँ`;
  return `${value}ਵਾਂ`;
}

export function gcd(left: number, right: number): number {
  let a = Math.abs(left);
  let b = Math.abs(right);
  while (b !== 0) [a, b] = [b, a % b];
  return a || 1;
}

// ---------------------------------------------------------------------------
// Frequency shapes
// ---------------------------------------------------------------------------

export const GROUPED_SHAPES: readonly GroupedShape[] = [
  "UNIMODAL",
  "RIGHT_SKEWED",
  "LEFT_SKEWED",
  "ASCENDING",
  "DESCENDING",
  "CONTROLLED_IRREGULAR",
];

function fives(value: number) {
  return Math.max(5, Math.round(value / 5) * 5);
}

function shapeFrequencies(shape: GroupedShape, count: number, seed: string): number[] {
  const random = seededRandom(`${seed}:${shape}`);
  switch (shape) {
    case "UNIMODAL": {
      const peak = Math.max(1, Math.min(count - 2, Math.floor(count / 2) + pick(random, [-1, 0, 0, 1] as const)));
      const base = pick(random, [10, 15, 20] as const);
      const step = pick(random, [5, 10] as const);
      const top = base + step * (Math.max(peak, count - 1 - peak) + 2);
      return Array.from({ length: count }, (_, index) => fives(top - Math.abs(index - peak) * step - (index > peak ? pick(random, [0, 0, 5] as const) : 0)));
    }
    case "RIGHT_SKEWED":
    case "LEFT_SKEWED": {
      const peak = pick(random, count >= 7 ? [1, 2] as const : [1] as const);
      const top = pick(random, [40, 45, 50, 55] as const);
      const fall = pick(random, [5, 5, 10] as const);
      const values = Array.from({ length: count }, (_, index) =>
        index < peak ? fives(top - (peak - index) * 15) : index === peak ? top : fives(top - (index - peak) * fall - 5),
      );
      return shape === "LEFT_SKEWED" ? values.reverse() : values;
    }
    case "ASCENDING":
    case "DESCENDING": {
      const start = pick(random, [10, 15, 20] as const);
      const step = pick(random, [5, 10] as const);
      const values = Array.from({ length: count }, (_, index) => start + index * step);
      return shape === "DESCENDING" ? values.reverse() : values;
    }
    case "CONTROLLED_IRREGULAR": {
      const base = pick(random, [10, 15, 20] as const);
      const unit = pick(random, [5, 10] as const);
      const pattern = [2, 3, 2, 5, 4, 3, 2, 3, 2] as const;
      const offset = pick(random, [0, 0, 1] as const);
      return Array.from({ length: count }, (_, index) => base + unit * pattern[(index + offset) % pattern.length]!);
    }
  }
}

// ---------------------------------------------------------------------------
// Exact grouped statistics
// ---------------------------------------------------------------------------

export type GroupedClass = Readonly<{ lower: number; upper: number; frequency: number }>;

export function cumulativeOf(classes: readonly GroupedClass[]): number[] {
  let running = 0;
  return classes.map((item) => (running += item.frequency));
}

export function totalOf(classes: readonly GroupedClass[]): number {
  return classes.reduce((sum, item) => sum + item.frequency, 0);
}

export function classMark(item: GroupedClass): number {
  return (item.lower + item.upper) / 2;
}

export function uniqueModalIndex(classes: readonly GroupedClass[]): number | null {
  const top = Math.max(...classes.map((item) => item.frequency));
  const indexes = classes.flatMap((item, index) => (item.frequency === top ? [index] : []));
  return indexes.length === 1 ? indexes[0]! : null;
}

export type ExactMean = Readonly<{ sumFx: number; total: number; mean: number }>;

export function exactMean(classes: readonly GroupedClass[]): ExactMean | null {
  const total = totalOf(classes);
  const sumFx = classes.reduce((sum, item) => sum + classMark(item) * item.frequency, 0);
  if (!Number.isInteger(sumFx) || sumFx % total !== 0) return null;
  return { sumFx, total, mean: sumFx / total };
}

export type ExactMode = Readonly<{ index: number; l: number; h: number; f0: number; f1: number; f2: number; numerator: number; denominator: number; mode: number }>;

export function exactMode(classes: readonly GroupedClass[]): ExactMode | null {
  const index = uniqueModalIndex(classes);
  if (index === null || index === 0 || index === classes.length - 1) return null;
  const item = classes[index]!;
  const h = item.upper - item.lower;
  const f0 = classes[index - 1]!.frequency;
  const f1 = item.frequency;
  const f2 = classes[index + 1]!.frequency;
  const denominator = 2 * f1 - f0 - f2;
  const numerator = (f1 - f0) * h;
  if (denominator <= 0 || numerator % denominator !== 0) return null;
  return { index, l: item.lower, h, f0, f1, f2, numerator, denominator, mode: item.lower + numerator / denominator };
}

export type ExactMedian = Readonly<{ index: number; total: number; half: number; cfBefore: number; f: number; l: number; h: number; median: number }>;

export function exactMedian(classes: readonly GroupedClass[]): ExactMedian | null {
  const total = totalOf(classes);
  if (total % 2 !== 0) return null;
  const half = total / 2;
  const cumulative = cumulativeOf(classes);
  const index = cumulative.findIndex((value) => value >= half);
  if (index < 0 || cumulative[index] === half) return null;
  const cfBefore = index === 0 ? 0 : cumulative[index - 1]!;
  const item = classes[index]!;
  const h = item.upper - item.lower;
  const numerator = (half - cfBefore) * h;
  if (numerator % item.frequency !== 0) return null;
  return { index, total, half, cfBefore, f: item.frequency, l: item.lower, h, median: item.lower + numerator / item.frequency };
}

export function exactPercent(part: number, whole: number): number | null {
  return (part * 100) % whole === 0 ? (part * 100) / whole : null;
}

function hasExactShare(classes: readonly GroupedClass[]) {
  const total = totalOf(classes);
  return classes.some((item) => exactPercent(item.frequency, total) !== null);
}

function hasExactBelowShare(classes: readonly GroupedClass[]) {
  const total = totalOf(classes);
  const cumulative = cumulativeOf(classes);
  return cumulative.slice(0, -1).some((value, index) => index >= 1 && exactPercent(value, total) !== null);
}

export type GroupedTable = Readonly<{
  context: GroupedContext;
  shape: GroupedShape;
  classes: readonly GroupedClass[];
  classWidth: number;
  mean: ExactMean;
  mode: ExactMode | null;
  median: ExactMedian | null;
}>;

/**
 * Every frequency must sit on a labelled gridline, so the frequency axis can
 * step by the common factor of all frequencies with at most 20 steps.
 */
export function readableOnGrid(classes: readonly GroupedClass[]) {
  const unit = classes.reduce((current, item) => gcd(current, item.frequency), 0);
  const max = Math.max(...classes.map((item) => item.frequency));
  return unit > 0 && max / unit <= 20;
}

function tableScore(classes: readonly GroupedClass[], shape: GroupedShape) {
  if (classes.some((item) => item.frequency <= 0)) return -1;
  if (!readableOnGrid(classes)) return -1;
  if (uniqueModalIndex(classes) === null) return -1;
  if (!exactMean(classes)) return -1;
  const interiorPeak = shape === "UNIMODAL" || shape === "RIGHT_SKEWED" || shape === "LEFT_SKEWED" || shape === "CONTROLLED_IRREGULAR";
  let score = 1;
  if (exactMode(classes)) score += 8;
  else if (interiorPeak) score -= 4;
  if (exactMedian(classes)) score += 6;
  if (hasExactShare(classes)) score += 3;
  if (hasExactBelowShare(classes)) score += 3;
  return score;
}

/**
 * Builds a frequency table for one seed. The base shape is nudged by at most
 * two classes (by 5 or 10 each) so that the grouped answers come out exact.
 */
export function buildGroupedTable(seed: string, tier: GroupedTier, attemptSalt = ""): GroupedTable {
  const salt = `${seed}${attemptSalt}`;
  const context = pick(seededRandom(`${salt}:${tier}:context`), GROUPED_CONTEXTS);
  const count = pick(seededRandom(`${salt}:${tier}:class-count`), tier === "TIER_II" ? [6, 7, 8, 9] as const : [5, 6, 7, 8] as const);
  const shape = pick(seededRandom(`${salt}:${tier}:shape`), GROUPED_SHAPES);
  const scale = pick(seededRandom(`${salt}:${tier}:scale`), tier === "TIER_II" ? [1, 1, 2] as const : [1, 1, 1, 2] as const);
  const base = shapeFrequencies(shape, count, `${salt}:${tier}`).map((value) => value * scale);
  const toClasses = (frequencies: readonly number[]) => frequencies.map((frequency, index) => ({
    lower: context.start + index * context.width,
    upper: context.start + (index + 1) * context.width,
    frequency,
  }));

  const deltas = [5, -5, 10, -10] as const;
  const candidates: number[][] = [[...base]];
  for (let i = 0; i < count; i += 1) {
    for (const d of deltas) {
      const next = [...base];
      next[i] = next[i]! + d * scale;
      candidates.push(next);
    }
  }
  for (let i = 0; i < count; i += 1) {
    for (let j = i + 1; j < count; j += 1) {
      for (const di of deltas) {
        for (const dj of deltas) {
          const next = [...base];
          next[i] = next[i]! + di * scale;
          next[j] = next[j]! + dj * scale;
          candidates.push(next);
        }
      }
    }
  }

  let best: { classes: GroupedClass[]; score: number } | null = null;
  for (const frequencies of candidates) {
    const classes = toClasses(frequencies);
    const score = tableScore(classes, shape);
    if (score < 0) continue;
    if (!best || score > best.score) best = { classes, score };
    if (score >= 21) break;
  }
  if (!best) {
    if (attemptSalt.length > 40) throw new Error(`Grouped-data table for '${seed}' could not be made exact.`);
    return buildGroupedTable(seed, tier, `${attemptSalt}:retry`);
  }
  return {
    context,
    shape,
    classes: best.classes,
    classWidth: context.width,
    mean: exactMean(best.classes)!,
    mode: exactMode(best.classes),
    median: exactMedian(best.classes),
  };
}

export function interval(item: GroupedClass): string {
  return `${item.lower}–${item.upper}`;
}
