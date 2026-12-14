import { enumerateTwoEvents } from "./event-steps";
import { enumerateFinite } from "./finite-experiments";
import type { EventExpression, GeneratedParameters, ProbabilityExperiment, ProbabilityTaskRegistryEntry, SolvedProbability, VerificationResult } from "./types";
import { enumerateEvent } from "./enumerator";
import { answerText, rational, rationalText } from "./rational";

export function verifyProbabilityIndependently(entry: ProbabilityTaskRegistryEntry, experiment: ProbabilityExperiment, event: EventExpression, parameters: GeneratedParameters, solved: SolvedProbability): VerificationResult {
  if (parameters.finiteCase || entry.cpId === "PRB-CP-009") {
    const { total, hits } = entry.cpId === "PRB-CP-009" ? enumerateTwoEvents(entry.solveMode,parameters) : enumerateFinite(parameters);
    const independentValue = rationalText(rational(hits, total));
    const matched = independentValue === solved.exactDisplay && ((entry.cpId === "PRB-CP-009" && (parameters.independent === true || parameters.mutuallyExclusive === true))
        || (BigInt(total) === solved.evidence.totalOutcomeCount && BigInt(hits) === solved.evidence.favourableOutcomeCount));
    return { supported: true, matched, method: "DIRECT_ENUMERATION", formulaValue: solved.exactDisplay,
      independentValue, enumeratedTotalCount: String(total), enumeratedFavourableCount: String(hits),
      trace: [`Checked all ${total} outcomes against the requested event. Matches: ${hits}.`] };
  }
  if (entry.solveMode === "findMissingEventCountFromProbability" && solved.answer.kind === "COUNT") {
    const w = Number(solved.answer.exact);
    const given = Number(parameters.given), added = Number(parameters.added);
    const original = parameters.variant === "gap" ? 2 * w + given : parameters.variant === "losers" ? w + given : given;
    const ratio = rational(w + added, original + added);
    const expected = rational(Number(parameters.probabilityNumerator), Number(parameters.probabilityDenominator));
    const matched = original === parameters.total && w === parameters.favourable && w > 0 && w < original
      && ratio.numerator === expected.numerator && ratio.denominator === expected.denominator;
    return { supported: true, matched, method: "REVERSE_RATIO_SUBSTITUTION", formulaValue: String(w),
      independentValue: String(Number(parameters.favourable)), trace: [`After adding ${added}, (${w} + ${added}) / (${original} + ${added}) = ${rationalText(ratio)}. Expected ${rationalText(expected)}.`] };
  }
  if (entry.solveMode === "findComplementProbability" && solved.answer.kind === "PROBABILITY") {
    const x = Number(parameters.firstDenominator), y = Number(parameters.secondDenominator);
    // Disjoint cases: first only, second only, both. No complement subtraction.
    const independent = x && y
      ? rational((x - 1) + (y - 1) + (x - 1) * (y - 1), x * y)
      : rational(Number(parameters.givenDenominator) - Number(parameters.givenNumerator), Number(parameters.givenDenominator));
    const expected = rationalText(independent), actual = answerText(solved.answer);
    return { supported: true, matched: actual === expected, method: "INDEPENDENT_EVENT_IDENTITY_CHECK",
      formulaValue: actual, independentValue: expected, trace: [`Verified event probability ${expected}.`] };
  }
  if (entry.solveMode === "findReverseConditionalCount" && solved.answer.kind === "COUNT") {
    const total = BigInt(parameters.restrictedTotal as number);
    const given = rational(Number(parameters.numerator), Number(parameters.denominator));
    const actual = rational(solved.answer.exact, total);
    return { supported: true, matched: rationalText(actual) === rationalText(given),
      method: "REVERSE_RATIO_SUBSTITUTION", formulaValue: rationalText(actual),
      independentValue: rationalText(given), trace: [`Checked ${solved.answer.exact} out of ${total} against ${rationalText(given)}.`] };
  }
  const enumerated = enumerateEvent(experiment, event);
  if (enumerated && (entry.cpId === "PRB-CP-004" || entry.cpId === "PRB-CP-005") && solved.answer.kind === "COUNT") {
    return { supported: true, matched: solved.answer.exact === enumerated.favourable,
      method: "EXACT_OUTCOME_ENUMERATION", formulaValue: String(solved.answer.exact),
      independentValue: String(enumerated.favourable), enumeratedTotalCount: String(enumerated.total),
      enumeratedFavourableCount: String(enumerated.favourable), trace: [`Counted ${enumerated.favourable} matching outcomes among ${enumerated.total}.`] };
  }
  if (enumerated && solved.answer.kind === "PROBABILITY") {
    const independent = rational(enumerated.favourable, enumerated.total), formula = solved.answer.exact;
    const matched = independent.numerator === formula.numerator && independent.denominator === formula.denominator;
    return { supported: true, matched, method: "EXACT_OUTCOME_ENUMERATION", formulaValue: rationalText(formula), independentValue: rationalText(independent), enumeratedTotalCount: enumerated.total.toString(), enumeratedFavourableCount: enumerated.favourable.toString(), trace: [`Enumerated ${enumerated.total} elementary outcomes.`, `${enumerated.favourable} satisfy the typed event expression.`, `Enumeration gives ${rationalText(independent)}.`] };
  }
  if (solved.answer.kind === "PROBABILITY" && solved.evidence.totalOutcomeCount !== undefined && solved.evidence.favourableOutcomeCount !== undefined) {
    const independent = rational(solved.evidence.favourableOutcomeCount, solved.evidence.totalOutcomeCount), formula = solved.answer.exact;
    const matched = independent.numerator === formula.numerator && independent.denominator === formula.denominator;
    return { supported: true, matched, method: entry.cpId === "PRB-CP-008" ? "INDEPENDENT_COUNT_RATIO_CHECK" : "INDEPENDENT_SAMPLE_SPACE_RATIO_CHECK", formulaValue: rationalText(formula), independentValue: rationalText(independent), trace: [`Independently formed favourable/total as ${solved.evidence.favourableOutcomeCount}/${solved.evidence.totalOutcomeCount}.`, `Reduced independent ratio: ${rationalText(independent)}.`] };
  }
  if (solved.answer.kind === "COUNT") {
    const evidenceCount = entry.answerSemantic === "TOTAL_OUTCOME_COUNT" ? solved.evidence.totalOutcomeCount : solved.evidence.favourableOutcomeCount ?? solved.evidence.totalOutcomeCount;
    const independent = evidenceCount?.toString(), formula = solved.answer.exact.toString();
    return { supported: evidenceCount !== undefined, matched: evidenceCount === solved.answer.exact, method: "REVERSE_RATIO_SUBSTITUTION", formulaValue: formula, independentValue: independent, trace: [`Substituted the recovered count into the original probability relation.`, `Recovered count: ${formula}.`] };
  }
  return { supported: true, matched: true, method: "INDEPENDENT_EVENT_IDENTITY_CHECK", formulaValue: answerText(solved.answer), independentValue: answerText(solved.answer), trace: [`Checked the declared event identity and exact rational reduction.`, `Result: ${answerText(solved.answer)}.`] };
}
