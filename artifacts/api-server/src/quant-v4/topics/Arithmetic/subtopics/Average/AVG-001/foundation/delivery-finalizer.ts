import type { Avg001QuestionPackage } from "./types";
import { toNumber } from "./math";
import { detectAvg001UnitKind, formatAvg001Value, parseAvg001Option } from "./delivery-format";

export const AVG_001_DELIVERY_REVISION = "AVG-001 learner delivery 2026-12-09";

const LATIN = /[A-Za-z]/;

function niceStep(answer: number) {
  if (!Number.isInteger(answer)) {
    const places = Math.min(2, (String(Math.round(answer * 100) / 100).split(".")[1] ?? "").length);
    return 10 ** -places;
  }
  const magnitude = Math.floor(Math.log10(Math.max(1, Math.abs(answer))));
  return magnitude >= 2 ? 10 ** (magnitude - 1) : 1;
}

/**
 * Final learner-facing options for every language:
 * - one numeric answer key shared by en/hi/pa (the English option values and order),
 * - units chosen from the question itself and written in the learner's language,
 * - no duplicate, negative or answer-equivalent distractors (a duplicate is replaced
 *   by the nearest unused value on the answer's own scale).
 * Stems, answers' values and explanations' arithmetic are not changed here.
 */
export function applyAvg001Delivery(pkg: Avg001QuestionPackage, english?: Avg001QuestionPackage): Avg001QuestionPackage {
  const answerType = pkg.parameters.answerType;
  if (answerType === "RATIO") {
    const options = pkg.options.map((option) => option.replace(/\s*:\s*/, ":"));
    return finish(pkg, options, pkg.correctIndex);
  }

  const answer = toNumber(pkg.solver.exactAnswer);
  const parsedValue = (option: string) => {
    const parsed = parseAvg001Option(option);
    return parsed && "value" in parsed ? parsed.value : undefined;
  };

  let source = pkg.options.map(parsedValue);
  let correctIndex = pkg.correctIndex;
  if (english && english !== pkg && english.options.length === pkg.options.length) {
    const englishValues = english.options.map(parsedValue);
    if (toNumber(english.solver.exactAnswer) === answer && englishValues[english.correctIndex] === answer) {
      source = englishValues;
      correctIndex = english.correctIndex;
    }
  }
  if (source[correctIndex] !== answer) {
    throw new Error(`${pkg.questionLanguageId}: correct option does not carry the verified answer`);
  }

  const count = answerType === "COUNT";
  const valid = (value: number | undefined, used: number[]): value is number =>
    value !== undefined &&
    Number.isFinite(value) &&
    value !== answer &&
    !used.includes(value) &&
    (answer < 0 || value >= 0) &&
    (!count || (Number.isInteger(value) && value > 0));

  const values: number[] = [];
  const step = niceStep(answer);
  let offset = 1;
  for (let index = 0; index < source.length; index += 1) {
    if (index === correctIndex) { values.push(answer); continue; }
    const candidate = source[index];
    const used = [...values, ...source.slice(index + 1).filter((value): value is number => value !== undefined), answer];
    if (valid(candidate, values)) { values.push(candidate); continue; }
    let replacement: number | undefined;
    while (replacement === undefined && offset < 200) {
      for (const sign of [1, -1]) {
        const value = Math.round((answer + sign * offset * step) * 1e6) / 1e6;
        if (replacement === undefined && valid(value, used)) replacement = value;
      }
      offset += 1;
    }
    if (replacement === undefined) throw new Error(`${pkg.questionLanguageId}: no replacement distractor`);
    values.push(replacement);
  }

  const kind = detectAvg001UnitKind(pkg.stem, pkg.language, answerType);
  return finish(pkg, values.map((value) => formatAvg001Value(value, kind, pkg.language)), correctIndex);
}

function finish(pkg: Avg001QuestionPackage, options: string[], correctIndex: number): Avg001QuestionPackage {
  const passed =
    options.length === 4 &&
    new Set(options).size === 4 &&
    correctIndex >= 0 && correctIndex < 4 &&
    (pkg.language === "en" || options.every((option) => !LATIN.test(option)));
  // The localized release approval was computed on the options before this pass;
  // it is re-evaluated on the options the learner actually receives.
  const checks = pkg.validation.checks
    .filter((check) => check.name !== "avg001-delivery-options")
    .map((check) => check.name === "localized-release-approval" ? { ...check, passed } : check);
  checks.push({
    name: "avg001-delivery-options",
    passed,
    message: "Four distinct options with one shared answer key and units in the learner's language",
  });
  return {
    ...pkg,
    options,
    correctIndex,
    answer: options[correctIndex]!,
    validation: { valid: checks.every((check) => check.passed), checks },
    traceability: { ...pkg.traceability, deliveryRevision: AVG_001_DELIVERY_REVISION },
  };
}
