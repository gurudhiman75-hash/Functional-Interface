import { generateDi004PermanentQuestion } from "./permanent-question-generator";
import { generateDi004SingleLineSet, type Di004SingleSet } from "./single-line-v1";
import { generateDi004MultiLineSet, type Di004MultiSet } from "./multi-line-v1";
import type {
  Di004V2ExamProfile,
  Di004V2Question,
  Di004V2Stimulus,
  Di004V2TaskKind,
} from "./line-v2-types";
import { lineExplanation, linePeriod, lineSeriesLabel, lineStems, lineStimulusText } from "./line-language-v3";

export type Di004LocalizationLocale = "hi-IN" | "pa-IN";

export const DI004_LOCALIZATION_REVIEW_ID = "DI-004-HI-PA-REVIEW-V1" as const;
export const DI004_LOCALIZATION_RELEASE_ID = "DI-004-HI-PA-CONTROLLED-REVIEW-V1" as const;

const MONTHS: Readonly<Record<string, Readonly<{ hi: string; pa: string }>>> = Object.freeze({
  Jan: { hi: "जनवरी", pa: "ਜਨਵਰੀ" },
  Feb: { hi: "फरवरी", pa: "ਫ਼ਰਵਰੀ" },
  Mar: { hi: "मार्च", pa: "ਮਾਰਚ" },
  Apr: { hi: "अप्रैल", pa: "ਅਪ੍ਰੈਲ" },
  May: { hi: "मई", pa: "ਮਈ" },
  Jun: { hi: "जून", pa: "ਜੂਨ" },
  Jul: { hi: "जुलाई", pa: "ਜੁਲਾਈ" },
  Aug: { hi: "अगस्त", pa: "ਅਗਸਤ" },
  Sep: { hi: "सितंबर", pa: "ਸਤੰਬਰ" },
  Oct: { hi: "अक्टूबर", pa: "ਅਕਤੂਬਰ" },
  Nov: { hi: "नवंबर", pa: "ਨਵੰਬਰ" },
  Dec: { hi: "दिसंबर", pa: "ਦਸੰਬਰ" },
});

const SERIES_NOUNS: Readonly<Record<string, Readonly<{ hi: string; pa: string }>>> = Object.freeze({
  Company: { hi: "कंपनी", pa: "ਕੰਪਨੀ" },
  Firm: { hi: "फर्म", pa: "ਫਰਮ" },
  Brand: { hi: "ब्रांड", pa: "ਬ੍ਰਾਂਡ" },
  Store: { hi: "स्टोर", pa: "ਸਟੋਰ" },
  Division: { hi: "प्रभाग", pa: "ਡਿਵੀਜ਼ਨ" },
  Enterprise: { hi: "उद्यम", pa: "ਇੰਟਰਪ੍ਰਾਈਜ਼" },
  Factory: { hi: "कारखाना", pa: "ਫੈਕਟਰੀ" },
  Plant: { hi: "संयंत्र", pa: "ਪਲਾਂਟ" },
  Unit: { hi: "इकाई", pa: "ਇਕਾਈ" },
  Workshop: { hi: "कार्यशाला", pa: "ਵਰਕਸ਼ਾਪ" },
  "Production Unit": { hi: "उत्पादन इकाई", pa: "ਉਤਪਾਦਨ ਇਕਾਈ" },
  Seller: { hi: "विक्रेता", pa: "ਵਿਕਰੇਤਾ" },
  Portal: { hi: "पोर्टल", pa: "ਪੋਰਟਲ" },
  Outlet: { hi: "विक्रय केंद्र", pa: "ਵਿਕਰੀ ਕੇਂਦਰ" },
  Platform: { hi: "मंच", pa: "ਪਲੇਟਫਾਰਮ" },
  Website: { hi: "वेबसाइट", pa: "ਵੈੱਬਸਾਈਟ" },
  Institute: { hi: "संस्थान", pa: "ਸੰਸਥਾ" },
  College: { hi: "महाविद्यालय", pa: "ਕਾਲਜ" },
  Academy: { hi: "अकादमी", pa: "ਅਕੈਡਮੀ" },
  Centre: { hi: "केंद्र", pa: "ਕੇਂਦਰ" },
  Campus: { hi: "परिसर", pa: "ਕੈਂਪਸ" },
  School: { hi: "विद्यालय", pa: "ਸਕੂਲ" },
  Exporter: { hi: "निर्यातक", pa: "ਨਿਰਯਾਤਕ" },
  Group: { hi: "समूह", pa: "ਸਮੂਹ" },
  Business: { hi: "व्यवसाय", pa: "ਕਾਰੋਬਾਰ" },
  Service: { hi: "सेवा", pa: "ਸੇਵਾ" },
  Route: { hi: "मार्ग", pa: "ਰੂਟ" },
  Operator: { hi: "संचालक", pa: "ਆਪਰੇਟਰ" },
  Line: { hi: "लाइन", pa: "ਲਾਈਨ" },
  Network: { hi: "नेटवर्क", pa: "ਨੈੱਟਵਰਕ" },
  Carrier: { hi: "वाहक", pa: "ਵਾਹਕ" },
});

/**
 * Single-line and three-line sets are written natively in each language, so
 * localizing a set means generating it again in that language from the same
 * seed. Numbers, options and answer positions match the English set exactly.
 */
export function localizeDi004SingleSet(set:Di004SingleSet,locale:Di004LocalizationLocale):Di004SingleSet{
  return generateDi004SingleLineSet({seed:set.seed,examProfile:set.examProfile,language:locale==="hi-IN"?"hi":"pa"});
}

export function localizeDi004MultiSet(set:Di004MultiSet,locale:Di004LocalizationLocale):Di004MultiSet{
  return generateDi004MultiLineSet({seed:set.seed,language:locale==="hi-IN"?"hi":"pa"});
}

type ContextCopy = Readonly<{
  hi: Readonly<{ title: string; yAxis: string; unit: string }>;
  pa: Readonly<{ title: string; yAxis: string; unit: string }>;
}>;

export const DI004_LOCALIZATION_CONTEXTS: Readonly<Record<string, ContextCopy>> = Object.freeze({
  ANNUAL_SALES: {
    hi: { title: "दो इकाइयों की वार्षिक बिक्री", yAxis: "बिक्री", unit: "इकाइयाँ" },
    pa: { title: "ਦੋ ਇਕਾਈਆਂ ਦੀ ਸਾਲਾਨਾ ਵਿਕਰੀ", yAxis: "ਵਿਕਰੀ", unit: "ਇਕਾਈਆਂ" },
  },
  ANNUAL_PRODUCTION: {
    hi: { title: "दो उत्पादन इकाइयों का वार्षिक उत्पादन", yAxis: "उत्पादन", unit: "इकाइयाँ" },
    pa: { title: "ਦੋ ਉਤਪਾਦਨ ਇਕਾਈਆਂ ਦਾ ਸਾਲਾਨਾ ਉਤਪਾਦਨ", yAxis: "ਉਤਪਾਦਨ", unit: "ਇਕਾਈਆਂ" },
  },
  MONTHLY_ORDERS: {
    hi: { title: "दो विक्रेताओं को प्राप्त मासिक ऑर्डर", yAxis: "ऑर्डर", unit: "ऑर्डर" },
    pa: { title: "ਦੋ ਵਿਕਰੇਤਾਵਾਂ ਨੂੰ ਪ੍ਰਾਪਤ ਮਾਸਿਕ ਆਰਡਰ", yAxis: "ਆਰਡਰ", unit: "ਆਰਡਰ" },
  },
  ANNUAL_ENROLMENT: {
    hi: { title: "दो संस्थानों में वार्षिक नामांकन", yAxis: "नामांकित छात्र", unit: "छात्र" },
    pa: { title: "ਦੋ ਸੰਸਥਾਵਾਂ ਵਿੱਚ ਸਾਲਾਨਾ ਦਾਖ਼ਲਾ", yAxis: "ਦਾਖ਼ਲ ਵਿਦਿਆਰਥੀ", unit: "ਵਿਦਿਆਰਥੀ" },
  },
  ANNUAL_EXPORTS: {
    hi: { title: "दो संस्थाओं का वार्षिक निर्यात", yAxis: "निर्यात", unit: "टन" },
    pa: { title: "ਦੋ ਸੰਸਥਾਵਾਂ ਦਾ ਸਾਲਾਨਾ ਨਿਰਯਾਤ", yAxis: "ਨਿਰਯਾਤ", unit: "ਟਨ" },
  },
  MONTHLY_PASSENGERS: {
    hi: { title: "दो सेवाओं में मासिक यात्रियों की संख्या", yAxis: "यात्री", unit: "यात्री" },
    pa: { title: "ਦੋ ਸੇਵਾਵਾਂ ਵਿੱਚ ਮਾਸਿਕ ਯਾਤਰੀਆਂ ਦੀ ਗਿਣਤੀ", yAxis: "ਯਾਤਰੀ", unit: "ਯਾਤਰੀ" },
  },
});

function isHindi(locale: Di004LocalizationLocale) {
  return locale === "hi-IN";
}

export function localizeDi004Period(period: string, locale: Di004LocalizationLocale) {
  const month = MONTHS[period];
  if (month) return isHindi(locale) ? month.hi : month.pa;
  return linePeriod(period, isHindi(locale) ? "hi" : "pa");
}

function lang(locale: Di004LocalizationLocale) {
  return isHindi(locale) ? "hi" as const : "pa" as const;
}

function englishLabels(stimulus: Di004V2Stimulus) {
  return [stimulus.series[0].label, stimulus.series[1].label] as const;
}

export function localizeDi004Stimulus(stimulus: Di004V2Stimulus, locale: Di004LocalizationLocale) {
  const text = lineStimulusText(stimulus.contextId, lang(locale));
  const [a, b] = englishLabels(stimulus).map((label) => lineSeriesLabel(stimulus.contextId, label, lang(locale)));
  return {
    ...stimulus,
    title: text.title,
    instruction: text.instruction,
    categories: stimulus.categories.map((period) => localizeDi004Period(period, locale)),
    series: [
      { id: "SERIES_A" as const, label: a! },
      { id: "SERIES_B" as const, label: b! },
    ] as const,
    points: stimulus.points.map((point) => ({ ...point, period: localizeDi004Period(point.period, locale) })),
    yAxisLabel: text.yAxisLabel,
    unitLabel: text.unitLabel,
  };
}

function surfaceIndex(question: Di004V2Question) {
  const n = Number(question.stemSurfaceId.replace(/^S/u, ""));
  return Number.isInteger(n) && n >= 1 && n <= 3 ? n - 1 : 0;
}

function stem(question: Di004V2Question, stimulus: Di004V2Stimulus, locale: Di004LocalizationLocale) {
  return lineStems(question.kind, lang(locale), stimulus.contextId, stimulus.points, englishLabels(stimulus), question.evidence)[surfaceIndex(question)]!;
}

function localizeCategorical(text: string, locale: Di004LocalizationLocale) {
  return localizeDi004Period(text, locale);
}

function explanation(question: Di004V2Question, stimulus: Di004V2Stimulus, locale: Di004LocalizationLocale) {
  return lineExplanation(question.kind, lang(locale), stimulus.contextId, stimulus.points, englishLabels(stimulus), question.evidence, question.answer);
}

export function localizeDi004Question(source: ReturnType<typeof generateDi004PermanentQuestion>, locale: Di004LocalizationLocale) {
  const localizedOptions = source.question.options.map((option) => localizeCategorical(option, locale));
  const localizedAnswer = localizeCategorical(source.question.answer, locale);
  return {
    packageId: "DI-004" as const,
    requestedSeed: source.requestedSeed,
    sourceSeed: source.sourceSeed,
    examProfile: source.examProfile,
    language: locale === "hi-IN" ? "hi" as const : "pa" as const,
    locale,
    localizationReviewId: DI004_LOCALIZATION_REVIEW_ID,
    localizationStatus: "HI_PA_FROZEN" as const,
    sourceEnglishStatus: "ENGLISH_REVIEW_APPROVED" as const,
    stimulus: localizeDi004Stimulus(source.stimulus, locale),
    question: {
      ...source.question,
      stem: stem(source.question, source.stimulus, locale),
      options: localizedOptions,
      answer: localizedAnswer,
      explanation: explanation(source.question, source.stimulus, locale),
    },
    validation: source.validation,
    traceability: {
      ...source.traceability,
      reviewStatus: "MULTILINGUAL_REVIEW_APPROVED" as const,
      localizationStatus: "HI_PA_FROZEN" as const,
      localizationReleaseId: DI004_LOCALIZATION_RELEASE_ID,
      questionStudioDiscoverable: true as const,
      questionBankStatus: "NOT_STORED" as const,
      questionBankWritable: false as const,
      testEligibility: "INELIGIBLE" as const,
      testEligible: false as const,
      mockTestEligible: false as const,
      publiclyPublishable: false as const,
      automaticStudentPublication: false as const,
      productionReleaseAuthorized: false as const,
    },
  };
}

export function generateDi004LocalizedReviewQuestion(input: {
  seed: string;
  examProfile: Di004V2ExamProfile;
  taskKind: Di004V2TaskKind;
  locale: Di004LocalizationLocale;
}) {
  return localizeDi004Question(
    generateDi004PermanentQuestion({ seed: input.seed, examProfile: input.examProfile, taskKind: input.taskKind }),
    input.locale,
  );
}
