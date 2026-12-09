import { cp007WorkedStepLines } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp007/content-review-candidate-v2";
import { TSD_CP007_PERMANENT_QL_ALLOCATIONS } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp007/ql-allocation";
import { cp008WorkedCalculations } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp008/content-review-candidate-v2";
import { cp008ReviewCaseFor } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp008/question-studio-review-adapter";
import { cp009WorkedCalculations } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp009/content-review-candidate-v2";

import { div, fmt, mul, q, read } from "./tsd-cp010-worked-explanations";

type Lang = "en" | "hi" | "pa";
const LOCALE = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" } as const;
const ANSWER_SENTENCE = /\s*(?:Therefore, the answer is|अतः उत्तर|ਇਸ ਲਈ ਉੱਤਰ)[^]*$/u;

/** Hindi/Punjabi stems in this chapter say गति/ਗਤੀ; keep the worked lines consistent with them. */
function localise(text: string, language: Lang): string {
  text = text.replace(/\((\d+(?: \d+\/\d+|\.\d+|\/\d+)?)\)/gu, "$1");
  if (language === "hi") return text.replace(/चाल/gu, "गति");
  if (language === "pa") return text.replace(/ਚਾਲ/gu, "ਗਤੀ").replace(/ਰਫ਼ਤਾਰ/gu, "ਗਤੀ");
  return text;
}

const parseRational = (text: string) => {
  const m = /^\s*(?:(\d+)\s+)?(\d+)(?:\/(\d+))?\s*$/u.exec(text);
  if (!m) return null;
  const den = m[3] ? BigInt(m[3]) : 1n;
  return q((m[1] ? BigInt(m[1]) : 0n) * den + BigInt(m[2]), den);
};
const CONVERT = {
  en: "Convert to km/h", hi: "किमी/घंटा में बदलें", pa: "ਕਿਮੀ/ਘੰਟਾ ਵਿੱਚ ਬਦਲੋ",
} as const;
const KMH = { en: "km/h", hi: "किमी/घंटा", pa: "ਕਿਮੀ/ਘੰਟਾ" } as const;

/** Answer is in km/h but the worked steps end in m/s: add the x 18/5 conversion line. */
function withKmhConversion(steps: string[], answer: string, language: Lang): string[] | null {
  if (!/km\/h|किमी\/घंटा|ਕਿਮੀ\/ਘੰਟਾ/u.test(answer)) return null;
  const last = steps.at(-1) ?? "";
  const valueText = /=\s*([\d ]+(?:\/\d+)?)\s*(?:m\/s|मीटर\/सेकंड|ਮੀਟਰ\/ਸਕਿੰਟ)\s*$/u.exec(last)?.[1];
  const value = valueText ? parseRational(valueText) : null;
  if (!value) return null;
  const converted = mul(value, q(18n, 5n));
  const answerValue = parseRational(/^\s*([\d ]+(?:\/\d+)?)/u.exec(answer)?.[1] ?? "");
  const same = answerValue ? answerValue.n === converted.n && answerValue.d === converted.d : digits(fmt(converted)) === digits(answer);
  if (!same) return null;
  return [...steps, `${CONVERT[language]}: ${fmt(value)} × 18/5 = ${fmt(converted)} ${KMH[language]}`];
}

const RECOVERY = {
  en: { away: "Distance between the boat and the object at the turn", back: "Time to come back at the same relative speed", note: "Relative to the water the object is still, so the boat's speed away and back is the same.", min: "min", km: "km", h: "h" },
  hi: { away: "मोड़ पर नाव और वस्तु के बीच की दूरी", back: "उसी सापेक्ष गति से लौटने में लगा समय", note: "पानी के सापेक्ष वस्तु स्थिर है, इसलिए नाव की जाने और लौटने की गति समान रहती है।", min: "मिनट", km: "किमी", h: "घंटा" },
  pa: { away: "ਮੋੜ ਉੱਤੇ ਕਿਸ਼ਤੀ ਅਤੇ ਵਸਤੂ ਵਿਚਕਾਰ ਦੂਰੀ", back: "ਉਸੇ ਸਾਪੇਖ ਗਤੀ ਨਾਲ ਮੁੜਨ ਵਿੱਚ ਲੱਗਾ ਸਮਾਂ", note: "ਪਾਣੀ ਦੇ ਸਾਪੇਖ ਵਸਤੂ ਸਥਿਰ ਹੈ, ਇਸ ਲਈ ਕਿਸ਼ਤੀ ਦੀ ਜਾਣ ਅਤੇ ਮੁੜਨ ਦੀ ਗਤੀ ਇੱਕੋ ਰਹਿੰਦੀ ਹੈ।", min: "ਮਿੰਟ", km: "ਕਿਮੀ", h: "ਘੰਟਾ" },
} as const;

function recoveryTimeLines(input: Record<string, unknown>, answer: string, language: Lang): string[] | null {
  if (input.authorityKey !== "floatingObjectRecoveryState" || input.target !== "RECOVERY_TIME_AFTER_TURN") return null;
  const body = read(input.bodyRelativeSpeed), sep = read(input.separationTimeBeforeTurn);
  if (!body || !sep) return null;
  const kmh = mul(body, q(18n, 5n));
  const hours = div(sep, q(3600n));
  const dist = mul(kmh, hours);
  const backH = div(dist, kmh);
  const backMin = mul(backH, q(60n));
  if (!/min|मिनट|ਮਿੰਟ/u.test(answer) || digits(fmt(backMin)) !== digits(answer)) return null;
  const r = RECOVERY[language];
  return [
    r.note,
    `${r.away}: ${fmt(kmh)} × ${fmt(hours)} = ${fmt(dist)} ${r.km}`,
    `${r.back}: ${fmt(dist)} ÷ ${fmt(kmh)} = ${fmt(backH)} ${r.h} = ${fmt(backMin)} ${r.min}`,
  ];
}

const digits = (value: string) => (value.match(/\d+/gu) ?? []).join(",");

function revive(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(revive);
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (typeof record.numerator === "string" && typeof record.denominator === "string"
      && Object.keys(record).length === 2) {
      return { numerator: BigInt(record.numerator), denominator: BigInt(record.denominator) };
    }
    return Object.fromEntries(Object.entries(record).map(([key, item]) => [key, revive(item)]));
  }
  return value;
}

const CONCLUSION = /^(?:Therefore, the answer is|अतः उत्तर|ਇਸ ਲਈ ਉੱਤਰ)/u;

/** CP-007 opens with a generic heading line; CP-008/009 open with the question-specific guide. */
function reasoningLines(explanation: string, dropHeading: boolean): string[] {
  const paragraphs = explanation.split(/\n\n/u).filter((paragraph) => !CONCLUSION.test(paragraph.trim()));
  return (dropHeading ? paragraphs.slice(1) : paragraphs)
    .map((paragraph) => paragraph.replace(ANSWER_SENTENCE, "").trim())
    .filter(Boolean);
}

/**
 * Worked-number explanation for TSD-002 CP-007..CP-009 Studio questions, or null
 * to keep the existing text. The last computed value must agree with the answer.
 */
const LATIN_OK = /\b(?:km\/h|m\/s|km|[smhA-CPQ]|\d{2}:\d{2}:\d{2})\b/gu;

export function tsd002WorkedExplanation(args: Parameters<typeof build>[0]): string[] | null {
  const lines = build(args);
  if (!lines) return null;
  if (args.language === "en") return lines;
  // a guide sentence with a leaked variable name is dropped; worked lines must stay clean
  const clean = lines.filter((line) => !/[A-Za-z]{2,}/u.test(line.replace(LATIN_OK, "")));
  // a worked line is one that carries an operation, or — for answers read straight off the data — at least one number
  return clean.some((line) => /\d\s*[÷×−+]\s*\d|\|\d+\s*−\s*\d+\|/u.test(line)) || (clean.length >= 2 && clean.some((line) => /\d/u.test(line))) || (clean.length >= 1 && (args.parameters?.input as { target?: unknown } | undefined)?.target === "FLOAT_SPEED") ? clean : null;
}

function build(args: {
  checkpointId: string;
  qlId: string;
  language: Lang;
  answer: string;
  stem: string;
  flatExplanation: string;
  parameters: Record<string, unknown> | undefined;
  familyId: string | undefined;
}): string[] | null {
  const { checkpointId, qlId, language, answer, stem, flatExplanation, parameters, familyId } = args;
  try {
    if (checkpointId === "TSD-CP-007") {
      const allocation = TSD_CP007_PERMANENT_QL_ALLOCATIONS.find((entry) => entry.permanentQlId === qlId);
      if (!allocation || typeof parameters?.caseIndex !== "number") return null;
      const worked = cp007WorkedStepLines(allocation.authorityKey as never, parameters.caseIndex, language, stem, answer);
      if (!worked.steps.length || digits(worked.answer) !== digits(answer)) return null;
      return [...reasoningLines(flatExplanation, true), ...worked.steps.map((step) => localise(step, language))];
    }
    if (checkpointId === "TSD-CP-008") {
      const reviewCase = cp008ReviewCaseFor(qlId, Number(parameters?.naturalCaseNumber));
      if (!reviewCase || !familyId) return null;
      const worked = cp008WorkedCalculations(reviewCase.input, familyId, LOCALE[language]);
      const last = worked.steps.at(-1)?.text ?? "";
      if (!worked.steps.length) return null;
      let stepLines = worked.steps.map((step) => localise(step.text, language));
      if (digits(last.split("=").pop() ?? "") !== digits(answer)) {
        const converted = withKmhConversion(stepLines, answer, language);
        if (!converted) return null;
        stepLines = converted;
      }
      return [...reasoningLines(flatExplanation, false), ...stepLines];
    }
    if (checkpointId === "TSD-CP-009") {
      const input = revive(parameters?.input);
      if (!input || !familyId) return null;
      const recovery = recoveryTimeLines(input as Record<string, unknown>, answer, language);
      if (recovery) return [...reasoningLines(flatExplanation, false), ...recovery];
      const worked = cp009WorkedCalculations(input as never, LOCALE[language], familyId);
      const last = worked.steps.at(-1)?.text ?? "";
      if (!worked.steps.length || digits(last.split("=").pop() ?? "") !== digits(answer)) return null;
      const trivial = (line: string) => { const m = /:\s*(\S+)\s*=\s*(\S+)\s/u.exec(line); return !!m && m[1] === m[2]; };
      return [...reasoningLines(flatExplanation, false), ...worked.notes.map((n) => localise(n, language)), ...worked.steps.map((step) => localise(step.text, language)).filter((line) => !trivial(line))];
    }
  } catch {
    return null;
  }
  return null;
}
