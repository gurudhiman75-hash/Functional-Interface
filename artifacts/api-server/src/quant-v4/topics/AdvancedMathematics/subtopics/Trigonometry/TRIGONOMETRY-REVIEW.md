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
- The plain worked solution no longer repeats the rule under a shortcut heading. Distinct tips and common mistakes stay in the structured data where available.
- The solution diagram travels in the answer model with its question identifier and after-attempt disclosure. No publication or automatic approval permission is added.

## Exam comparisons

- [SSC CGL Tier I identity questions](https://promocks.in/pyq/chapters/quant/trigonometry?exam=ssc-cgl&tier=tier-1&topic=identities&type=sin-cos-and-tan-cot) include the rational-sum pattern. Previously the template used the values at 30° and 45° only.
- [SSC CGL height and distance questions](https://edurev.in/p/372443/SSC-CGL-Previous-Year-Questions-2023-18-Height-and-Distance) provide examples of tower and observation problems. The revised steps show why the distances are in the ratio 1 to 3 for equal heights at 60° and 30°. Use their difference on the same side and their sum on opposite sides.

These comparisons sample two exam families of questions. They do not establish exhaustive coverage. The checkpoint review includes shared formatting and automated checks. Only selected templates received individually rewritten lessons.

## Reproducing the checks

Run the TypeScript tests from the repository root. For the two diagram tests, first run the TRG-002 review export, dimensioned export, semantic repair and pedagogic diagram scripts in that order. The generated review JSON and HTML are local test inputs.

The paper test generates all 240 templates in all three languages, checks the keyed positions, verifies distinct options and decodes the after-attempt diagram directives. The semantic parity suite separately checks 30 translated templates over 12 seeds and two native languages.
