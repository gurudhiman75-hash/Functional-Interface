import { symbolicRecast } from "./symbolic-recast";
import { LABELS, answerValue, numbersIn, renderSteps, unitsFromStem, type Lang } from "./native-steps-core";
import { NATIVE_MODES, NATIVE_STEMS } from "./registry";
import { objectIn } from "./stem-core";
import { normalizeStem } from "./stem-norm";

export interface NativeInput {
  solveMode: string;
  patternId?: string;
  language: Lang;
  stemEn: string;
  answerEn: string;
  answerShown: string;
}

// Returns native steps, or null when the mode is not covered or the self-check
// against the frozen answer fails (caller then keeps the old text).
export function buildNativeSteps(raw: NativeInput): { steps: string[] | null; stem: string | null } | null {
  const input = { ...raw, stemEn: normalizeStem(raw.stemEn) };
  if (input.solveMode.startsWith("MEN-CP012-")) {
    const symbolic = symbolicRecast(input.stemEn, input.answerEn, input.answerShown, input.language);
    if (symbolic) return symbolic;
  }
  const key = input.solveMode === "mensuration" && input.patternId ? input.patternId : input.solveMode;
  const mode = NATIVE_MODES[key];
  if (!mode) return null;
  const nums = numbersIn(input.stemEn.replace(/\b1 cm (?=represents|for)/g, "").replace(/(?:\b(?:use|using|take|taking|with|when|if|and)\s+)?π\s*=\s*(?:22\/7|3\.14)\.?/gi, ""));
  const units = unitsFromStem(input.stemEn, input.answerEn);
  const spec = mode(nums, units, input.stemEn);
  if (!spec) return null;
  const expected = answerValue(input.answerEn);
  if (expected === null || !Number.isFinite(spec.value)) return null;
  const close = (v: number) => Math.abs(expected - v) <= 1e-6 * Math.max(1, Math.abs(expected));
  // When the working does not reproduce the frozen answer the old steps stay, but the
  // stem (which only restates the English numbers) can still be shown natively.
  const verified = close(spec.value) || (spec.alt !== undefined && close(spec.alt));
  const steps = verified ? renderSteps(spec, input.language, input.answerShown) : null;
  let stem: string | null = null;
  const stemFn = NATIVE_STEMS[key];
  if (stemFn && input.language !== "en") {
    const made = stemFn(nums, units, objectIn(input.stemEn), input.stemEn);
    if (made) stem = withPi(made[input.language], input.stemEn, input.language);
  }
  return { steps, stem };
}

export { LABELS };

const PI_NOTE = {
  hi: (v: string) => ` π = ${v} लीजिए।`,
  pa: (v: string) => ` π = ${v} ਲਓ।`,
} as const;

// The English stem tells us whether the question fixes π = 22/7.
function withPi(text: string, stemEn: string, language: "hi" | "pa"): string {
  const m = /π\s*=\s*(22\/7|3\.14)/.exec(stemEn);
  return m ? `${text}${PI_NOTE[language](m[1]!)}` : text;
}
