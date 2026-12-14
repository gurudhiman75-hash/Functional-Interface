# Number System editorial review

## Scope

The baseline V1 systematic audit generated 32 seeds for each of 259 templates across 15 checkpoints. The original PR had 117 templates with fewer than three normalized question forms. The first pass reduced this to 65 and the final pass to zero. A form is a distinct pattern after the audit normalizes the text. This does not guarantee three different forms in a small random batch.

For a separate delivery check, generate one question per template for each seed from a to j under SSC CGL Tier I, in English, Hindi and Punjabi. Compare the mathematical state and correct option position within each language triplet. Check all stems, choices and solutions for invalid math delimiters and rendering errors. Seeded samples can differ from older versions because prime candidates and perfect-power bounds have changed.

## Past-paper comparison

These published reproductions are examples of the patterns checked. They do not constitute an exhaustive syllabus or a claim about all past papers.

| Example | Coverage in Question Studio |
| --- | --- |
| [SSC CGL Tier II, 12 September 2019](https://testbook.com/question-answer/the-number-of-factors-of-3600-is--5e14983922597c0d1154c829/amp) | QL046 can present a small integer directly. The solution shows its factorisation before counting the choices of exponents. Larger inputs retain the prime powers. |
| [SSC CGL Tier II, 15 November 2020](https://testbook.com/question-answer/when-1062-1134-and-1182-are-divided-by-the-greate--5fc644816a7714674eca85a8/amp) | QL084 uses the HCF of differences to find the greatest divisor giving equal remainders. |
| [SSC CHSL Tier I, 1 July 2024, shift 2](https://testbook.com/question-answer/find-the-number-when-successively-divided-by-35--66a272efa97cb52593ed8102) | QL120 now also reconstructs the dividend after three successive divisions. When the second divisor factors as bc, split its remainder into bv + u. The first quotient becomes b(cq + v) + u. The solution shows this extra step. |

## Answer diversity

Fourteen templates produce fewer than four distinct correct answers across the audit. This refers to the answer across seeds, separate from how many options appear on the paper. The audit thresholds are unchanged.

| Templates | Distinct outcomes | Reason |
| --- | --- | --- |
| 011, 184, 209 | 3 | No solution, one solution or several solutions. |
| 029, 245 | 3 | Less than, equal to or greater than. |
| 036 | 3 | Pairwise co-prime implies collectively co-prime. The fourth combination is impossible. |
| 093, 141, 154 | 2 | Truth, possibility or termination of a decimal. |
| 151 | 2 | Comparison of unequal fractions. |
| 169, 171 | 1 | Both templates deliberately test recognition of inconsistent conditions. Vary the numbers and reasoning, and avoid repeating these templates in a short set. |
| 188 | 3 | A decimal units-digit cycle has length 1, 2 or 4. |
| 251 | 2 | Each condition by itself must allow several solutions. Removing either condition must change the answer category. This leaves zero or one solution when both apply. |

A Chapter Mix batch needs at least as many slots as eligible checkpoints to include them all. Test each package separately because the Number System checkpoints are split between two packages.

## Divisibility review, 14 December 2026

The following comparison uses selected reproductions of SSC questions. It covers missing digits and divisibility only.

| Exam pattern | Status in Question Studio |
| --- | --- |
| [SSC CGL 2024, 17 September, shift 2](https://testbook.com/question-answer/find-the-least-value-of-x-for-which-57x716-is-divi--6715fc8c6fbc4707f2c67692) | QL003 asks for an extreme missing digit. QL004 counts possible digits. When the known digits sum to 9 and the missing digit can be zero, check both 9 and 18. |
| [SSC CGL 2025, 14 September, shift 1](https://testbook.com/question-answer/identify-the-number-which-does-not-satisfy-sum-of--6909e1a75414173cf60262a1) | QL260. Identify the one option that fails divisibility by its own digit sum. Each option needs a separate divisor. Avoid zero and require exactly one failing option. |
| [SSC Selection Post 2024, 24 June, shift 4](https://testbook.com/question-answer/if-a-9-digit-number-937x728y6-is-divisible-by-72--669e736e5fab9fd0769e6e3d/amp) | QL008–011 handle ordered pairs. QL261 asks which sum of the two digits is possible. Deduplicate sums before choosing distractors. |
| [SSC CGL 2021, 13 April 2022](https://testbook.com/question-answer/if-the-9-digit-number-7x79251y8-is-divisible-by-36--6273b9b62687f4b75b183fe8) | QL262. After applying the divisibility rules, maximize Y, then X for that Y, and evaluate the expression. This resolves ties explicitly. |

## Full review, 14 December 2026

Reviewed English stems and solution samples across all 259 original templates. Compared generated variants in English, Hindi and Punjabi. Retained working questions and added nine mixed applications in CP015. The two packages now have 139 and 129 templates. Each template has one owner even where a question uses several skills.

| CP | Templates | Editorial focus and examples checked |
| --- | ---: | --- |
| 001 | 21 | [Number sets and statements](https://testbook.com/question-answer/which-one-of-the-following-statements-is-false--69525306a4c32028c614cbdf). State the convention for natural numbers, explain the exception in QL132 and label each statement once in QL142. |
| 002 | 21 | Equivalent fractions, recurring decimals and reduction. QL267 asks which denominator allows a [terminating decimal](https://testbook.com/question-answer/which-of-the-following-numbers-has-a-terminating-d--690c539d8f70b330c5f31470) after cancellation. |
| 003 | 17 | Divisibility and missing digits. A leading digit cannot be zero. See QL260–262 above for the added applications. |
| 004 | 28 | Primes, [prime sequences](https://testbook.com/question-answer/11-13-17-19-23--690c77cce2b3b68fd4b6385b) and data sufficiency. QL044 now gives the same inequalities in all languages. The filtered lists belong in the solution. |
| 005 | 24 | Count divisors from prime exponents. QL052 supplies the divisor count in all languages. QL067 uses the same factorisation for the given counts and the solution. |
| 006 | 28 | HCF, LCM, [ringing intervals](https://testbook.com/question-answer/three-bells-ring-at-interval-of-36-seconds-40-sec--5ea44d1ff60d5d53736fcdf3) and equal remainders. QL093 uses 2, 4 and 8 to show that 16 differs from 64. |
| 007 | 26 | Division identity, successive divisions and adjustments. Use a direct numerical question for large quantities in QL105. |
| 008 | 19 | Compatible remainders, inconsistent conditions and repeated cycles. QL265 adds a [largest four-digit number with different remainders](https://testbook.com/question-answer/what-is-the-greatest-four-digit-number-which-on-be--6273fae0268d22259d2fd7f8) where the shortfall is the same. |
| 009 | 12 | QL263 combines [powers with different signs](https://testbook.com/question-answer/ques--5e0b5f68caaf4e71c805c7ba). QL264 uses a ten-term block for a [sum of like powers](https://testbook.com/question-answer/what-is-the-unit-digit-of-15-25-35--5c23153ce827c8736453ab40). |
| 010 | 16 | Place value and digit equations. QL266 combines [reversal and a multiple of the digit sum](https://testbook.com/question-answer/a-two-digit-number-is-4-times-the-sum-of-its-digit--690c794b8083caf192f6b029). |
| 011 | 13 | Prime exponents in factorials and [trailing zeros](https://testbook.com/question-answer/trailing-0s-are-the-zeros-at-the-right-extreme-of--647af565430bba83fb973e62). Check that the working counts higher powers of each relevant prime. |
| 012 | 11 | Integer roots, squares and cubes. QL227 handles zero. QL268 pairs prime factors of the LCM to find the [least common square multiple](https://testbook.com/question-answer/find-the-least-number-divisible-by-2-3-5-6-9-a--64ce0f3be1b895a44c8a4598). |
| 013 | 11 | [Binary conversion](https://testbook.com/question-answer/select-the-correct-option-convert-decimal-101-to--5adad7ac16a32d229a7d2e49), digit restrictions and place values in other bases. |
| 014 | 6 | Multiple constraints and uniqueness. QL250 shows how each restriction narrows the candidates. |
| 015 | 15 | Counting and mixed applications. QL254–259 retained. QL260–268 have independent answer checks for 100 seeds in each language. |

The links are published reproductions used to identify question types. The new questions use generated values. This comparison does not establish complete coverage of every shift, exam or year.

### Checks and limitations

- At 32 seeds per template, the generator audit covered 8,576 questions. No template fell below three normalized forms or triggered the machine-wording or short-explanation rules. These checks alone cannot rate the quality of a solution.
- Four templates had low raw stem diversity (032, 125, 129 and 260). The options carry much of the variation. Nine had low numeric signature variation. The fourteen limited answer sets are discussed above. Avoid repeated use of the same template in short practice sets.
- Delivery checks used seeds review:0 through review:9 with the SSC CGL Tier I profile. For each language triplet, compare source state and keyed position, check for duplicate choices and render each marked math expression. The original 259 templates retained their sampled choices, keys and answers.

### Observed delivery results

The ten-seed comparison covered 8,040 delivered questions and 21,867 marked math expressions. There were no triplet mismatches, duplicate option strings, keyed-answer failures or KaTeX parse failures. Compared with the previous local revision, 333 original language samples across 17 templates had a changed stem or explanation. The affected templates were 016, 028, 044, 052, 055, 064, 065, 067, 093, 105, 124, 125, 132, 142, 164, 227 and 250.

For seed e, each of the 268 English questions produced verified Hindi and Punjabi variants through the local saved-preview path. This does not validate historical queue records against a different generator version. The two Chapter Mix tests use at least six slots for NUM-001 and nine for NUM-002.

Recheck from the API server source directory with Node and tsx installed.

```sh
chapter=quant-v4/topics/Arithmetic/subtopics/NumberSystem
node --import tsx "$chapter/number-system-systematic-audit-v1.ts"
node --import tsx --test "$chapter"/design/*registry.test.ts "$chapter"/NUM-002/NUM-CP-015/question-studio-integration.test.ts
node --import tsx --test --test-concurrency=1 --test-force-exit question-studio/quant-number-system-paper.test.ts question-studio/num-native-replay.test.ts question-studio/num-native-snapshot.test.ts
```

### Examples from generated questions

**QL067, seed review:8.** The old English stem asked for 12 positive divisors including 3 squares. The keyed option was \(3^2 \times 11^7\). It has \((2+1)(7+1)=24\) divisors. A square can use exponents 0 or 2 for 3, and 0, 2, 4 or 6 for 11. That gives 8 squares. The revised question asks for 24 divisors including 8 squares.

**QL093, seed review:0.** The old solution claimed that 10,017 compared with 10,017 disproved the identity. The replacement uses 2, 4 and 8. Their HCF is 2 and their LCM is 8. Multiplying gives 16, while multiplying the three numbers gives 64. This single example disproves the claim.

**QL044, seed review:0.** The old Punjabi question supplied the two filtered sets. The revised one asks the learner to apply each condition.

> ਅਭਾਜ ਸੰਖਿਆ p, 61, 67, 71, 73 ਵਿੱਚੋਂ ਇੱਕ ਹੈ। ਕੀ p ਦਾ ਮੁੱਲ ਪੱਕਾ ਦੱਸਿਆ ਜਾ ਸਕਦਾ ਹੈ?
>
> ਕਥਨ I: \(p < 71\)
>
> ਕਥਨ II: \(p > 61\)

Only 67 meets both conditions. Neither statement alone fixes the value.
