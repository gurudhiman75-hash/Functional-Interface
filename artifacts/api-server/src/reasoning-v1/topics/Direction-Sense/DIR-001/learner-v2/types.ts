import type { Lang, R } from "./core";

export interface LearnerInput {
  readonly qlId: string;
  readonly lang: Lang;
  /** English question from generateDirectionQuestion (source of truth for structure and answer). */
  readonly english: R;
  /** The generator's question in `lang` (the English question itself for "en"). */
  readonly localized: R;
  /** Localized answer text (options[correctIndex].label in the target language). */
  readonly answerLabel: string;
}

export interface LearnerOutput {
  /** Replacement stem, or undefined to keep the generator's stem. */
  readonly stem?: string;
  readonly steps: readonly string[];
  /** True only when the independently recomputed answer equals the generator's answer. */
  readonly verified: boolean;
}

export type LearnerBuilder = (input: LearnerInput) => LearnerOutput;
