import { LABELS, answerValue, numbersIn, renderSteps, unitsFromStem, type Lang } from "./native-steps-core";
import { NATIVE_MODES, NATIVE_STEMS } from "./registry";
import { objectIn } from "./stem-core";
import { normalizeStem } from "./stem-norm";

export interface NativeInput {
  solveMode: string;
  language: Lang;
  stemEn: string;
  answerEn: string;
  answerShown: string;
}

// Returns native steps, or null when the mode is not covered or the self-check
// against the frozen answer fails (caller then keeps the old text).
export function buildNativeSteps(raw: NativeInput): { steps: string[]; stem: string | null } | null {
  const input = { ...raw, stemEn: normalizeStem(raw.stemEn) };
  const mode = NATIVE_MODES[input.solveMode];
  if (!mode) return null;
  const nums = numbersIn(input.stemEn.replace(/\b1 cm (?=represents|for)/g, "").replace(/(?:\b(?:use|using|take|taking|with|when|if|and)\s+)?π\s*=\s*(?:22\/7|3\.14)\.?/gi, ""));
  const units = unitsFromStem(input.stemEn, input.answerEn);
  const spec = mode(nums, units, input.stemEn);
  if (!spec) return null;
  const expected = answerValue(input.answerEn);
  if (expected === null || !Number.isFinite(spec.value)) return null;
  if (Math.abs(expected - spec.value) > 1e-6 * Math.max(1, Math.abs(expected))) return null;
  const steps = renderSteps(spec, input.language, input.answerShown);
  let stem: string | null = null;
  const stemFn = NATIVE_STEMS[input.solveMode];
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
