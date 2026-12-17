export type NumericDisplayPolicy =
  | "EXACT_INTEGER"
  | "EXACT_RATIO"
  | "EXACT_FRACTION"
  | "TERMINATING_DECIMAL"
  | "ROUND_TO_1_DP"
  | "ROUND_TO_2_DP"
  | "ROUND_TO_3_DP"
  | "ROUND_TO_4_DP"
  | "ROUND_TO_NEAREST_INTEGER";

const places = {
  ROUND_TO_2_DP: ["two", "दो", "ਦੋ"],
  ROUND_TO_3_DP: ["three", "तीन", "ਤਿੰਨ"],
  ROUND_TO_4_DP: ["four", "चार", "ਚਾਰ"],
} as const;

export function numericDisplayPolicy(
  answer: string,
  answerType: string,
): NumericDisplayPolicy {
  if (answerType === "RATIO") return "EXACT_RATIO";
  const body = answer.replace(/^\$\$\s*|\s*\$\$$/g, "").trim();
  const digits = body.match(/^-?\d+\.(\d+)(?:\\?%)?$/)?.[1];
  if (!digits) return "EXACT_INTEGER";
  if (digits.length > 4) return "TERMINATING_DECIMAL";
  return digits.length === 4
    ? "ROUND_TO_4_DP"
    : digits.length === 3
      ? "ROUND_TO_3_DP"
      : "ROUND_TO_2_DP";
}
function instruction(answer: string, answerType: string) {
  const p = numericDisplayPolicy(answer, answerType);
  return p in places ? places[p as keyof typeof places] : undefined;
}
export function renderStemWithNumericDisplayPolicy(
  stem: string,
  answer: string,
  answerType: string,
  language: string,
) {
  const terms = instruction(answer, answerType);
  if (
    !terms ||
    /decimal places|nearest (?:rupee|integer|whole number)|round(?:ed)? to|दशमलव|ਦਸ਼ਮਲਵ/i.test(
      stem,
    )
  )
    return stem;
  const [en, hi, pa] = terms;
  if (language === "hi") return `${stem} उत्तर दशमलव के ${hi} स्थानों तक दें।`;
  if (language === "pa") return `${stem} ਉੱਤਰ ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ${pa} ਅੰਕਾਂ ਤੱਕ ਦਿਓ।`;
  return `${stem} Give your answer correct to ${en} decimal places.`;
}
export function hasMatchingNumericDisplayInstruction(
  stem: string,
  answer: string,
  answerType: string,
) {
  const terms = instruction(answer, answerType);
  if (!terms) return true;
  const [en, hi, pa] = terms;
  return new RegExp(
    `(?:${en}|${Object.values(places).indexOf(terms) + 2}) decimal places|दशमलव के ${hi} स्थानों|ਦਸ਼ਮਲਵ ਤੋਂ ਬਾਅਦ ${pa} ਅੰਕਾਂ`,
    "i",
  ).test(stem);
}
