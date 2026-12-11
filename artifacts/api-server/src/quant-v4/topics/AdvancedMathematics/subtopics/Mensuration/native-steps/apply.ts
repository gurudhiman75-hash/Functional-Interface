import { LABELS, answerValue, numbersIn, renderSteps, unitsFromStem, type Lang } from "./native-steps-core";
import { NATIVE_MODES } from "./registry";

export interface NativeInput {
  solveMode: string;
  language: Lang;
  stemEn: string;
  answerEn: string;
  answerShown: string;
}

// Returns native steps, or null when the mode is not covered or the self-check
// against the frozen answer fails (caller then keeps the old text).
export function buildNativeSteps(input: NativeInput): string[] | null {
  const mode = NATIVE_MODES[input.solveMode];
  if (!mode) return null;
  const spec = mode(numbersIn(input.stemEn.replace(/\b1 cm (?=represents|for)/g, "").replace(/(?:Use|Take)\s+π\s*=\s*22\/7\.?/gi, "")), unitsFromStem(input.stemEn, input.answerEn), input.stemEn);
  if (!spec) return null;
  const expected = answerValue(input.answerEn);
  if (expected === null || !Number.isFinite(spec.value)) return null;
  if (Math.abs(expected - spec.value) > 1e-6 * Math.max(1, Math.abs(expected))) return null;
  return renderSteps(spec, input.language, input.answerShown);
}

export { LABELS };
