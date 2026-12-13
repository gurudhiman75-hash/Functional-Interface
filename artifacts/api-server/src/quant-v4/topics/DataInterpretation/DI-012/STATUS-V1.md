# DI-012 Advanced Variable / Multi-Missing DI — V1 Review Candidate

Status: ENGLISH_REVIEW_CANDIDATE · CONTROLLED_REVIEW

## Purpose
DI-012 closes the second P0 gap from the DI exhaustiveness audit: advanced missing-data sets whose unknown structure is richer than DI-007's one-hidden-cell model.

## Recovery models
1. SINGLE_X_TOTAL
2. X_Y_SUM_DIFFERENCE
3. X_Y_RATIO_TOTAL
4. TWO_MISSING_COLUMN_TOTALS
5. MISSING_RATE
6. AVERAGE_CONSTRAINED
7. CHAINED_RECOVERY

The learner-visible table contains x and, where applicable, y. The additional condition is sufficient to recover every unknown without hidden semantic information.

## Question families
Easy:
- RECOVER_X
- RECOVER_Y

Medium:
- UNKNOWN_SUM
- UNKNOWN_DIFFERENCE
- UNKNOWN_RATIO
- RECOVERED_ROW_TOTAL
- RECOVERED_COLUMN_TOTAL

Hard:
- RECOVERED_SHARE_OF_TOTAL
- CROSS_ROW_RATIO_AFTER_RECOVERY
- COMBINED_RECOVERED_PERCENT

Each set emits exactly 1 Easy + 2 Medium + 2 Hard questions.

## Profiles
- Banking Prelims
- Banking Mains

## Verification
V1 stress proof:
- 350 deterministic sets
- 1,750 linked questions
- all 7 recovery models exercised
- all 10 task families exercised
- deterministic replay
- independent recovery of x/y from learner-visible table + condition
- five unique options
- answer/index parity
- no decimal answers
- exact difficulty balance

## Lifecycle
- Question Studio discoverable: true
- mode: CONTROLLED_REVIEW
- English plus Hindi/Punjabi review candidates (hi-IN, pa-IN)
- Question Bank: NOT_STORED
- writes disabled
- tests/mocks: INELIGIBLE
- public/student publication: disabled
- production release: not authorized
- manual approval required

Hindi/Punjabi wording is a review candidate and requires native-language review before it can be frozen. Question Bank, test/mock, publication and production gates remain closed.


## V2 native exact rewrite (Dec 2026)
- English, Hindi and Punjabi are authored natively from the same seed (same table, unknowns, questions and option order).
- Six real contexts with named rows: bank branches (cities), exam centres, a Ludhiana bicycle workshop (years), village saplings, courier parcels (weekdays), electricity complaints (city areas). No letter labels.
- Unknowns print as x/y, क/ख and ੳ/ਅ.
- Column B is always the part of column A that succeeded, so every row percentage and every column average is exact. No "approximately".
- Question kinds: RECOVER_X, RECOVER_Y, UNKNOWN_SUM, UNKNOWN_DIFFERENCE, UNKNOWN_RATIO, ROW_GAP, CROSS_ROW_DIFFERENCE, COLUMN_TOTAL, ROW_PERCENT, CROSS_ROW_RATIO, COLUMN_AVERAGE. A question whose answer the condition already states is left out for that model.
- Chained recovery now uses "x is d more/less than a named cell, y is e more/less than x".
