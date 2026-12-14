# PRB-001 residual QA report

The sample of 1,500 generated English questions passed the automated blockers. No explanation failed the teaching checks.

## Observations for review

The generator can repeat stems across runs. The counts below include matching groups after normalisation. A short stem has fewer than 18 words. These observations are separate from explanation quality.

- `exactDuplicateStemGroupCount` — 205
- `normalizedDuplicateQlGroupCount` — 191
- `sameQlExactRepeatCount` — 191
- `overCompressedStemCount` — 288
- `repeatedExplanationShellCount` — 191

## Checks with no findings

- `unusedQlCount` — 0
- `unusedSolveModeCount` — 0
- `unreachableRegistryEntryCount` — 0
- `crossPackageDuplicateCount` — 0
- `grammarIssueCount` — 0
- `overlongStemCount` — 0
- `unresolvedPlaceholderCount` — 0
- `hiddenGivenCount` — 0
- `underspecifiedExperimentCount` — 0
- `ambiguousReplacementCount` — 0
- `ambiguousOrderCount` — 0
- `zeroDenominatorCount` — 0
- `probabilityOutOfRangeCount` — 0
- `unsimplifiedFractionCount` — 0
- `decimalInsteadOfExactCount` — 0
- `incorrectSampleSpaceCount` — 0
- `incorrectFavourableCount` — 0
- `enumerationFormulaMismatchCount` — 0
- `invalidCardDeckStateCount` — 0
- `invalidUrnStateCount` — 0
- `infeasibleDrawCount` — 0
- `numberRangeOffByOneCount` — 0
- `conditionalUniverseMismatchCount` — 0
- `independenceMisclassificationCount` — 0
- `mutualExclusivityMismatchCount` — 0
- `unionIntersectionMismatchCount` — 0
- `invalidCorrectIndexCount` — 0
- `duplicateNormalizedOptionCount` — 0
- `correctAnswerMultiplicityFailureCount` — 0
- `weakDistractorCount` — 0
- `optionSemanticMismatchCount` — 0
- `genericExplanationCount` — 0
- `teachingQualityFailureCount` — 0
- `missingSampleSpaceReasonCount` — 0
- `missingMethodReasonCount` — 0
- `explanationCountMismatchCount` — 0
- `explanationAnswerMismatchCount` — 0
- `unsupportedLanguageExposureCount` — 0
