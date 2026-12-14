import { experimentSteps } from "./experiment-steps";
import { explainClassical } from "./classical-reasons";
import { complementSteps } from "./complement-steps";
import type { GeneratedParameters, ProbabilityTaskRegistryEntry, SolvedProbability } from "./types";
import { rational, rationalText } from "./rational";

const numberValue = (parameters: GeneratedParameters, key: string, fallback = 0): number => {
  const value = parameters[key];
  return typeof value === "number" ? value : fallback;
};

const textValue = (parameters: GeneratedParameters, key: string, fallback = ""): string => {
  const value = parameters[key];
  return typeof value === "string" ? value : fallback;
};

const fraction = (numerator: number | bigint, denominator: number | bigint): string => rationalText(rational(numerator, denominator));
const plural = (count: number, singular: string, pluralForm = `${singular}s`): string => count === 1 ? singular : pluralForm;
const tidy = (value: string): string => value.replace(/\s+/g, " ").replace(/\s+([?.!,])/g, "$1").trim();

function choose(total: number, selected: number): number {
  if (selected < 0 || selected > total) return 0;
  let result = 1;
  for (let index = 1; index <= Math.min(selected, total - selected); index += 1) {
    result = (result * (total - index + 1)) / index;
  }
  return Math.round(result);
}

function factorial(value: number): number {
  let result = 1;
  for (let current = 2; current <= value; current += 1) result *= current;
  return result;
}

function qlNumber(entry: ProbabilityTaskRegistryEntry): number {
  const match = entry.qlId.match(/(\d+)$/);
  return match ? Number(match[1]) : 0;
}

function variant(entry: ProbabilityTaskRegistryEntry, count: number): number {
  return qlNumber(entry) % count;
}

function seriesVariant(entry: ProbabilityTaskRegistryEntry, stride: number, count: number): number {
  return Math.floor(qlNumber(entry) / stride) % count;
}

function probabilityLine(favourable: number | bigint | string, total: number | bigint | string, answer: string): string {
  const raw = `${favourable}/${total}`;
  return raw === answer
    ? `Therefore, the required probability is ${answer}.`
    : `Therefore, the required probability is ${raw} = ${answer}.`;
}

interface ObjectContext {
  container: string;
  item: string;
  singular: string;
  selectionVerb: string;
}

function frequencyContext(entry: ProbabilityTaskRegistryEntry): ObjectContext {
  const contexts: ObjectContext[] = [
    { container: "A bag", item: "balls", singular: "ball", selectionVerb: "drawn" },
    { container: "A box", item: "pens", singular: "pen", selectionVerb: "selected" },
    { container: "A jar", item: "marbles", singular: "marble", selectionVerb: "selected" },
    { container: "A pouch", item: "coloured stones", singular: "stone", selectionVerb: "drawn" },
  ];
  return contexts[variant(entry, contexts.length)]!;
}

function definiteContainer(container: string): string {
  return container.replace(/^A /, "The ");
}

interface GroupContext {
  subjectA: string;
  subjectB: string;
  groupNoun: string;
  action: string;
}

function groupContext(entry: ProbabilityTaskRegistryEntry): GroupContext {
  const contexts: GroupContext[] = [
    { subjectA: "Mathematics", subjectB: "English", groupNoun: "students", action: "passed" },
    { subjectA: "Quantitative Aptitude", subjectB: "Reasoning", groupNoun: "candidates", action: "qualified in" },
    { subjectA: "cricket", subjectB: "football", groupNoun: "students", action: "play" },
    { subjectA: "Section A", subjectB: "Section B", groupNoun: "candidates", action: "cleared" },
  ];
  return contexts[seriesVariant(entry, 8, contexts.length)]!;
}

function groupAction(context: GroupContext, count: number, subject: string): string {
  if (context.action === "play") return `${count} ${context.groupNoun} play ${subject}`;
  if (context.action === "qualified in") return `${count} ${context.groupNoun} qualified in ${subject}`;
  if (context.action === "cleared") return `${count} ${context.groupNoun} cleared ${subject}`;
  return `${count} ${context.groupNoun} passed ${subject}`;
}

function renderEventGroupStem(entry: ProbabilityTaskRegistryEntry, parameters: GeneratedParameters): string {
  const mode = entry.solveMode;
  const total = numberValue(parameters, "total"), a = numberValue(parameters, "aCount"), b = numberValue(parameters, "bCount"), both = numberValue(parameters, "overlap");
  const context = groupContext(entry);
  const singular = context.groupNoun.slice(0, -1);
  const aText = groupAction(context, a, context.subjectA);
  const bText = groupAction(context, b, context.subjectB);

  const bothText = context.action === "play"
    ? `${both} ${context.groupNoun} play both ${context.subjectA} and ${context.subjectB}`
    : context.action === "qualified in"
      ? `${both} ${context.groupNoun} qualified in both ${context.subjectA} and ${context.subjectB}`
      : context.action === "cleared"
        ? `${both} ${context.groupNoun} cleared both ${context.subjectA} and ${context.subjectB}`
        : `${both} ${context.groupNoun} passed both ${context.subjectA} and ${context.subjectB}`;

  const atLeastOne = context.action === "play"
    ? `plays at least one of the two games`
    : context.action === "qualified in"
      ? `qualified in at least one of the two sections`
      : context.action === "cleared"
        ? `cleared at least one of the two sections`
        : `passed at least one of the two subjects`;

  const bothTarget = context.action === "play"
    ? `plays both games`
    : context.action === "qualified in"
      ? `qualified in both sections`
      : context.action === "cleared"
        ? `cleared both sections`
        : `passed both subjects`;

  const exactlyOne = context.action === "play"
    ? `plays exactly one of the two games`
    : context.action === "qualified in"
      ? `qualified in exactly one of the two sections`
      : context.action === "cleared"
        ? `cleared exactly one of the two sections`
        : `passed exactly one of the two subjects`;

  const neither = context.action === "play"
    ? `plays neither game`
    : context.action === "qualified in"
      ? `qualified in neither section`
      : context.action === "cleared"
        ? `cleared neither section`
        : `passed neither subject`;

  if (mode === "findUnionProbability") {
    return `In a group of ${total} ${context.groupNoun}, ${aText}, ${bText}, and ${bothText}. What is the probability that a randomly selected ${singular} ${atLeastOne}?`;
  }
  if (mode === "findIntersectionProbability") {
    return `In a group of ${total} ${context.groupNoun}, ${bothText}. What is the probability that a randomly selected ${singular} ${bothTarget}?`;
  }
  if (["findExactlyOneOfTwoEvents", "findMixedEventExpressionProbability"].includes(mode)) {
    return `In a group of ${total} ${context.groupNoun}, ${aText}, ${bText}, and ${bothText}. What is the probability that a randomly selected ${singular} ${exactlyOne}?`;
  }
  if (mode === "findNeitherEventProbability") {
    return `In a group of ${total} ${context.groupNoun}, ${aText}, ${bText}, and ${bothText}. What is the probability that a randomly selected ${singular} ${neither}?`;
  }
  const union = a + b - both;
  return `For a group of ${total} ${context.groupNoun}, P(${context.subjectA}) = ${fraction(a, total)}, P(${context.subjectB}) = ${fraction(b, total)}, and P(${context.subjectA} or ${context.subjectB}) = ${fraction(union, total)}. Find P(${context.subjectA} and ${context.subjectB}).`;
}
export function remodelProbabilityStem(
  entry: ProbabilityTaskRegistryEntry,
  parameters: GeneratedParameters,
  _solved: SolvedProbability,
  baseStem: string,
): string {
  const mode = entry.solveMode;

  if (mode === "findProbabilityFromSimpleFrequencyTable") {
  const red = numberValue(parameters, "red"), blue = numberValue(parameters, "blue"), green = numberValue(parameters, "green");
  const target = textValue(parameters, "target", "red");
  const context = frequencyContext(entry);
  return tidy(`${context.container} contains ${red} red, ${blue} blue and ${green} green ${context.item === "coloured stones" ? "stones" : context.item}. One ${context.singular} is ${context.selectionVerb} at random. What is the probability that it is ${target}?`);
}

  if (mode === "findNumberRangePropertyProbability") {
    const lower = numberValue(parameters, "lower", 1), upper = numberValue(parameters, "upper");
    const property = textValue(parameters, "property");
    let condition = property.toLowerCase();
    if (property === "GREATER_THAN") condition = `greater than ${numberValue(parameters, "threshold")}`;
    if (property === "LESS_THAN") condition = `less than ${numberValue(parameters, "threshold")}`;
    if (property === "DIVISIBLE") condition = `divisible by ${numberValue(parameters, "divisor")}`;
    return `One ticket is drawn at random from tickets numbered consecutively from ${lower} to ${upper}. What is the probability that its number is ${condition}?`;
  }

  if (mode === "findRandomArrangementPropertyProbability") {
    const people = numberValue(parameters, "people");
    const form = seriesVariant(entry, 8, 3);
    if (form === 0) return `${people} candidates stand in a queue in a random order. What is the probability that a specified candidate occupies the first position?`;
    if (form === 1) return `${people} people are arranged randomly in a line. Find the probability that a particular person is at the front of the line.`;
    return `A random ordering is formed from ${people} candidates. What is the probability that a specified candidate appears first?`;
  }

  if (mode === "findTogetherOrApartProbability") {
    const people = numberValue(parameters, "people"), apart = textValue(parameters, "relation", "TOGETHER") === "APART";
    const relation = apart ? "not adjacent" : "adjacent";
    const form = seriesVariant(entry, 8, 3);
    if (form === 0) return `${people} people are arranged at random in a line. What is the probability that two specified people are ${relation}?`;
    if (form === 1) return `A random linear arrangement is formed from ${people} distinct people. Find the probability that two specified people are ${relation}.`;
    return `${people} distinct people stand in a randomly ordered row. What is the probability that two specified people are ${relation}?`;
  }

  const eventModes = [
    "findUnionProbability", "findIntersectionProbability", "findExactlyOneOfTwoEvents", "findMixedEventExpressionProbability",
    "findNeitherEventProbability", "findMissingIntersectionOrUnionProbability",
  ];
  if (eventModes.includes(mode)) return tidy(renderEventGroupStem(entry, parameters));

  if (mode === "findMutuallyExclusiveUnion") {
    const pA = fraction(numberValue(parameters, "aNumerator"), numberValue(parameters, "aDenominator", 1));
    const pB = fraction(numberValue(parameters, "bNumerator"), numberValue(parameters, "bDenominator", 1));
    const form = seriesVariant(entry, 8, 3);
    if (form === 0) return `A candidate can receive Scholarship A or Scholarship B, but not both. If the probabilities are ${pA} and ${pB}, what is the probability that the candidate receives either scholarship?`;
    if (form === 1) return `A customer chooses either Plan A or Plan B, and the two choices are mutually exclusive. If P(A) = ${pA} and P(B) = ${pB}, find the probability of choosing one of the two plans.`;
    return `Two awards A and B cannot be received together. Their probabilities are ${pA} and ${pB}. Find the probability of receiving A or B.`;
  }

  if (mode === "findIndependentIntersection") {
    const pA = fraction(numberValue(parameters, "aNumerator"), numberValue(parameters, "aDenominator", 1));
    const pB = fraction(numberValue(parameters, "bNumerator"), numberValue(parameters, "bDenominator", 1));
    const form = seriesVariant(entry, 8, 3);
    if (form === 0) return `A machine independently passes a mechanical test with probability ${pA} and an electrical test with probability ${pB}. What is the probability that it passes both tests?`;
    if (form === 1) return `A candidate clears Section A with probability ${pA} and Section B with probability ${pB}. The two results are independent. Find the probability that the candidate clears both sections.`;
    return `Two independent events A and B have probabilities ${pA} and ${pB}. What is the probability that both events occur?`;
  }

  return tidy(baseStem);
}

function committeeAndArrangementExplanation(entry: ProbabilityTaskRegistryEntry, parameters: GeneratedParameters, solved: SolvedProbability, base: string[]): string[] {
  const mode = entry.solveMode;
  if (["findSelectionProbabilityUsingCombination", "findCommitteeCompositionProbability", "findRestrictedSelectionProbability", "findReverseCountFromProbability"].includes(mode) && entry.cpId === "PRB-CP-008") {
    const men = numberValue(parameters, "men"), women = numberValue(parameters, "women"), size = numberValue(parameters, "committeeSize"), requiredWomen = numberValue(parameters, "requiredWomen", 1);
    const totalPeople = men + women, totalCommittees = choose(totalPeople, size);
    if (mode === "findRestrictedSelectionProbability") {
      const allMen = choose(men, size), favourable = totalCommittees - allMen;
      return [
        `There are C(${totalPeople},${size}) = ${totalCommittees} possible committees.`,
        `Use the complement: committees with no woman = C(${men},${size}) = ${allMen}.`,
        `Hence, favourable committees = ${totalCommittees} - ${allMen} = ${favourable}, giving probability ${solved.exactDisplay}.`,
      ];
    }
    const favourable = choose(women, requiredWomen) * choose(men, size - requiredWomen);
    if (mode === "findReverseCountFromProbability") {
      return [
        `Choose ${requiredWomen} ${plural(requiredWomen, "woman", "women")} from ${women} and ${size - requiredWomen} ${plural(size - requiredWomen, "man", "men")} from ${men}.`,
        `Required committees = C(${women},${requiredWomen}) × C(${men},${size - requiredWomen}) = ${favourable}.`,
        `Therefore, the required count is ${solved.exactDisplay}.`,
      ];
    }
    return [
      `The total number of committees is C(${totalPeople},${size}) = ${totalCommittees}.`,
      `For the required composition, choose ${requiredWomen} from ${women} women and ${size - requiredWomen} from ${men} men: C(${women},${requiredWomen}) × C(${men},${size - requiredWomen}) = ${favourable}.`,
      probabilityLine(favourable, totalCommittees, solved.exactDisplay),
    ];
  }

  if (mode === "findRandomArrangementPropertyProbability") {
    const people = numberValue(parameters, "people");
    return [
      `Each of the ${people} candidates can occupy the first position in the queue.`,
      `Only one of these ${people} possibilities places the specified candidate first.`,
      probabilityLine(1, people, solved.exactDisplay),
    ];
  }

  if (mode === "findTogetherOrApartProbability") {
    const people = numberValue(parameters, "people"), apart = textValue(parameters, "relation", "TOGETHER") === "APART";
    const total = factorial(people), adjacent = 2 * factorial(people - 1);
    if (apart) {
      return [
        `There are ${people}! = ${total} unrestricted arrangements.`,
        `If the two specified candidates are treated as one block, adjacent arrangements = 2 × ${people - 1}! = ${adjacent}.`,
        `Non-adjacent arrangements = ${total} - ${adjacent} = ${total - adjacent}, so the probability is ${solved.exactDisplay}.`,
      ];
    }
    return [
      `There are ${people}! = ${total} unrestricted arrangements.`,
      `Treat the two specified candidates as one block; the block can be internally ordered in 2 ways. Thus, adjacent arrangements = 2 × ${people - 1}! = ${adjacent}.`,
      probabilityLine(adjacent, total, solved.exactDisplay),
    ];
  }

  if (mode === "findPositionRestrictionProbability") {
    const men = numberValue(parameters, "men"), women = numberValue(parameters, "women"), total = men + women;
    return [
      `Any of the ${total} people can receive the first post.`,
      `${women} of these ${total} people are women, and the remaining posts do not affect who receives the first post.`,
      probabilityLine(women, total, solved.exactDisplay),
    ];
  }

  if (mode === "findNumberFormationProbability") {
    const minDigit = numberValue(parameters, "minDigit", 1), maxDigit = numberValue(parameters, "maxDigit"), length = numberValue(parameters, "length");
    const digits = maxDigit - minDigit + 1;
    const evenDigits = Array.from({ length: digits }, (_, index) => minDigit + index).filter((digit) => digit % 2 === 0).length;
    const total = Array.from({ length }, (_, index) => digits - index).reduce((product, value) => product * value, 1);
    const remaining = Array.from({ length: length - 1 }, (_, index) => digits - 1 - index).reduce((product, value) => product * value, 1);
    const favourable = evenDigits * remaining;
    return [
      `Without repetition, the total number of ${length}-digit numbers is ${digits}P${length} = ${total}.`,
      `An even number must end in one of the ${evenDigits} available even digits. After fixing the last digit, the remaining places can be filled in ${remaining} ways.`,
      `Thus, favourable numbers = ${evenDigits} × ${remaining} = ${favourable}, and the probability is ${solved.exactDisplay}.`,
    ];
  }
  return base;
}

function eventExplanation(entry: ProbabilityTaskRegistryEntry, parameters: GeneratedParameters, solved: SolvedProbability, base: string[]): string[] {
  const mode = entry.solveMode;
  const total = numberValue(parameters, "total"), a = numberValue(parameters, "aCount"), b = numberValue(parameters, "bCount"), overlap = numberValue(parameters, "overlap");
  const union = a + b - overlap;
  const context = groupContext(entry);

  if (mode === "findUnionProbability") {
    return [
      `Use n(A ∪ B) = n(A) + n(B) - n(A ∩ B), because the ${overlap} people in both groups would otherwise be counted twice.`,
      `Required people = ${a} + ${b} - ${overlap} = ${union}.`,
      probabilityLine(union, total, solved.exactDisplay),
    ];
  }
  if (mode === "findIntersectionProbability") {
    return [
      `The intersection means the people who satisfy both ${context.subjectA} and ${context.subjectB}.`,
      `The question gives this overlap directly as ${overlap} out of ${total}.`,
      probabilityLine(overlap, total, solved.exactDisplay),
    ];
  }
  if (["findExactlyOneOfTwoEvents", "findMixedEventExpressionProbability"].includes(mode)) {
    const exactlyOne = a + b - 2 * overlap;
    return [
      `For exactly one condition, remove the overlap once from each group.`,
      `Required people = ${a} + ${b} - 2 × ${overlap} = ${exactlyOne}.`,
      probabilityLine(exactlyOne, total, solved.exactDisplay),
    ];
  }
  if (mode === "findNeitherEventProbability") {
    const neither = total - union;
    return [
      `First find those satisfying at least one condition: ${a} + ${b} - ${overlap} = ${union}.`,
      `People satisfying neither condition = ${total} - ${union} = ${neither}.`,
      probabilityLine(neither, total, solved.exactDisplay),
    ];
  }
  if (mode === "findMissingIntersectionOrUnionProbability") {
    return [
      `Apply P(A ∪ B) = P(A) + P(B) - P(A ∩ B).`,
      `In counts, the overlap is ${a} + ${b} - ${union} = ${overlap}.`,
      probabilityLine(overlap, total, solved.exactDisplay),
    ];
  }
  return base;
}

function methodLead(entry: ProbabilityTaskRegistryEntry): string {
  const mode = entry.solveMode;
  if (/Coin|Success|Head|None|AllSuccess|AtMost|AtLeastOne/.test(mode)) return "Method — identify the required H/T sequences or use the shorter complementary event.";
  if (/Dice|Die/.test(mode)) return "Method — treat outcomes from different dice as ordered pairs and count the pairs meeting the condition.";
  if (/Card|Deck|Rank|Suit|Colour|Face/.test(mode)) return "Method — count the relevant cards in the standard 52-card deck, taking care of any overlap.";
  if (/Complement/.test(mode)) return "Method — subtract the given event probability from 1.";
  if (/Probability|Selection|Committee|Arrangement|Formation|Together|Position/.test(mode)) return "Method — identify the complete sample space, count the required cases, and form their ratio.";
  return "Method — translate the condition into the correct restricted sample space before calculating the probability.";
}


function workedSolutionMethod(entry: ProbabilityTaskRegistryEntry, parameters: GeneratedParameters): string {
  const mode = entry.solveMode;
  if (entry.cpId === "PRB-CP-001") {
    if (mode === "findTotalOutcomeCount") return "The given count is only part of the whole group. Divide it by the given probability to find the total.";
    if (mode === "findFavourableOutcomeCount") return "The probability tells us what fraction of the group to count. Multiply the total by this fraction.";
    if (mode === "findProbabilityFromSimpleFrequencyTable") return "Add the counts for all three colours to find the total. Divide the count for the colour asked about by this total.";
    if (mode === "identifyImpossibleCertainOrPossibleEvent") return "Count all the integers from the first number to the last, including both. Then count how many match what the question asks for.";
    if (mode === "findDirectProbability") return "Each item is equally likely to be selected. Divide the number of matching items by the total.";
  }
  const reverseModes = new Set([
    "findFavourableOutcomeCount", "findTotalOutcomeCount",
    "findMissingObjectCountFromProbability", "findMissingDeckCountOrEventCount",
    "findReverseDiceOrSpinnerEventCount", "findReverseConditionalCount", "findReverseCountFromProbability",
  ]);
  const coinModes = new Set([
    "findAtLeastOneUsingComplement", "findNoneProbability", "findExactlyOneSuccess", "findExactlyKSuccessSmallCase",
    "findAtMostKSuccessSmallCase", "findAllSuccessOrNotAll", "findCoinPatternProbability", "findCoinHeadCountProbability",
  ]);
  const diceModes = new Set(["findSingleDieEventProbability", "findTwoDiceSumProbability", "findTwoDiceProductOrParityProbability"]);
  const cardModes = new Set([
    "findRankProbability", "findSuitProbability", "findColourProbability", "findFaceCardProbability",
    "findCardPropertyIntersection", "findUnionCardEventProbability", "findComplementCardProbability",
    "findMissingDeckCountOrEventCount", "findConditionalCardProbability",
  ]);
  const conditionalModes = new Set([
    "findConditionalProbabilityByCounting", "findConditionalFromTwoWayTable", "findConditionalNumberProbability",
    "findConditionalUrnProbability", "findReverseConditionalCount",
  ]);
  const committeeModes = new Set([
    "findSelectionProbabilityUsingCombination", "findCommitteeCompositionProbability",
    "findRestrictedSelectionProbability", "findReverseCountFromProbability",
  ]);
  const arrangementModes = new Set([
    "findRandomArrangementPropertyProbability", "findTogetherOrApartProbability",
    "findPositionRestrictionProbability", "findNumberFormationProbability",
  ]);
  const eventModes = new Set([
    "findUnionProbability", "findIntersectionProbability", "findExactlyOneOfTwoEvents",
    "findMixedEventExpressionProbability", "findNeitherEventProbability", "findMissingIntersectionOrUnionProbability",
  ]);

  if (reverseModes.has(mode)) {
    return "Use P(E) = favourable cases ÷ total cases and rearrange the relation to find the missing count.";
  }
  if (coinModes.has(mode)) {
    const tosses = numberValue(parameters, "trials", numberValue(parameters, "tosses", 1));
    return mode === "findAtLeastOneUsingComplement"
      ? `Use the complement. With ${tosses} fair tosses there are 2^${tosses} equally likely H/T sequences, and it is shorter to exclude the sequence with no head.`
      : `With ${tosses} fair tosses there are 2^${tosses} equally likely H/T sequences; count the sequences satisfying the stated head condition.`;
  }
  if (diceModes.has(mode)) {
    return mode === "findSingleDieEventProbability"
      ? "A fair die has six equally likely faces; list the faces satisfying the condition and divide their count by 6."
      : "Treat the outcomes as ordered pairs. Two fair dice produce 6 × 6 = 36 equally likely pairs (first die, second die).";
  }
  if (mode === "findConditionalCardProbability") {
    return "Use only the cards allowed by the given condition as the sample space; cards outside that restricted set are no longer possible.";
  }
  if (cardModes.has(mode)) {
    return "Use the standard 52-card deck counts, and count any card belonging to two required groups only once.";
  }
  if (conditionalModes.has(mode)) {
    return "First restrict the sample space to the outcomes allowed by the given condition, then use favourable cases ÷ restricted total.";
  }
  if (entry.cpId === "PRB-CP-008" && committeeModes.has(mode)) {
    return mode === "findRestrictedSelectionProbability"
      ? "A committee is unordered. Count all committees with combinations and subtract the committees excluded by the condition."
      : "A committee is unordered, so use combinations for both the complete set of committees and the required composition.";
  }
  if (mode === "findRandomArrangementPropertyProbability") {
    return "Use symmetry: in a random queue, every candidate is equally likely to occupy the first position.";
  }
  if (mode === "findTogetherOrApartProbability") {
    return "Count all queue arrangements, treat the two specified candidates as one block to count adjacent arrangements, and subtract from the total.";
  }
  if (mode === "findPositionRestrictionProbability") {
    return "Count all arrangements first, then count the arrangements in which the specified person occupies one of the allowed positions.";
  }
  if (mode === "findNumberFormationProbability") {
    return "Count all admissible digit arrangements, then count those whose final digit satisfies the required number property.";
  }
  if (eventModes.has(mode)) {
    if (mode === "findIntersectionProbability") return "The required event is the overlap of the two groups; compare that overlap with the complete group.";
    if (mode === "findNeitherEventProbability") return "Use inclusion–exclusion to find those in at least one group, then subtract that count from the total.";
    return "Use inclusion–exclusion so that members belonging to both groups are not counted twice.";
  }
  if (mode === "findMutuallyExclusiveUnion") {
    return "The events are mutually exclusive, so add their probabilities; there is no overlap to subtract.";
  }
  if (mode === "findIndependentIntersection") {
    return "The events are independent, so multiply their probabilities to obtain the probability that both occur.";
  }
  if (mode === "findComplementProbability") {
    return "The required event is the opposite of the given event, so use P(not E) = 1 − P(E).";
  }
  if (mode === "findNumberRangePropertyProbability") {
    return "Every integer in the stated range is equally likely; list or count those satisfying the number property."
  }
  if (["findSpinnerEventProbability", "findReverseDiceOrSpinnerEventCount"].includes(mode)) {
    return "The spinner sectors are equal, so probability is favourable sectors ÷ total sectors.";
  }
  return "For one random selection, use P(required event) = favourable cases ÷ total equally likely cases.";
}

function workedSolutionKeyPoint(entry: ProbabilityTaskRegistryEntry): string | null {
  if (entry.difficulty === "Easy") return null;
  const mode = entry.solveMode;
  const coinModes = new Set([
    "findAtLeastOneUsingComplement", "findExactlyOneSuccess", "findExactlyKSuccessSmallCase",
    "findAtMostKSuccessSmallCase", "findAllSuccessOrNotAll", "findCoinPatternProbability", "findCoinHeadCountProbability",
  ]);
  const diceModes = new Set(["findTwoDiceSumProbability", "findTwoDiceProductOrParityProbability"]);
  const conditionalModes = new Set([
    "findConditionalProbabilityByCounting", "findConditionalFromTwoWayTable", "findConditionalNumberProbability",
    "findConditionalCardProbability", "findConditionalUrnProbability", "findReverseConditionalCount",
  ]);
  const committeeModes = new Set([
    "findSelectionProbabilityUsingCombination", "findCommitteeCompositionProbability",
    "findRestrictedSelectionProbability", "findReverseCountFromProbability",
  ]);
  const eventModes = new Set([
    "findUnionProbability", "findExactlyOneOfTwoEvents", "findMixedEventExpressionProbability",
    "findNeitherEventProbability", "findMissingIntersectionOrUnionProbability",
  ]);

  if (coinModes.has(mode)) return "Sequences with the same number of heads but in different positions are distinct outcomes.";
  if (diceModes.has(mode)) return "For distinguishable dice, (a,b) and (b,a) are different outcomes unless a = b.";
  if (mode === "findUnionCardEventProbability") return "The card common to the rank and suit groups must be subtracted once after the two counts are added.";
  if (mode === "findConditionalUrnProbability") return "After the known first draw, the second draw is made only from the remaining objects, so both remaining counts must be used.";
  if (mode === "findConditionalCardProbability") return "Once the card type is known, that restricted card group—not the full deck—becomes the denominator.";
  if (mode === "findConditionalNumberProbability") return "Only numbers satisfying the given divisibility condition belong to the denominator.";
  if (mode === "findReverseConditionalCount") return "The shortlisted group is the complete sample space here, so its size is the denominator of the probability relation.";
  if (conditionalModes.has(mode)) return "The group named in the condition becomes the new sample space and therefore the new denominator.";
  if (entry.cpId === "PRB-CP-008" && committeeModes.has(mode)) return "Combinations count each committee once because the order in which its members are named is irrelevant.";
  if (["findTogetherOrApartProbability", "findRandomArrangementPropertyProbability", "findPositionRestrictionProbability", "findNumberFormationProbability"].includes(mode)) {
    return "The probability is valid because every admissible arrangement is treated as equally likely.";
  }
  if (eventModes.has(mode)) return "Adding two group counts includes their overlap twice; inclusion–exclusion corrects that double counting.";
  if (mode === "findMutuallyExclusiveUnion") return "No outcome belongs to both events, so simple addition counts every favourable outcome exactly once.";
  if (mode === "findIndependentIntersection") return "Independence means the first result does not change the probability of the second.";
  return null;
}

function bigintGcd(left: bigint, right: bigint): bigint {
  let a = left < 0n ? -left : left;
  let b = right < 0n ? -right : right;
  while (b !== 0n) [a, b] = [b, a % b];
  return a === 0n ? 1n : a;
}

function workedSolutionSimplification(solved: SolvedProbability, core: string[]): string | null {
  if (solved.answer.kind !== "PROBABILITY") return null;
  const favourable = solved.evidence.favourableOutcomeCount;
  const total = solved.evidence.totalOutcomeCount;
  if (favourable === undefined || total === undefined || total === 0n) return null;
  if (core.some((line) => line.includes(solved.exactDisplay))) return null;
  const raw = `${favourable}/${total}`;
  const divisor = bigintGcd(favourable, total);
  if (divisor <= 1n) return null;
  return `${raw} = (${favourable} ÷ ${divisor})/(${total} ÷ ${divisor}) = ${favourable / divisor}/${total / divisor}.`;
}

function capitaliseSentence(value: string): string {
  const cleaned = value
    .replace(/^Method\s+—\s*/i, "")
    .replace(/^(?:Therefore|Hence|So),?\s+/i, "")
    .trim();
  if (/^[a-z]\s*=/.test(cleaned)) return cleaned;
  return cleaned.length === 0 ? cleaned : `${cleaned[0]!.toUpperCase()}${cleaned.slice(1)}`;
}

function buildDetailedWorkedSolution(
  entry: ProbabilityTaskRegistryEntry,
  parameters: GeneratedParameters,
  solved: SolvedProbability,
  explanation: string[],
): string[] {
  const core = explanation
    .map(tidy)
    .filter(Boolean)
    .filter((line) => !/^Method\s+—/i.test(line));

  const result: string[] = [`Method — ${workedSolutionMethod(entry, parameters)}`];
  core.forEach((line, index) => result.push(`Step ${index + 1} — ${capitaliseSentence(line)}`));

  const simplification = workedSolutionSimplification(solved, core);
  if (simplification) result.push(`Simplification — ${simplification}`);

  const keyPoint = workedSolutionKeyPoint(entry);
  if (keyPoint) result.push(`Key point — ${keyPoint}`);

  result.push(
    solved.answer.kind === "COUNT"
      ? `Answer — The required number is ${solved.exactDisplay}.`
      : `Answer — The required probability is ${solved.exactDisplay}.`,
  );

  return result.map(tidy).filter(Boolean);
}

export function remodelProbabilityExplanation(
  entry: ProbabilityTaskRegistryEntry,
  parameters: GeneratedParameters,
  solved: SolvedProbability,
  baseExplanation: string[],
): string[] {
  const mode = entry.solveMode;
  if (mode === "findMissingEventCountFromProbability") return baseExplanation;
  if (entry.cpId === "PRB-CP-002" || entry.cpId === "PRB-CP-003" || entry.cpId === "PRB-CP-004" || entry.cpId === "PRB-CP-005" || entry.cpId === "PRB-CP-006" || entry.cpId === "PRB-CP-007" || entry.cpId === "PRB-CP-008" || entry.cpId === "PRB-CP-009") {
    const renderSteps = entry.cpId === "PRB-CP-002" ? complementSteps : experimentSteps;
    const [method, ...steps] = entry.cpId === "PRB-CP-004" || entry.cpId === "PRB-CP-005" || entry.cpId === "PRB-CP-006" || entry.cpId === "PRB-CP-007" || entry.cpId === "PRB-CP-008" || entry.cpId === "PRB-CP-009" ? baseExplanation
      : parameters.finiteCase ? [solved.evidence.methodReason, ...solved.evidence.formulaTrace] : renderSteps(mode, parameters, "en");
    const quantity = solved.answer.kind === "COUNT" ? "number" : "probability";
    return [`Method — ${method}`, ...steps.map((step, i) => `Step ${i + 1} — ${step}`),
      `Answer — The required ${quantity} is ${solved.exactDisplay}.`];
  }
  let explanation = baseExplanation;

  if (mode === "findProbabilityFromSimpleFrequencyTable") {
    const red = numberValue(parameters, "red"), blue = numberValue(parameters, "blue"), green = numberValue(parameters, "green");
    const target = textValue(parameters, "target", "red");
    const context = frequencyContext(entry);
    const total = red + blue + green;
    const targetCount = numberValue(parameters, target);
    explanation = [
      `Total ${context.item} in ${definiteContainer(context.container).toLowerCase()} = ${red} + ${blue} + ${green} = ${total}.`,
      `${targetCount} of the ${total} ${context.item} are ${target}.`,
      probabilityLine(targetCount, total, solved.exactDisplay),
    ];
  }

  if (entry.cpId === "PRB-CP-001") {
    const known = mode === "findTotalOutcomeCount" ? "favourable" : "total";
    if (solved.answer.kind === "COUNT") {
      const ratio = rational(numberValue(parameters, "probabilityNumerator"), numberValue(parameters, "probabilityDenominator"));
      const parts = known === "total" ? ratio.denominator : ratio.numerator;
      const required = known === "total" ? ratio.numerator : ratio.denominator;
      const count = BigInt(numberValue(parameters, known));
      const unit = count / parts;
      explanation = [
        baseExplanation[0]!,
        explainClassical(known === "total" ? "denominator" : "numerator",
          parts === 1n ? `One equal part = ${count}.` : `One equal part = ${count} ÷ ${parts} = ${unit}.`),
        explainClassical(known === "total" ? "numerator" : "denominator",
          `${known === "total" ? "Required number" : "Total count"} = ${unit} × ${required} = ${solved.exactDisplay}.`),
      ];
    } else {
      const { totalOutcomeCount: total, favourableOutcomeCount: favourable } = solved.evidence;
      if (total === undefined || favourable === undefined) throw new Error(`Missing classical counts for ${entry.qlId}`);
      const raw = `${favourable}/${total}`;
      const steps = explanation.slice(0, -1);
      if (steps.length === 1) steps.push(`Favourable outcomes = ${favourable} out of ${total}.`);
      const reason = mode === "findProbabilityFromSimpleFrequencyTable" ? "colour"
        : mode === "findDirectProbability" ? "direct"
        : parameters.state === "CERTAIN" ? "certain"
        : parameters.state === "IMPOSSIBLE" ? "impossible" : "possible";
      const calculation = `Probability = favourable count ÷ total count = ${raw}${raw === solved.exactDisplay ? "" : " = " + solved.exactDisplay}.`;
      explanation = [...steps, explainClassical(reason, calculation)];
    }
  }

  explanation = committeeAndArrangementExplanation(entry, parameters, solved, explanation);

  const eventModes = [
    "findUnionProbability", "findIntersectionProbability", "findExactlyOneOfTwoEvents", "findMixedEventExpressionProbability",
    "findNeitherEventProbability", "findMissingIntersectionOrUnionProbability",
  ];
  if (eventModes.includes(mode)) explanation = eventExplanation(entry, parameters, solved, explanation);

  if (mode === "findMutuallyExclusiveUnion") {
    const first = fraction(numberValue(parameters, "aNumerator"), numberValue(parameters, "aDenominator", 1));
    const second = fraction(numberValue(parameters, "bNumerator"), numberValue(parameters, "bDenominator", 1));
    explanation = [
      `The two events are mutually exclusive, so they cannot happen together and there is no overlap to subtract.`,
      `P(A or B) = P(A) + P(B) = ${first} + ${second}.`,
      `Therefore, the required probability is ${solved.exactDisplay}.`,
    ];
  }

  if (mode === "findIndependentIntersection") {
    const first = fraction(numberValue(parameters, "aNumerator"), numberValue(parameters, "aDenominator", 1));
    const second = fraction(numberValue(parameters, "bNumerator"), numberValue(parameters, "bDenominator", 1));
    explanation = [
      `The two results are independent, so the outcome of one does not change the probability of the other.`,
      `P(both) = P(A) × P(B) = ${first} × ${second}.`,
      `Therefore, the required probability is ${solved.exactDisplay}.`,
    ];
  }

  if (entry.difficulty !== "Easy" && explanation.length < 3) {
    explanation = [methodLead(entry), ...explanation];
  }

  return buildDetailedWorkedSolution(entry, parameters, solved, explanation);
}
