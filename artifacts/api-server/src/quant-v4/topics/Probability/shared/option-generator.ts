import { eventAlternatives, finiteAlternatives } from "./misconceptions";
import { drawFamily } from "./successive-steps";
import { cardCounts } from "./card-deck";
import { finiteWork } from "./finite-experiments";
import { reverseCounts } from "./classical-reverse";
import type { GeneratedOptions, GeneratedParameters, ProbabilityAnswer, ProbabilityTaskRegistryEntry, SolvedProbability } from "./types";
import { combinationCount, permutationCount } from "./combinatorial-counter";
import { answerText, complementRational, isProbability, rational } from "./rational";
import { seededRandom, shuffleRandom } from "./random";

type Candidate = { text: string; label: string };

export function generateProbabilityOptions(entry: ProbabilityTaskRegistryEntry, parameters: GeneratedParameters, solved: SolvedProbability, seed: string, optionCount: 4 | 5 = 4): GeneratedOptions {
  const correct = answerText(solved.answer), candidates: Candidate[] = [], needed = optionCount - 1;
  const add = (answer: ProbabilityAnswer, label: string) => {
    const value = answerText(answer);
    if (value !== correct && !candidates.some((item) => item.text === value)) candidates.push({ text: value, label });
  };
  const addCount = (value: bigint, label: string) => { if (value >= 0n) add({ kind: "COUNT", exact: value }, label); };
  const addProbability = (numerator: bigint | number, denominator: bigint | number, label: string) => {
    if (BigInt(denominator) <= 0n) return;
    const value = rational(numerator, denominator);
    if (isProbability(value)) add({ kind: "PROBABILITY", exact: value, preferredDisplay: "FRACTION" }, label);
  };

  eventAlternatives(entry, parameters, solved, addProbability, addCount);
  if (entry.cpId === "PRB-CP-007") {
    const hits = Number(solved.evidence.favourableOutcomeCount);
    const total = Number(solved.evidence.totalOutcomeCount);
    if (solved.answer.kind === "COUNT") {
      const unit = total / Number(parameters.denominator);
      addCount(BigInt(parameters.numerator as number), "READ_NUMERATOR");
      addCount(BigInt(total - hits), "COUNTED_UNCERTIFIED");
      addCount(BigInt(unit), "COUNTED_ONE_PART");
      addCount(BigInt(Number(parameters.denominator)), "READ_DENOMINATOR");
      addCount(BigInt(total), "ENTIRE_SHORTLIST");
      if (hits > unit) addCount(BigInt(hits - unit), "MISSED_ONE_PART");
      addCount(BigInt(hits + unit), "EXTRA_PART");
    } else {
      if (parameters.upper) {
        const upper = Number(parameters.upper), allMultiples = Math.floor(upper / Number(parameters.targetDivisor));
        addProbability(allMultiples,total,"INCLUDED_ODD_MULTIPLES");
        addProbability(hits,upper,"USED_FULL_RANGE");
        addProbability(allMultiples,upper,"IGNORED_CONDITION");
      } else if (parameters.red) {
        addProbability(hits+1,total+1,"USED_ORIGINAL_BAG");
        addProbability(hits,total+1,"KEPT_ORIGINAL_TOTAL");
        addProbability(hits+1,total,"KEPT_ORIGINAL_RED");
      } else if (parameters.conditionCount) {
        addProbability(hits,52,"USED_WHOLE_DECK");
        addProbability(3,12,"COUNTED_ONE_SUIT");
        addProbability(4,12,"COUNTED_ONE_RANK");
        addProbability(1,12,"ONE_FACE_CARD");
        addProbability(hits,16,"INCLUDED_ACES");
      } else if (entry.solveMode === "findConditionalFromTwoWayTable") {
        const excluded = Number(parameters.englishOnly) + Number(parameters.neither);
        addProbability(hits,total+excluded,"USED_ORIGINAL_TOTAL");
        if (excluded>hits) addProbability(hits,excluded,"USED_EXCLUDED_GROUP");
        addProbability(total,total+excluded,"ONLY_CHECKED_FIRST_CONDITION");
      }
      addProbability(total-hits,total,"USED_COMPLEMENT");
      addProbability(1,total,"ONE_ITEM_ONLY");
      addProbability(hits,total-hits,"USED_ODDS");
      addProbability(hits,total+hits,"DOUBLE_COUNTED_MATCHES");
    }
  } else if (entry.cpId === "PRB-CP-006") {
    const r = Number(parameters.red), b = Number(parameters.blue), n = r + b;
    const family = drawFamily(entry.solveMode);
    const replace = entry.replacementPolicy === "WITH_REPLACEMENT";
    const total = n * (replace ? n : n - 1);
    // Recalculate the same event with the opposite replacement rule.
    const otherTotal = n * (replace ? n - 1 : n);
    const rr = r * (replace ? r - 1 : r), bb = b * (replace ? b - 1 : b);
    const wrong = family === "same" ? rr + bb : family === "different" ? 2*r*b
      : family === "ordered" ? r*b : family === "atLeast" ? otherTotal - bb : rr;
    addProbability(wrong, otherTotal, "REVERSED_REPLACEMENT");
    if (family === "same" || family === "different" || family === "atLeast") {
      addProbability(total - Number(solved.evidence.favourableOutcomeCount), total, "USED_COMPLEMENT");
    }
    if (family === "ordered" || family === "atLeast") addProbability(2*r*b, total, "ONE_OF_EACH");
    if (family === "different") addProbability(r*b, total, "COUNT_ONE_ORDER_ONLY");
    if (family === "same" || family === "atLeast") addProbability(r*(replace ? r : r-1),total,"BOTH_RED_ONLY");
    if (family === "same") addProbability(b*(b-1),total,"BOTH_BLUE_ONLY");
    addProbability(r, n, "USED_FIRST_RED_ONLY");
    addProbability(r*b, total, "RED_THEN_BLUE");
    addProbability(b, n, "USED_FIRST_BLUE_ONLY");
    addProbability(r*(r-1), n*n, "REDUCED_RED_BUT_NOT_TOTAL");
    addProbability(b*b, n*n, "TWO_BLUE_WITH_REPLACEMENT");
    addProbability(r*r, n*(n-1), "REDUCED_TOTAL_BUT_NOT_RED");
  } else if (entry.cpId === "PRB-CP-005") {
    const r = Number(parameters.red), b = Number(parameters.blue), n = r + b, d = Number(parameters.draw);
    const fraction = rational(r, n);
    if (solved.answer.kind === "COUNT") {
      addCount(fraction.numerator, "READ_NUMERATOR");
      addCount(BigInt(b), "COUNTED_BLUE");
      addCount(BigInt(n) / fraction.denominator, "COUNTED_ONE_PART");
      addCount(fraction.denominator, "READ_DENOMINATOR");
      addCount(BigInt(n), "ALL_BALLS");
    } else if (d === 1) {
      addProbability(b, n, "COUNTED_BLUE");
      addProbability(r, n - 1, "REMOVED_ONE_TOO_EARLY");
      addProbability(r,b,"USED_ODDS");
      addProbability(1,2,"ASSUMED_EQUAL_COLOURS");
      addProbability(1,n,"ONE_BALL_ONLY");
      addProbability(r - 1, n, "OMITTED_ONE_RED");
      addProbability(r + 1, n, "EXTRA_RED");
      addProbability(r, n + 1, "EXTRA_ITEM");
    } else {
      const total = combinationCount(n, d), red = combinationCount(r,d), blue = combinationCount(b,d);
      const hits = solved.evidence.favourableOutcomeCount!;
      addProbability(total - hits, total, "USED_COMPLEMENT");
      const withReplacement = entry.solveMode === "findSimultaneousSameTypeProbability" ? r**d + b**d
        : entry.solveMode === "findSimultaneousDifferentTypeProbability" ? n**d - r**d - b**d
        : entry.solveMode === "findAtLeastOneObjectOfType" ? n**d - b**d
        : entry.solveMode === "findNoObjectOfTypeProbability" ? b**d
        : d * r**Number(parameters.exactRed) * b**(d-Number(parameters.exactRed));
      addProbability(withReplacement, n**d, "ASSUMED_REPLACEMENT");
      if (entry.solveMode === "findAtLeastOneObjectOfType" || d === 3) {
        addProbability(r * Number(combinationCount(b,d-1)), total, "ONLY_ONE_RED");
      }
      addProbability(red, total, "ONLY_RED");
      addProbability(blue, total, "ONLY_BLUE");
      addProbability(r,n,"USED_SINGLE_DRAW");
      addProbability(hits,total * 2n,"COUNTED_ORDERS_IN_TOTAL_ONLY");
      addProbability(b,n,"USED_SINGLE_BLUE");
      addProbability(red + blue, total, "SAME_COLOUR_ONLY");
    }
  } else if (entry.cpId === "PRB-CP-004") {
    for (const count of cardCounts(parameters).slice(1)) {
      const label = "DECK_COUNT_" + count;
      if (solved.answer.kind === "COUNT") addCount(BigInt(count), label);
      else addProbability(count, 52, label);
    }
  } else if (solved.answer.kind === "COUNT") {
    const value = solved.answer.exact;
    if (entry.cpId === "PRB-CP-001") {
      const total = BigInt(parameters.total as number);
      const favourable = BigInt(parameters.favourable as number);
      const fraction = rational(favourable, total);
      if (entry.solveMode === "findMissingEventCountFromProbability") {
        const { added, unit, a, b, losers, gap } = reverseCounts(parameters);
        if (!losers) {
          addCount(value + BigInt(added), "FORGOT_ADDED_WINNERS");
          if (gap) addCount(BigInt(unit * (b - 2 * a)), "USED_FINAL_GAP");
          addCount(value + 2n * BigInt(added), "ADDED_INSTEAD_OF_SUBTRACTING");
        }
        addCount(BigInt(unit), "COUNTED_ONE_PART");
        addCount(BigInt(unit * (a - 1)), "COUNTED_ONE_PART_TOO_FEW");
        addCount(BigInt(unit * (a + 1)), "COUNTED_ONE_PART_TOO_MANY");
        addCount(total - favourable, "USED_COMPLEMENT_COUNT");
        addCount(total, "USED_TOTAL_INSTEAD_OF_REQUIRED_COUNT");
      } else if (entry.solveMode === "findTotalOutcomeCount") {
        addCount(total - favourable, "USED_REMAINING_COUNT");
        addCount(favourable + total, "ADDED_FAVOURABLE_TWICE");
        addCount(favourable * fraction.denominator, "IGNORED_NUMERATOR");
        addCount(total / fraction.denominator, "COUNTED_ONE_PART");
        addCount(favourable, "USED_GIVEN_COUNT");
        addCount(total + total/fraction.denominator, "ADDED_EXTRA_PART");
        addCount(favourable + fraction.denominator, "ADDED_DENOMINATOR");
      } else {
        addCount(total - favourable, "USED_COMPLEMENT_COUNT");
        addCount(total / fraction.denominator, "COUNTED_ONE_PART");
        addCount(fraction.numerator, "USED_NUMERATOR_AS_COUNT");
        addCount(fraction.denominator, "USED_DENOMINATOR_AS_COUNT");
        addCount(total, "USED_FULL_SET");
        addCount(total-fraction.numerator,"SUBTRACTED_NUMERATOR");
        addCount(total-fraction.denominator,"SUBTRACTED_DENOMINATOR");
      }
    }
    if (solved.evidence.totalOutcomeCount !== undefined) addCount(solved.evidence.totalOutcomeCount, "USED_TOTAL_INSTEAD_OF_REQUIRED_COUNT");
    if (typeof parameters.probabilityNumerator === "number") addCount(BigInt(parameters.probabilityNumerator), "USED_NUMERATOR_AS_COUNT");
  } else if (solved.answer.kind === "PROBABILITY") {
    const exact = solved.answer.exact;
    if (parameters.finiteCase) {
      if (entry.cpId === "PRB-CP-002") add({ kind: "PROBABILITY", exact: complementRational(exact), preferredDisplay: "FRACTION" }, "FORGET_COMPLEMENT");
      const { partial, total, hits } = finiteWork(parameters);
      addProbability(partial, total, "PARTIAL_EVENT_COUNT");
      finiteAlternatives(parameters,hits,total,addProbability);
    } else if (entry.cpId === "PRB-CP-002") {
      if (parameters.firstDenominator) {
        const x = Number(parameters.firstDenominator), y = Number(parameters.secondDenominator);
        addProbability(1, x * y, "FORGET_COMPLEMENT");
        addProbability((x - 1) * (y - 1), x * y, "BOTH_INSTEAD_OF_EITHER");
        addProbability(x + y - 2, x * y, "EXACTLY_ONE_ALARM");
        addProbability(x + y, x * y, "ADDED_FAILURE_RATES");
      } else if (parameters.trials) {
        const n = Number(parameters.trials), k = Number(parameters.k);
        const total = 2 ** n, hits = Number(solved.evidence.favourableOutcomeCount);
        addProbability(total - hits, total, "USED_COMPLEMENT");
        if (entry.solveMode === "findAtMostKSuccessSmallCase") {
          const exactly = Number(combinationCount(n, k));
          addProbability(exactly, total, "EXACTLY_INSTEAD_OF_AT_MOST");
          addProbability(hits - exactly, total, "STRICTLY_LESS_THAN");
        }
        addProbability(n, total, "COUNT_ONLY_ONE_HEAD");
        addProbability(1, total, "COUNT_ONE_ORDER_ONLY");
        addProbability(2, total, "ALL_FACES_IDENTICAL");
        addProbability(1, n + 1, "HEAD_COUNTS_EQUALLY_LIKELY");
        addProbability(hits, 2 * total, "COUNT_EXTRA_TOSS");
        addProbability(total - 1, total, "AT_LEAST_ONE_HEAD");
      } else {
        const a = Number(parameters.givenNumerator), b = Number(parameters.givenDenominator);
        addProbability(a, b, "FORGET_COMPLEMENT");
        addProbability(1,b,"ONE_PART_ONLY");
        addProbability(b-a,a,"USED_ODDS");
        addProbability(a,b-a,"REVERSED_ODDS");
        addProbability((b-a)**2,b*b,"TWO_FAILURES");
        addProbability(1,2,"ASSUMED_EQUAL_OUTCOMES");
        addProbability(b-1,b,"SUBTRACTED_ONE_PART");
      }
    }
    if (parameters.state || entry.solveMode === "findDirectProbability" || parameters.sectors) {
      const n = Number(parameters.n ?? parameters.sectors ?? parameters.total);
      const h = Number(parameters.favourable ?? parameters.favourableSectors);
      addProbability(n-h,n,"USED_COMPLEMENT");
      addProbability(h,n-h,"USED_ODDS");
      addProbability(1,n,"ONE_ITEM_ONLY");
      addProbability(1,2,"ASSUMED_EQUAL_OUTCOMES");
      addProbability(n-1,n,"ALL_BUT_ONE");
      addProbability(h,n+h,"DOUBLE_COUNTED_MATCHES");
      addProbability(h,n-1,"REMOVED_ONE_TOO_EARLY");
    }
    if (entry.solveMode === "findProbabilityFromSimpleFrequencyTable") {
      const colours = ["red", "blue", "green"];
      const total = colours.reduce((sum, key) => sum + Number(parameters[key]), 0);
      const target = Number(parameters[String(parameters.target)]);
      // Try different mistakes before repeating one for a second colour.
      const others = colours.filter(key => key !== parameters.target).map(key => Number(parameters[key]));
      for (const other of others) {
        addProbability(target, total - other, "OMIT_CATEGORY_FROM_TOTAL");
        addProbability(other, total, "USE_WRONG_CATEGORY");
        addProbability(1, colours.length, "ASSUMED_EQUAL_COLOURS");
        addProbability(total - target, total, "USED_COMPLEMENT");
        addProbability(1, total, "COUNTED_ONE_ITEM");
        addProbability(target, total+target, "COUNTED_TARGET_TWICE");
      }
    }
    add({ kind: "PROBABILITY", exact: complementRational(exact), preferredDisplay: "FRACTION" }, "USED_COMPLEMENT");
    if (entry.cpId === "PRB-CP-001" && (parameters.state === "POSSIBLE" || entry.solveMode === "findDirectProbability")) {
      // Count errors happen before reducing the fraction, e.g. 14/30, not 0/2.
      const all = Number(parameters.n ?? parameters.total);
      const hits = Number(parameters.favourable);
      addProbability(hits + 1, all, "COUNTED_EXTRA_OUTCOME");
      addProbability(hits - 1, all, "MISSED_ONE_OUTCOME");
      addProbability(hits, all + 1, "INCLUDED_EXTRA_ITEM");
      addProbability(hits, all - 1, "EXCLUDED_ONE_ITEM");
    }

    if (parameters.trials) addProbability(2,Number(parameters.trials)+1,"TWO_HEAD_COUNTS_EQUALLY_LIKELY");
    if (parameters.men && parameters.committeeSize && solved.evidence.favourableOutcomeCount !== undefined) {
      addProbability(solved.evidence.favourableOutcomeCount, permutationCount(Number(parameters.men)+Number(parameters.women), Number(parameters.committeeSize)), "PERMUTATION_DENOMINATOR");
    }
  }

  if (new Set(candidates.map(c => c.label)).size < needed) throw new Error(`Unable to construct ${needed} distractors for ${entry.qlId}: ${correct}`);
  const selectedDistractors: Candidate[] = [];
  for (const strategy of entry.distractorStrategyIds) {
    const candidate = candidates.find((item) => item.label === strategy && !selectedDistractors.some((chosen) => chosen.text === item.text));
    if (candidate) selectedDistractors.push(candidate);
  }
  for (const candidate of candidates) {
    if (selectedDistractors.length >= needed) break;
    if (!selectedDistractors.some((chosen) => chosen.label === candidate.label || chosen.text === candidate.text)) selectedDistractors.push(candidate);
  }

  const selected = [{ text: correct, label: "CORRECT" }, ...selectedDistractors.slice(0, needed)];
  const shuffled = shuffleRandom(seededRandom(`${seed}:${entry.qlId}:${optionCount}:options`), selected);
  return { options: shuffled.map((item) => item.text), correctIndex: shuffled.findIndex((item) => item.label === "CORRECT"), labels: shuffled.map((item) => item.label) };
}
