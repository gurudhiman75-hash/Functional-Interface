# DI-013 Radar / Web Chart — Review V1

Status: ENGLISH_REVIEW_CANDIDATE · CONTROLLED_REVIEW

Banking-focused lower-frequency DI representation. Two series are plotted over five axes on a labelled 0–100 radial scale in exact 20-unit steps.

Every semantic point lies on a visible labelled radial ring. The package covers direct reading, maxima, same-axis comparison, within-series ratios/totals, series-total comparison and cross-series group operations.

Profiles: Banking Prelims and Banking Mains.

Lifecycle: Question Studio controlled review only; Question Bank writes, tests/mocks, public/student delivery and production release remain disabled. Hindi/Punjabi wording is a review candidate and needs native-language review before it can be frozen.

## V2 native exact rewrite (Dec 2026)

- Six real contexts, six axes each: bank branches (new savings accounts), states (clerk-exam applicants), library sections (books issued), hospital departments (patients seen), coaching courses (enrolments) and grain markets (wheat arrivals). Series are real years or months; no letter labels.
- Every point sits on a labelled ring (ring gap 10 to 500 by context); every answer is exact.
- 15 exam question types: direct reading, same-axis difference, series maximum, same-axis total, within-series and cross-series ratios, percentage change, average of a subset, count of rises, "what percentage more than", total difference, total ratio, group ratio, share of total and percentage change of totals. The duplicate "net advantage" task is gone.
- Hindi and Punjabi are written natively from the same seed (no translation, no Latin letters); the chart, question types, answers and option order match English exactly.
- Explanations open with the idea (formula) and end with the answer.
- Tests: radar-set.test.ts (600 sets with an independent answer oracle), localization-review-v1.test.ts (400 sets × 2 locales), question-studio-integration.test.ts.
