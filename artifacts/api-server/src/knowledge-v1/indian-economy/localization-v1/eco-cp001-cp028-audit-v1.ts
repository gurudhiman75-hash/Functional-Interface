import { ECO_CP001_REVIEW_V2 } from "../basic-economic-concepts/eco-cp001-review-generator-v2";
import { ECO_CP002_REVIEW_V2 } from "../economic-systems-sectors/eco-cp002-review-generator-v2";
import { ECO_CP003_REVIEW_V2 } from "../national-income-aggregates/eco-cp003-review-generator-v2";
import { ECO_CP004_REVIEW_V2 } from "../national-income-measurement-india/eco-cp004-review-generator-v2";
import { ECO_CP005_REVIEW_V1 } from "../inflation-price-concepts/eco-cp005-review-generator-v1";
import { ECO_CP006_REVIEW_V1 } from "../employment-unemployment-poverty/eco-cp006-review-generator-v1";
import { generateEcoCp007ReviewBatchV1 } from "../money-monetary-system/eco-cp007-review-generator-v1";
import { generateEcoCp008ReviewBatchV1 } from "../reserve-bank-of-india/eco-cp008-review-generator-v1";
import { generateEcoCp009ReviewBatchV2 } from "../monetary-policy/eco-cp009-review-generator-v2";
import { ECO_CP010_REVIEW_V2 } from "../banking-system/eco-cp010-review-generator-v2";
import { ECO_CP011_REVIEW_V2 } from "../financial-institutions/eco-cp011-review-generator-v2";
import { ECO_CP012_REVIEW_V3 } from "../public-finance-fiscal-policy/eco-cp012-review-generator-v3";
import { ECO_CP013_REVIEW_V2 } from "../government-budget/eco-cp013-review-generator-v2";
import { ECO_CP014_REVIEW_V2 } from "../taxation/eco-cp014-review-generator-v2";
import { ECO_CP015_REVIEW_V3 } from "../economic-planning/eco-cp015-review-generator-v3";
import { ECO_CP016_REVIEW_V2 } from "../economic-reforms-1991/eco-cp016-review-generator-v2";
import { ECO_CP017_REVIEW_V2 } from "../agriculture-indian-economy/eco-cp017-review-generator-v2";
import { ECO_CP018_REVIEW_V2 } from "../industrial-development/eco-cp018-review-generator-v2";
import { ECO_CP019_REVIEW_V2 } from "../financial-markets/eco-cp019-review-generator-v2";
import { ECO_CP020_REVIEW_V2 } from "../external-sector-bop/eco-cp020-review-generator-v2";
import { ECO_CP021_REVIEW_V3 } from "../international-economic-institutions/eco-cp021-review-generator-v3";
import { ECO_CP022_REVIEW_V2 } from "../human-development-development-economics/eco-cp022-review-generator-v2";
import { ECO_CP023_REVIEW_V2 } from "../important-economic-events-milestones/eco-cp023-review-generator-v2";
import { ECO_CP024_REVIEW_V1 } from "../insurance-pension-system/eco-cp024-review-generator-v1";
import { ECO_CP025_REVIEW_V1 } from "../banking-regulation-inclusion-payments/eco-cp025-review-generator-v1";
import { ECO_CP026_REVIEW_V1 } from "../white-revolution-cooperative-dairy/eco-cp026-review-generator-v1";
import { ECO_CP027_REVIEW_V1 } from "../derivatives-risk-management/eco-cp027-review-generator-v1";
import { ECO_CP028_REVIEW_V1 } from "../fiscal-federalism-finance-commission/eco-cp028-review-generator-v1";
import {
  generateEcoCp001LocalizedReviewV1,
  generateEcoCp002LocalizedReviewV1,
  generateEcoCp003LocalizedReviewV1,
  generateEcoCp004LocalizedReviewV1,
  generateEcoCp005LocalizedReviewV1,
  generateEcoCp006LocalizedReviewV1,
  generateEcoCp007LocalizedReviewV1,
  generateEcoCp008LocalizedReviewV1,
  generateEcoCp009LocalizedReviewV1,
  generateEcoCp010LocalizedReviewV1,
  generateEcoCp011LocalizedReviewV1,
  generateEcoCp012LocalizedReviewV1,
  generateEcoCp013LocalizedReviewV1,
  generateEcoCp014LocalizedReviewV1,
  generateEcoCp015LocalizedReviewV1,
  generateEcoCp016LocalizedReviewV1,
  generateEcoCp017LocalizedReviewV1,
  generateEcoCp018LocalizedReviewV1,
  generateEcoCp019LocalizedReviewV1,
  generateEcoCp020LocalizedReviewV1,
  generateEcoCp021LocalizedReviewV1,
  generateEcoCp022LocalizedReviewV1,
  generateEcoCp023LocalizedReviewV1,
  generateEcoCp024LocalizedReviewV1,
  generateEcoCp025LocalizedReviewV1,
  generateEcoCp026LocalizedReviewV1,
  generateEcoCp027LocalizedReviewV1,
  generateEcoCp028LocalizedReviewV1,
  generateEcoCp001Cp028LocalizedReviewV1,
} from "./eco-localization-generator-v1";
import { ECO_001_ADDED_TOPIC_SOURCE_IDS_V1, ECO_001_ADDED_TOPIC_SOURCES_V1, ECO_001_UPDATED_FACT_SOURCE_IDS_V1 } from "../eco-001-added-topics-v1";
import { ECO_001_EDITORIAL_CORRECTIONS_V1 } from "../eco-001-editorial-corrections-v1";
import type { EcoLocaleV1, EcoLocalizedQuestionV1 } from "./eco-localization-types-v1";
import {
  findEcoNativeTermsStillInEnglishV1,
  isEcoProtectedExamTermV1,
  stripEcoAllowedRomanV1,
} from "./eco-localization-term-policy-v1";

const locales: EcoLocaleV1[] = ["en", "hi", "pa"];
const ECO_CP007_REVIEW_V1 = generateEcoCp007ReviewBatchV1();
const ECO_CP008_REVIEW_V1 = generateEcoCp008ReviewBatchV1();
const ECO_CP009_REVIEW_V2 = generateEcoCp009ReviewBatchV2();
const fail = (condition: boolean, message: string) => {
  if (!condition) throw new Error(message);
};

function learnerText(question: { stem: string; options: readonly string[]; explanation: string }): string {
  return [question.stem, ...question.options, question.explanation].join("\n");
}

const MECHANICAL_STEM_PATTERNS = [
  /other things equal/iu,
  /\bmainly\b/iu,
  /\bgenerally\b/iu,
  /best fits/iu,
  /most directly/iu,
  /best described/iu,
  /best describes/iu,
  /most appropriate/iu,
  /usually associated/iu,
  /main purpose/iu,
  /best separates/iu,
  /most accurate/iu,
  /most likely/iu,
  /most contractionary/iu,
  /most consistent/iu,
  /best distinguishes/iu,
  /\bprimarily\b/iu,
  /\bnormally\b/iu,
  /\btypically\b/iu,
  /main role/iu,
  /best represents/iu,
  /best reflects/iu,
  /best summarises/iu,
  /all else equal/iu,
  /अन्य बातें समान/u,
  /मुख्यतः/u,
  /सामान्यतः/u,
  /सबसे उपयुक्त/u,
  /सबसे सही वर्णन/u,
  /सबसे सीधे/u,
  /मुख्य भूमिका/u,
  /ਹੋਰ ਗੱਲਾਂ ਇੱਕੋ/u,
  /ਮੁੱਖ ਤੌਰ/u,
  /ਆਮ ਤੌਰ/u,
  /ਸਭ ਤੋਂ ਉਚਿਤ/u,
  /ਸਭ ਤੋਂ ਸਹੀ ਵਰਣਨ/u,
  /ਮੁੱਖ ਭੂਮਿਕਾ/u,
] as const;

function assertExamStandardStem(question: EcoLocalizedQuestionV1) {
  for (const pattern of MECHANICAL_STEM_PATTERNS) {
    fail(!pattern.test(question.stem), `${question.questionId}: mechanical stem wording: ${pattern}`);
  }
}

const CP011_CP012_BAD_LEXICAL_PATTERNS = {
  hi: [/सावधान ऋण/u],
  pa: [
    /ਲੋਕ ਵਿੱਤ/u,
    /ਮਾਲੀ (?:ਘਾਟਾ|ਖਰਚ|ਪ੍ਰਾਪਤ)/u,
    /ਆਟੋਮੈਟਿਕ ਸਥਿਰ/u,
    /ਵਿਵੇਕਧੀਨ/u,
    /ਮੁੜ-ਵਿੱਤ/u,
    /ਮੁੜਵਿੱਤ/u,
    /ਰਿਟੇਲ /u,
    /ਸਾਵਧਾਨ ਕਰਜ਼/u,
  ],
} as const;

function assertCp011Cp012LexicalQuality(question: EcoLocalizedQuestionV1, locale: "hi" | "pa") {
  const text = learnerText(question);
  for (const pattern of CP011_CP012_BAD_LEXICAL_PATTERNS[locale]) {
    fail(!pattern.test(text), `${question.questionId}: rejected multilingual wording: ${pattern}`);
  }
}

const CP015_CP016_BAD_LEXICAL_PATTERNS = {
  hi: [] as readonly RegExp[],
  pa: [
    /ਸਮਾਯੋਜਨ/u,
    /ਸਾਵਧਾਨ ਨਿਯਮਨ/u,
  ],
} as const;

function assertCp015Cp016LexicalQuality(question: EcoLocalizedQuestionV1, locale: "hi" | "pa") {
  const text = learnerText(question);
  for (const pattern of CP015_CP016_BAD_LEXICAL_PATTERNS[locale]) {
    fail(!pattern.test(text), `${question.questionId}: rejected multilingual wording: ${pattern}`);
  }
}

/** Abbreviations that only the 23 Dec 2026 corrections and added topics use. */
const ADDED_ROMAN =
  /\b(?:ADR|ANBC|BSE|CBIC|CSO|DPIIT|FD|GATT|GDR|HDFC|IBC|ICSID|IDBI|IFC|IMF|MCX|MIGA|MT|MV|NAFTA|NARCL|NSE|NSO|NSSO|OPHI|PLFS|PT|SAFTA|SARFAESI|SLR|TISCO|TRIPS|UPS|VAT|VB-G RAM G|RuPay|IW|NDTL|IFSC|ICICI|ATM|UTI|FSDC|MRTP|FRP|PM|KISAN|SC|ST|CRISIL|ICRA|CARE|NSDL|CDSL|AAA|ECB|OPEC|UNCTAD|WIPO|FATF|SDG|PQLI|PMSBY|PMJJBY|AePS|HSBC|PNB|SBI|core|deflator|dual)\b/gu;

function assertNative(
  question: EcoLocalizedQuestionV1,
  english: any,
  locale: "hi" | "pa",
  // An added topic writes all four options in the native script, so none stands out.
  { served = false, addedTopic = false } = {},
) {
  const text = learnerText(question);
  const stripped = stripEcoAllowedRomanV1(served ? text.replace(ADDED_ROMAN, "") : text);
  fail(
    !/[A-Za-z]{2,}/u.test(stripped),
    `${question.questionId}: unauthorized Latin-script leakage: ${stripped.match(/[A-Za-z]{2,}/u)?.[0] ?? "unknown"}`,
  );

  const nativeTermsLeft = findEcoNativeTermsStillInEnglishV1(learnerText(english), text);
  fail(
    nativeTermsLeft.length === 0,
    `${question.questionId}: NATIVE term remained in English: ${nativeTermsLeft.join(", ")}`,
  );

  english.options.forEach((option: string, optionIndex: number) => {
    if (!addedTopic && isEcoProtectedExamTermV1(option)) {
      fail(
        question.options[optionIndex] === option,
        `${question.questionId}: protected exam term drift at option ${optionIndex + 1}: ${option}`,
      );
    }
  });

  if (["ECO-CP-011", "ECO-CP-012"].includes(english.cpId)) assertCp011Cp012LexicalQuality(question, locale);
  if (["ECO-CP-015", "ECO-CP-016"].includes(english.cpId)) assertCp015Cp016LexicalQuality(question, locale);

  if (locale === "hi") fail(/[\u0900-\u097F]/u.test(text), `${question.questionId}: missing Devanagari`);
  if (locale === "pa") fail(/[\u0A00-\u0A7F]/u.test(text), `${question.questionId}: missing Gurmukhi`);
}

function assertParity(source: readonly any[], localized: readonly EcoLocalizedQuestionV1[], locale: EcoLocaleV1) {
  fail(localized.length === source.length, `${locale}: length mismatch`);
  localized.forEach((question, index) => {
    const english = source[index];
    fail(question.localizationV1.englishQuestionId === english.questionId, `${question.questionId}: English id mismatch`);
    fail(question.cpId === english.cpId, `${question.questionId}: CP mismatch`);
    fail(question.qlId === english.qlId, `${question.questionId}: QL mismatch`);
    fail(question.difficulty === english.difficulty, `${question.questionId}: difficulty mismatch`);
    fail(question.correctIndex === english.correctIndex, `${question.questionId}: correct-index mismatch`);
    fail(JSON.stringify(question.sourceIds) === JSON.stringify(english.sourceIds), `${question.questionId}: sourceIds mismatch`);
    fail(JSON.stringify(question.sourceFactIds) === JSON.stringify(english.sourceFactIds), `${question.questionId}: sourceFactIds mismatch`);
    fail(question.options.length === 4, `${question.questionId}: expected four options`);
    fail(new Set(question.options).size === 4, `${question.questionId}: duplicate localized options`);
    fail(question.canonicalAnswer === question.options[question.correctIndex], `${question.questionId}: canonical answer mismatch`);
    fail(question.reviewOnly === true && question.runtimeRegistered === false, `${question.questionId}: lifecycle boundary changed`);

    if (["ECO-CP-009", "ECO-CP-010", "ECO-CP-011", "ECO-CP-012", "ECO-CP-013", "ECO-CP-014", "ECO-CP-015", "ECO-CP-016", "ECO-CP-017", "ECO-CP-018", "ECO-CP-019", "ECO-CP-020", "ECO-CP-021", "ECO-CP-022", "ECO-CP-023", "ECO-CP-024", "ECO-CP-025", "ECO-CP-026", "ECO-CP-027", "ECO-CP-028"].includes(english.cpId)) assertExamStandardStem(question);
    if (["ECO-CP-021", "ECO-CP-022", "ECO-CP-023", "ECO-CP-024", "ECO-CP-025", "ECO-CP-026", "ECO-CP-027", "ECO-CP-028"].includes(english.cpId)) fail(!/associated with/iu.test(question.stem), `${question.questionId}: mechanical stem wording: /associated with/iu`);

    if (locale === "en") {
      fail(question.questionId === english.questionId, `${question.questionId}: English id drift`);
      fail(question.stem === english.stem, `${question.questionId}: English stem drift`);
      fail(JSON.stringify(question.options) === JSON.stringify(english.options), `${question.questionId}: English options drift`);
      fail(question.explanation === english.explanation, `${question.questionId}: English explanation drift`);
      fail(question.canonicalAnswer === english.canonicalAnswer, `${question.questionId}: English answer drift`);
    } else {
      fail(question.questionId === `${english.questionId}-${locale.toUpperCase()}`, `${question.questionId}: localized id mismatch`);
      assertNative(question, english, locale);
    }
  });
}

const batches = [
  ["CP001", ECO_CP001_REVIEW_V2, generateEcoCp001LocalizedReviewV1, 42],
  ["CP002", ECO_CP002_REVIEW_V2, generateEcoCp002LocalizedReviewV1, 42],
  ["CP003", ECO_CP003_REVIEW_V2, generateEcoCp003LocalizedReviewV1, 44],
  ["CP004", ECO_CP004_REVIEW_V2, generateEcoCp004LocalizedReviewV1, 44],
  ["CP005", ECO_CP005_REVIEW_V1, generateEcoCp005LocalizedReviewV1, 44],
  ["CP006", ECO_CP006_REVIEW_V1, generateEcoCp006LocalizedReviewV1, 44],
  ["CP007", ECO_CP007_REVIEW_V1, generateEcoCp007LocalizedReviewV1, 44],
  ["CP008", ECO_CP008_REVIEW_V1, generateEcoCp008LocalizedReviewV1, 44],
  ["CP009", ECO_CP009_REVIEW_V2, generateEcoCp009LocalizedReviewV1, 44],
  ["CP010", ECO_CP010_REVIEW_V2, generateEcoCp010LocalizedReviewV1, 44],
  ["CP011", ECO_CP011_REVIEW_V2, generateEcoCp011LocalizedReviewV1, 44],
  ["CP012", ECO_CP012_REVIEW_V3, generateEcoCp012LocalizedReviewV1, 44],
  ["CP013", ECO_CP013_REVIEW_V2, generateEcoCp013LocalizedReviewV1, 44],
  ["CP014", ECO_CP014_REVIEW_V2, generateEcoCp014LocalizedReviewV1, 44],
  ["CP015", ECO_CP015_REVIEW_V3, generateEcoCp015LocalizedReviewV1, 44],
  ["CP016", ECO_CP016_REVIEW_V2, generateEcoCp016LocalizedReviewV1, 44],
  ["CP017", ECO_CP017_REVIEW_V2, generateEcoCp017LocalizedReviewV1, 44],
  ["CP018", ECO_CP018_REVIEW_V2, generateEcoCp018LocalizedReviewV1, 44],
  ["CP019", ECO_CP019_REVIEW_V2, generateEcoCp019LocalizedReviewV1, 44],
  ["CP020", ECO_CP020_REVIEW_V2, generateEcoCp020LocalizedReviewV1, 44],
  ["CP021", ECO_CP021_REVIEW_V3, generateEcoCp021LocalizedReviewV1, 44],
  ["CP022", ECO_CP022_REVIEW_V2, generateEcoCp022LocalizedReviewV1, 44],
  ["CP023", ECO_CP023_REVIEW_V2, generateEcoCp023LocalizedReviewV1, 44],
  ["CP024", ECO_CP024_REVIEW_V1, generateEcoCp024LocalizedReviewV1, 28],
  ["CP025", ECO_CP025_REVIEW_V1, generateEcoCp025LocalizedReviewV1, 32],
  ["CP026", ECO_CP026_REVIEW_V1, generateEcoCp026LocalizedReviewV1, 20],
  ["CP027", ECO_CP027_REVIEW_V1, generateEcoCp027LocalizedReviewV1, 20],
  ["CP028", ECO_CP028_REVIEW_V1, generateEcoCp028LocalizedReviewV1, 24],
] as const;

for (const [label, source, generate, expected] of batches) {
  fail(source.length === expected, `${label}: expected ${expected}, found ${source.length}`);
  for (const locale of locales) assertParity(source, generate(locale), locale);
}

for (const locale of locales) {
  fail(generateEcoCp001Cp028LocalizedReviewV1(locale).length === 1132, `${locale}: CP001-CP028 expected 1132`);
}

/** Wording that must not reach a learner after the 23 Dec 2026 editorial pass. */
const SERVED_TEXT_BANNED: Record<EcoLocaleV1, readonly RegExp[]> = {
  en: [/eight core/iu, /question tests/iu, /distractor/iu, /Monetary Policy CP/u, /wording in the question/iu, /inquality/iu],
  hi: [/आठ प्रमुख/u, /सही उत्तर/u, /प्रश्न में दी/u, /[\u0A00-\u0A7F]/u],
  pa: [
    /ਕਨੂੰਨ/u,
    /ਅੱਠ ਮੁੱਖ/u,
    /ਸਹੀ ਉੱਤਰ/u,
    /ਪ੍ਰਸ਼ਨ ਵਿੱਚ ਦਿੱਤੀ/u,
    /ਖਾਦ ਸੁਰੱਖਿਆ/u,
    /ਵਾਸਤਵਿਕ|ਕਥਨ|ਆਯਾਤ|ਨਿਰਯਾਤ/u,
    /[\u0900-\u0963\u0966-\u097F]/u,
  ],
};

const servedEnglish = generateEcoCp001Cp028LocalizedReviewV1("en");
const servedIds = new Set(servedEnglish.map((question) => question.questionId));
for (const id of Object.keys(ECO_001_EDITORIAL_CORRECTIONS_V1)) fail(servedIds.has(id), `${id}: correction for unknown question`);
for (const locale of locales) {
  generateEcoCp001Cp028LocalizedReviewV1(locale).forEach((question, index) => {
    const english = servedEnglish[index]!;
    const text = learnerText(question);
    fail(question.localizationV1.englishQuestionId === english.questionId, `${question.questionId}: served id mismatch`);
    fail(question.correctIndex === english.correctIndex, `${question.questionId}: served correct-index mismatch`);
    fail(JSON.stringify(question.sourceIds) === JSON.stringify(english.sourceIds), `${question.questionId}: served sourceIds mismatch`);
    fail(new Set(question.options).size === 4, `${question.questionId}: served options are not four distinct choices`);
    fail(question.canonicalAnswer === question.options[question.correctIndex], `${question.questionId}: served answer mismatch`);
    for (const pattern of SERVED_TEXT_BANNED[locale]) fail(!pattern.test(text), `${question.questionId}: banned wording: ${pattern}`);
    if (Number(question.cpId.slice(-3)) >= 9) assertExamStandardStem(question);
    if (locale !== "en") {
      const addedTopic = english.questionId in ECO_001_ADDED_TOPIC_SOURCE_IDS_V1;
      assertNative(question, english, locale, { served: true, addedTopic });
    }
  });
}
for (const [id, sourceIds] of Object.entries({ ...ECO_001_ADDED_TOPIC_SOURCE_IDS_V1, ...ECO_001_UPDATED_FACT_SOURCE_IDS_V1 })) {
  fail(servedIds.has(id), `${id}: source entry for unknown question`);
  for (const sourceId of sourceIds) fail(Boolean(ECO_001_ADDED_TOPIC_SOURCES_V1[sourceId]), `${id}: unknown source ${sourceId}`);
}
fail(Object.keys(ECO_001_ADDED_TOPIC_SOURCE_IDS_V1).length === 266, "expected 266 added-topic questions");

fail(
  locales.flatMap((locale) => generateEcoCp001Cp028LocalizedReviewV1(locale)).length === 3396,
  "CP001-CP028 expected 3396 EN-HI-PA surfaces",
);

console.log("Economy CP001-CP028 coverage-gap closure audit passed: 1132 questions per locale / 3396 surfaces.");
