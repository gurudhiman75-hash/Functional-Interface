# Ratio and Proportion editorial review ・ 17 December 2026

Reviewed all 396 active templates from the Ratio modules at New-main 2807fba7. Added five applications, bringing the chapter to 401 templates across 27 checkpoints. RAP-CP-013 belongs to Partnership and remains outside the Ratio deck. The first 396 positions retain their original order, including RAP4-QL-020 before RAP4-QL-019. A full cycle covers all templates. Short batches cannot guarantee every checkpoint.

[Template-level review](rap-editorial-review-2026-12.csv) records each package and question ID, the review focus, rendered changes, diversity and answer comparison. The review combined generated examples and automated checks with close reading of flagged cases. Human approval remains pending. This review did not change publication status.

| Original template disposition | Count |
| --- | ---: |
| Stem and worked solution changed | 37 |
| Stem alone changed | 19 |
| Solution alone changed | 48 |
| Retained | 292 |

These counts compare generated output across the 36 versions per template. A shared fix, such as correcting a rounding instruction, counts whenever it changed a sample. Some templates produce other variants for different seeds.

## Changes students will see

- Fraction questions use different situations and specify the order of comparison. Percentage questions such as RAP-001 QL-032 ask for the same precision as the answer.
- Book allocations identify the receiving teams. Conditional grants use round cutoffs. Work problems explain why worker-days are divided by days.
- Age solutions use the constant age gap or the change in the sum. Income questions give actual amounts or a single four-term ratio. Both people’s amounts are shown before reducing the ratio.
- Replacement and pursuit calculations keep fractions exact through intermediate steps. Literacy questions name the relevant group. Election questions explain how the winning margin changes the split. Sphere questions identify radii and surface areas.

## Previous-paper comparison

Each addition generates original figures and worked steps in English, Hindi and Punjabi. These are adaptations of the underlying methods. The comparison covers the listed sources, not a census of all shifts or exam boards.

| New template | Skill | Evidence |
| --- | --- | --- |
| RAP4-QL-022 | Apply three different salary increases before simplifying | [SSC CPO, 9 November 2022, shift 3](https://testbook.com/question-answer/the-salaries-of-ab-and-c-are-in-ratio-2-%E2%88%B6-3-%E2%88%B6--63761cbc28242e3849de00ad) |
| RAP4-QL-023 | Recover original attendance when both attendance and failures change | [SSC CGL, 9 October 2026, shift 2](https://testbook.com/question-answer/in-an-examination-the-ratio-of-the-number-of-stud--6aeb6b23e6bd705935fc4f6f) |
| RAP4-QL-024 | Link income and expense ratios through one person's savings percentage | [SSC CGL, 12 September 2024, shift 1, quantitative aptitude Q5](https://cdn.testbook.com/1771253443352-SSC%20CGL%202024%20Tier-I%20Official%20Paper%20%28Held%20On%2012%20Sept%202024%20Shift%201%29%20English.pdf/1771253445.pdf#page=12) |
| RAP4-QL-025 | Compare expenditure after price and consumption move in opposite directions | [SSC CGL Tier II, 13 September 2019](https://testbook.com/question-answer/the-price-of-oil-is-increased-by-20-however-its--5e32c467f60d5d5996174c37) |
| RAP4-QL-026 | Compare a mistaken division with the intended fractional ratio | [Supplementary worked problem](https://testbook.com/question-answer/by-mistake-instead-of-dividing-rs-11280-among-a--5d444ec0fdb8bb4da7a3cdd8), paper attribution unverified |

## Local verification

- Replayed review:rap-v4:0 through review:rap-v4:11. All 14,256 previous answers matched. All 14,436 final versions passed generation validation, numerical agreement across languages, script separation and paired math delimiter checks. No repeated stems within a language and seed. Each language had 4,790 distinct stems across 4,812 draws. The midpoint mixture in QL-1026 intentionally retains the answer 1 to 1.
- 37 focused tests passed, including independent arithmetic checks over 120 draws for each RAP-004 template and option checks for 40 seeds in each language.
- The Question Studio language check passed 1,203 generations. The separate answer consistency audit passed 4,812 draws, including correct-option, duplicate-choice, final-answer and LaTeX checks.
- Local verification used the synced Ratio modules and shared generation dependencies. A standalone strict TypeScript check still reports the same 17 JSON import assertion errors in the original RAP-001 library and parameter generator as the baseline. Production review, saved native previews and deployment were outside this check.

## Historical audit before this review

The previous automated audit covers all 396 active templates in the shared Ratio deck across 27 checkpoints. The older 391-row English review is historical. Partnership has separate coverage. The per-template results are in [rap-v4-audit.csv](rap-v4-audit.csv). These results include targeted editorial edits and do not grant human approval or change publication status.

### Sampling and outcomes

Each package and template pair ran with seeds `review:rap-v4:0` through `review:rap-v4:11` in English, Hindi and Punjabi. The baseline used the corresponding `rap-v3` seeds from the code merged in PR #3839. Checks covered generation validity, numeric agreement in stems and answers, script leakage, repeated stems and answer variation. The 14,256 older examples were replayed separately. Their rendered answers were unchanged. Wording or worked steps changed for 44 template IDs on replay.

| Measurement | Previous | Fresh practice |
| --- | ---: | ---: |
| Repeated English stems across 4,752 draws | 105 | 17 |
| Repeated Hindi stems across 4,752 draws | 136 | 17 |
| Repeated Punjabi stems across 4,752 draws | 136 | 17 |
| Templates with only one distinct stem | 2 | 0 |
| Templates with only one answer | 60 | 1 |

Each occurrence after the first identical stem counts as a repeat. No two templates had the same stem within a single language and seed in the sample. Repeats across seeds remain possible. QL-1026 asks for a midpoint mixture, so the correct ratio is always 1 to 1.

The original 1,000-draw RAP-001 test uses unversioned seeds and retains 164 repeats for replay. Holding its template and difficulty choices fixed gives 10 repeats under v3 and 9 under v4. Letting each version select its own templates gives 18 and 4 respectively. The latter comparison includes changes to template selection.

A separate local simulation used the shared deck, 25-question windows and 12 cycles. It produced 20 repeated English stems and 22 each in Hindi and Punjabi. This check did not use the production database, network or remote worker.

### Editorial findings

- Distinguish amounts from counts. Translate the item consistently through the question and calculation. Use whole quantities for sales of individual items. Older fractional stock examples use kilograms.
- For equal-volume replacements, show the fraction left at each step. For a refill containing acid, include both the retained and added acid. Keep fractions exact when combining equal quantities.
- Use student marks or salary in place of generic price explanations. In race questions, keep the same labels in the explanation and the question.
- Ask learners to derive the literacy ratio from a group count and a known subgroup. State all the givens within the individual question.
- Review the entries marked for repeated stems when expanding future practice pools. Exact matching cannot detect every paraphrase or judge naturalness.
