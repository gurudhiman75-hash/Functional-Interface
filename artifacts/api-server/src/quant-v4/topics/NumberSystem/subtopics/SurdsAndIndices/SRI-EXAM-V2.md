# Question Studio · Surds and Indices

The active Question Studio path builds learner text from the verified state in `exam-paper.ts`. The original freeze and source IDs identify the underlying generator. The newer presentation is tagged `SRI-EXAM-V2`. New questions with fresh operands in `exam-variants.ts` carry a variant name in state and traceability. They go through the solver, independent answer check and option builder. The historical review exports do not represent the new presentation.

## Coverage

| CP | Focus | Changes |
| --- | --- | --- |
| 001 | Laws of indices | Whole exponent groups, nested negative powers |
| 002 | Negative and fractional indices | Reciprocal sums, fractions, negative bases and domain checks |
| 003 | Common bases | Comparable power-form choices and consistent exponent signs |
| 004 | Related powers | Bounded arithmetic, explicit substitution |
| 005 | Exponential equations | Numeric targets, quadratic substitution and chained powers |
| 006 | Comparison and laws | Explicit domains, named quantities, complete identities |
| 007 | Simplification | Root order, rationality and fractional powers |
| 008 | Operations | Common-root quotient, squares of sums, cross terms and difference of squares |
| 009 | Rationalisation | Both coefficients defined, denominator calculations shown |
| 010 | Nested roots | Integer restrictions, positive and negative repeating tails |
| 011 | Ordering and equations | Three-root ordering, reciprocal signs and rejected roots |
| 012 | Mixed roots and powers | Manageable radicands and explicit exponent steps |

A mixed batch covers every eligible CP before repeating one. The minimum is six questions for a package or twelve for the whole topic with no difficulty filter. Smaller batches report missing CPs in generationContext. Explicit QL, CP and difficulty filters restrict eligibility.

## Paper comparison

The comparison uses public reproductions of past-paper patterns. Values and wording are generated independently.

- [SSC CHSL, November 2025, shifts and question numbers](https://www.pyqvault.com/questions/ssc-chsl/quantitative-aptitude/surds-indices-and-simplification) — 18 Nov Q72 for mixed root order, 21 Nov Q71 for reciprocals, 25 Nov Q63–64 for cross terms and differences of squares, 26 Nov Q51 for squaring a sum, 27 Nov Q73 for a root quotient, 28 Nov Q67 for rationalisation and 29 Nov Q70 for like roots.
- [Indices and Surds compilation](https://www.powermindinstitute.org/admin/assets/pdf/Surds_Indices_%28Merged%294.pdf) — exercises 4–9 for negative and fractional powers and 142–145 for repeating radicals. Alternating tails are outside this pass.

C008-I remains a separate discovery prototype. No direct previous-paper source was established for the inverse equality condition. CP-008 itself is included.

## Verification

From this directory, run `node --import tsx tests/exam-paper.test.ts` with the repository dependencies installed. The test samples 25 seeds per QL in each of three languages, checks mathematical parity and exercises all 92 active source candidates. The existing Question Studio and localization suites remain applicable.
