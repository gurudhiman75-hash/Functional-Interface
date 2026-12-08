import { cp007WorkedStepLines } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp007/content-review-candidate-v2";
import { TSD_CP007_PERMANENT_QL_ALLOCATIONS } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp007/ql-allocation";
import { cp008WorkedCalculations } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp008/content-review-candidate-v2";
import { cp008ReviewCaseFor } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp008/question-studio-review-adapter";
import { cp009WorkedCalculations } from "../quant-v4/topics/Arithmetic/subtopics/TimeSpeedDistance/TSD-002/cp009/content-review-candidate-v2";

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
  return clean.some((line) => /\d\s*[÷×−+]\s*\d|\|\d+\s*−\s*\d+\|/u.test(line)) ? clean : null;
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
      if (!worked.steps.length || digits(last.split("=").pop() ?? "") !== digits(answer)) return null;
      return [...reasoningLines(flatExplanation, false), ...worked.steps.map((step) => localise(step.text, language))];
    }
    if (checkpointId === "TSD-CP-009") {
      const input = revive(parameters?.input);
      if (!input || !familyId) return null;
      const worked = cp009WorkedCalculations(input as never, LOCALE[language], familyId);
      const last = worked.steps.at(-1)?.text ?? "";
      if (!worked.steps.length || digits(last.split("=").pop() ?? "") !== digits(answer)) return null;
      return [...reasoningLines(flatExplanation, false), ...worked.notes.map((n) => localise(n, language)), ...worked.steps.map((step) => localise(step.text, language))];
    }
  } catch {
    return null;
  }
  return null;
}
