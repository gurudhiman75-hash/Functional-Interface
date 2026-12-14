# Probability explanation policy

Applies to CP-001 through CP-009 in English, Hindi and Punjabi.

A complete explanation can be short. The former minimums of 90, 130 and 170 words no longer determine acceptance. The existing runtime ceiling of 200 words remains in place.

## What students should see

1. **Method** — Give two connected sentences. Explain what to do and why it works for this question.
2. **Working** — Show where the numbers come from, then show how to combine them. Number the steps in order. Explain any counting shortcut in everyday language.
3. **Answer** — Show the final calculation before stating the answer. Reduce fractions and use the correct unit for a count.
4. **Languages** — Keep the event, conditions, calculations and answer consistent. Use the Examtree Punjabi glossary.

## Example

**Method** — Each suit has one ace. Count the aces and divide by the number of cards.

**Step 1** — The four suits give 4 aces in a deck of 52 cards.

**Step 2** — Probability = 4/52 = 1/13.

**Answer** — The probability is 1/13.

This passes because the reader can follow the count, division and simplification. Removing the first step or changing the equation to 3/52 = 1/13 fails the check.

## Automated checks

The runtime and coverage audits check the English explanation. The explanation audits also render Hindi and Punjabi and compare each step with its English counterpart. They check the method structure, selected jargon, consecutive step numbers, repeated steps, numerical evidence, supported arithmetic equalities, the reduced result and answer agreement. Translation checks compare numbers, fractions and selected operators within each line while allowing different word order. The existing solver, answer-key and language checks still apply.

The audit reports the question ID, language and failed checks. A failure calls for correcting the affected reasoning or translation. Adding words alone cannot resolve it.

## Editorial review

Read the solution without the answer key. Check whether the Method explains the choice, each number has a clear source and every essential reasoning step is visible. Compare the meaning across languages, especially words such as “neither”, “at least”, and “without replacement”. Automated checks cannot establish full semantic equivalence or readability. The arithmetic check covers simple numeric equalities. Symbolic expressions and counting formulas also rely on the topic-specific tests and editorial review.

## Verification

| Package | Templates | Language views | Automated teaching failures | Additional generated questions |
|---|---:|---:|---:|---:|
| PRB-001 | 130 | 390 | 0 | 1,500 |
| PRB-002 | 96 | 288 | 0 | 1,500 |

The additional English samples passed the coverage blockers. The package reports list separate observations on stem length and repeated wording.
