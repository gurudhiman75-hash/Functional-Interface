# Trigonometry review

Question Studio has 24 templates per checkpoint. TRG-001 covers CP001–006 and TRG-002 covers CP007–010. Chapter Mix is checked separately for each package. A batch needs enough slots to include every eligible checkpoint.

| Checkpoint | Focus of the review |
| --- | --- |
| 001 | Right triangles, naming sides relative to the given angle, ratio wording |
| 002 | Exact values, reciprocals and undefined ratios |
| 003 | Degrees, radians and allied angles |
| 004 | Identities, Pythagorean triples and reciprocal sums |
| 005 | Using sums and differences to find an individual ratio or a product |
| 006 | Double angles, maxima, minima and area |
| 007 | Heights, horizontal distances and angles of depression |
| 008 | Shadows, ladders and broken objects |
| 009 | Moving observers and two observations from the same side |
| 010 | Eye level, opposite sides, buildings and river widths |

## Changes to the questions

- QL018 in TRG-002 could say 8 m in Hindi or Punjabi while the diagram, answer and worked solution used 12 m. Thirty reviewed translations now use the measurements from the seeded problem. QL061 and QL076 also use the same measurements throughout the working.
- QL021 uses a balcony above a road in place of an unusually tall pedestrian footbridge. QL037 explains why the angle at the wall calls for cosine.
- QL109 in TRG-001 now includes rational sums from the 3–4–5 and 5–12–13 triangles. For example, squaring a sum of 7/5 gives 49/25. Subtract 1 and divide by 2 to get the product 12/25.
- The plain worked solution no longer repeats the rule under a shortcut heading. The worked steps replace the old shortcuts and traps so students see one consistent solution.
- The solution diagram travels in the answer model with its question identifier and after-attempt disclosure. No publication or automatic approval permission is added.

## Exam comparisons

- [SSC CGL Tier I identity questions](https://promocks.in/pyq/chapters/quant/trigonometry?exam=ssc-cgl&tier=tier-1&topic=identities&type=sin-cos-and-tan-cot) include the rational-sum pattern. Previously the template used the values at 30° and 45° only.
- [SSC CGL height and distance questions](https://edurev.in/p/372443/SSC-CGL-Previous-Year-Questions-2023-18-Height-and-Distance) provide examples of tower and observation problems. The revised steps show why the distances are in the ratio 1 to 3 for equal heights at 60° and 30°. Use their difference on the same side and their sum on opposite sides.

The table maps selected SSC CGL questions to the method being practised. Links point to archived papers and Testbook transcriptions. The examples illustrate the method, and the questions use their own wording and values. The car question uses 30° and 60° to match the diagram. This sample cannot establish coverage of every shift or exam board.

| QL in TRG-001 unless indicated | Method | SSC CGL reference |
| --- | --- | --- |
| 086 | Squared product from a known cosine | [14 July 2023, shift 1, Q18](https://cdn.testbook.com/1776067795111-SSC%20CGL%202023%20Tier-I%20Official%20Paper%20%28Held%20On%2014%20Jul%202023%20Shift%201%29%20English.pdf/1776067797.pdf#page=24) |
| 078 | Identify the incorrect identity | [18 July 2023, shift 3](https://testbook.com/question-answer/which-of-the-following-is-a-false-statement--64cb95a427ee0677625ce6fe) |
| 120 | Solve for an angle using the sum and difference | [Tier II, 2 March 2023, Q26](https://cdn.testbook.com/1773812477992-SSC%20CGL%20%282022%29%20Tier-II%20Official%20Paper%20%28Held%20On_%202%20March%202023%29.pdf/1773812478.pdf#page=10) |
| 109 | Recover the product from a sum (existing) | [24 October 2026, shift 1](https://testbook.com/question-answer/te/if-sin-theta-cos-theta-frac75--6aeb70992dce5906fafa1f43/amp) |
| 103 | Express a ratio in terms of a parameter | [1 October 2026, shift 2](https://testbook.com/question-answer/if-sec-theta-tan-theta-p-then-find--6aeb67cbf8d966de1671ac80) |
| 118 | Solve complementary-angle equations together | [16 October 2026, shift 1](https://testbook.com/question-answer/if-tan-a-cot-b-and-cos-a-sin90-2b-for-a--6aeb6f4e620c41d153deaea1) |
| 058 (TRG-002) | Moving towards a tower (existing) | [1 October 2026, shift 2](https://testbook.com/question-answer/a-man-observes-the-top-of-a-tower-at-an-angle-of-3--6aeb67c966946e545b65b932) |
| 138 | Recover a ratio when the maximum is attained | [13 October 2026, shift 2](https://testbook.com/question-answer/if-3-sin-%CE%B8-4-cos-%CE%B8-5-find-the-value-of-sin--6aeb6de3345f529ee4a809c7) |
| 112 | Factor a sum of cubes | [6 December 2022, shift 3](https://testbook.com/question-answer/solve-the-following-to-find-its-value-in-terms-of--63a6e16e53196fcc806a0edd) |
| 066 (TRG-002) | Remaining travel time at constant speed | [13 October 2026, shift 2](https://testbook.com/question-answer/from-the-top-of-a-lighthouse-a-ship-is-seen-appro--6aeb6dde62e67a516cf6787c) |
| 139 | Greatest and least values of a sum of fourth powers | [26 September 2024, shift 3](https://testbook.com/question-answer/the-greatest-value-of-sin4-cos4-is--67401f1c8fd7929c394af754) |

Each of the 240 QLs has worked steps in English, Hindi and Punjabi. Related questions share a method. Existing wording is retained where it already states the givens and target clearly. The nine extra forms use the existing QL IDs. A deterministic seed selects the extra form on roughly one quarter of the seeds for those nine QLs. Each new form is marked pending review and keeps the same option position across languages. The corresponding original forms remain available.

## Reproducing the checks

Run the TypeScript tests from the repository root. For the two diagram tests, first run the TRG-002 review export, dimensioned export, semantic repair and pedagogic diagram scripts in that order. The generated review JSON and HTML are local test inputs.

The paper test generates all 240 templates in all three languages, checks the keyed positions, verifies distinct options and decodes the after-attempt diagram directives. The semantic parity suite separately checks 30 translated templates over 12 seeds and two native languages.
