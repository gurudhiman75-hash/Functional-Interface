/**
 * Verbal reasoning exam-v2: shared types for the authored, exam-grade banks of
 * Statement & Inference (SIF-001), Statement & Arguments (ARG-001) and
 * Cause & Effect (CAE-001).
 *
 * Every bank entry is written by hand in English, Hindi and Punjabi. The
 * answer of a rendered question is never written by hand: it is derived from
 * the per-candidate flags below (follows / strong / fits / relation), and the
 * explanation's last line is built from that derived answer.
 */

export type VxLang = "en" | "hi" | "pa";
export type VxText = Readonly<Record<VxLang, string>>;
export type VxDifficulty = "EASY" | "MEDIUM" | "HARD";

/* ------------------------------------------------------------------ */
/* Statement & Inference                                              */
/* ------------------------------------------------------------------ */

export type SifV2CpId =
  | "SIF-CP001" | "SIF-CP002" | "SIF-CP003" | "SIF-CP004" | "SIF-CP005" | "SIF-CP006"
  | "SIF-CP007" | "SIF-CP008" | "SIF-CP009" | "SIF-CP010" | "SIF-CP011" | "SIF-CP012"
  | "SIF-CP013" | "SIF-CP014" | "SIF-CP015" | "SIF-CP016" | "SIF-CP017";

export interface SifV2Inference {
  /** The inference as printed (one sentence). */
  readonly text: VxText;
  /** True only if the inference definitely follows from the statement alone. */
  readonly follows: boolean;
  /** One or two plain sentences: why it follows / does not follow, pointing at the words of the statement. */
  readonly why: VxText;
}

export interface SifV2Item {
  readonly id: string;
  readonly cp: SifV2CpId;
  readonly difficulty: VxDifficulty;
  readonly statement: VxText;
  /** Exactly four inferences; at least one follows and at least one does not. */
  readonly inferences: readonly SifV2Inference[];
  /**
   * Optional (CP002 only): indices of two inferences that are complementary —
   * the statement guarantees exactly one of them is true but not which one.
   * Both carry follows: false on their own.
   */
  readonly eitherPair?: readonly [number, number];
}

export type SifV2Grade =
  | "DEFINITELY_TRUE"
  | "PROBABLY_TRUE"
  | "DATA_INADEQUATE"
  | "PROBABLY_FALSE"
  | "DEFINITELY_FALSE";

export interface SifV2PassageClaim {
  readonly text: VxText;
  readonly grade: SifV2Grade;
  readonly why: VxText;
}

/** Banking (IBPS/SBI PO) passage inference: each claim is graded on the five-point scale. */
export interface SifV2Passage {
  readonly id: string;
  readonly cp: SifV2CpId;
  readonly difficulty: VxDifficulty;
  readonly passage: VxText;
  /** Exactly five claims, one for each grade. */
  readonly claims: readonly SifV2PassageClaim[];
}

/* ------------------------------------------------------------------ */
/* Statement & Arguments                                              */
/* ------------------------------------------------------------------ */

export type ArgV2QlId = "ARG-QL-001" | "ARG-QL-002" | "ARG-QL-003" | "ARG-QL-004" | "ARG-QL-005" | "ARG-QL-006";

export interface ArgV2Argument {
  readonly side: "YES" | "NO";
  /** The reason only, without the leading "Yes,"/"No," (the renderer adds it). */
  readonly text: VxText;
  readonly strong: boolean;
  /** Why the argument is strong or weak, in one or two plain sentences. */
  readonly why: VxText;
}

export interface ArgV2Issue {
  readonly id: string;
  readonly ql: ArgV2QlId;
  readonly difficulty: VxDifficulty;
  /** The proposal as a "Should ...?" question. */
  readonly issue: VxText;
  /** Exactly four arguments: two YES and two NO, at least one strong and one weak. */
  readonly args: readonly ArgV2Argument[];
}

/* ------------------------------------------------------------------ */
/* Cause & Effect                                                     */
/* ------------------------------------------------------------------ */

export type CaeV2CpId =
  | "CAE-CP-001" | "CAE-CP-002" | "CAE-CP-003" | "CAE-CP-004" | "CAE-CP-005"
  | "CAE-CP-006" | "CAE-CP-007" | "CAE-CP-008" | "CAE-CP-009";

/** Relation with the statements in the authored order (first = I, second = II). */
export type CaeV2Relation =
  | "I_CAUSE_II"
  | "II_CAUSE_I"
  | "INDEPENDENT_CAUSES"
  | "INDEPENDENT_EFFECTS"
  | "COMMON_CAUSE";

export interface CaeV2Pair {
  readonly id: string;
  readonly cp: CaeV2CpId;
  readonly difficulty: VxDifficulty;
  readonly first: VxText;
  readonly second: VxText;
  readonly relation: CaeV2Relation;
  /** Explains the link by naming the events in words (never "Statement I"). */
  readonly why: VxText;
}

export interface CaeV2Candidate {
  readonly text: VxText;
  readonly fits: boolean;
  readonly why: VxText;
}

/** "Which of the following can be a possible cause / effect of the event?" */
export interface CaeV2EventCandidates {
  readonly id: string;
  readonly cp: CaeV2CpId;
  readonly difficulty: VxDifficulty;
  readonly mode: "CAUSE" | "EFFECT";
  readonly event: VxText;
  /** Exactly four candidates; at least one fits and at least one does not. */
  readonly candidates: readonly CaeV2Candidate[];
}

/** Observation + extra facts; exactly one option explains all of it best. */
export interface CaeV2BestExplanation {
  readonly id: string;
  readonly cp: CaeV2CpId;
  readonly difficulty: VxDifficulty;
  readonly observation: VxText;
  readonly facts: VxText;
  readonly options: readonly { readonly text: VxText; readonly best: boolean; readonly why: VxText }[];
}

/** A causal chain in order (cause first). */
export interface CaeV2Chain {
  readonly id: string;
  readonly cp: CaeV2CpId;
  readonly difficulty: VxDifficulty;
  /** Four or five events, each the direct cause of the next. */
  readonly steps: readonly VxText[];
  /** Two believable events from the same setting that are NOT on this chain. */
  readonly offPath: readonly VxText[];
}

/** Two effects of one hidden cause. */
export interface CaeV2CommonCause {
  readonly id: string;
  readonly cp: CaeV2CpId;
  readonly difficulty: VxDifficulty;
  readonly effects: readonly [VxText, VxText];
  readonly cause: VxText;
  /** Three wrong causes, each explaining at most one of the effects. */
  readonly wrongCauses: readonly VxText[];
  readonly why: VxText;
}

/* ------------------------------------------------------------------ */
/* Statement & Conclusion                                             */
/* ------------------------------------------------------------------ */

export type StcV2QlId =
  | "STC-QL-001" | "STC-QL-002" | "STC-QL-003" | "STC-QL-004" | "STC-QL-005"
  | "STC-QL-006" | "STC-QL-007" | "STC-QL-008" | "STC-QL-009";

export interface StcV2Conclusion {
  /** The conclusion as printed (one sentence). */
  readonly text: VxText;
  /** True only if the conclusion definitely follows from the statement, taken as true. */
  readonly follows: boolean;
  /** One or two plain sentences: why it follows / does not follow, pointing at the words of the statement. */
  readonly why: VxText;
}

export interface StcV2Item {
  readonly id: string;
  readonly ql: StcV2QlId;
  readonly difficulty: VxDifficulty;
  readonly statement: VxText;
  /** Exactly four conclusions; at least one follows and at least one does not. */
  readonly conclusions: readonly StcV2Conclusion[];
  /**
   * Optional (STC-QL-008 only): indices of two conclusions that are
   * complementary — the statement guarantees exactly one of them is true but
   * not which one. Both carry follows: false on their own.
   */
  readonly eitherPair?: readonly [number, number];
}

/** Banking passage: "Which of the following can be concluded from the passage?" */
export interface StcV2Passage {
  readonly id: string;
  readonly ql: StcV2QlId;
  readonly difficulty: VxDifficulty;
  readonly passage: VxText;
  /** Exactly five choices; exactly one follows. */
  readonly choices: readonly StcV2Conclusion[];
}

/* ------------------------------------------------------------------ */
/* Statement & Assumption                                             */
/* ------------------------------------------------------------------ */

export type StaV2QlId =
  | "STA-QL-001" | "STA-QL-002" | "STA-QL-003" | "STA-QL-004"
  | "STA-QL-005" | "STA-QL-006" | "STA-QL-007" | "STA-QL-008" | "STA-QL-009";

export interface StaV2Assumption {
  /** The assumption as printed (one sentence). */
  readonly text: VxText;
  /** True only if the person or body making the statement must take it for granted. */
  readonly implicit: boolean;
  /** One or two plain sentences: why it is / is not implicit, pointing at the words of the statement. */
  readonly why: VxText;
}

export interface StaV2Item {
  readonly id: string;
  readonly ql: StaV2QlId;
  readonly difficulty: VxDifficulty;
  readonly statement: VxText;
  /** Exactly four assumptions; at least one implicit and at least two not. */
  readonly assumptions: readonly StaV2Assumption[];
}

/** Banking passage: "Which of the following is assumed in the passage?" */
export interface StaV2Passage {
  readonly id: string;
  readonly ql: StaV2QlId;
  readonly difficulty: VxDifficulty;
  readonly passage: VxText;
  /** Exactly five choices; exactly one is implicit. */
  readonly choices: readonly StaV2Assumption[];
}
