# Ratio and Proportion editorial audit

The current automated audit covers all 396 active templates in the shared Ratio deck across 27 checkpoints. The older 391-row English review is historical. Partnership has separate coverage. The per-template results are in [rap-v4-audit.csv](rap-v4-audit.csv). These results include targeted editorial edits and do not grant human approval or change publication status.

## Sampling and outcomes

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

## Editorial findings

- Distinguish amounts from counts. Translate the item consistently through the question and calculation. Use whole quantities for sales of individual items. Older fractional stock examples use kilograms.
- For equal-volume replacements, show the fraction left at each step. For a refill containing acid, include both the retained and added acid. Keep fractions exact when combining equal quantities.
- Use student marks or salary in place of generic price explanations. In race questions, keep the same labels in the explanation and the question.
- Ask learners to derive the literacy ratio from a group count and a known subgroup. State all the givens within the individual question.
- Review the entries marked for repeated stems when expanding future practice pools. Exact matching cannot detect every paraphrase or judge naturalness.
