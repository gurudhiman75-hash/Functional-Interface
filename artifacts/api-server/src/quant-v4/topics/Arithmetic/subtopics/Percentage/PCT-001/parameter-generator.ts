import variableRanges from "./variable-ranges.library.json" assert { type: "json" };
import { getAnswerType, getCommonQuestionLanguageIds, getQuestionLanguageIds, getExplanationId, getQuestionEntry, getRequiredVariables, getTaskKind, getTaskRegistryEntry, PCT_001_LIBRARY_REGISTRY } from "./library";
import { getLocalizedQuestionLanguageIds, isQlLocalized } from "../../../../../common/language-coverage";
import { stableBucket } from "./math";
import { PCT_001_ARCHETYPE_ID, PCT_001_CP_IDS, type Pct001CanonicalProblemId, type Pct001DifficultyBand, type Pct001Language, type Pct001Parameters, type Pct001TaskKind, type Pct001Variables, type Pct001SemanticContext } from "./types";

type RangeKey = keyof typeof variableRanges.variables;

export interface Pct001ParameterInput {
  seed?: string;
  language?: Pct001Language;
  questionLanguageId?: string;
  difficultyBand?: Pct001DifficultyBand;
  diversityOrdinal?: number;
}

function pick<T>(items: readonly T[], seed: string): T {
  return items[stableBucket(seed, items.length)]!;
}

function pickWeighted<T>(items: readonly T[], getWeight: (item: T) => number, seed: string): T {
  const weights = items.map(getWeight);
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let threshold = (stableBucket(seed, 10000) / 10000) * totalWeight;
  for (let i = 0; i < items.length; i++) {
    threshold -= weights[i]!;
    if (threshold <= 0) return items[i]!;
  }
  return items[0]!;
}

function rangeValue(name: RangeKey, difficulty: Pct001DifficultyBand, seed: string) {
  const entry = variableRanges.variables[name] as Record<string, number[]>;
  const values = entry[difficulty.toLowerCase()] ?? entry.medium ?? entry.easy ?? entry.hard ?? [10];
  return pick(values, seed);
}

function variableDomain(name: string, difficulty: Pct001DifficultyBand, seed: string) {
  if (name in variableRanges.variables) return rangeValue(name as RangeKey, difficulty, seed);
  const domains: Record<string, readonly number[]> = {
    value: [120, 200, 300, 450, 600, 800, 1200, 2400, 6000],
    value1: [100, 150, 200, 250, 300, 400, 500, 600],
    rate1: [10, 15, 20, 25, 30, 40, 45, 50, 60, 80],
    rate2: [10, 15, 20, 25, 30, 40, 50, 60],
    rate3: [10, 15, 20, 25],
    newRate: [10, 20, 25, 40, 50, 60, 75],
    passRate: [30, 33, 35, 40, 50],
    marksObtained: [120, 135, 150, 180, 210, 240],
    failMargin: [5, 10, 15, 20, 25],
    marks: [120, 150, 180, 240, 300],
    totalPopulation: [1000, 2000, 5000, 8000, 12000],
    totalWeight: [40, 50, 80, 100, 120],
    totalQuantity: [50, 80, 100, 120, 150],
    waterRate: [75, 80, 85, 90],
    dryWaterRate: [10, 15, 20, 25],
  };
  return pick(domains[name] ?? [10, 20, 25, 40, 50, 100], seed);
}

function buildRequiredVariables(requiredVariables: readonly string[], difficulty: Pct001DifficultyBand, seed: string): Pct001Variables {
  return Object.fromEntries(requiredVariables.map((name) => [name, variableDomain(name, difficulty, `${seed}:${name}`)]));
}

function chooseGreaterThan(name: string, threshold: number, difficulty: Pct001DifficultyBand, seed: string) {
  const values = Array.from({ length: 80 }, (_value, index) => variableDomain(name, difficulty, `${seed}:${index}`)).filter((value) => Number(value) > threshold && Number(value) < 100);
  return Number(pick(values.length ? values : [threshold + 10], `${seed}:gt`));
}

function chooseLessThan(name: string, threshold: number, difficulty: Pct001DifficultyBand, seed: string) {
  const values = Array.from({ length: 80 }, (_value, index) => variableDomain(name, difficulty, `${seed}:${index}`)).filter((value) => Number(value) > 0 && Number(value) < threshold);
  return Number(pick(values.length ? values : [Math.max(5, threshold / 2)], `${seed}:lt`));
}

function gcd(a: number, b: number): number {
  a = Math.round(Math.abs(a) * 10000);
  b = Math.round(Math.abs(b) * 10000);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return (a || 1) / 10000;
}

function getDivisors(num: number): number[] {
  const divisors: number[] = [];
  for (let i = 1; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      divisors.push(i);
      if (num / i !== i) divisors.push(num / i);
    }
  }
  return divisors.sort((a, b) => a - b);
}

function isCountLikeTemplate(template: string) {
  return /\b(population|votes?|residents?|students?|passengers?|employees?|workers?|applicants?|voters?|items?|cartons?|boxes?|bags?|books?|accounts?|users?|cattle|herd|subscribers?|vehicles?|inventory)\b/i.test(template);
}

function isWholeNumber(value: number) {
  return Math.abs(value - Math.round(value)) < 1e-9;
}

function chooseCompoundFriendlyInitialValue(taskKind: Pct001TaskKind, percentageRate: number, seed: string) {
  const candidatePool = [
    100, 120, 125, 150, 160, 180, 200, 240, 250, 300, 320, 400, 480, 500, 600, 625, 640,
    720, 750, 800, 900, 960, 1000, 1200, 1250, 1500, 1600, 1800, 2000, 2400, 2500, 3000,
    3125, 3200, 4000, 5000, 6250, 7500, 8000, 10000, 12000, 12500, 15000, 20000,
    22500, 25000, 30000, 35000, 37500, 40000, 45000, 50000, 60000, 75000, 80000, 100000,
  ];
  const factor =
    taskKind === "compoundGrowth"
      ? ((100 + percentageRate) / 100) ** 2
      : ((100 - percentageRate) / 100) ** 2;
  const compatible = candidatePool.filter((initialValue) => isWholeNumber(initialValue * factor));
  return pick((compatible.length ? compatible : candidatePool) as readonly number[], `${seed}:compound-friendly`);
}

function choosePartBelowBase(baseValue: number, seed: string) {
  const ratePool = [10, 15, 20, 25, 30, 40, 50, 60, 75] as const;
  const candidates = ratePool
    .map((rate) => ({ rate, value: (baseValue * rate) / 100 }))
    .filter((candidate) => candidate.value > 0 && candidate.value < baseValue && isWholeNumber(candidate.value));
  return pick((candidates.length ? candidates : [{ rate: 50, value: Math.max(1, Math.floor(baseValue / 2)) }]) as readonly { rate: number; value: number }[], `${seed}:part-below-base`).value;
}

// For a one-rate problem the rate is the entire numerical question.
// Use familiar integers for easy questions and exact decimals for hard ones.
const singleRatePools = {
  Easy: [4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20, 22, 24, 25, 26, 28, 30, 32, 35, 36, 38, 40, 42, 44, 45, 48, 50, 55, 60, 65, 70, 75, 80],
  Medium: Array.from({ length: 56 }, (_, index) => 4 + index),
  Hard: Array.from({ length: 64 }, (_, index) => 3.75 + 0.5 * index),
};

function constrainVariables(
  taskKind: Pct001TaskKind,
  variables: Pct001Variables,
  difficulty: Pct001DifficultyBand,
  seed: string,
  template: string,
  ql: string,
): Pct001Variables {
  const output = { ...variables };
  if (Object.keys(variables).length === 1 && variables.percentageRate != null) {
    output.percentageRate = pick(singleRatePools[difficulty], `${seed}:single-rate`);
  }
  if (taskKind === "percentToFraction") {
    // Include percentages that reduce to fifths, quarters and halves, as
    // well as examples where the denominator remains 100.
    output.percentageRate = 1 + stableBucket(seed + ":fraction", 99);
  }
  if (taskKind === "squareAreaChange" || taskKind === "circleAreaDecrease") {
    output.percentageRate = 2 + stableBucket(seed + ":dimension", 74);
  }
  if (taskKind === "alloyComplement") {
    output.totalWeight = pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 120, 140, 150, 160, 180, 200, 240, 250, 300], seed + ":alloy");
    output.percentageRate = pick([10, 20, 30, 40, 50, 60, 70, 80, 90], seed + ":copper");
  }
  if (taskKind === "directRelation" || taskKind === "increaseNewValue" || taskKind === "decreaseNewValue") {
    const bases = ql === "PCT-QL-410"
      ? [20, 40, 60, 80, 100, 120, 140, 160, 180, 200]
      : [100, 200, 240, 300, 360, 400, 480, 500, 600, 720, 800, 900, 1000, 1200, 1500, 2000];
    output.baseValue = pick(bases.filter(value => value * Number(output.percentageRate) % 100 === 0), seed + ":base");
  }
  if (taskKind === "restoreAfterIncrease") {
    output.rate1 = pick(singleRatePools[difficulty], seed + ":restore");
  }
  if (taskKind === "percentOf") {
    const bases = /salary|income/i.test(template)
      ? [15000, 18000, 20000, 24000, 25000, 30000, 35000, 40000, 48000, 50000, 60000]
      : [100, 120, 160, 180, 200, 240, 280, 300, 320, 360, 400, 480, 500, 600, 640, 720, 800, 900, 1000, 1200, 1500, 2000];
    if (ql === "PCT-QL-001" || ql === "PCT-QL-002") {
      output.percentageRate = pick([40, 45, 48, 50, 52, 55, 60, 62, 65, 68, 70, 72, 75, 78, 80, 85, 90], seed + ":turnout");
    }
    const eligible = bases.filter(base => isWholeNumber(base * Number(output.percentageRate) / 100));
    if (eligible.length) output.baseValue = pick(eligible, seed + ":whole");
    if (ql === "PCT-QL-301" || ql === "PCT-QL-302") output.baseValue = Number(output.baseValue) * 1000;
    if (ql === "PCT-QL-101") output.baseValue = pick([100, 200, 300, 400, 500, 600, 800, 1000], seed + ":exam");
    if (ql === "PCT-QL-602") {
      output.baseValue = pick([20, 25, 30, 32, 36, 40, 45, 48, 50, 60], seed + ":class");
      const rates = [25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75];
      output.percentageRate = pick(rates.filter(rate => isWholeNumber(rate * Number(output.baseValue) / 100)), seed + ":class-share");
    }
  }
  if (taskKind === "percentOfKnownNumber" || taskKind === "ratioFromPercentEquality") {
    const rates = [10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 75, 80, 90];
    const first = pick(rates, seed + ":first");
    output.rate1 = first;
    output.rate2 = pick(rates.filter(rate => rate !== first), seed + ":second");
    if (taskKind === "percentOfKnownNumber") {
      output.value1 = first * pick([2, 3, 4, 5, 6, 8, 10], seed + ":hundreds");
    }
  }
  if (["successiveIncrease", "successiveChange", "areaChange", "revenueChange"].includes(taskKind)) {
    const rates = [4, 5, 6, 8, 10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 35, 40];
    output.rate1 = pick(rates, seed + ":first");
    output.rate2 = pick(rates, seed + ":second");
  }
  if (taskKind === "winnerVotes") {
    const percentageRate = pick([51, 52, 54, 55, 56, 58, 60, 62, 65, 68, 70, 75], seed + ":winner");
    output.percentageRate = percentageRate;
    const totalVotes = pick([1000, 2000, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 15000, 20000], `${seed}:totVotes`);
    output.voteDifference = Math.round(totalVotes * (2 * percentageRate - 100) / 100);
  }
  if (taskKind === "cancelledVotes") {
    const rate1 = pick([1, 2, 3, 4, 5, 6, 8, 10], seed + ":invalid");
    const rate2 = pick([52, 54, 55, 56, 58, 60, 62, 65, 70, 75], seed + ":valid");
    output.rate1 = rate1;
    output.rate2 = rate2;
    // Rounding the margin can imply fractional ballots. Require both the
    // valid count and the winner's share of it to be whole votes.
    const totals = [1000, 1500, 2000, 2500, 3000, 4000, 5000, 6000, 7500, 8000, 10000, 12000, 15000, 20000];
    const eligible = totals.filter(total => total * (100 - rate1) * rate2 % 10000 === 0);
    const totalVotes = pick(eligible, `${seed}:totVotes`);
    const validVotes = totalVotes * (100 - rate1) / 100;
    output.voteDifference = validVotes * (2 * rate2 - 100) / 100;
  }
  if (taskKind === "loserVotes") {
    const rate1 = chooseLessThan("rate1", 50, difficulty, `${seed}:loser`);
    output.rate1 = rate1;
    const totalVotes = pick([1000, 2000, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 15000, 20000], `${seed}:totVotes`);
    output.voteDifference = Math.round(totalVotes * (100 - 2 * rate1) / 100);
  }
  if (taskKind === "incomePartition") {
    const rate1 = chooseLessThan("rate1", 40, difficulty, `${seed}:income1`);
    const rate2 = chooseLessThan("rate2", 35, difficulty, `${seed}:income2`);
    const rate3 = chooseLessThan("rate3", 25, difficulty, `${seed}:income3`);
    output.rate1 = rate1;
    output.rate2 = rate2;
    output.rate3 = rate3;
    const totalIncome = pick([2000, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 15000, 20000, 24000, 30000], `${seed}:totIncome`);
    output.value = Math.round(totalIncome * (100 - rate1 - rate2 - rate3) / 100);
  }
  if (taskKind === "twoShareRemainder") {
    const rate1 = chooseLessThan("rate1", 45, difficulty, `${seed}:share1`);
    const rate2 = chooseLessThan("rate2", 40, difficulty, `${seed}:share2`);
    output.rate1 = rate1;
    output.rate2 = rate2;
    const totalAmount = pick([1000, 2000, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 15000, 16000, 20000, 24000], `${seed}:totAmount`);
    output.value = Math.round(totalAmount * (100 - rate1 - rate2) / 100);
  }
  if (taskKind === "successiveExpense") {
    const rate1 = chooseLessThan("rate1", 50, difficulty, `${seed}:expense1`);
    const rate2 = chooseLessThan("rate2", 50, difficulty, `${seed}:expense2`);
    output.rate1 = rate1;
    output.rate2 = rate2;
    const totalIncome = pick([4000, 6000, 8000, 10000, 12000, 15000, 20000, 24000, 30000, 40000], `${seed}:totIncome`);
    output.value = Math.round(totalIncome * (1 - rate1 / 100) * (1 - rate2 / 100));
  }
  if (taskKind === "reverseIncrease") {
    const percentageRate = variableDomain("percentageRate", difficulty, `${seed}:rate`);
    output.percentageRate = percentageRate;
    const originalValue = /monthly salary/i.test(template)
      ? pick([18000, 20000, 25000, 30000, 36000, 40000, 48000, 50000, 60000], `${seed}:salary`)
      : pick([100, 200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 10000], `${seed}:orig`);
    output.finalValue = Math.round(originalValue * (100 + percentageRate) / 100);
  }
  if (taskKind === "reverseDecrease") {
    const percentageRate = chooseLessThan("percentageRate", 80, difficulty, `${seed}:rate`);
    output.percentageRate = percentageRate;
    const originalValue = pick([100, 200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 10000], `${seed}:orig`);
    output.finalValue = Math.round(originalValue * (100 - percentageRate) / 100);
  }
  if (ql === "PCT-QL-313") {
    const litres = pick([200, 300, 400, 500, 600, 700, 800], seed + ":litres");
    output.finalValue = litres * (100 - Number(output.percentageRate)) / 100;
  }
  if (taskKind === "increaseByAmount") {
    const percentageRate = variableDomain("percentageRate", difficulty, `${seed}:rate`);
    output.percentageRate = percentageRate;
    const originalValue = pick([100, 200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 10000], `${seed}:orig`);
    output.value = Math.round(originalValue * percentageRate / 100);
  }
  if (taskKind === "differenceOfPercents") {
    const ratePool = [10, 15, 20, 25, 30, 40, 45, 50, 60, 80];
    const rate1 = Number(output.rate1 ?? variableDomain("rate1", difficulty, `${seed}:rate1`));
    const partition = /departments|candidates receive/i.test(template);
    const distinctRate2 = ratePool.filter(rate => rate !== rate1 && (!partition || rate + rate1 <= 100));
    output.rate1 = rate1;
    output.rate2 = pick(
      (distinctRate2.length > 0 ? distinctRate2 : [rate1 + 5]) as readonly number[],
      `${seed}:rate2`,
    );
  }
  if ((isCountLikeTemplate(template) || /departments/i.test(template)) && (taskKind === "reversePercent" || taskKind === "differenceOfPercents")) {
    if (taskKind === "differenceOfPercents") {
      const hundreds = pick([4, 6, 8, 10, 12, 15, 18, 20, 24, 30], seed + ":count");
      output.value = hundreds * Math.abs(Number(output.rate1) - Number(output.rate2));
    } else {
      output.percentageRate = pick([10, 15, 20, 25, 30, 35, 40, 60, 75], seed + ":count-rate");
    }
  }
  if (taskKind === "reversePercent") {
    // Build the given part from a plausible whole, including for discrete counts.
    let whole = pick([120, 180, 200, 240, 300, 360, 400, 480, 500, 600, 720, 800, 900, 1000, 1200, 1500, 1800, 2000, 2400], seed + ":whole");
    if (ql === "PCT-QL-109" || ql === "PCT-QL-1609") whole = pick([200, 300, 400, 500, 600, 800], seed + ":pages-or-marks");
    if (ql === "PCT-QL-209") whole = pick([18000, 24000, 30000, 36000, 40000, 48000, 60000], seed + ":income");
    if (ql === "PCT-QL-909" || ql === "PCT-QL-1109") {
      whole = pick([400000, 600000, 750000, 800000, 900000, 1200000, 1500000], seed + ":amount");
      output.percentageRate = pick([5, 8, 10, 12, 15, 18, 20], seed + ":amount-rate");
    }
    if (ql === "PCT-QL-1309" || ql === "PCT-QL-1809") {
      whole = pick([400, 600, 800, 900, 1000, 1200, 1500, 1800, 2000], seed + ":count");
      output.percentageRate = pick([2, 3, 4, 5, 6, 8, 10, 12], seed + ":small-share");
    }
    output.value = whole * Number(output.percentageRate) / 100;
  }
  if (taskKind === "passMarks") {
    const passRate = variableDomain("passRate", difficulty, `${seed}:rate`);
    output.passRate = passRate;
    const maxMarks = pick([200, 300, 400, 500, 600, 800, 1000], `${seed}:max`);
    const passing = maxMarks * passRate / 100;
    const failMargin = pick([5, 10, 15, 20], `${seed}:fail`);
    output.failMargin = failMargin;
    output.marksObtained = Math.max(10, passing - failMargin);
  }
  if (taskKind === "partToTotal") {
    const rate1 = chooseLessThan("rate1", 80, difficulty, `${seed}:rate`);
    output.rate1 = rate1;
    const total = pick([100, 200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000], `${seed}:total`);
    output.value = Math.round(total * (100 - rate1) / 100);
  }
  if (ql === "PCT-QL-241" || ql === "PCT-QL-441") {
    const size = pick([20, 30, 40, 50, 60], seed + ":class-size");
    const rate = pick([30, 40, 50, 60, 70], seed + ":boys");
    output.rate1 = rate;
    output.value = size * (100 - rate) / 100;
  }
  if (taskKind === "moreMarksBase") {
    const rate1 = variableDomain("rate1", difficulty, `${seed}:rate`);
    output.rate1 = rate1;
    const baseMarks = pick([100, 120, 140, 180, 200, 240, 300, 400, 500], `${seed}:base`);
    output.marks = Math.round(baseMarks * (100 + rate1) / 100);
  }
  if (taskKind === "dryFromFresh") {
    const waterRate = chooseGreaterThan("waterRate", 50, difficulty, `${seed}:fresh`);
    const dryWaterRate = chooseLessThan("dryWaterRate", Number(waterRate), difficulty, `${seed}:dry`);
    output.waterRate = waterRate;
    output.dryWaterRate = dryWaterRate;
    const solidFresh = 100 - Number(waterRate);
    const solidDry = 100 - Number(dryWaterRate);
    const denom = solidDry / gcd(solidFresh, solidDry);
    const multiplier = pick([1, 2, 3, 4, 5, 6, 8, 10, 12], `${seed}:mult`);
    output.totalQuantity = denom * multiplier * 10;
  }
  if (taskKind === "freshFromDry") {
    const rate1 = pick([75, 78, 80, 82, 85], seed + ":fresh");
    const rate2 = pick([10, 12, 15, 16, 18, 20], seed + ":dry");
    output.rate1 = rate1;
    output.rate2 = rate2;
    const solidFresh = 100 - Number(rate1);
    const solidDry = 100 - Number(rate2);
    const denom = solidFresh / gcd(solidDry, solidFresh);
    const multiplier = pick([1, 2, 3, 4, 5, 6, 8, 10, 12], `${seed}:mult`);
    output.value = denom * multiplier * 10;
  }
  if (taskKind === "dilutionAddWater") {
    const percentageRate = pick([15, 20, 24, 25, 30, 32, 36, 40, 45, 50], seed + ":rate");
    const newRate = chooseLessThan("newRate", Number(percentageRate), difficulty, `${seed}:dilute`);
    output.percentageRate = percentageRate;
    output.newRate = newRate;
    const denom = newRate / gcd(percentageRate, newRate);
    const multiplier = pick([1, 2, 3, 4, 5, 6, 8, 10, 12], `${seed}:mult`);
    output.totalMixture = denom * multiplier * 10;
  }
  if (taskKind === "addSolute") {
    // Keep brine below saturation and give every case an integral added mass.
    const [start, end] = pick([[5, 10], [5, 20], [10, 20], [10, 25], [15, 20], [15, 25], [20, 25]] as const, seed + ":brine");
    output.percentageRate = start;
    output.newRate = end;
    const unit = (100 - end) / gcd(end - start, 100 - end);
    output.totalMixture = unit * pick([2, 3, 4, 5, 6, 8], seed + ":mass");
  }
  if (taskKind === "addPureComponent") {
    const percentageRate = pick([10, 15, 20, 25, 30, 35, 40, 45, 50], seed + ":rate");
    const newRate = pick([20, 25, 30, 40, 45, 50, 55, 60].filter(rate => rate > percentageRate), seed + ":strengthen");
    output.percentageRate = percentageRate;
    output.newRate = newRate;
    const diff = newRate - percentageRate;
    const denom = (100 - newRate) / gcd(diff, 100 - newRate);
    const multiplier = pick([1, 2, 3, 4, 5, 6, 8, 10, 12], `${seed}:mult`);
    output.totalMixture = denom * multiplier * 10;
  }
  if (taskKind === "evaporationOriginal") {
    const percentageRate = pick([10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 35, 40], seed + ":rate");
    const newRate = pick([20, 25, 30, 40, 45, 50, 55, 60].filter(rate => rate > percentageRate), seed + ":strengthen");
    output.percentageRate = percentageRate;
    output.newRate = newRate;
    const diff = newRate - percentageRate;
    const denom = diff / gcd(newRate, diff);
    const multiplier = pick([1, 2, 3, 4, 5, 6, 8, 10, 12], `${seed}:mult`);
    output.value = denom * multiplier * 10;
  }
  if (taskKind === "dilutedPercent") {
    const totalMixture = pick([100, 200, 300, 400, 500], `${seed}:mixture`);
    const percentageRate = pick([10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 35, 40], seed + ":rate");
    output.totalMixture = totalMixture;
    output.percentageRate = percentageRate;
    const prod = totalMixture * percentageRate;
    const divs = getDivisors(prod).filter((d) => d > totalMixture && d <= totalMixture * 3);
    const div = pick(divs.length ? divs : [totalMixture * 1.5], `${seed}:div`);
    output.value = div - totalMixture;
  }
  if (taskKind === "compoundGrowth") {
    output.percentageRate = pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25], seed + ":growth");
  }
  if (taskKind === "compoundDecay") {
    output.initialValue = pick([5000, 7500, 10000, 12000, 15000, 18000, 20000, 24000, 25000, 30000, 40000, 50000, 60000, 75000, 80000, 100000], seed + ":asset");
  }
  if ((taskKind === "compoundGrowth" || taskKind === "compoundDecay") && isCountLikeTemplate(template)) {
    const percentageRate = Number(output.percentageRate ?? 0);
    if (Number.isFinite(percentageRate) && percentageRate > 0) {
      output.initialValue = chooseCompoundFriendlyInitialValue(taskKind, percentageRate, `${seed}:count-compound`);
    }
  }
  if (ql === "PCT-QL-124" || ql === "PCT-QL-424") {
    // Start with whole herds and fleets small enough for a single operator.
    // Multiples of 400 keep both annual counts integral at these rates.
    output.initialValue = pick([400, 800, 1200, 1600, 2000], seed + ":operator");
    output.percentageRate = pick([5, 10, 15, 20, 25], seed + ":operator-rate");
  }
  if (ql === "PCT-QL-225") {
    output.initialValue = pick([120000, 180000, 250000, 320000, 400000, 500000], seed + ":vehicle");
  }
  if (taskKind === "valueAsPercent") {
    if (ql === "PCT-QL-804") {
      output.baseValue = pick([20, 24, 30, 32, 36, 40, 45, 48, 50, 60], seed + ":class");
      output.value = choosePartBelowBase(Number(output.baseValue), seed + ":girls");
    }
    if (ql === "PCT-QL-1704") {
      output.baseValue = pick([160, 180, 200, 220, 240], seed + ":school-days");
      output.value = Number(output.baseValue) * pick([60, 65, 70, 75, 80, 85, 90, 95], seed + ":attendance") / 100;
    }
    if (ql === "PCT-QL-304" || ql === "PCT-QL-1204") {
      output.baseValue = pick([20000, 24000, 30000, 36000, 40000, 48000, 60000], seed + ":income");
      output.value = Number(output.baseValue) * pick([10, 15, 20, 25, 30, 35, 40], seed + ":share") / 100;
    }
    const baseValue = Number(output.baseValue ?? 0);
    const partValue = Number(output.value ?? 0);
    if (Number.isFinite(baseValue) && baseValue > 0 && (!Number.isFinite(partValue) || partValue >= baseValue)) {
      output.value = choosePartBelowBase(baseValue, `${seed}:part-below-base`);
    }
  }
  return output;
}

export function getSelectableQuestionLanguageIds(cpId: Pct001CanonicalProblemId, language: Pct001Language) {
  const englishIds =
    language === "en" ? getQuestionLanguageIds(cpId, "en") : getCommonQuestionLanguageIds(cpId);
  return getLocalizedQuestionLanguageIds("PCT-001", language, englishIds);
}

export function selectQuestionLanguageId(
  cpId: Pct001CanonicalProblemId,
  language: Pct001Language,
  seed: string,
  difficultyBand?: Pct001DifficultyBand,
) {
  const ids = getSelectableQuestionLanguageIds(cpId, language);
  if (ids.length === 0) {
    throw new Error(`No localized question languages available for ${language}:${cpId} in PCT-001.`);
  }
  const filtered = difficultyBand
    ? ids.filter((questionLanguageId) => getQuestionEntry(cpId, questionLanguageId, "en").difficulty === difficultyBand)
    : ids;
  const source = filtered.length > 0 ? filtered : ids;
  return source[stableBucket(seed, source.length)]!;
}

function arraysEqual(left: readonly string[], right: readonly string[]) {
  return left.length === right.length && left.every((value, index) => value === right[index]);
}

function selectCompatibleQuestionLanguageId(
  cpId: Pct001CanonicalProblemId,
  language: Pct001Language,
  requestedQuestionLanguageId: string,
  seed: string,
) {
  if (language === "en") {
    return getQuestionLanguageIds(cpId, "en").includes(requestedQuestionLanguageId) ? requestedQuestionLanguageId : null;
  }

  if (!isQlLocalized("PCT-001", requestedQuestionLanguageId, language)) {
    return null;
  }

  const requestedRegistryEntry = getTaskRegistryEntry(cpId, requestedQuestionLanguageId);
  const requestedDifficulty = getQuestionEntry(cpId, requestedQuestionLanguageId, "en").difficulty;
  const compatibleIds = getCommonQuestionLanguageIds(cpId).filter((questionLanguageId) => {
    const sharedRegistryEntry = getTaskRegistryEntry(cpId, questionLanguageId);
    return (
      sharedRegistryEntry.taskKind === requestedRegistryEntry.taskKind &&
      sharedRegistryEntry.answerType === requestedRegistryEntry.answerType &&
      arraysEqual(sharedRegistryEntry.requiredVariables, requestedRegistryEntry.requiredVariables) &&
      getQuestionEntry(cpId, questionLanguageId, "en").difficulty === requestedDifficulty
    );
  });

  if (compatibleIds.length === 0) return null;
  return compatibleIds[stableBucket(`${seed}:compatible`, compatibleIds.length)]!;
}

function selectSemanticContext(cpId: Pct001CanonicalProblemId, seed: string): Pct001SemanticContext {
  const scenario = PCT_001_LIBRARY_REGISTRY.semantic.scenarioMap[cpId] || "school";
  const domain = PCT_001_LIBRARY_REGISTRY.semantic.library.domains[scenario];
  const freqModel = PCT_001_LIBRARY_REGISTRY.semantic.frequencyModel;

  const getWeight = (entity: any) => {
    const freq = freqModel.assignments[entity.id] || entity.frequency || "common";
    return freqModel.probabilities[freq] || 0.1;
  };

  const entities: Record<string, any> = {};
  const availableEntities = domain.entities;

  // Pick primary entity
  const primary = pickWeighted(availableEntities, getWeight, `${seed}:primary`);
  entities.primary = primary;

  // Pick secondary based on compatibility if available
  const allowed = PCT_001_LIBRARY_REGISTRY.semantic.compatibilityMap.allowed_pairings[primary.id];
  if (allowed && allowed.length > 0) {
    const secondaryList = availableEntities.filter((e: any) => allowed.includes(e.id));
    if (secondaryList.length > 0) {
      entities.secondary = pickWeighted(secondaryList, getWeight, `${seed}:secondary`);
    }
  }

  // Fallback if secondary not picked or need more
  if (!entities.secondary && availableEntities.length > 1) {
    const others = availableEntities.filter((e: any) => e.id !== primary.id);
    entities.secondary = pickWeighted(others, getWeight, `${seed}:fallback_secondary`);
  }

  return { scenario, entities };
}

export function generatePct001Parameters(cpId: Pct001CanonicalProblemId, input: Pct001ParameterInput = {}): Pct001Parameters {
  const language = input.language ?? "en";
  const seed = input.seed ?? `PCT-001:${cpId}`;
  const selectableQuestionLanguageIds = getSelectableQuestionLanguageIds(cpId, language);
  if (selectableQuestionLanguageIds.length === 0) {
    throw new Error(`No localized question languages available for ${language}:${cpId} in PCT-001.`);
  }
  if (input.questionLanguageId && !isQlLocalized("PCT-001", input.questionLanguageId, language)) {
    throw new Error(`Question language ${input.questionLanguageId} is not localized for ${language} in PCT-001.`);
  }
  const questionLanguageId =
    input.questionLanguageId && selectableQuestionLanguageIds.includes(input.questionLanguageId)
      ? input.questionLanguageId
      : input.questionLanguageId
        ? (selectCompatibleQuestionLanguageId(cpId, language, input.questionLanguageId, seed) ??
          selectQuestionLanguageId(cpId, language, `${seed}:ql`, input.difficultyBand))
        : selectQuestionLanguageId(cpId, language, `${seed}:ql`, input.difficultyBand);
  const englishQuestionEntry = getQuestionEntry(cpId, questionLanguageId, "en");
  const questionEntry = getQuestionEntry(cpId, questionLanguageId, language);
  const difficultyBand = englishQuestionEntry.difficulty;
  const taskKind = getTaskKind(cpId, questionLanguageId);
  const answerType = getAnswerType(cpId, questionLanguageId);
  const requiredVariables = getRequiredVariables(cpId, questionLanguageId);
  const semanticContext = selectSemanticContext(cpId, seed);
  const valueSeed = `${seed}:${questionLanguageId}`;
  const variables = constrainVariables(
    taskKind,
    buildRequiredVariables(requiredVariables, difficultyBand, valueSeed),
    difficultyBand,
    valueSeed,
    englishQuestionEntry.template,
    questionLanguageId,
  );

  return {
    archetypeId: PCT_001_ARCHETYPE_ID,
    canonicalProblemId: cpId,
    questionId: `${cpId}:${questionLanguageId}:${stableBucket(seed, 100000)}`,
    questionLanguageId,
    explanationId: getExplanationId(cpId),
    language,
    difficultyBand,
    taskKind,
    answerType,
    requiredVariables,
    variables,
    semanticContext,
    sourceTrace: {
      questionLanguageSource: `question-language.${language}.json`,
      explanationSource: `explanation.${language}.json`,
      variableRangeSource: "variable-ranges.library.json",
      semanticSource: "percentage-semantic-library.json",
    },
  };
}

export function getPct001ActiveCanonicalProblemIds() {
  return [...PCT_001_CP_IDS] as Pct001CanonicalProblemId[];
}
