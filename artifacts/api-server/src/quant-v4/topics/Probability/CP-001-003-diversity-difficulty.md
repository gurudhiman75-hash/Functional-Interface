# Probability · Diversity and difficulty review

The largest issue was in CP-003. Each of the 24 entries previously returned one fixed stem. The mock-test difficulty also disagreed with the generated difficulty on 12 entries. Both the question and mock-test policy now use the same calibration.

## What changed

The baseline is commit `f118e7cfe`. The comparison used 60 seeds per entry, from `diversity:0` through `diversity:59`, alternating SSC CGL/CHSL and Banking Mains. Each pass generated 4,200 English questions. Distinct stems count exact question texts, including changed numbers. A fixed entry produced only one text across all 60 seeds.

| Chapter | Samples | Distinct stems before → after | Fixed entries before → after | Mean methods per six questions before → after |
|---|---:|---:|---:|---:|
| CP-001 | 1,320 | 1,074 → 1,090 | 0 → 0 | 3.9 → 6 |
| CP-002 | 1,440 | 152 → 156 | 20 → 16 | 3.8 → 6 |
| CP-003 | 1,440 | 24 → 294 | 24 → 7 | 4.1 → 6 |

The last column uses the first six questions from ten unfiltered English Studio batches per chapter, with seeds 0 through 9. A method means a distinct solveMode. The new selection order also passed full-catalog and difficulty-filter checks in Hindi and Punjabi. The change applies to explicit chapter requests in Question Studio. A single requested entry or a narrow difficulty filter can still repeat a method.

## Examples from the generator

| Entry | Before | After, seeds 0, 1 and 2 |
|---|---|---|
| QL-208 | 16 sectors, marked probability 7/8. Answer 14. | 16 with 1/2 gives 8. 15 with 7/15 gives 7. 16 with 9/16 gives 9. |
| QL-223 | Tickets 1–36, divisible by 4. Answer 1/4. | 1–44 by 7 gives 3/22. 1–32 by 8 gives 1/8. 1–43 by 3 gives 14/43. |
| QL-221 | Dice product 12. Answer 1/9. | Products 8, 15 and 18 each give 1/18. Different targets can have the same answer. |

CP-001 rotates the settings of related entries when evaluated with the same seed. Its two learning-only diagnostics now cover certainty and impossibility separately. CP-002 varies the number of tosses for QL-106, 113, 118 and 121 within the two-to-five range. CP-003 varies ordered coin patterns, thresholds, sums, products, spinner counts and ticket ranges.

## Difficulty decisions

| Chapter | Easy before → after | Medium before → after | Hard before → after |
|---|---:|---:|---:|
| CP-001 | 19 → 19 | 2 → 2 | 1 → 1 |
| CP-002 | 7 → 10 | 15 → 11 | 2 → 3 |
| CP-003 | 12 → 14 | 12 → 10 | 0 → 0 |

These counts use the generated question difficulty and include learning-only entries. They are editorial estimates based on solution steps. No learner response data was available for empirical calibration.

- CP-001 retains the multi-step ticket difference problem at Hard. QL-004 and 010 remain excluded from scored mocks.
- CP-002 moves QL-107, 114 and 121 to Easy because only two sequences qualify. QL-113 moves to Hard because it combines multiple binomial counts, sometimes via a complement. QL-120 and 122 remain Hard.
- CP-003 moves QL-215 and 223 to Easy because one arithmetic progression gives the count. Listing primes and counting ordered dice pairs remain Medium. No current entry needs multiple interacting restrictions to justify Hard.
- Before calibration, CP-003 mock labels disagreed with generated bands on QL-203, 205, 206, 209–217. All 70 entries now agree across generated difficulty, mock policy and traceability.

## Remaining limits

- CP-002 still has 20 coin entries out of 24. Unfiltered Studio batches now include a non-coin complement within the first three questions. Medium-only CP-002 requests still have only coin problems. New non-coin problems would expand conceptual coverage.
- CP-003 retains seven fixed events. QL-202, 210 and 218 keep exact head counts distinct from CP-002. QL-203 and 211 ask about even and prime die faces. QL-205 and 213 ask about same and different parity. New Hard entries would require new mathematical tasks.
- These changes preserve all 70 entry IDs. The existing stem audit is a historical comparison from before the parameter changes.

## Verification

All 20 top-level Probability test files passed. The diversity test checks the 4,200-question sample and catalog ordering. The experiment test independently counts outcomes for 1,440 CP-003 questions and checks English, Hindi and Punjabi output. A TypeScript check rooted at these tests found no remaining diagnostics in Probability. The same 155 diagnostics outside Probability occurred before and after the changes.
