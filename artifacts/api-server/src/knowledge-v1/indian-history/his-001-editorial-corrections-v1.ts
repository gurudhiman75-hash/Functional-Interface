import type { HisLocaleV1 } from "./localization-v1/his-localization-types-v1";
import correctionsJson from "./his-001-editorial-corrections-v1.json";

/**
 * HIS-001 editorial corrections (24 Dec 2026).
 *
 * Fixes facts, option sets and explanations, and holds the text of the questions that replaced
 * vague or repeated ones (see his-001-added-topics-v1.ts). A missing field keeps the frozen
 * text. IDs, the correct index and difficulty never change.
 */
export type HisEditorialCorrectionV1 = Readonly<{
  options?: readonly string[];
  stem?: string;
  explanation?: string;
}>;

export const HIS_001_EDITORIAL_CORRECTIONS_V1 = correctionsJson as Readonly<
  Record<string, Readonly<Record<HisLocaleV1, HisEditorialCorrectionV1>>>
>;
