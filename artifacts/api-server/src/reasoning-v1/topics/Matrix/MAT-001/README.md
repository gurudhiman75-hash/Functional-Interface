# MAT-001 · Matrix review candidate

This package covers the symbolic part of REAS-MAT. Figure Matrix, coding by grid address, standalone equations and non-grid sequences remain outside its scope. The [SSC matrix practice index](https://practicepyq.com/exams/ssc-cgl/topics/missing-number) informed the missing-entry format. These are generated items. Difficulty assignments are provisional.

| Checkpoint | Cells | Sum | Midpoint | Twice first plus second | Difference | Equal totals | Product minus one |
|---|---|---|---|---|---|---|---|
| MAT-CP-001 | Positive integers through 60 | MAT-QL-001 | MAT-QL-002 | MAT-QL-003 | MAT-QL-013 | MAT-QL-014 | MAT-QL-015 |
| MAT-CP-002 | English alphabet positions | MAT-QL-004 | MAT-QL-005 | MAT-QL-006 | MAT-QL-016 | MAT-QL-017 | MAT-QL-018 |
| MAT-CP-003 | Nine or twelve symbols with a printed key | MAT-QL-007 | MAT-QL-008 | MAT-QL-009 | MAT-QL-019 | MAT-QL-020 | MAT-QL-021 |
| MAT-CP-004 | Letter and independent numeric sum | MAT-QL-010 | MAT-QL-011 | MAT-QL-012 | MAT-QL-022 | MAT-QL-023 | MAT-QL-024 |

The 24 forms share six arithmetic rules. Each group of three rules progresses from Easy to Medium to Hard. A midpoint hides the second entry. Equal totals can hide any position. Other forms hide the third entry. The incomplete row or column can appear anywhere. Reversed operands are screened for commutative rules. Transposition changes the reading direction. The structured grid and key accompany a text fallback. Integer search checks both axes against the registered alternatives including products, sums, averages, weighted sums and equal totals. Uniqueness is bounded by that rule set.

Run matrix.test.ts with the API server TypeScript runner. The test re-reads the printed grids and checks candidate options, locale parity and deterministic replay. For a review sample call generateMatrix with packageId MAT-001, count 24 and the same seed in en, hi and pa. The package awaits editorial review, live rendering checks and release approval.
