import type { Lang } from "./core";
import { kinds, parseAnswer, sameAnswer } from "./parse";
import { NATIVE_MODES } from "./registry";

export type NativeInput = Readonly<{
  qlId: string;
  language: Lang;
  stem: string;
  options: readonly string[];
  correctIndex: number;
}>;

/**
 * Native steps for one Interest question, or null to keep the existing steps.
 * The steps are returned only when the mode, working from the question's own
 * stem, reaches exactly the frozen correct option.
 */
export function nativeInterestSteps(input: NativeInput): readonly string[] | null {
  const mode = NATIVE_MODES[input.qlId];
  if (!mode) return null;
  try {
    const frozen = parseAnswer(input.options[input.correctIndex] ?? "");
    if (!frozen) return null;
    const out = mode({ lang: input.language, qlId: input.qlId, stem: input.stem, k: kinds(input.stem), frozen });
    if (!out || !out.lines.length) return null;
    if (!sameAnswer(out.answer, frozen)) return null;
    if (out.lines.some((line) => /NaN|undefined|\[object|Infinity/u.test(line))) return null;
    return Object.freeze([...out.lines]);
  } catch {
    return null;
  }
}
