import type { GeneratedParameters, ProbabilityDifficulty, ProbabilityTaskRegistryEntry } from "./types";

export interface ProbabilityDifficultyAssessment {
  difficulty: ProbabilityDifficulty;
  estimatedSteps: number;
  reason: string;
}

const EASY_MODES = new Set([
  "findDirectProbability",
  "findFavourableOutcomeCount",
  "findTotalOutcomeCount",
  "identifyImpossibleCertainOrPossibleEvent",
  "findProbabilityFromSimpleFrequencyTable",
  "findComplementProbability",
  "findNoneProbability",
  "findCoinPatternProbability",
  "findSingleDieEventProbability",
  "findSpinnerEventProbability",
  "findReverseDiceOrSpinnerEventCount",
  "findRankProbability",
  "findSuitProbability",
  "findColourProbability",
  "findFaceCardProbability",
  "findCardPropertyIntersection",
  "findMissingDeckCountOrEventCount",
  "findSingleDrawColourProbability",
  "findMissingObjectCountFromProbability",
  "findConditionalCardProbability",
  "findConditionalNumberProbability",
  "findMutuallyExclusiveUnion",
  "findIndependentIntersection",
  "findRandomArrangementPropertyProbability",
]);

const HARD_MODES = new Set([
  "findPositionRestrictionProbability",
  "findNumberFormationProbability",
  "findCommitteeCompositionProbability",
  "findRestrictedSelectionProbability",
  "findReverseCountFromProbability",
  "findMixedEventExpressionProbability",
  "findMissingIntersectionOrUnionProbability",
]);

export function calibrateEntryDifficulty(entry: ProbabilityTaskRegistryEntry): ProbabilityDifficulty {
  if (entry.cpId === "PRB-CP-009") {
    if (["findIntersectionProbability","findMutuallyExclusiveUnion","findIndependentIntersection"].includes(entry.solveMode)) return "Easy";
    if (entry.solveMode === "findMissingIntersectionOrUnionProbability") return "Hard";
    return "Medium";
  }
  if (entry.cpId === "PRB-CP-008") {
    if (entry.solveMode === "findRandomArrangementPropertyProbability") return "Easy";
    if (entry.solveMode === "findCommitteeCompositionProbability" || entry.solveMode === "findTogetherOrApartProbability" && entry.qlId !== "PRB-QL-712") return "Hard";
    return "Medium";
  }
  if (entry.cpId === "PRB-CP-004" || entry.cpId === "PRB-CP-005" || entry.cpId === "PRB-CP-006" || entry.cpId === "PRB-CP-007" || entry.explanationStrategyId === "FINITE_OUTCOMES") return entry.difficulty;
  if (entry.solveMode === "findMissingEventCountFromProbability") {
    return entry.qlId === "PRB-QL-006" ? "Hard" : "Medium";
  }
  if (entry.cpId === "PRB-CP-002") {
    // Upper-tail questions combine multiple counts, sometimes by complement.
    if (["PRB-QL-113", "PRB-QL-120", "PRB-QL-122"].includes(entry.qlId)) return "Hard";
    if (entry.solveMode === "findAllSuccessOrNotAll") return "Easy";
    if (entry.solveMode === "findExactlyKSuccessSmallCase") return "Medium";
  }
  // Even numbers and multiples use one regular progression. Primes require screening.
  if (entry.qlId === "PRB-QL-215" || entry.qlId === "PRB-QL-223") return "Easy";
  if (EASY_MODES.has(entry.solveMode)) return "Easy";
  if (HARD_MODES.has(entry.solveMode)) return "Hard";
  return "Medium";
}

export function assessProbabilityDifficulty(entry: ProbabilityTaskRegistryEntry, parameters: GeneratedParameters): ProbabilityDifficultyAssessment {
  let difficulty = calibrateEntryDifficulty(entry);
  let estimatedSteps = difficulty === "Easy" ? 1 : difficulty === "Medium" ? 2 : 3;
  let reason = difficulty === "Easy" ? "One direct probability step." : difficulty === "Medium" ? "Two linked counting or probability steps." : "Several restrictions or counting decisions must be combined.";

  if (entry.qlId === "PRB-QL-006") reason = "Update the ticket difference, convert it to ratio parts and undo the addition.";
  if (entry.qlId === "PRB-QL-122") reason = "Find both failure probabilities, multiply them and take the complement.";
  if (entry.solveMode === "findAtMostKSuccessSmallCase") reason = difficulty === "Hard"
    ? "Count several head totals and combine their binomial counts using the shorter tail."
    : "Count the zero-head and one-head outcomes together.";
  if (entry.solveMode === "findAllSuccessOrNotAll") reason = "Only the all-heads and all-tails sequences qualify.";
  if (entry.solveMode === "findNumberRangePropertyProbability") reason = parameters.property === "PRIME"
    ? "Identify the primes in the interval before forming the probability."
    : "Count regularly spaced multiples in an interval starting at one.";

  const draw = typeof parameters.draw === "number" ? parameters.draw : 0;
  const trials = typeof parameters.trials === "number" ? parameters.trials : typeof parameters.tosses === "number" ? parameters.tosses : 0;
  const committeeSize = typeof parameters.committeeSize === "number" ? parameters.committeeSize : 0;

  if (draw >= 3 && ["findSimultaneousSameTypeProbability", "findSimultaneousDifferentTypeProbability", "findExactCompositionProbability", "findNoObjectOfTypeProbability", "findAtLeastOneObjectOfType"].includes(entry.solveMode)) {
    difficulty = "Hard";
    estimatedSteps = 3;
    reason = "A three-object selection needs more than one favourable composition or a complement.";
  } else if (entry.cpId !== "PRB-CP-002" && trials >= 5 && ["findAtMostKSuccessSmallCase", "findExactlyKSuccessSmallCase"].includes(entry.solveMode)) {
    difficulty = "Hard";
    estimatedSteps = 3;
    reason = "Several binomial cases must be added.";
  } else if (committeeSize >= 4 && entry.cpId === "PRB-CP-008" && entry.solveMode === "findCommitteeCompositionProbability") {
    difficulty = "Hard";
    estimatedSteps = 3;
    reason = "The committee restriction requires multiple combination counts.";
  }

  return { difficulty, estimatedSteps, reason };
}
