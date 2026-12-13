// DIR-001 learner layer v2: exam-style stems (Hindi where the old one read mechanically) and
// simple, step-by-step explanations in English, Hindi and Punjabi for every QL.
// Each builder recomputes the answer from the English structuredPrompt; when that does not match
// the generator's answer, the question is returned unchanged (fail closed to the frozen text).
import type { Lang, R } from "./core";
import type { LearnerBuilder } from "./types";
import { CP001_003_BUILDERS } from "./cp001-003";
import { CP004_005_BUILDERS } from "./cp004-005";
import { CP006_007_BUILDERS } from "./cp006-007";
import { CP008_BUILDERS } from "./cp008";

export const DIR001_LEARNER_V2_AUTHORITY = "DIR-001-LEARNER-V2-20261213" as const;

const BUILDERS: Readonly<Record<string, LearnerBuilder>> = {
  ...CP001_003_BUILDERS,
  ...CP004_005_BUILDERS,
  ...CP006_007_BUILDERS,
  ...CP008_BUILDERS,
};

export function hasDir001LearnerV2(qlId: string): boolean {
  return Boolean(BUILDERS[qlId]);
}

export interface Dir001LearnerResult {
  readonly question: R;
  readonly applied: boolean;
  readonly reason?: string;
}

/**
 * english: generateDirectionQuestion(qlId, seed); localized: the same instance in `lang`
 * (english itself for "en"). Returns a shallow copy with a new stem/explanation when verified.
 */
export function applyDir001LearnerV2(english: R, localized: R, lang: Lang): Dir001LearnerResult {
  const qlId = String(english.qlId);
  const builder = BUILDERS[qlId];
  if (!builder) return { question: localized, applied: false, reason: "no-builder" };
  const options: R[] = localized.options ?? [];
  const answerLabel = String(options[Number(localized.correctIndex)]?.label ?? "").trim();
  if (!answerLabel || Number(localized.correctIndex) !== Number(english.correctIndex)) {
    return { question: localized, applied: false, reason: "answer-index-mismatch" };
  }
  let out;
  try {
    out = builder({ qlId, lang, english, localized, answerLabel });
  } catch (error) {
    return { question: localized, applied: false, reason: `builder-error: ${(error as Error).message}` };
  }
  if (!out.verified) return { question: localized, applied: false, reason: "answer-recompute-mismatch" };
  const steps = out.steps.map((step) => step.trim()).filter(Boolean);
  if (!steps.length) return { question: localized, applied: false, reason: "empty-explanation" };
  const diagram = (localized.explanation as R | undefined)?.diagram;
  return {
    applied: true,
    question: {
      ...localized,
      stem: out.stem ?? localized.stem,
      explanation: { steps, ...(diagram ? { diagram } : {}) },
      metadata: { ...(localized.metadata ?? {}), learnerLayer: DIR001_LEARNER_V2_AUTHORITY },
    },
  };
}
