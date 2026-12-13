/** CLK-001 exam-v2: the shape of one question form and of the question it builds. */

import type { Diff, Rng, Tri, Val } from "./clk2-core";
import { tri } from "./clk2-core";

export type ClkQl =
  | "CLK-QL-001" | "CLK-QL-002" | "CLK-QL-003" | "CLK-QL-004" | "CLK-QL-005" | "CLK-QL-006"
  | "CLK-QL-007" | "CLK-QL-008" | "CLK-QL-009" | "CLK-QL-010" | "CLK-QL-011" | "CLK-QL-012"
  | "CLK-QL-013" | "CLK-QL-014" | "CLK-QL-015" | "CLK-QL-016" | "CLK-QL-017" | "CLK-QL-018"
  | "CLK-QL-019" | "CLK-QL-020" | "CLK-QL-021" | "CLK-QL-022" | "CLK-QL-023";

export interface ClkMedia {
  /** Clock drawn for the question: whole hour and whole minute on the dial. */
  hour: number;
  minute: number;
}

export interface Built {
  /** Values the question was built from, kept for review and the re-solve test. */
  params: Record<string, number | string | boolean | undefined>;
  stem: Tri;
  answer: Val;
  /** Wrong options, best first. Duplicates and values equal to the answer are dropped later. */
  wrongs: Val[];
  /** Explanation lines, in order. The answer line is added after them. */
  steps: Tri[];
  /** Options that must always be shown in this order (fixed wording forms such as fast/slow). */
  fixedOptions?: Val[];
  media?: ClkMedia;
}

export interface Form {
  id: string;
  ql: ClkQl;
  diff: Diff;
  title: string;
  /** Returns null when the drawn numbers do not give a clean exam question; the caller draws again. */
  build(r: Rng): Built | null;
}

export const L = tri;

/** Common words. */
export const W = {
  hourHand: tri("hour hand", "घंटे की सुई", "ਘੰਟੇ ਵਾਲੀ ਸੂਈ"),
  minuteHand: tri("minute hand", "मिनट की सुई", "ਮਿੰਟ ਵਾਲੀ ਸੂਈ"),
  answer: tri("Answer", "उत्तर", "ਉੱਤਰ"),
};

/** Formats a Tri template with values; "{0}" is replaced by the matching value in each language. */
export function fill(t: Tri, ...values: (Tri | string | number)[]): Tri {
  const out = { ...t };
  for (const lang of ["en", "hi", "pa"] as const) {
    let s = t[lang];
    values.forEach((v, i) => {
      const text = typeof v === "object" ? v[lang] : String(v);
      s = s.split(`{${i}}`).join(text);
    });
    out[lang] = s;
  }
  return out;
}
