// Shared helpers for the exam-standard VEN-001 generators (exam-v2).
import type { QuestionStudioGenerationRequest, QuestionStudioLanguage } from "../../../../../question-studio/engine-types.ts";
import { QUESTION_STUDIO_STANDARD_REVIEW_ONLY_LIFECYCLE_V1 as lifecycle } from "../../../../../question-studio/standard-lifecycle.ts";

export type L = QuestionStudioLanguage;
export type Text = Record<L, string>;
export type Difficulty = "Easy" | "Medium" | "Hard";
export const tx = (en: string, hi: string, pa: string): Text => ({ en, hi, pa });
export const LOCALE: Record<L, string> = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" } as Record<L, string>;

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic random stream from a string seed. */
export function rng(seed: string) {
  let a = hash(seed) || 1;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1));
  const pick = <T,>(xs: readonly T[]): T => xs[Math.floor(next() * xs.length)]!;
  const shuffle = <T,>(xs: readonly T[]): T[] => {
    const out = [...xs];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [out[i], out[j]] = [out[j]!, out[i]!];
    }
    return out;
  };
  return { next, int, pick, shuffle };
}

export const MINUS = "−";
export const t = (l: L, en: string, hi: string, pa: string) => (l === "hi" ? hi : l === "pa" ? pa : en);

/** "a, b and c" in each language. */
export function joinList(items: readonly string[], l: L): string {
  const and = t(l, "and", "और", "ਅਤੇ");
  if (items.length <= 1) return items.join("");
  if (items.length === 2) return `${items[0]} ${and} ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
}

/** Sentence end: danda for Hindi and Punjabi. */
export const stop = (l: L) => (l === "en" ? "." : "।");

export function capitalise(s: string): string {
  return s ? s[0]!.toUpperCase() + s.slice(1) : s;
}

export function requestSelectors(r: QuestionStudioGenerationRequest): string[] {
  return [r.patternId, r.canonicalProblemId, r.questionLanguageId]
    .filter((x): x is string => typeof x === "string" && x.trim().length > 0)
    .map((x) => x.trim().toUpperCase());
}

export function requestedDifficulty(r: QuestionStudioGenerationRequest): Difficulty | undefined {
  const d = r.difficulty;
  return d === "Easy" || d === "Medium" || d === "Hard" ? d : undefined;
}

export function reviewCount(r: QuestionStudioGenerationRequest, max = 50): number {
  const count = r.count ?? 5;
  if (!Number.isInteger(count) || count < 1 || count > max) throw new Error(`VEN-001 review count must be between 1 and ${max}`);
  return count;
}

export const REVIEW_FLAGS = {
  runtimeMode: "review-only",
  reviewStatus: "USER_SIGNED_OFF_TRILINGUAL_REVIEW",
  reviewOnly: true,
  readOnly: true,
  productionReleased: false,
  questionBankWritable: false,
  testEligible: false,
  mockTestEligible: false,
  publiclyPublishable: false,
  automaticStudentPublication: false,
  productionReleaseAuthorized: false,
} as const;

export { lifecycle };

export function letter(i: number) {
  return String.fromCharCode(65 + i);
}

/** Places the correct option among distractors at a seeded position. */
export function arrangeOptions(correct: string, distractors: readonly string[], seed: string) {
  const options = rng(seed + ":options").shuffle([correct, ...distractors.slice(0, 3)]);
  const correctIndex = options.indexOf(correct);
  return { options, correctIndex };
}
