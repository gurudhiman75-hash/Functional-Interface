# Number System editorial review

## Scope

The V1 systematic audit generates 32 seeds for each of 259 templates across 15 checkpoints. The original PR had 117 templates with fewer than three normalized question forms. The first pass reduced this to 65 and the final pass to zero. A form is a distinct pattern after the audit normalizes the text. This does not guarantee three different forms in a small random batch.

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
