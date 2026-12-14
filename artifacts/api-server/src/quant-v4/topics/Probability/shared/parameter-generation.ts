import { conditionalParameters } from "./conditional-steps";
import { drawParameters } from "./successive-steps";
import { selectionParameters } from "./selection-steps";
import { cardParameters } from "./card-deck";
import { finiteParameters } from "./finite-experiments";
import { reverseParameters } from "./classical-reverse";
import type { GeneratedParameters, ProbabilityTaskRegistryEntry } from "./types";
import { hashSeed, pickRandom, randomInt, seededRandom } from "./random";

function difficultyRange(entry: ProbabilityTaskRegistryEntry, easy: [number, number], medium: [number, number], hard: [number, number]): [number, number] {
  return entry.difficulty === "Easy" ? easy : entry.difficulty === "Medium" ? medium : hard;
}
function reducedFraction(random: () => number, denominatorMin = 5, denominatorMax = 12): { numerator: number; denominator: number } {
  const denominator = randomInt(random, denominatorMin, denominatorMax);
  const numerator = randomInt(random, 1, denominator - 1);
  return { numerator, denominator };
}

const CP009_EVENT_STATE_LANES: Readonly<Record<string, Readonly<{ total: number; aCount: number; bCount: number; overlap: number }>>> = Object.freeze({
  "PRB-QL-801": { total: 60, aCount: 24, bCount: 20, overlap: 8 },
  "PRB-QL-809": { total: 70, aCount: 30, bCount: 26, overlap: 10 },
  "PRB-QL-817": { total: 80, aCount: 34, bCount: 28, overlap: 12 },

  "PRB-QL-802": { total: 64, aCount: 26, bCount: 22, overlap: 9 },
  "PRB-QL-810": { total: 72, aCount: 31, bCount: 27, overlap: 11 },
  "PRB-QL-818": { total: 84, aCount: 36, bCount: 30, overlap: 13 },

  "PRB-QL-803": { total: 66, aCount: 28, bCount: 24, overlap: 7 },
  "PRB-QL-811": { total: 75, aCount: 33, bCount: 29, overlap: 9 },
  "PRB-QL-819": { total: 90, aCount: 38, bCount: 32, overlap: 14 },

  "PRB-QL-804": { total: 68, aCount: 25, bCount: 23, overlap: 6 },
  "PRB-QL-812": { total: 78, aCount: 32, bCount: 27, overlap: 8 },
  "PRB-QL-820": { total: 88, aCount: 37, bCount: 31, overlap: 12 },

  "PRB-QL-807": { total: 62, aCount: 23, bCount: 21, overlap: 5 },
  "PRB-QL-815": { total: 74, aCount: 29, bCount: 25, overlap: 7 },
  "PRB-QL-823": { total: 86, aCount: 35, bCount: 29, overlap: 11 },

  "PRB-QL-808": { total: 65, aCount: 27, bCount: 22, overlap: 6 },
  "PRB-QL-816": { total: 76, aCount: 31, bCount: 28, overlap: 9 },
  "PRB-QL-824": { total: 92, aCount: 39, bCount: 33, overlap: 13 },
});

const CP009_MUTUALLY_EXCLUSIVE_LANES: Readonly<Record<string, Readonly<{ aNumerator: number; bNumerator: number; denominator: number }>>> = Object.freeze({
  "PRB-QL-805": { aNumerator: 1, bNumerator: 2, denominator: 10 },
  "PRB-QL-813": { aNumerator: 1, bNumerator: 3, denominator: 10 },
  "PRB-QL-821": { aNumerator: 2, bNumerator: 3, denominator: 10 },
});

const CP009_INDEPENDENT_LANES: Readonly<Record<string, Readonly<{ aNumerator: number; aDenominator: number; bNumerator: number; bDenominator: number }>>> = Object.freeze({
  "PRB-QL-806": { aNumerator: 1, aDenominator: 2, bNumerator: 1, bDenominator: 3 },
  "PRB-QL-814": { aNumerator: 2, aDenominator: 3, bNumerator: 1, bDenominator: 4 },
  "PRB-QL-822": { aNumerator: 3, aDenominator: 5, bNumerator: 2, bDenominator: 7 },
});

const CP008_COMMITTEE_STATE_LANES: Readonly<Record<string, Readonly<{ men: number; women: number; committeeSize: number; requiredWomen: number }>>> = Object.freeze({
  "PRB-QL-701": { men: 5, women: 8, committeeSize: 3, requiredWomen: 1 },
  "PRB-QL-709": { men: 6, women: 7, committeeSize: 3, requiredWomen: 1 },
  "PRB-QL-717": { men: 7, women: 6, committeeSize: 3, requiredWomen: 1 },
  "PRB-QL-725": { men: 8, women: 5, committeeSize: 3, requiredWomen: 1 },

  "PRB-QL-702": { men: 5, women: 7, committeeSize: 4, requiredWomen: 1 },
  "PRB-QL-710": { men: 6, women: 8, committeeSize: 4, requiredWomen: 2 },
  "PRB-QL-718": { men: 7, women: 9, committeeSize: 4, requiredWomen: 3 },
  "PRB-QL-726": { men: 8, women: 6, committeeSize: 4, requiredWomen: 2 },

  "PRB-QL-707": { men: 5, women: 6, committeeSize: 4, requiredWomen: 1 },
  "PRB-QL-715": { men: 7, women: 5, committeeSize: 4, requiredWomen: 1 },
  "PRB-QL-723": { men: 9, women: 7, committeeSize: 4, requiredWomen: 1 },

  "PRB-QL-708": { men: 6, women: 5, committeeSize: 4, requiredWomen: 1 },
  "PRB-QL-716": { men: 8, women: 7, committeeSize: 4, requiredWomen: 1 },
  "PRB-QL-724": { men: 10, women: 6, committeeSize: 4, requiredWomen: 1 },
});

const CP008_ARRANGEMENT_STATE_LANES: Readonly<Record<string, number>> = Object.freeze({
  "PRB-QL-703": 5,
  "PRB-QL-711": 6,
  "PRB-QL-719": 7,
});

const CP008_TOGETHER_STATE_LANES: Readonly<Record<string, Readonly<{ people: number; relation: "TOGETHER" | "APART" }>>> = Object.freeze({
  "PRB-QL-704": { people: 5, relation: "APART" },
  "PRB-QL-712": { people: 6, relation: "TOGETHER" },
  "PRB-QL-720": { people: 7, relation: "APART" },
});

const CP008_POSITION_STATE_LANES: Readonly<Record<string, Readonly<{ men: number; women: number; positions: number }>>> = Object.freeze({
  "PRB-QL-705": { men: 5, women: 4, positions: 4 },
  "PRB-QL-713": { men: 7, women: 5, positions: 4 },
  "PRB-QL-721": { men: 9, women: 6, positions: 4 },
});

const CP008_NUMBER_FORMATION_LANES: Readonly<Record<string, Readonly<{ minDigit: number; maxDigit: number; length: number }>>> = Object.freeze({
  "PRB-QL-706": { minDigit: 1, maxDigit: 6, length: 4 },
  "PRB-QL-714": { minDigit: 2, maxDigit: 8, length: 4 },
  "PRB-QL-722": { minDigit: 3, maxDigit: 9, length: 4 },
});

type Cp007ConditionalContext = "STUDENT_SUBJECTS" | "CANDIDATE_STAGES" | "COMMITTEE_MEMBERS";

const CP007_CONDITIONAL_COUNTING_LANES: Readonly<Record<string, Readonly<{
  conditionalContext: Cp007ConditionalContext;
  conditionLabel: string;
  targetLabel: string;
  populationSingular: string;
  populationPlural: string;
}>>> = Object.freeze({
  "PRB-QL-601": { conditionalContext: "STUDENT_SUBJECTS", conditionLabel: "passed Mathematics", targetLabel: "passed English", populationSingular: "student", populationPlural: "students" },
  "PRB-QL-606": { conditionalContext: "CANDIDATE_STAGES", conditionLabel: "cleared the written test", targetLabel: "passed the interview", populationSingular: "candidate", populationPlural: "candidates" },
  "PRB-QL-607": { conditionalContext: "COMMITTEE_MEMBERS", conditionLabel: "are graduate members", targetLabel: "are women", populationSingular: "committee member", populationPlural: "committee members" },
  "PRB-QL-612": { conditionalContext: "STUDENT_SUBJECTS", conditionLabel: "qualified in Mathematics", targetLabel: "qualified in English", populationSingular: "student", populationPlural: "students" },
  "PRB-QL-613": { conditionalContext: "CANDIDATE_STAGES", conditionLabel: "cleared Section A", targetLabel: "cleared Section B", populationSingular: "candidate", populationPlural: "candidates" },
  "PRB-QL-618": { conditionalContext: "COMMITTEE_MEMBERS", conditionLabel: "are senior members", targetLabel: "are women", populationSingular: "committee member", populationPlural: "committee members" },
  "PRB-QL-619": { conditionalContext: "STUDENT_SUBJECTS", conditionLabel: "passed Quantitative Aptitude", targetLabel: "passed Reasoning", populationSingular: "student", populationPlural: "students" },
});


const CP003_PATTERN_LENGTHS: Record<string, number> = {
  "PRB-QL-201": 2, "PRB-QL-209": 3, "PRB-QL-217": 4,
};

const CP003_SINGLE_DIE_STATE_LANES: Readonly<Record<string, Readonly<{ property: string; threshold: number }>>> = Object.freeze({
  "PRB-QL-203": { property: "EVEN", threshold: 2 },
  "PRB-QL-211": { property: "PRIME", threshold: 2 },
  "PRB-QL-219": { property: "GREATER_THAN", threshold: 4 },
});

// Separate ranges keep different entries from generating the same question.
const CP003_SUM_RANGES: Record<string, [number, number]> = {
  "PRB-QL-204": [3, 5], "PRB-QL-212": [6, 8], "PRB-QL-220": [9, 11],
};
const CP003_SECTORS: Record<string, readonly number[]> = {
  "PRB-QL-206": [6, 7, 9], "PRB-QL-214": [8, 11, 13], "PRB-QL-222": [10, 12, 14, 15, 16],
  "PRB-QL-208": [14, 15, 16], "PRB-QL-216": [11, 12, 13], "PRB-QL-224": [8, 9, 10],
};

const CP003_COIN_HEAD_STATE_LANES: Readonly<Record<string, Readonly<{ tosses: number; heads: number }>>> = Object.freeze({
  "PRB-QL-202": { tosses: 3, heads: 2 },
  "PRB-QL-210": { tosses: 5, heads: 2 },
  "PRB-QL-218": { tosses: 4, heads: 3 },
});

const CP002_COIN_STATE_LANES: Readonly<Record<string, Readonly<{ trials: number; k?: number }>>> = Object.freeze({
  "PRB-QL-102": { trials: 2 }, "PRB-QL-109": { trials: 3 }, "PRB-QL-116": { trials: 4 }, "PRB-QL-123": { trials: 5 },
  "PRB-QL-103": { trials: 2 }, "PRB-QL-110": { trials: 3 }, "PRB-QL-117": { trials: 4 }, "PRB-QL-124": { trials: 5 },
  "PRB-QL-104": { trials: 2 }, "PRB-QL-111": { trials: 3 }, "PRB-QL-118": { trials: 4 },
  "PRB-QL-105": { trials: 5, k: 3 }, "PRB-QL-112": { trials: 4, k: 2 }, "PRB-QL-119": { trials: 5, k: 4 },
  "PRB-QL-106": { trials: 3, k: 1 }, "PRB-QL-113": { trials: 4, k: 2 }, "PRB-QL-120": { trials: 5, k: 3 },
  "PRB-QL-107": { trials: 2 }, "PRB-QL-114": { trials: 3 }, "PRB-QL-121": { trials: 4 },
});

function generateProbabilityParametersCore(entry: ProbabilityTaskRegistryEntry, seed: string): GeneratedParameters {
  const random = seededRandom(`${seed}:${entry.qlId}:parameters`);
  // The four classical variants are six IDs apart. Rotate contexts across seeds
  // without giving siblings the same setting in a single seeded review.
  function contextFor<T>(contexts: readonly T[]): T {
    const variant = Math.floor((Number(entry.qlId.slice(-3)) - 1) / 6);
    return contexts[(hashSeed(seed) + variant) % contexts.length]!;
  }
  const mode = entry.solveMode;
  if (entry.explanationStrategyId === "FINITE_OUTCOMES") {
    return finiteParameters(mode, random);
  }
  if (mode === "findDirectProbability") {
    const [min, max] = difficultyRange(entry, [10, 24], [18, 36], [28, 48]);
    const total = randomInt(random, min, max);
    const favourable = randomInt(random, 2, total - 2);
    const scenario = contextFor(["LOTTERY_TICKETS", "DEFECTIVE_BULBS", "RED_BALLS", "MATHEMATICS_BOOKS"] as const);
    const object = scenario === "LOTTERY_TICKETS" ? "tickets" : scenario === "DEFECTIVE_BULBS" ? "bulbs" : scenario === "RED_BALLS" ? "balls" : "books";
    return { total, favourable, scenario, object };
  }
  if (mode === "findMissingEventCountFromProbability") return reverseParameters(entry.qlId, random);
  if (mode === "findFavourableOutcomeCount") {
    const fraction = reducedFraction(random); const scale = randomInt(random, 2, 6);
    return { probabilityNumerator: fraction.numerator, probabilityDenominator: fraction.denominator, total: fraction.denominator * scale, favourable: fraction.numerator * scale, context: contextFor(["winning tickets", "defective bulbs", "qualified candidates", "female employees"] as const) };
  }
  if (mode === "findTotalOutcomeCount") {
    const fraction = reducedFraction(random); const scale = randomInt(random, 2, 6);
    return { probabilityNumerator: fraction.numerator, probabilityDenominator: fraction.denominator, total: fraction.denominator * scale, favourable: fraction.numerator * scale, context: contextFor(["winning tickets", "red balls", "approved loan applications", "successful candidates"] as const) };
  }
  if (mode === "identifyImpossibleCertainOrPossibleEvent") {
    if (entry.qlId === "PRB-QL-016") {
      const divisor = randomInt(random, 3, 9);
      const n = randomInt(random, 24, 60);
      return { n, divisor, state: "POSSIBLE", favourable: Math.floor(n / divisor), eventLabel: `an integer divisible by ${divisor}` };
    }
    const n = randomInt(random, 8, 30);
    const state = entry.qlId === "PRB-QL-022" ? "POSSIBLE"
      : entry.qlId === "PRB-QL-004" ? "CERTAIN" : "IMPOSSIBLE";
    // Only the two learning-only diagnostics may generate boundary probabilities.
    const favourable = state === "CERTAIN" ? n : state === "IMPOSSIBLE" ? 0 : Math.floor(n / 2);
    return { n, state, favourable, eventLabel: state === "CERTAIN" ? `an integer not exceeding ${n}` : state === "IMPOSSIBLE" ? `an integer greater than ${n}` : "an even integer" };
  }
  if (mode === "findProbabilityFromSimpleFrequencyTable") {
    const red = randomInt(random, 3, 12), blue = randomInt(random, 4, 14), green = randomInt(random, 2, 10);
    const target = pickRandom(random, ["red", "blue", "green"] as const); return { red, blue, green, target };
  }

  if (mode === "findComplementProbability") {
    if (entry.qlId === "PRB-QL-122") {
      const firstDenominator = randomInt(random, 3, 6);
      const secondDenominator = randomInt(random, 7, 12);
      return { firstDenominator, secondDenominator, eventLabel: "neither alarm sounds",
        givenNumerator: 1, givenDenominator: firstDenominator * secondDenominator };
    }
    const eventLabel = entry.qlId === "PRB-QL-101" ? "a machine passes inspection"
      : entry.qlId === "PRB-QL-108" ? "a candidate qualifies" : "a train arrives on time";
    const f = reducedFraction(random, 6, 14);
    // Avoid giving away the answer when the event is its own numerical complement.
    return { givenNumerator: f.numerator * 2 === f.denominator ? f.numerator + 1 : f.numerator,
      givenDenominator: f.denominator, eventLabel };
  }
  if (["findAtLeastOneUsingComplement", "findNoneProbability", "findExactlyOneSuccess", "findExactlyKSuccessSmallCase", "findAtMostKSuccessSmallCase", "findAllSuccessOrNotAll"].includes(mode)) {
    const lane = CP002_COIN_STATE_LANES[entry.qlId];
    if (lane) {
      return {
        // Keep exact head counts distinct from CP-003 and stay within 2–5 tosses.
        trials: ["PRB-QL-106", "PRB-QL-113", "PRB-QL-118", "PRB-QL-121"].includes(entry.qlId)
          ? randomInt(random, lane.trials, lane.trials + 1) : lane.trials,
        k: lane.k ?? 1,
        successLabel: "head",
        failureLabel: "tail",
        fair: true,
      };
    }
    const [min, max] = difficultyRange(entry, [2, 3], [3, 4], [4, 5]);
    const trials = randomInt(random, min, max);
    const k = mode === "findExactlyKSuccessSmallCase" || mode === "findAtMostKSuccessSmallCase"
      ? randomInt(random, 1, Math.max(1, trials - 1))
      : 1;
    return { trials, k, successLabel: "head", failureLabel: "tail", fair: true };
  }

  if (mode === "findCoinPatternProbability") {
    const tosses = CP003_PATTERN_LENGTHS[entry.qlId] ?? 3;
    // Exclude all-heads and all-tails so the order actually matters.
    const bits = randomInt(random, 1, 2 ** tosses - 2).toString(2).padStart(tosses, "0");
    return { tosses, pattern: bits.replaceAll("0", "H").replaceAll("1", "T") };
  }
  if (mode === "findCoinHeadCountProbability") {
    const lane = CP003_COIN_HEAD_STATE_LANES[entry.qlId];
    if (lane) return { tosses: lane.tosses, heads: lane.heads };
    const tosses = randomInt(random, 2, entry.difficulty === "Hard" ? 5 : 4);
    return { tosses, heads: randomInt(random, 1, tosses - 1) };
  }
  if (mode === "findSingleDieEventProbability") {
    const lane = CP003_SINGLE_DIE_STATE_LANES[entry.qlId];
    if (lane) return { dieSides: 6, property: lane.property, threshold: lane.property === "GREATER_THAN" ? randomInt(random, 2, 5) : lane.threshold };
    return { dieSides: 6, property: pickRandom(random, ["EVEN", "PRIME", "GREATER_THAN", "LESS_THAN"] as const), threshold: randomInt(random, 2, 4) };
  }
  if (mode === "findTwoDiceSumProbability") {
    const [min, max] = CP003_SUM_RANGES[entry.qlId] ?? [4, 10];
    return { dieSides: 6, targetSum: randomInt(random, min, max) };
  }
  if (mode === "findTwoDiceProductOrParityProbability") {
    if (entry.qlId === "PRB-QL-221") {
      return { dieSides: 6, eventType: "PRODUCT", targetProduct: pickRandom(random, [4, 6, 8, 10, 12, 15, 18, 20, 24, 30]) };
    }
    const same = entry.qlId === "PRB-QL-205";
    return { dieSides: 6, eventType: same ? "SAME_PARITY" : "DIFFERENT_PARITY", targetProduct: same ? 6 : 8 };
  }
  if (mode === "findSpinnerEventProbability" || mode === "findReverseDiceOrSpinnerEventCount") {
    const sectors = pickRandom(random, CP003_SECTORS[entry.qlId] ?? [8, 10, 12, 16]);
    const favourableSectors = randomInt(random, 2, sectors - 2);
    return mode === "findSpinnerEventProbability"
      ? { sectors, favourableSectors, sectorLabel: "shaded" } : { sectors, favourableSectors };
  }
  if (mode === "findNumberRangePropertyProbability") {
    const property = entry.qlId === "PRB-QL-207" ? "PRIME" : entry.qlId === "PRB-QL-215" ? "EVEN" : "DIVISIBLE";
    const upper = randomInt(random, 20, property === "PRIME" ? 40 : 60);
    const divisor = property === "DIVISIBLE" ? randomInt(random, 3, 9) : 2;
    return { lower: 1, upper, property, divisor };
  }

  if (entry.cpId === "PRB-CP-004") return cardParameters(entry.qlId, random);

  if (entry.cpId === "PRB-CP-005") return selectionParameters(entry, random);

  if (entry.cpId === "PRB-CP-006") return drawParameters(entry, random);

  if (entry.cpId === "PRB-CP-007") {
    const lane = CP007_CONDITIONAL_COUNTING_LANES[entry.qlId];
    if (!lane) return conditionalParameters(entry,random);
    const mathTotal = randomInt(random, 8, 25);
    const both = randomInt(random, 2, mathTotal-2);
    return { ...lane, mathTotal, both, englishOnly:randomInt(random, 2, 8), neither:randomInt(random, 2, 7) };
  }

  if (["findSelectionProbabilityUsingCombination", "findCommitteeCompositionProbability", "findRestrictedSelectionProbability", "findReverseCountFromProbability"].includes(mode)) {
    const lane = CP008_COMMITTEE_STATE_LANES[entry.qlId];
    if (lane) return { ...lane, men: lane.men + randomInt(random, 0, 3), women: lane.women + randomInt(random, 0, 3) };
    const men = randomInt(random, 5, 10), women = randomInt(random, 4, 9), committeeSize = entry.difficulty === "Hard" ? 4 : 3;
    return { men, women, committeeSize, requiredWomen: mode === "findCommitteeCompositionProbability" ? randomInt(random, 1, committeeSize - 1) : 1 };
  }
  if (["findRandomArrangementPropertyProbability", "findTogetherOrApartProbability"].includes(mode)) {
    if (mode === "findRandomArrangementPropertyProbability") {
      const people = randomInt(random, CP008_ARRANGEMENT_STATE_LANES[entry.qlId] ?? 5, 9);
      return { people, relation: "TOGETHER" };
    }
    const lane = CP008_TOGETHER_STATE_LANES[entry.qlId];
    if (lane) return { people: randomInt(random, lane.people, 9), relation: lane.relation };
    return { people: randomInt(random, 5, entry.difficulty === "Hard" ? 8 : 7), relation: random() < 0.5 ? "APART" : "TOGETHER" };
  }
  if (mode === "findPositionRestrictionProbability") {
    const lane = CP008_POSITION_STATE_LANES[entry.qlId];
    if (lane) return { men: lane.men + randomInt(random, 0, 3), women: lane.women + randomInt(random, 0, 3), positions: lane.positions, fixedGroup: "women" };
    const men = randomInt(random, 5, 9), women = randomInt(random, 4, 8), positions = entry.difficulty === "Hard" ? 4 : 3;
    return { men, women, positions, fixedGroup: "women" };
  }
  if (mode === "findNumberFormationProbability") {
    const lane = CP008_NUMBER_FORMATION_LANES[entry.qlId];
    if (lane) {
      const maxDigit = randomInt(random, lane.minDigit + 4, lane.maxDigit);
      return { minDigit: lane.minDigit, maxDigit, symbolCount: maxDigit - lane.minDigit + 1, length: lane.length, property: "EVEN_LAST_DIGIT" };
    }
    const maxDigit = randomInt(random, 5, 9), length = entry.difficulty === "Hard" ? 4 : 3;
    return { minDigit: 1, maxDigit, symbolCount: maxDigit, length, property: "EVEN_LAST_DIGIT" };
  }

  if (mode === "findIndependentIntersection") {
    const lane = CP009_INDEPENDENT_LANES[entry.qlId];
    if (lane) return { ...lane, aDenominator: lane.aDenominator + randomInt(random,0,4),
      bDenominator: lane.bDenominator + randomInt(random,0,4), independent: true };
    const a = reducedFraction(random, 5, 9), b = reducedFraction(random, 5, 9);
    return { aNumerator: a.numerator, aDenominator: a.denominator, bNumerator: b.numerator, bDenominator: b.denominator, independent: true };
  }
  if (mode === "findMutuallyExclusiveUnion") {
    const lane = CP009_MUTUALLY_EXCLUSIVE_LANES[entry.qlId];
    const denominator = (lane?.denominator ?? 10) + randomInt(random,0,5);
    const a = lane?.aNumerator ?? randomInt(random, 1, 3);
    const b = lane ? lane.bNumerator + randomInt(random,0,3) : randomInt(random, 1, 3);
    return { aNumerator: a, aDenominator: denominator, bNumerator: b, bDenominator: denominator, intersectionNumerator: 0, intersectionDenominator: 1, mutuallyExclusive: true };
  }
  if (["findUnionProbability", "findIntersectionProbability", "findExactlyOneOfTwoEvents", "findNeitherEventProbability", "findMissingIntersectionOrUnionProbability", "findMixedEventExpressionProbability"].includes(mode)) {
    const lane = CP009_EVENT_STATE_LANES[entry.qlId];
    if (lane) return { total: lane.total + randomInt(random,0,12),
      aCount: lane.aCount + randomInt(random,0,6), bCount: lane.bCount + randomInt(random,0,6),
      overlap: lane.overlap + randomInt(random,0,5), independent: false, mutuallyExclusive: false };
    const total = randomInt(random, 50, 100), aCount = randomInt(random, 18, 38), bCount = randomInt(random, 18, 38);
    const minOverlap = Math.max(1, aCount + bCount - total), maxOverlap = Math.min(aCount, bCount, minOverlap + 10), overlap = randomInt(random, minOverlap, maxOverlap);
    return { total, aCount, bCount, overlap, independent: false, mutuallyExclusive: false };
  }
  throw new Error(`No parameter strategy for ${entry.qlId} / ${mode}`);
}

const EASY_PROBABILITY_INSTRUCTIONS = [
  "Use lowest terms.", "Give a reduced fraction.", "State simplest form.", "Use exact form.",
  "Reduce the fraction.", "Give exact probability.", "State reduced form.", "Use fractional form.",
  "Give simplest form.", "Report exact fraction.", "Avoid decimal rounding.", "Simplify your answer."
] as const;
const MEDIUM_PROBABILITY_INSTRUCTIONS = [
  "Give the probability as a reduced fraction.", "State the exact answer in lowest terms.", "Express the result in simplest fractional form.",
  "Use an exact fraction without decimal rounding.", "Report the simplified fractional probability.", "Give an exact answer in reduced form.",
  "State the probability as a simplest fraction.", "Express the answer exactly and simplify it.", "Use lowest terms for the final probability.",
  "Present the reduced fraction as your answer.", "Avoid approximation and give exact probability.", "Report the exact probability in simplest form."
] as const;
const HARD_PROBABILITY_INSTRUCTIONS = [
  "Give the final probability exactly as a fraction in lowest terms.", "State the exact reduced probability and do not use decimal rounding.",
  "Express the final result as a fully simplified exact fraction.", "Report the probability in lowest terms after completing all counting.",
  "Use exact arithmetic and present the final reduced fractional probability.", "Give an exact simplified fraction based on the relevant sample space.",
  "State the probability precisely as a reduced fraction, without approximation.", "Present the exact probability in simplest form after applying the condition.",
  "Express the answer as an exact fraction reduced to lowest terms.", "Report the final exact probability and avoid all decimal approximations.",
  "Give the simplified fractional result using the correct restricted universe.", "State the final probability exactly and reduce the fraction completely."
] as const;
const EASY_COUNT_INSTRUCTIONS = [
  "Give the exact count.", "State the required number.", "Report the exact total.", "Give a whole-number answer.",
  "State the outcome count.", "Write the required count.", "Report the outcome number.", "Give the integer result.",
  "State the exact number.", "Provide the required total.", "Give the precise count.", "Report the whole-number result."
] as const;
const MEDIUM_COUNT_INSTRUCTIONS = [
  "Give the exact required count as a whole number.", "State the precise number of favourable outcomes.", "Report the complete outcome count without approximation.",
  "Give the required total as an exact integer.", "State the exact number obtained from the probability relation.", "Report the precise count of valid outcomes.",
  "Give an exact whole-number answer for the requested count.", "State the required count and do not approximate.", "Report the exact total represented by the probability.",
  "Give the precise integer count for this event.", "State the exact outcome total after rearranging the relation.", "Report the required number as a whole number."
] as const;
const HARD_COUNT_INSTRUCTIONS = [
  "Give the final required count exactly as a whole number.", "State the precise integer count after completing the reverse calculation.",
  "Report the exact number of outcomes represented by the probability.", "Give the required total exactly and do not use approximation.",
  "State the final whole-number count using the correct restricted universe.", "Report the precise count after applying all event and sample-space conditions.",
  "Give the exact integer result obtained from the probability relationship.", "State the required outcome count precisely after completing the calculation.",
  "Report the final exact count and preserve the stated counting convention.", "Give the precise whole-number answer for the requested event count.",
  "State the exact total after using the correct conditional denominator.", "Report the required count exactly, with no decimal approximation."
] as const;

const EASY_PROBABILITY_INSTRUCTIONS_ALT = [
  "Write lowest terms.", "Provide reduced form.", "Return simplest fraction.", "Use a simplified fraction.",
  "State exact fractional form.", "Give the lowest-term fraction.", "Report reduced probability.", "Express exact probability.",
  "Present simplest form.", "Use reduced probability.", "State the exact fraction.", "Give fully reduced form."
] as const;
const MEDIUM_PROBABILITY_INSTRUCTIONS_ALT = [
  "Return the exact fraction in lowest terms.", "Give the simplified probability without rounding.", "Use the stated sample space exactly.",
  "Report the reduced fractional result.", "State the exact probability after counting.", "Give the result in simplified form.",
  "Report the fully reduced probability.", "Express the answer exactly as a fraction.", "Present the reduced fraction without approximation.",
  "Use the correct universe and simplify.", "State the final answer in lowest terms.", "Give the exact probability after applying the condition."
] as const;
const HARD_PROBABILITY_INSTRUCTIONS_ALT = [
  "Write the final probability exactly and reduce the fraction to lowest terms.", "Provide the exact simplified probability after completing the full counting argument.",
  "Return an exact reduced fraction based on the correctly restricted sample space.", "Use exact arithmetic throughout and state the final probability in simplest form.",
  "State the reduced fractional probability after respecting every ordering and replacement condition.", "Give the exact final answer using the relevant conditional universe and event count.",
  "Report the probability precisely as a fraction reduced completely to lowest terms.", "Express the result exactly after accounting for all overlap or complement conditions.",
  "Present the fully simplified probability without replacing the exact value by a decimal.", "Use the declared experiment model and give the final exact reduced fraction.",
  "State the precise fractional probability after completing the independent counting verification.", "Give the exact simplified result using consistent favourable and total outcome counts."
] as const;
const EASY_COUNT_INSTRUCTIONS_ALT = [
  "Write the exact count.", "Provide the required number.", "Return the precise total.", "Use a whole number.",
  "State the valid count.", "Give the requested integer.", "Report the precise number.", "Write the integer result.",
  "Provide the exact total.", "State the required count.", "Give the whole-number result.", "Report the exact number."
] as const;
const MEDIUM_COUNT_INSTRUCTIONS_ALT = [
  "Write the exact whole-number count.", "Provide the precise favourable-outcome count.", "Return the complete count without approximation.",
  "Use an exact integer for the total.", "State the count from the probability relation.", "Give the precise count satisfying the event.",
  "Report the exact whole-number answer.", "Write the required count without approximation.", "Provide the exact total represented here.",
  "State the precise integer event count.", "Give the exact total after rearranging.", "Return the required whole-number result."
] as const;
const HARD_COUNT_INSTRUCTIONS_ALT = [
  "Write the final required count exactly as a whole-number result.", "Provide the precise integer count after completing the reverse probability calculation.",
  "Return the exact number of outcomes represented by the stated probability.", "Use the correct restricted universe and give the required total exactly.",
  "State the final whole-number count after applying every event condition.", "Report the precise count after preserving the declared counting convention throughout.",
  "Give the exact integer result recovered from the probability relationship.", "Write the required outcome count precisely after completing the full calculation.",
  "Provide the final exact count with no decimal approximation.", "State the precise whole-number answer for the requested event count.",
  "Return the exact total after using the correct conditional denominator.", "Report the required count exactly after completing the independent check."
] as const;

function seedVariant(seed: string, entry: ProbabilityTaskRegistryEntry): number {
  const numbered = seed.match(/:(residual|studio):(\d+)$/); if (numbered) { const packageCount = entry.packageId === "PRB-001" ? 130 : 96; return Math.floor(Number(numbered[2]) / packageCount) % 24; }
  const diversity = seed.match(/:diversity:[^:]+:(\d+)$/); if (diversity) return Number(diversity[1]) % 24;
  return hashSeed(seed) % 24;
}
export function generateProbabilityParameters(entry: ProbabilityTaskRegistryEntry, seed: string): GeneratedParameters {
  const generated = generateProbabilityParametersCore(entry, seed); const wordingVariant = seedVariant(seed, entry);
  const probabilityPool = entry.difficulty === "Easy" ? EASY_PROBABILITY_INSTRUCTIONS : entry.difficulty === "Medium" ? MEDIUM_PROBABILITY_INSTRUCTIONS : HARD_PROBABILITY_INSTRUCTIONS;
  const probabilityAlt = entry.difficulty === "Easy" ? EASY_PROBABILITY_INSTRUCTIONS_ALT : entry.difficulty === "Medium" ? MEDIUM_PROBABILITY_INSTRUCTIONS_ALT : HARD_PROBABILITY_INSTRUCTIONS_ALT;
  const countPool = entry.difficulty === "Easy" ? EASY_COUNT_INSTRUCTIONS : entry.difficulty === "Medium" ? MEDIUM_COUNT_INSTRUCTIONS : HARD_COUNT_INSTRUCTIONS;
  const countAlt = entry.difficulty === "Easy" ? EASY_COUNT_INSTRUCTIONS_ALT : entry.difficulty === "Medium" ? MEDIUM_COUNT_INSTRUCTIONS_ALT : HARD_COUNT_INSTRUCTIONS_ALT;
  const selectedPool = entry.answerDimension === "COUNT" ? (wordingVariant < 12 ? countPool : countAlt) : (wordingVariant < 12 ? probabilityPool : probabilityAlt);
  return { ...generated, wordingVariant, answerInstruction: selectedPool[wordingVariant % 12]! };
}
