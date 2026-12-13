import { generateDi001PermanentQuestion } from "./permanent-question-generator";
import type { Di001ExamProfile } from "./types";
import { di001CentreName } from "./centres";
import type { Di001V2Question, Di001V2Stimulus, Di001V2TaskKind } from "./table-v2-types";

export type Di001LocalizationLocale = "hi-IN" | "pa-IN";

export const DI001_LOCALIZATION_REVIEW_ID = "DI-001-HI-PA-REVIEW-V1" as const;
export const DI001_LOCALIZATION_RELEASE_ID = "DI-001-HI-PA-FROZEN-V1" as const;

function isHindi(locale: Di001LocalizationLocale) {
  return locale === "hi-IN";
}

let activeRowNames: readonly string[] = [];
function localizedCentre(index: number, locale: Di001LocalizationLocale) {
  return di001CentreName(activeRowNames, index, isHindi(locale) ? "hi" : "pa");
}

function sourceCentreIndex(stimulus: Di001V2Stimulus, value: string) {
  return stimulus.rows.findIndex((row) => row.centre === value);
}

function totalApplicants(stimulus: Di001V2Stimulus) {
  return stimulus.rows.reduce((sum, row) => sum + row.applicants, 0);
}

function totalSelected(stimulus: Di001V2Stimulus) {
  return stimulus.rows.reduce((sum, row) => sum + row.selected, 0);
}

function localizeCentreValue(stimulus: Di001V2Stimulus, value: string, locale: Di001LocalizationLocale) {
  const index = sourceCentreIndex(stimulus, value);
  return index >= 0 ? localizedCentre(index, locale) : value;
}

function localizeRateGapValue(value: string, locale: Di001LocalizationLocale) {
  if (!value.endsWith(" percentage points")) return value;
  const number = value.slice(0, -" percentage points".length);
  return isHindi(locale) ? `${number} प्रतिशत अंक` : `${number} ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ`;
}

export function localizeDi001Stimulus(stimulus: Di001V2Stimulus, locale: Di001LocalizationLocale) {
  activeRowNames = stimulus.rows.map((row) => row.centre);
  return {
    ...stimulus,
    title: isHindi(locale)
      ? "पाँच परीक्षा केंद्रों पर आवेदक और चयनित अभ्यर्थी"
      : "ਪੰਜ ਪ੍ਰੀਖਿਆ ਕੇਂਦਰਾਂ ਵਿੱਚ ਬਿਨੈਕਾਰ ਅਤੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ",
    instruction: isHindi(locale)
      ? "तालिका का अध्ययन कीजिए और दिए गए प्रश्नों के उत्तर दीजिए।"
      : "ਸਾਰਣੀ ਦਾ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਦਿੱਤੇ ਪ੍ਰਸ਼ਨਾਂ ਦੇ ਉੱਤਰ ਦਿਓ।",
    columns: isHindi(locale)
      ? ["केंद्र", "आवेदक", "चयनित"]
      : ["ਕੇਂਦਰ", "ਬਿਨੈਕਾਰ", "ਚੁਣੇ ਗਏ"],
    unit: isHindi(locale) ? "अभ्यर्थी" : "ਉਮੀਦਵਾਰ",
    rows: stimulus.rows.map((row, index) => ({
      ...row,
      centre: localizedCentre(index, locale),
    })),
  };
}

function localizeOptions(question: Di001V2Question, stimulus: Di001V2Stimulus, locale: Di001LocalizationLocale) {
  if (question.kind === "LARGEST_SELECTED") {
    return question.options.map((option) => localizeCentreValue(stimulus, option, locale));
  }
  if (question.kind === "SELECTION_RATE_DIFFERENCE") {
    return question.options.map((option) => localizeRateGapValue(option, locale));
  }
  return [...question.options];
}

function localizedSurface(seed: string, kind: string) {
  let value = 0;
  for (const char of `${seed}:${kind}`) value = (value * 31 + char.charCodeAt(0)) >>> 0;
  return value % 3;
}

const round = (n: number) => String(Math.round(n));
const rel = (n: number) => (Number.isInteger(n) ? "=" : "≈");
const rate = (row: { selected: number; applicants: number }) => (row.selected * 100) / row.applicants;

function localizedStem(question: Di001V2Question, stimulus: Di001V2Stimulus, locale: Di001LocalizationLocale, seed: string) {
  const rows = stimulus.rows;
  const evidence = question.evidence;
  const hi = isHindi(locale);
  const surface = localizedSurface(seed, question.kind);
  const pick = (h: string[], p: string[]) => (hi ? h : p)[surface % (hi ? h : p).length]!;
  const C = (i: number) => localizedCentre(i, locale);

  switch (question.kind) {
    case "DIRECT_SELECTED": {
      const c = C(Number(evidence.rowIndex));
      return pick(
        [`${c} केंद्र पर कितने अभ्यर्थी चयनित हुए?`, `${c} केंद्र पर चयनित अभ्यर्थियों की संख्या कितनी है?`, `${c} केंद्र से कितने अभ्यर्थियों का चयन हुआ?`],
        [`${c} ਕੇਂਦਰ ਵਿੱਚ ਕਿੰਨੇ ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ?`, `${c} ਕੇਂਦਰ ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?`, `${c} ਕੇਂਦਰ ਤੋਂ ਕਿੰਨੇ ਉਮੀਦਵਾਰਾਂ ਦੀ ਚੋਣ ਹੋਈ?`],
      );
    }
    case "TOTAL_APPLICANTS":
      return pick(
        ["पाँचों केंद्रों पर आवेदकों की कुल संख्या कितनी है?", "पाँचों केंद्रों को मिलाकर कुल कितने आवेदक हैं?", "पाँचों केंद्रों पर कुल कितने अभ्यर्थियों ने आवेदन किया?"],
        ["ਪੰਜਾਂ ਕੇਂਦਰਾਂ ਵਿੱਚ ਬਿਨੈਕਾਰਾਂ ਦੀ ਕੁੱਲ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?", "ਪੰਜਾਂ ਕੇਂਦਰਾਂ ਨੂੰ ਮਿਲਾ ਕੇ ਕੁੱਲ ਕਿੰਨੇ ਬਿਨੈਕਾਰ ਹਨ?", "ਪੰਜਾਂ ਕੇਂਦਰਾਂ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਉਮੀਦਵਾਰਾਂ ਨੇ ਅਰਜ਼ੀ ਦਿੱਤੀ?"],
      );
    case "LARGEST_SELECTED":
      return pick(
        ["किस केंद्र पर चयनित अभ्यर्थियों की संख्या सबसे अधिक है?", "सबसे अधिक अभ्यर्थी किस केंद्र से चयनित हुए?", "किस केंद्र पर सबसे अधिक अभ्यर्थियों का चयन हुआ?"],
        ["ਕਿਹੜੇ ਕੇਂਦਰ ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ ਸਭ ਤੋਂ ਵੱਧ ਹੈ?", "ਸਭ ਤੋਂ ਵੱਧ ਉਮੀਦਵਾਰ ਕਿਹੜੇ ਕੇਂਦਰ ਤੋਂ ਚੁਣੇ ਗਏ?", "ਕਿਹੜੇ ਕੇਂਦਰ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਉਮੀਦਵਾਰਾਂ ਦੀ ਚੋਣ ਹੋਈ?"],
      );
    case "DIFFERENCE_SELECTED": {
      const a = Number(evidence.rowA), b = Number(evidence.rowB);
      const [h, l] = rows[a]!.selected >= rows[b]!.selected ? [a, b] : [b, a];
      if (rows[a]!.selected === rows[b]!.selected)
        return hi ? `${C(a)} और ${C(b)} केंद्रों पर चयनित अभ्यर्थियों की संख्या में कितना अंतर है?` : `${C(a)} ਅਤੇ ${C(b)} ਕੇਂਦਰਾਂ ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੈ?`;
      return pick(
        [`${C(h)} केंद्र पर ${C(l)} केंद्र की तुलना में कितने अधिक अभ्यर्थी चयनित हुए?`, `${C(h)} केंद्र पर चयनित अभ्यर्थी, ${C(l)} केंद्र से कितने अधिक हैं?`, `${C(a)} और ${C(b)} केंद्रों पर चयनित अभ्यर्थियों की संख्या में कितना अंतर है?`],
        [`${C(h)} ਕੇਂਦਰ ਵਿੱਚ ${C(l)} ਕੇਂਦਰ ਨਾਲੋਂ ਕਿੰਨੇ ਵੱਧ ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ?`, `${C(h)} ਕੇਂਦਰ ਦੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ, ${C(l)} ਕੇਂਦਰ ਨਾਲੋਂ ਕਿੰਨੇ ਵੱਧ ਹਨ?`, `${C(a)} ਅਤੇ ${C(b)} ਕੇਂਦਰਾਂ ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਕਿੰਨਾ ਅੰਤਰ ਹੈ?`],
      );
    }
    case "PERCENTAGE_SELECTED": {
      const c = C(Number(evidence.rowIndex));
      return pick(
        [`${c} केंद्र पर आवेदकों में से कितने प्रतिशत चयनित हुए?`, `${c} केंद्र पर चयनित अभ्यर्थी, वहाँ के आवेदकों का कितना प्रतिशत हैं?`, `${c} केंद्र की चयन दर कितने प्रतिशत है?`],
        [`${c} ਕੇਂਦਰ ਵਿੱਚ ਬਿਨੈਕਾਰਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਚੁਣੇ ਗਏ?`, `${c} ਕੇਂਦਰ ਦੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ, ਉੱਥੋਂ ਦੇ ਬਿਨੈਕਾਰਾਂ ਦਾ ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹਨ?`, `${c} ਕੇਂਦਰ ਦੀ ਚੋਣ ਦਰ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`],
      );
    }
    case "RATIO_APPLICANTS": {
      const ca = C(Number(evidence.rowA)), cb = C(Number(evidence.rowB));
      return pick(
        [`${ca} केंद्र के आवेदकों और ${cb} केंद्र के आवेदकों का अनुपात क्या है?`, `${ca} और ${cb} केंद्रों के आवेदकों की संख्या किस अनुपात में है?`, `${ca} केंद्र के आवेदकों का ${cb} केंद्र के आवेदकों से अनुपात क्या है?`],
        [`${ca} ਕੇਂਦਰ ਦੇ ਬਿਨੈਕਾਰਾਂ ਅਤੇ ${cb} ਕੇਂਦਰ ਦੇ ਬਿਨੈਕਾਰਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?`, `${ca} ਅਤੇ ${cb} ਕੇਂਦਰਾਂ ਦੇ ਬਿਨੈਕਾਰਾਂ ਦੀ ਗਿਣਤੀ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹੈ?`, `${ca} ਕੇਂਦਰ ਦੇ ਬਿਨੈਕਾਰਾਂ ਦਾ ${cb} ਕੇਂਦਰ ਦੇ ਬਿਨੈਕਾਰਾਂ ਨਾਲ ਅਨੁਪਾਤ ਕੀ ਹੈ?`],
      );
    }
    case "AVERAGE_SELECTED":
      return pick(
        ["प्रति केंद्र औसतन कितने अभ्यर्थी चयनित हुए?", "पाँचों केंद्रों पर चयनित अभ्यर्थियों की औसत संख्या कितनी है?", "हर केंद्र पर औसतन कितने अभ्यर्थियों का चयन हुआ?"],
        ["ਪ੍ਰਤੀ ਕੇਂਦਰ ਔਸਤਨ ਕਿੰਨੇ ਉਮੀਦਵਾਰ ਚੁਣੇ ਗਏ?", "ਪੰਜਾਂ ਕੇਂਦਰਾਂ ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਔਸਤ ਗਿਣਤੀ ਕਿੰਨੀ ਹੈ?", "ਹਰ ਕੇਂਦਰ ਵਿੱਚ ਔਸਤਨ ਕਿੰਨੇ ਉਮੀਦਵਾਰਾਂ ਦੀ ਚੋਣ ਹੋਈ?"],
      );
    case "OVERALL_SELECTION_PERCENTAGE": {
      const totalA = totalApplicants(stimulus), totalS = totalSelected(stimulus);
      const approx = (totalS * 100) % totalA !== 0;
      const h = approx ? "लगभग " : "", p = approx ? "ਲਗਭਗ " : "";
      return pick(
        [`पाँचों केंद्रों को मिलाकर कुल आवेदकों में से ${h}कितने प्रतिशत चयनित हुए?`, `सभी केंद्रों के चयनित अभ्यर्थी, कुल आवेदकों का ${h}कितना प्रतिशत हैं?`, `पाँचों केंद्रों की कुल चयन दर ${h}कितने प्रतिशत है?`],
        [`ਪੰਜਾਂ ਕੇਂਦਰਾਂ ਨੂੰ ਮਿਲਾ ਕੇ ਕੁੱਲ ਬਿਨੈਕਾਰਾਂ ਵਿੱਚੋਂ ${p}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਚੁਣੇ ਗਏ?`, `ਸਾਰੇ ਕੇਂਦਰਾਂ ਦੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ, ਕੁੱਲ ਬਿਨੈਕਾਰਾਂ ਦਾ ${p}ਕਿੰਨਾ ਪ੍ਰਤੀਸ਼ਤ ਹਨ?`, `ਪੰਜਾਂ ਕੇਂਦਰਾਂ ਦੀ ਕੁੱਲ ਚੋਣ ਦਰ ${p}ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਹੈ?`],
      );
    }
    case "SELECTED_TO_NOT_SELECTED_RATIO":
      return pick(
        ["पाँचों केंद्रों को मिलाकर चयनित और चयनित न होने वाले अभ्यर्थियों का अनुपात क्या है?", "पाँचों केंद्रों पर कुल चयनित अभ्यर्थियों और कुल अचयनित अभ्यर्थियों का अनुपात क्या है?", "सभी केंद्रों को मिलाकर चयनित और अचयनित अभ्यर्थी किस अनुपात में हैं?"],
        ["ਪੰਜਾਂ ਕੇਂਦਰਾਂ ਨੂੰ ਮਿਲਾ ਕੇ ਚੁਣੇ ਗਏ ਅਤੇ ਨਾ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?", "ਪੰਜਾਂ ਕੇਂਦਰਾਂ ਵਿੱਚ ਕੁੱਲ ਚੁਣੇ ਗਏ ਅਤੇ ਕੁੱਲ ਨਾ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦਾ ਅਨੁਪਾਤ ਕੀ ਹੈ?", "ਸਾਰੇ ਕੇਂਦਰਾਂ ਨੂੰ ਮਿਲਾ ਕੇ ਚੁਣੇ ਗਏ ਅਤੇ ਨਾ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ ਕਿਸ ਅਨੁਪਾਤ ਵਿੱਚ ਹਨ?"],
      );
    case "SELECTION_RATE_DIFFERENCE": {
      const ca = C(Number(evidence.rowA)), cb = C(Number(evidence.rowB));
      return pick(
        [`${ca} और ${cb} केंद्रों की चयन दरों में कितने प्रतिशत अंकों का अंतर है?`, `${ca} केंद्र की चयन दर, ${cb} केंद्र की चयन दर से कितने प्रतिशत अंक अलग है?`, `प्रतिशत अंकों में, ${ca} और ${cb} केंद्रों की चयन दरों का अंतर कितना है?`],
        [`${ca} ਅਤੇ ${cb} ਕੇਂਦਰਾਂ ਦੀਆਂ ਚੋਣ ਦਰਾਂ ਵਿੱਚ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਅੰਕਾਂ ਦਾ ਅੰਤਰ ਹੈ?`, `${ca} ਕੇਂਦਰ ਦੀ ਚੋਣ ਦਰ, ${cb} ਕੇਂਦਰ ਦੀ ਚੋਣ ਦਰ ਤੋਂ ਕਿੰਨੇ ਪ੍ਰਤੀਸ਼ਤ ਅੰਕ ਵੱਖਰੀ ਹੈ?`, `ਪ੍ਰਤੀਸ਼ਤ ਅੰਕਾਂ ਵਿੱਚ, ${ca} ਅਤੇ ${cb} ਕੇਂਦਰਾਂ ਦੀਆਂ ਚੋਣ ਦਰਾਂ ਦਾ ਅੰਤਰ ਕਿੰਨਾ ਹੈ?`],
      );
    }
    default:
      throw new Error(`DI-001 localization has no stem builder for ${question.kind}.`);
  }
}

function localizedExplanation(question: Di001V2Question, stimulus: Di001V2Stimulus, locale: Di001LocalizationLocale) {
  const rows = stimulus.rows;
  const evidence = question.evidence;
  const hi = isHindi(locale);
  const totalA = totalApplicants(stimulus);
  const totalS = totalSelected(stimulus);
  const notSelected = totalA - totalS;
  const C = (i: number) => localizedCentre(i, locale);
  const pack = (keyHi: string, keyPa: string, stepsHi: string[], stepsPa: string[], workingTable?: { headers: string[]; rows: string[][] }) => ({
    keyIdea: hi ? keyHi : keyPa,
    steps: hi ? stepsHi : stepsPa,
    ...(workingTable ? { workingTable } : {}),
  });

  switch (question.kind) {
    case "DIRECT_SELECTED": {
      const i = Number(evidence.rowIndex), row = rows[i]!;
      return pack(
        "चयनित कॉलम हर केंद्र पर चुने गए अभ्यर्थियों की संख्या बताता है।",
        "ਚੁਣੇ ਗਏ ਵਾਲਾ ਕਾਲਮ ਹਰ ਕੇਂਦਰ ਵਿੱਚ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰਾਂ ਦੀ ਗਿਣਤੀ ਦੱਸਦਾ ਹੈ।",
        [`${C(i)} की पंक्ति में चयनित = ${row.selected}।`],
        [`${C(i)} ਦੀ ਕਤਾਰ ਵਿੱਚ ਚੁਣੇ ਗਏ = ${row.selected}।`],
      );
    }
    case "TOTAL_APPLICANTS": {
      const sum = rows.map((row) => row.applicants).join(" + ");
      return pack(
        "पाँचों केंद्रों का आवेदक कॉलम जोड़ें।",
        "ਪੰਜਾਂ ਕੇਂਦਰਾਂ ਦਾ ਬਿਨੈਕਾਰ ਕਾਲਮ ਜੋੜੋ।",
        [`कुल आवेदक = ${sum} = ${totalA}।`],
        [`ਕੁੱਲ ਬਿਨੈਕਾਰ = ${sum} = ${totalA}।`],
      );
    }
    case "LARGEST_SELECTED": {
      const i = Number(evidence.rowIndex), row = rows[i]!;
      const values = rows.map((item, k) => `${C(k)} ${item.selected}`).join(", ");
      return pack(
        "केवल चयनित कॉलम की तुलना करें; आवेदक कॉलम यहाँ काम का नहीं है।",
        "ਸਿਰਫ਼ ਚੁਣੇ ਗਏ ਵਾਲੇ ਕਾਲਮ ਦੀ ਤੁਲਨਾ ਕਰੋ; ਬਿਨੈਕਾਰ ਕਾਲਮ ਇੱਥੇ ਕੰਮ ਦਾ ਨਹੀਂ।",
        [`चयनित: ${values}।`, `सबसे अधिक ${row.selected} है, ${C(i)} पर।`],
        [`ਚੁਣੇ ਗਏ: ${values}।`, `ਸਭ ਤੋਂ ਵੱਧ ${row.selected} ਹੈ, ${C(i)} ਵਿੱਚ।`],
      );
    }
    case "DIFFERENCE_SELECTED": {
      const a = Number(evidence.rowA), b = Number(evidence.rowB);
      const [h, l] = rows[a]!.selected >= rows[b]!.selected ? [a, b] : [b, a];
      const d = rows[h]!.selected - rows[l]!.selected;
      return pack(
        "दोनों केंद्रों के चयनित अभ्यर्थी लें और बड़ी संख्या में से छोटी घटाएँ।",
        "ਦੋਵੇਂ ਕੇਂਦਰਾਂ ਦੇ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ ਲਓ ਅਤੇ ਵੱਡੀ ਗਿਣਤੀ ਵਿੱਚੋਂ ਛੋਟੀ ਘਟਾਓ।",
        [`चयनित: ${C(h)} ${rows[h]!.selected}, ${C(l)} ${rows[l]!.selected}।`, `अंतर = ${rows[h]!.selected} − ${rows[l]!.selected} = ${d}।`],
        [`ਚੁਣੇ ਗਏ: ${C(h)} ${rows[h]!.selected}, ${C(l)} ${rows[l]!.selected}।`, `ਅੰਤਰ = ${rows[h]!.selected} − ${rows[l]!.selected} = ${d}।`],
      );
    }
    case "PERCENTAGE_SELECTED": {
      const i = Number(evidence.rowIndex), row = rows[i]!, r = rate(row);
      return pack(
        "चयन प्रतिशत = चयनित ÷ आवेदक × 100।",
        "ਚੋਣ ਪ੍ਰਤੀਸ਼ਤ = ਚੁਣੇ ਗਏ ÷ ਬਿਨੈਕਾਰ × 100।",
        [`${C(i)}: ${row.selected} ÷ ${row.applicants} × 100 ${rel(r)} ${round(r)}%।`],
        [`${C(i)}: ${row.selected} ÷ ${row.applicants} × 100 ${rel(r)} ${round(r)}%।`],
      );
    }
    case "RATIO_APPLICANTS": {
      const a = Number(evidence.rowA), b = Number(evidence.rowB);
      const ra = rows[a]!, rb = rows[b]!;
      return pack(
        "दोनों केंद्रों के आवेदक पूछे गए क्रम में लें और साझा गुणनखंड काटें।",
        "ਦੋਵੇਂ ਕੇਂਦਰਾਂ ਦੇ ਬਿਨੈਕਾਰ ਪੁੱਛੇ ਗਏ ਕ੍ਰਮ ਵਿੱਚ ਲਓ ਅਤੇ ਸਾਂਝੇ ਗੁਣਨਖੰਡ ਕੱਟੋ।",
        [`आवेदक: ${C(a)} ${ra.applicants}, ${C(b)} ${rb.applicants}।`, `अनुपात = ${ra.applicants} : ${rb.applicants} = ${question.answer}।`],
        [`ਬਿਨੈਕਾਰ: ${C(a)} ${ra.applicants}, ${C(b)} ${rb.applicants}।`, `ਅਨੁਪਾਤ = ${ra.applicants} : ${rb.applicants} = ${question.answer}।`],
      );
    }
    case "AVERAGE_SELECTED": {
      const sum = rows.map((row) => row.selected).join(" + ");
      const avg = totalS / 5;
      return pack(
        "औसत = कुल चयनित ÷ केंद्रों की संख्या।",
        "ਔਸਤ = ਕੁੱਲ ਚੁਣੇ ਗਏ ÷ ਕੇਂਦਰਾਂ ਦੀ ਗਿਣਤੀ।",
        [`कुल चयनित = ${sum} = ${totalS}।`, `औसत = ${totalS} ÷ 5 ${rel(avg)} ${round(avg)}।`],
        [`ਕੁੱਲ ਚੁਣੇ ਗਏ = ${sum} = ${totalS}।`, `ਔਸਤ = ${totalS} ÷ 5 ${rel(avg)} ${round(avg)}।`],
      );
    }
    case "OVERALL_SELECTION_PERCENTAGE": {
      const overall = (totalS * 100) / totalA;
      const headers = hi ? ["कुल चयनित", "कुल आवेदक", "कुल चयन प्रतिशत"] : ["ਕੁੱਲ ਚੁਣੇ ਗਏ", "ਕੁੱਲ ਬਿਨੈਕਾਰ", "ਕੁੱਲ ਚੋਣ ਪ੍ਰਤੀਸ਼ਤ"];
      return pack(
        "कुल योग से हल करें। पाँच केंद्रों के प्रतिशतों का औसत लेना गलत होगा, क्योंकि हर केंद्र पर आवेदकों की संख्या अलग है।",
        "ਕੁੱਲ ਜੋੜ ਨਾਲ ਹੱਲ ਕਰੋ। ਪੰਜ ਕੇਂਦਰਾਂ ਦੇ ਪ੍ਰਤੀਸ਼ਤਾਂ ਦੀ ਔਸਤ ਲੈਣਾ ਗ਼ਲਤ ਹੋਵੇਗਾ, ਕਿਉਂਕਿ ਹਰ ਕੇਂਦਰ ਵਿੱਚ ਬਿਨੈਕਾਰਾਂ ਦੀ ਗਿਣਤੀ ਵੱਖਰੀ ਹੈ।",
        [`कुल चयनित = ${totalS}; कुल आवेदक = ${totalA}।`, `कुल चयन प्रतिशत = ${totalS} ÷ ${totalA} × 100 ${rel(overall)} ${round(overall)}%।`],
        [`ਕੁੱਲ ਚੁਣੇ ਗਏ = ${totalS}; ਕੁੱਲ ਬਿਨੈਕਾਰ = ${totalA}।`, `ਕੁੱਲ ਚੋਣ ਪ੍ਰਤੀਸ਼ਤ = ${totalS} ÷ ${totalA} × 100 ${rel(overall)} ${round(overall)}%।`],
        { headers, rows: [[String(totalS), String(totalA), question.answer]] },
      );
    }
    case "SELECTED_TO_NOT_SELECTED_RATIO": {
      const headers = hi ? ["चयनित", "अचयनित"] : ["ਚੁਣੇ ਗਏ", "ਨਾ ਚੁਣੇ ਗਏ"];
      return pack(
        "अचयनित = आवेदक − चयनित। इसे पाँचों केंद्रों के लिए एक साथ निकालें, फिर अनुपात बनाएँ।",
        "ਨਾ ਚੁਣੇ ਗਏ = ਬਿਨੈਕਾਰ − ਚੁਣੇ ਗਏ। ਇਹ ਪੰਜਾਂ ਕੇਂਦਰਾਂ ਲਈ ਇਕੱਠਾ ਕੱਢੋ, ਫਿਰ ਅਨੁਪਾਤ ਬਣਾਓ।",
        [`कुल आवेदक = ${totalA}; कुल चयनित = ${totalS}।`, `अचयनित = ${totalA} − ${totalS} = ${notSelected}।`, `चयनित : अचयनित = ${totalS} : ${notSelected} = ${question.answer}।`],
        [`ਕੁੱਲ ਬਿਨੈਕਾਰ = ${totalA}; ਕੁੱਲ ਚੁਣੇ ਗਏ = ${totalS}।`, `ਨਾ ਚੁਣੇ ਗਏ = ${totalA} − ${totalS} = ${notSelected}।`, `ਚੁਣੇ ਗਏ : ਨਾ ਚੁਣੇ ਗਏ = ${totalS} : ${notSelected} = ${question.answer}।`],
        { headers, rows: [[String(totalS), String(notSelected)]] },
      );
    }
    case "SELECTION_RATE_DIFFERENCE": {
      const a = Number(evidence.rowA), b = Number(evidence.rowB);
      const ra = rows[a]!, rb = rows[b]!, xa = rate(ra), xb = rate(rb), gap = Math.abs(xa - xb);
      const headers = hi ? ["केंद्र", "आवेदक", "चयनित", "चयन %"] : ["ਕੇਂਦਰ", "ਬਿਨੈਕਾਰ", "ਚੁਣੇ ਗਏ", "ਚੋਣ %"];
      const gapText = localizeRateGapValue(question.answer, locale);
      return pack(
        "पहले हर केंद्र की चयन दर (चयनित ÷ आवेदक × 100) निकालें, फिर दोनों दरें घटाएँ।",
        "ਪਹਿਲਾਂ ਹਰ ਕੇਂਦਰ ਦੀ ਚੋਣ ਦਰ (ਚੁਣੇ ਗਏ ÷ ਬਿਨੈਕਾਰ × 100) ਕੱਢੋ, ਫਿਰ ਦੋਵੇਂ ਦਰਾਂ ਘਟਾਓ।",
        [`${C(a)}: ${ra.selected} ÷ ${ra.applicants} × 100 ${rel(xa)} ${round(xa)}%।`, `${C(b)}: ${rb.selected} ÷ ${rb.applicants} × 100 ${rel(xb)} ${round(xb)}%।`, `अंतर = ${round(Math.max(xa, xb))} − ${round(Math.min(xa, xb))} ${rel(gap)} ${gapText}।`],
        [`${C(a)}: ${ra.selected} ÷ ${ra.applicants} × 100 ${rel(xa)} ${round(xa)}%।`, `${C(b)}: ${rb.selected} ÷ ${rb.applicants} × 100 ${rel(xb)} ${round(xb)}%।`, `ਅੰਤਰ = ${round(Math.max(xa, xb))} − ${round(Math.min(xa, xb))} ${rel(gap)} ${gapText}।`],
        { headers, rows: [[C(a), String(ra.applicants), String(ra.selected), `${round(xa)}%`], [C(b), String(rb.applicants), String(rb.selected), `${round(xb)}%`]] },
      );
    }
    default:
      throw new Error(`DI-001 localization has no explanation builder for ${question.kind}.`);
  }
}

export function localizeDi001Question(source: ReturnType<typeof generateDi001PermanentQuestion>, locale: Di001LocalizationLocale) {
  activeRowNames = source.stimulus.rows.map((row) => row.centre);
  const localizedOptions = localizeOptions(source.question, source.stimulus, locale);
  const answer = localizedOptions[source.question.correctIndex]!;
  return {
    packageId: "DI-001" as const,
    requestedSeed: source.requestedSeed,
    sourceSeed: source.sourceSeed,
    examProfile: source.examProfile,
    language: locale === "hi-IN" ? "hi" as const : "pa" as const,
    locale,
    localizationReviewId: DI001_LOCALIZATION_REVIEW_ID,
    localizationReleaseId: DI001_LOCALIZATION_RELEASE_ID,
    localizationStatus: "HI_PA_FROZEN" as const,
    sourceEnglishStatus: "ENGLISH_REVIEW_APPROVED" as const,
    stimulus: localizeDi001Stimulus(source.stimulus, locale),
    question: {
      ...source.question,
      stem: localizedStem(source.question, source.stimulus, locale, source.requestedSeed),
      options: localizedOptions,
      optionMetadata: source.question.optionMetadata.map((option, index) => ({ ...option, text: localizedOptions[index]! })),
      answer,
      explanation: localizedExplanation(source.question, source.stimulus, locale),
    },
    traceability: {
      ...source.traceability,
      reviewStatus: "MULTILINGUAL_FROZEN" as const,
      localizationStatus: "HI_PA_FROZEN" as const,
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

export function generateDi001LocalizedReviewQuestion(input: {
  seed: string;
  examProfile: Di001ExamProfile;
  taskKind: Di001V2TaskKind;
  locale: Di001LocalizationLocale;
}) {
  return localizeDi001Question(
    generateDi001PermanentQuestion({ seed: input.seed, examProfile: input.examProfile, taskKind: input.taskKind }),
    input.locale,
  );
}
