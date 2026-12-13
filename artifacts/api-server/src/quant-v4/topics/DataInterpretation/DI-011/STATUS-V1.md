# DI-011 Mixed / Multi-Chart DI — V2 Review Candidate

Status: ENGLISH_REVIEW_CANDIDATE · HI_PA_REVIEW_CANDIDATE · CONTROLLED_REVIEW

## What changed in V2
V1 put two unrelated number series side by side and asked generic "combined value" questions. Banking DI sets are not built that way: the second display either splits, scales or completes the first one. V2 rebuilds DI-011 as five truly linked layouts with real-world contexts, and every question needs both displays (or the rule printed under the chart).

## Linked layouts and contexts
1. PIE_TABLE: pie gives each category's share of a printed total; the table splits that number in a ratio (company departments Male : Female, town schools Boys : Girls, bank branches Approved : Rejected).
2. BAR_LINE: bars give a count per year; the line gives a percentage of it (students appeared / pass %, units produced / defective %, loan applications / approval %).
3. BAR_TABLE: bars give expenditure; the table gives profit %; a printed rule links them (five shops, one company over five years).
4. LINE_TABLE: the table gives the 2024 value; the line gives the % change in 2025 (state crop production, railway station passengers).
5. TWO_TABLE_JOIN: one table gives group sizes, the other gives the average per member (class sections and marks, factory units and wages).

## Question types (44)
Each layout has its own Easy / Medium / Hard pool, for example:
- Easy: a direct read or a one-step link (a department's employees, a year's gap in bars).
- Medium: two-step linked values, sums and "which is highest" across all five.
- Hard: ratios of derived values, percentage more/less and change, averages over three or five derived values, combined average of unequal groups.

Banking Prelims sets are Easy + 2 Medium + 2 Hard. Banking Mains sets are 2 Medium + 3 Hard. When Question Studio or the chapter mix asks for a band the plan leaves out (an Easy item in a Mains set), the first slot takes that band.

## Writing standard
- Stems read like a printed exam question and end with "?"; no "Find / Calculate" openers.
- Explanations are short, plain working lines; the answer is in the last line in every language.
- Indian digit grouping (1,23,456); no "≈" on exact answers; no raw LaTeX.
- Hindi and Punjabi are written per language (correct case endings, gender and number agreement), not word-for-word translations, and contain no English words.
- Distractors come from the real mistakes for that question (wrong base, reading the wrong display, reversed ratio, plain average of averages) and keep the answer's shape: no decimal distractor beside a whole-number answer.

## Verification
- `mixed-set.test.ts`: 600 sets / 3,000 questions; deterministic replay, the Prelims and Mains plans, every layout, context and question type, five unique same-shape options, answer in the last step in en/hi/pa, numeric parity across languages, no English inside hi/pa text, and every chart value visible in the rendered SVG in all three languages.
- `localization-review-v1.test.ts`: 240 Question Studio batches in hi and pa, all 44 types, lifecycle locks.
- `../di-cross-chart-independent-v2.test.ts`: 5,000 questions whose answers are recomputed only from what the learner can see (the two displays, the printed total and rule).

## Lifecycle
- Question Studio discoverable: true
- Question Studio mode: CONTROLLED_REVIEW
- Question Bank: NOT_STORED
- writes disabled
- tests/mocks: INELIGIBLE
- public/student publication: disabled
- production release: not authorized
- manual approval required

Hindi/Punjabi wording is a review candidate and needs native-language review before it can be frozen.
