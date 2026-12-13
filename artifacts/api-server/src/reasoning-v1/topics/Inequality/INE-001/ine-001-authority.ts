export const INE_001_PACKAGE_ID = "INE-001" as const;
export const INE_001_RUNTIME_MODE = "review-only" as const;
export const INE_001_FREEZE_VERSION = "INE_001_CONTENT_FREEZE_2026_12_13_V2" as const;

export type IneQlId =
  | "INE-QL-001"
  | "INE-QL-002"
  | "INE-QL-003"
  | "INE-QL-004"
  | "INE-QL-005"
  | "INE-QL-006"
  | "INE-QL-007"
  | "INE-QL-008"
  | "INE-QL-009"
  | "INE-QL-010";

export type IneCheckpointId =
  | "INE-CP-001"
  | "INE-CP-002"
  | "INE-CP-003"
  | "INE-CP-004"
  | "INE-CP-005";

export const INE_001_QL_AUTHORITIES = Object.freeze([
  Object.freeze({
    qlId: "INE-QL-001" as const,
    checkpointId: "INE-CP-001" as const,
    title: "Direct mathematical inequality",
    solveContract: "Resolve the exact relation between two named symbols from one connected or intentionally disconnected inequality graph.",
    answerSemantic: "RELATION_CLASS",
    supportedDifficulties: ["Easy", "Medium"] as const,
    sourceEvidenceRefs: [
      "repo:lib/motifs/inequality.ts::direct_inequality_reading",
      "repo:lib/motifs/inequality.ts::single_chain_deduction",
      "external:Testbook-SBI-guide-direct-mathematical-inequalities",
    ] as const,
  }),
  Object.freeze({
    qlId: "INE-QL-002" as const,
    checkpointId: "INE-CP-002" as const,
    title: "Conclusion-set inequality",
    solveContract: "Evaluate two supplied conclusions independently against one inequality chain and classify Only I, Only II, Either, Neither or Both.",
    answerSemantic: "CONCLUSION_SET",
    supportedDifficulties: ["Easy", "Medium", "Hard"] as const,
    sourceEvidenceRefs: [
      "repo:lib/motifs/inequality.ts::compound_inequality_linking",
      "repo:lib/motifs/inequality.ts::indirect_conclusion_validation",
      "external:IBPS-SO-inequality-reasoning-analysis",
    ] as const,
  }),
  Object.freeze({
    qlId: "INE-QL-003" as const,
    checkpointId: "INE-CP-003" as const,
    title: "Either-or inequality",
    solveContract: "Judge two conclusions on the same pair of letters: either–or when neither is definite and together they cover every case; otherwise judge each alone.",
    answerSemantic: "EITHER_OR_CLASS",
    supportedDifficulties: ["Medium", "Hard"] as const,
    sourceEvidenceRefs: [
      "repo:lib/motifs/inequality.ts::ded-ineq-either",
      "repo:lib/reasoning/inequality.ts::ded-ineq-either",
    ] as const,
  }),
  Object.freeze({
    qlId: "INE-QL-004" as const,
    checkpointId: "INE-CP-004" as const,
    title: "Coded inequality",
    solveContract: "Decode verbally defined relation symbols first, then solve the decoded statements and evaluate the coded conclusions.",
    answerSemantic: "CODED_CONCLUSION_SET",
    supportedDifficulties: ["Medium", "Hard"] as const,
    sourceEvidenceRefs: [
      "repo:lib/motifs/inequality.ts::ded-ineq-coded",
      "repo:lib/reasoning/inequality.ts::ded-ineq-coded",
      "external:IBPS-SO-coded-inequality-analysis",
    ] as const,
  }),
  Object.freeze({
    qlId: "INE-QL-005" as const,
    checkpointId: "INE-CP-001" as const,
    title: "Definitely true or definitely false expression",
    solveContract: "Given one or two true expressions, find the option that is definitely true (or definitely false), with None of these when no option qualifies.",
    answerSemantic: "EXPRESSION_CHOICE",
    supportedDifficulties: ["Easy", "Medium"] as const,
    sourceEvidenceRefs: [
      "external:SBI-PO-prelims-direct-inequality-definitely-true",
      "external:IBPS-Clerk-prelims-definitely-false-expression",
    ] as const,
  }),
  Object.freeze({
    qlId: "INE-QL-006" as const,
    checkpointId: "INE-CP-002" as const,
    title: "Combined statements with conclusions",
    solveContract: "Join two or three statements through their shared letters and evaluate two conclusions, including either–or pairs.",
    answerSemantic: "CONCLUSION_SET",
    supportedDifficulties: ["Medium", "Hard"] as const,
    sourceEvidenceRefs: [
      "external:IBPS-PO-prelims-combined-statement-inequality",
      "repo:lib/motifs/inequality.ts::compound_inequality_linking",
    ] as const,
  }),
  Object.freeze({
    qlId: "INE-QL-007" as const,
    checkpointId: "INE-CP-005" as const,
    title: "Expression that makes a relation definitely true",
    solveContract: "Find the expression in which the given relation (or two relations) is definitely true, with None of these when no option works.",
    answerSemantic: "EXPRESSION_CHOICE",
    supportedDifficulties: ["Medium", "Hard"] as const,
    sourceEvidenceRefs: [
      "external:SBI-Clerk-prelims-which-expression-makes-true",
      "external:RRB-PO-prelims-expression-based-inequality",
    ] as const,
  }),
  Object.freeze({
    qlId: "INE-QL-008" as const,
    checkpointId: "INE-CP-005" as const,
    title: "Symbols for the blanks",
    solveContract: "Choose the set of symbols that fills the blanks in order so that the given relation(s) are definitely true.",
    answerSemantic: "SYMBOL_SET",
    supportedDifficulties: ["Medium", "Hard"] as const,
    sourceEvidenceRefs: [
      "external:IBPS-RRB-prelims-fill-the-blanks-inequality",
    ] as const,
  }),
  Object.freeze({
    qlId: "INE-QL-009" as const,
    checkpointId: "INE-CP-005" as const,
    title: "Symbol in place of the question mark",
    solveContract: "Choose the one symbol in place of the question mark that makes both given relations definitely true.",
    answerSemantic: "SYMBOL_CHOICE",
    supportedDifficulties: ["Medium", "Hard"] as const,
    sourceEvidenceRefs: [
      "external:SBI-PO-prelims-question-mark-inequality",
    ] as const,
  }),
  Object.freeze({
    qlId: "INE-QL-010" as const,
    checkpointId: "INE-CP-002" as const,
    title: "Three conclusions",
    solveContract: "Evaluate three conclusions on combined statements, including an either–or pair, and choose the matching option.",
    answerSemantic: "THREE_CONCLUSION_SET",
    supportedDifficulties: ["Hard"] as const,
    sourceEvidenceRefs: [
      "external:IBPS-PO-mains-three-conclusion-inequality",
    ] as const,
  }),
] as const);

export const INE_001_PERMANENT_QL_IDS = Object.freeze(
  INE_001_QL_AUTHORITIES.map((entry) => entry.qlId),
);

export const INE_001_CHECKPOINT_IDS = Object.freeze(
  [...new Set(INE_001_QL_AUTHORITIES.map((entry) => entry.checkpointId))],
);

export const INE_001_CONTENT_CLOSURE = Object.freeze({
  authorityId: "INE_001_EXAM_STANDARD_REWRITE_20261213_V2" as const,
  status: "EXAM_STANDARD__10_QLS__5_CPS__EN_HI_PA__REVIEW_ONLY" as const,
  packageId: INE_001_PACKAGE_ID,
  permanentQlRange: "INE-QL-001..010" as const,
  permanentQlCount: 10 as const,
  nextAvailablePermanentQl: "INE-QL-011" as const,
  sourcePosture: "BANKING_CORE__SSC_AND_PUNJAB_SECONDARY__NO_FALSE_FREQUENCY_CLAIM" as const,
  sourceSaturationClaim: "CORE_FAMILY_CLOSURE_WITH_FUTURE_SOURCE_REOPEN_ALLOWED" as const,
  reviewGate: "MANUAL_EDITORIAL_OR_PRODUCT_APPROVAL_SEPARATE" as const,
  questionBankWritable: false as const,
  testEligible: false as const,
  mockTestEligible: false as const,
  publiclyPublishable: false as const,
  automaticStudentPublication: false as const,
});

export function ine001AuthorityForQl(qlId: IneQlId) {
  const found = INE_001_QL_AUTHORITIES.find((entry) => entry.qlId === qlId);
  if (!found) throw new Error("Unknown INE-001 QL: " + qlId);
  return found;
}

export function isIne001QlId(value: string): value is IneQlId {
  return (INE_001_PERMANENT_QL_IDS as readonly string[]).includes(value);
}
