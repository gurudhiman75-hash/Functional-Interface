import { conditionalLesson } from "./conditional-steps";
import { drawLesson } from "./successive-steps";
import { selectionLesson } from "./selection-steps";
import { cardLesson } from "./card-steps";
import { alarmStem } from "./complement-steps";
import { reverseStem } from "./classical-reverse";
import type { EventExpression, GeneratedParameters, ProbabilityTaskRegistryEntry, SolvedProbability } from "./types";
import { rational, rationalText } from "./rational";

const num = (p: GeneratedParameters, key: string, fallback = 0) => typeof p[key] === "number" ? p[key] as number : fallback;
const text = (p: GeneratedParameters, key: string, fallback = "") => typeof p[key] === "string" ? p[key] as string : fallback;
const frac = (a: number | bigint, b: number | bigint) => rationalText(rational(a, b));
const noun = (count: number, one: string, many = `${one}s`) => count === 1 ? one : many;
const tidy = (value: string) => value.replace(/\s+/g, " ").replace(/\s+([?.!,])/g, "$1").trim();
const clean = (value: string) => value.replace(/_/g, " ").replace(/\bnot \((.+)\)$/i, "not $1").toLowerCase().replace(/\s+/g, " ").trim();
const eventName = (event: EventExpression) => clean(event.label);

function qlVariant(entry: ProbabilityTaskRegistryEntry, count: number): number {
  const match = entry.qlId.match(/(\d+)$/);
  const value = match ? Number(match[1]) : 0;
  return value % count;
}

function qlSeriesVariant(entry: ProbabilityTaskRegistryEntry, stride: number, count: number): number {
  const match = entry.qlId.match(/(\d+)$/);
  const value = match ? Number(match[1]) : 0;
  return Math.floor(value / stride) % count;
}

function singularObject(value: string): string {
  if (value === "cards") return "card";
  if (value === "counters") return "counter";
  if (value === "tickets") return "ticket";
  if (value === "tokens") return "token";
  return value.replace(/s$/, "");
}

function containerFor(object: string): string {
  if (object === "cards") return "A pack";
  if (object === "counters") return "A bag";
  return "A box";
}

function coinTossStem(tosses: number): string {
  return tosses === 2 ? "A fair coin is tossed twice." : `A fair coin is tossed ${tosses} times.`;
}

function propertyPhrase(p: GeneratedParameters): string {
  const property = text(p, "property");
  if (property === "EVEN") return "even";
  if (property === "PRIME") return "prime";
  if (property === "COMPOSITE") return "composite";
  if (property === "GREATER_THAN") return `greater than ${num(p, "threshold")}`;
  if (property === "LESS_THAN") return `less than ${num(p, "threshold")}`;
  if (property === "DIVISIBLE") return `divisible by ${num(p, "divisor")}`;
  return clean(property);
}

function oppositeEvent(eventLabel: string): string {
  const label = eventLabel.trim();
  if (/^a candidate qualifies$/i.test(label)) return "the candidate does not qualify";
  if (/^a train arrives on time$/i.test(label)) return "the train does not arrive on time";
  if (/^a machine passes inspection$/i.test(label)) return "the machine fails the inspection";
  if (/^an? /i.test(label)) return `not ${label}`;
  return "the event does not occur";
}

function directProbabilityStem(p: GeneratedParameters): string {
  const total = num(p, "total"), favourable = num(p, "favourable");
  const scenario = text(p, "scenario", "LOTTERY_TICKETS");
  if (scenario === "DEFECTIVE_BULBS") return `A batch contains ${total} bulbs, of which ${favourable} are defective. One bulb is selected at random. What is the probability that it is defective?`;
  if (scenario === "RED_BALLS") return `A bag contains ${total} balls, of which ${favourable} are red. One ball is drawn at random. What is the probability that it is red?`;
  if (scenario === "MATHEMATICS_BOOKS") return `A shelf holds ${total} books, including ${favourable} mathematics books. If one book is chosen at random, what is the probability that it is a mathematics book?`;
  return `A box contains ${total} lottery tickets, of which ${favourable} are prize-winning. One ticket is drawn at random. What is the probability that it is prize-winning?`;
}

function reverseFavourableStem(p: GeneratedParameters): string {
  const total = num(p, "total");
  const probability = frac(num(p, "probabilityNumerator"), num(p, "probabilityDenominator", 1));
  const context = text(p, "context", "winning tickets");
  if (/winning tickets?/i.test(context)) return `A box contains ${total} lottery tickets. The probability that a ticket drawn at random wins a prize is ${probability}. How many prize-winning tickets are in the box?`;
  if (/defective bulbs?/i.test(context)) return `A batch contains ${total} bulbs. If one bulb is selected at random, the probability that it is defective is ${probability}. How many bulbs are defective?`;
  if (/qualified candidates?/i.test(context)) return `A test was taken by ${total} candidates. The probability that a randomly selected candidate qualified for the next round is ${probability}. How many candidates qualified?`;
  if (/female employees?/i.test(context)) return `A company has ${total} employees. The probability that a randomly selected employee is a woman is ${probability}. How many women work in the company?`;
  return `A group has ${total} people. The probability that a randomly selected person satisfies the stated condition is ${probability}. How many people satisfy it?`;
}
function reverseTotalStem(p: GeneratedParameters): string {
  const favourable = num(p, "favourable");
  const probability = frac(num(p, "probabilityNumerator"), num(p, "probabilityDenominator", 1));
  const context = text(p, "context", "winning tickets");
  if (/winning tickets?/i.test(context)) return `A box contains ${favourable} prize-winning lottery tickets. If the probability that a ticket drawn at random wins a prize is ${probability}, how many lottery tickets are in the box altogether?`;
  if (/red balls?/i.test(context)) return `A bag contains ${favourable} red balls. If a ball drawn at random is red with probability ${probability}, how many balls are in the bag?`;
  if (/approved loan applications?/i.test(context)) return `A bank approved ${favourable} of the loan applications it received last month. If one application from that month is chosen at random, the probability that it was approved is ${probability}. How many applications did the bank receive in all?`;
  if (/successful candidates?/i.test(context)) return `In an exam, ${favourable} candidates passed. One candidate is chosen at random from everyone who took the exam. The probability that this candidate passed is ${probability}. How many candidates took the exam?`;
  return `${favourable} people satisfy a condition. If a randomly selected person satisfies it with probability ${probability}, how many people are in the group?`;
}
function committeeStem(entry: ProbabilityTaskRegistryEntry, p: GeneratedParameters, solved: SolvedProbability): string {
  const men = num(p, "men"), women = num(p, "women"), size = num(p, "committeeSize"), required = num(p, "requiredWomen", 1);
  if (entry.solveMode === "findRestrictedSelectionProbability") {
    const form = qlSeriesVariant(entry, 8, 3);
    if (form === 0) return `A ${size}-member committee is chosen at random from ${men} men and ${women} women. What is the probability that the committee includes at least one woman?`;
    if (form === 1) return `From ${men} men and ${women} women, ${size} people are selected at random to form a committee. Find the probability that at least one selected member is a woman.`;
    return `A committee of ${size} is formed at random from a group containing ${men} men and ${women} women. What is the probability that the committee is not made up entirely of men?`;
  }
  if (entry.solveMode === "findReverseCountFromProbability") {
    const probability = frac(solved.evidence.favourableOutcomeCount ?? 0n, solved.evidence.totalOutcomeCount ?? 1n);
    const form = qlSeriesVariant(entry, 8, 3);
    if (form === 0) return `A ${size}-member committee is chosen from ${men} men and ${women} women. The probability that it contains exactly ${required} ${noun(required, "woman", "women")} is ${probability}. How many such committees can be formed?`;
    if (form === 1) return `From ${men} men and ${women} women, ${size} people are selected to form a committee. If the probability of selecting exactly ${required} ${noun(required, "woman", "women")} is ${probability}, find the number of committees with this composition.`;
    return `Among all ${size}-member committees that can be formed from ${men} men and ${women} women, the probability of a committee having exactly ${required} ${noun(required, "woman", "women")} is ${probability}. Determine the number of such committees.`;
  }
  const form = qlVariant(entry, 3);
  if (form === 0) return `A ${size}-member committee is chosen at random from ${men} men and ${women} women. What is the probability that it contains exactly ${required} ${noun(required, "woman", "women")}?`;
  if (form === 1) return `From a group of ${men} men and ${women} women, ${size} members are selected at random. Find the probability that exactly ${required} of the selected ${noun(required, "member")} ${required === 1 ? "is a woman" : "are women"}.`;
  return `${size} people are chosen at random from ${men} men and ${women} women to form a committee. What is the probability that the committee has exactly ${required} ${noun(required, "woman", "women")}?`;
}

function eventGroupStem(mode: string, p: GeneratedParameters): string {
  const total = num(p, "total"), maths = num(p, "aCount"), english = num(p, "bCount"), both = num(p, "overlap");
  if (mode === "findUnionProbability") return `In a group of ${total} students, ${maths} passed Mathematics, ${english} passed English and ${both} passed both subjects. What is the probability that a randomly selected student passed at least one subject?`;
  if (mode === "findIntersectionProbability") return `In a group of ${total} students, ${both} passed both Mathematics and English. What is the probability that a randomly selected student passed both subjects?`;
  if (["findExactlyOneOfTwoEvents", "findMixedEventExpressionProbability"].includes(mode)) return `In a group of ${total} students, ${maths} passed Mathematics, ${english} passed English and ${both} passed both. What is the probability that a randomly selected student passed exactly one subject?`;
  if (mode === "findNeitherEventProbability") return `In a group of ${total} students, ${maths} passed Mathematics, ${english} passed English and ${both} passed both. What is the probability that a randomly selected student passed neither subject?`;
  const union = maths + english - both;
  return `For a group of ${total} students, P(Mathematics) = ${frac(maths, total)}, P(English) = ${frac(english, total)} and P(Mathematics or English) = ${frac(union, total)}. Find P(Mathematics and English).`;
}

export function renderStudentFacingStem(entry: ProbabilityTaskRegistryEntry, p: GeneratedParameters, solved: SolvedProbability, event: EventExpression, legacyStem: string): string {
  const mode = entry.solveMode;
  const red = num(p, "red"), blue = num(p, "blue");
  const trials = num(p, "trials", num(p, "tosses"));

  if (entry.cpId === "PRB-CP-008" && ["findSelectionProbabilityUsingCombination", "findCommitteeCompositionProbability", "findRestrictedSelectionProbability", "findReverseCountFromProbability"].includes(mode)) return tidy(committeeStem(entry, p, solved));

  switch (mode) {
    case "findDirectProbability":
      return tidy(directProbabilityStem(p));
    case "findMissingEventCountFromProbability": return reverseStem(p, "en");
    case "findFavourableOutcomeCount":
      return tidy(reverseFavourableStem(p));
    case "findTotalOutcomeCount":
      return tidy(reverseTotalStem(p));
    case "identifyImpossibleCertainOrPossibleEvent": {
      const condition = text(p, "eventLabel", eventName(event))
        .replace(/^an? (even|odd|prime|composite) integer$/, "$1")
        .replace(/^an integer /, "")
        .replace(/^not exceeding /, "at most ");
      return tidy(`An integer is chosen at random from 1 to ${num(p, "n")}, inclusive. What is the probability that it is ${condition}?`);
    }
    case "findProbabilityFromSimpleFrequencyTable":
      return tidy(`A bag contains ${red} red, ${blue} blue and ${num(p, "green")} green balls. One ball is drawn at random. What is the probability of drawing a ${text(p, "target", "red")} ball?`);
    case "findComplementProbability": {
      if (p.firstDenominator) return alarmStem(p, "en");
      const label = text(p, "eventLabel", "the event occurs");
      return tidy(`The probability that ${label} is ${frac(num(p, "givenNumerator"), num(p, "givenDenominator", 1))}. What is the probability that ${oppositeEvent(label)}?`);
    }
    case "findAtLeastOneUsingComplement": return `${coinTossStem(trials)} What is the probability of getting at least one head?`;
    case "findNoneProbability": return `${coinTossStem(trials)} What is the probability of getting no heads?`;
    case "findExactlyOneSuccess": return `${coinTossStem(trials)} What is the probability of getting exactly one head?`;
    case "findExactlyKSuccessSmallCase": { const k = num(p, "k"), count = k === 1 ? "one" : String(k); return `${coinTossStem(trials)} What is the probability of getting exactly ${count} ${noun(k, "head")}?`; }
    case "findAtMostKSuccessSmallCase": { const k = num(p, "k"), count = k === 1 ? "one" : String(k); return `${coinTossStem(trials)} What is the probability of getting at most ${count} ${noun(k, "head")}?`; }
    case "findAllSuccessOrNotAll": return `${coinTossStem(trials)} What is the probability of getting all heads or all tails?`;
    case "findCoinPatternProbability": {
      const sequence = [...text(p, "pattern")].map(face => face === "H" ? "heads" : "tails");
      const order = sequence.length === 2 ? sequence.join(" followed by ") : sequence.join(", ") + " in that order";
      return `${coinTossStem(trials)} What is the probability of getting ${order}?`;
    }
    case "findCoinHeadCountProbability": { const heads = num(p, "heads"), count = heads === 1 ? "one" : String(heads); return `${coinTossStem(trials)} What is the probability of getting exactly ${count} ${noun(heads, "head")}?`; }
    case "findSingleDieEventProbability": return `A fair six-sided die is rolled once. What is the probability that the result is ${propertyPhrase(p)}?`;
    case "findTwoDiceSumProbability": return `Two fair six-sided dice are rolled independently. What is the probability that the sum of the two numbers is ${num(p, "targetSum")}?`;
    case "findTwoDiceProductOrParityProbability": {
      const kind = text(p, "eventType");
      if (kind === "PRODUCT") return `Two fair six-sided dice are rolled independently. What is the probability that the product of the two numbers is ${num(p, "targetProduct")}?`;
      return kind === "SAME_PARITY" ? "Two fair six-sided dice are rolled independently. What is the probability that both numbers are even or both are odd?" : "Two fair six-sided dice are rolled independently. What is the probability that one number is odd and the other is even?";
    }
    case "findSpinnerEventProbability": return `A fair spinner has ${num(p, "sectors")} equal sectors, of which ${num(p, "favourableSectors")} are shaded. If it is spun once, what is the probability that it stops on a shaded sector?`;
    case "findReverseDiceOrSpinnerEventCount": return `A fair spinner has ${num(p, "sectors")} equal sectors. The probability that it stops on a marked sector is ${frac(num(p, "favourableSectors"), num(p, "sectors", 1))}. How many sectors are marked?`;
    case "findNumberRangePropertyProbability": return `An integer is selected at random from ${num(p, "lower", 1)} to ${num(p, "upper")}. What is the probability that it is ${propertyPhrase(p)}?`;
    case "findRankProbability":
    case "findSuitProbability":
    case "findColourProbability":
    case "findFaceCardProbability":
    case "findUnionCardEventProbability":
    case "findComplementCardProbability":
    case "findCardPropertyIntersection":
    case "findMissingDeckCountOrEventCount": return cardLesson(p, "en").stem;
    case "findSingleDrawColourProbability":
    case "findMissingObjectCountFromProbability":
    case "findSimultaneousSameTypeProbability":
    case "findSimultaneousDifferentTypeProbability":
    case "findExactCompositionProbability":
    case "findSelectionProbabilityUsingCombination":
    case "findNoObjectOfTypeProbability":
    case "findAtLeastOneObjectOfType": return selectionLesson(entry.qlId, entry.solveMode, p, "en").stem;
    case "findSuccessiveIndependentProbability":
    case "findWithReplacementProbability":
    case "findSuccessiveDependentProbability":
    case "findWithoutReplacementProbability":
    case "findOrderedDrawSequenceProbability":
    case "findSameTypeInSuccessiveDraws":
    case "findDifferentTypesInSuccessiveDraws":
    case "findAtLeastOneAcrossIndependentStages": return drawLesson(entry.qlId, entry.solveMode, p, "en").stem;
    case "findConditionalProbabilityByCounting":
    case "findConditionalFromTwoWayTable":
    case "findConditionalCardProbability":
    case "findConditionalNumberProbability":
    case "findConditionalUrnProbability":
    case "findReverseConditionalCount": return conditionalLesson(entry.qlId, entry.solveMode, p, "en").stem;
    case "findRandomArrangementPropertyProbability": return `${num(p, "people")} people stand in a random order. What is the probability that a particular person is first?`;
    case "findTogetherOrApartProbability": return `${num(p, "people")} people stand in a random order. What is the probability that two particular people are ${text(p, "relation", "TOGETHER") === "APART" ? "not next to each other" : "next to each other"}?`;
    case "findPositionRestrictionProbability": {
      const positions = num(p, "positions"), men = num(p, "men"), women = num(p, "women");
      const form = qlSeriesVariant(entry, 8, 3);
      if (form === 0) return `${positions} distinct posts are assigned at random among ${men} men and ${women} women. What is the probability that the first post is assigned to a woman?`;
      if (form === 1) return `From ${men} men and ${women} women, candidates are assigned randomly to ${positions} distinct posts. Find the probability that a woman receives the first listed post.`;
      return `${positions} different positions are filled at random from a group of ${men} men and ${women} women. What is the probability that the person chosen for the first position is a woman?`;
    }
    case "findNumberFormationProbability": {
      const length = num(p, "length"), minDigit = num(p, "minDigit", 1), maxDigit = num(p, "maxDigit");
      const form = qlSeriesVariant(entry, 8, 3);
      if (form === 0) return `A ${length}-digit number is formed without repetition using the digits ${minDigit} to ${maxDigit}. What is the probability that the number is even?`;
      if (form === 1) return `Using the digits ${minDigit} to ${maxDigit} without repetition, a ${length}-digit number is formed at random. Find the probability that its last digit is even.`;
      return `One ${length}-digit number is chosen uniformly from all numbers that can be formed without repeating the digits ${minDigit} to ${maxDigit}. What is the probability that the chosen number is even?`;
    }
    case "findUnionProbability":
    case "findIntersectionProbability":
    case "findExactlyOneOfTwoEvents":
    case "findMixedEventExpressionProbability":
    case "findNeitherEventProbability":
    case "findMissingIntersectionOrUnionProbability": return eventGroupStem(mode, p);
    case "findMutuallyExclusiveUnion": return `A candidate may receive Award A or Award B, but cannot receive both. If P(A) = ${frac(num(p, "aNumerator"), num(p, "aDenominator", 1))} and P(B) = ${frac(num(p, "bNumerator"), num(p, "bDenominator", 1))}, what is the probability of receiving either award?`;
    case "findIndependentIntersection": return `The probabilities that a candidate clears Section A and Section B are ${frac(num(p, "aNumerator"), num(p, "aDenominator", 1))} and ${frac(num(p, "bNumerator"), num(p, "bDenominator", 1))}, respectively. The results are independent. What is the probability that the candidate clears both sections?`;
  }

  return tidy(legacyStem.replace(/^In this [^,]+,?\s*/i, "").replace(/\b[A-Z]+(?:_[A-Z]+)+\b/g, clean).replace(/,?\s*using [^,.?]+ when applicable/gi, ""));
}
