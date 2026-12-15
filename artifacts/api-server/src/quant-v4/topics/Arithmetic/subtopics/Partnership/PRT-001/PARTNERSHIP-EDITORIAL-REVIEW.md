# Partnership review · 15 December 2026

## Coverage

The original 112 registered questions and eight mixed applications were sampled in English, Hindi and Punjabi. Four applications extend CP008 to 12, bringing the chapter to 124 templates. The historical pilot registry still describes CP001–007.

| Checkpoint | Templates | Review focus |
| --- | ---: | --- |
| CP001 | 13 | Equal periods, capital ratios, loss and share differences |
| CP002 | 14 | Unequal investment periods and inverse questions |
| CP003 | 16 | Late entrants, exits and the meaning of elapsed months |
| CP004 | 19 | Additions and withdrawals, with a clear distinction between adding an amount and increasing to an amount |
| CP005 | 17 | Three or more partners and combined investments |
| CP006 | 20 | Salary, commission, reserves and the order of deductions |
| CP007 | 13 | Combined events and payments, all currently Hard |
| CP008 | 12 | Rent, capital fractions, percentages and multi-stage profit sharing |

## Selected paper comparisons

These are published reproductions and a memory-based banking question. The new templates change the values or the quantity asked. The comparison is selective and does not establish that all exam shifts are covered.

| New template | Exam example | Practice task |
| --- | --- | --- |
| 121 | [OSSSC, 23 April 2026](https://testbook.com/question-answer/p-being-a-working-partner-gets-25-of-the-profit--6a0ab6b69a29afce4093a1b8) | Add management pay to the working partner's portion of the remaining profit. |
| 122 | [SSC CGL, 13 October 2026](https://testbook.com/question-answer/a-b-and-c-started-a-partnership-by-investing-cap--6aeb6dd161dea04cce7137ef) | Convert linked percentages to three comparable investments and find one share. |
| 123 | [SSC CGL, 28 October 2026](https://testbook.com/question-answer/in-a-partnership-a-invests-%E2%82%B94000-for-the-whole--6aeb714be6bd705935fcb04a) | Split the second partner's investment into two periods and count only the third partner's active months. |
| 124 | [IBPS PO Mains, 30 November 2024, memory-based](https://testbook.com/question-answer/a-b-and-c-entered-into-a-partnership-business-a--609121aa656fe5ede17a21a9) | Use the difference between one partner's earnings and the other two combined after two partners leave at different times. |

## Editorial examples

**QL001** used to give the simplified ratio immediately and repeat it as the answer. The revised solution divides ₹36,000 and ₹45,000 by 9,000, showing how 4 and 5 are obtained.

**QL044** used to equate profit with capital multiplied by time. The revised solution explains proportional sharing. With profit shares of 9 to 8 and investment periods of 3 to 2, compare 9 ÷ 3 and 8 ÷ 2. The investments are in the ratio 3 to 4.

**QL106** used to describe a fraction of a partner's normal share. The calculation actually counts a fraction of that partner's capital before forming the ratio. The revised wording states this in all three languages.

## First review and expansion

- The ten-seed baseline comparison found stem changes in 97 existing templates and explanation changes in 110. Scaling unusually large profit pools changed sampled answers for 16 templates. The generator chooses whole amounts per ratio part before solving. Previous saved questions remain subject to English source matching.
- Twenty seeds per template and language gave 7,440 samples. Numeric givens, answer numbers and keyed positions matched within language triplets. All options were distinct strings and each stored answer matched its key.
- The legacy systematic audit ran 4,032 cases. No low-diversity, thin-explanation, machine-wording or cross-template collision flags remained in that run. The CP008 suite ran 4,320 cases including 1,440 independent option checks on the four additions.
- Unfiltered Chapter Mix uses the mixed exam profile. A Medium-only request excludes CP007. Smaller batches and difficulty-specific requests may cover a subset of checkpoints.
- The saved-preview test verified both native versions for each of the 124 templates. Direct generation, an unfiltered profile and an explicit Mixed profile each returned eight distinct checkpoints in eight slots. A modified English explanation was rejected.


## Full rewrite of all 124 templates

The second pass rewrote every question type in English, Hindi and Punjabi. For QL001–112, `foundation/exam-wording.json` contains three stem variants and a teaching step for each language. The same seed selects the same variant across languages. The calculation steps still use the existing mathematical solvers. The earlier question-language files remain available to validate the original data. Generic business names were omitted where they added no information.

QL113–124 use their own trilingual builders in `exam-gap/prt-cp008-exam-gap-v1.ts`. Each now states the givens and the method in the context of that problem. For instance, the pasture questions specify the rental basis.

### Example from QL101

The earlier question asked for the “total payment after the balance is shared by capital ratio”. The revision names the commission, specifies how the rest is divided and asks “How much did Nisha receive in all?”

For investments of ₹40,000 and ₹60,000 and a profit of ₹1,00,000, Nisha receives two amounts. Her 10% commission is ₹10,000. That leaves ₹90,000 to divide in the ratio 2 to 3. Her share is ₹36,000, so she receives ₹46,000 in all.

### Checks against commit 7ac30af5

- Across 124 templates, 20 seeds and three languages, all 7,440 generated stems and explanation arrays differed from the first review. Options, answer strings and correct positions were identical in the direct generator comparison.
- The Question Studio audit passed 4,032 generated cases and 336 replays. It caught a percentage increase variant where the English word “share” caused the delivery layer to discard options above 100%. Rewording the ratio restored matching answer positions. The new run reported no short explanations or cross-template collisions.
- The separate CP008 suite passed 4,320 cases. The editorial comparison found no pairs reaching the 0.88 similarity threshold across 167,832 comparisons.
- All 180 Chapter Mix batches passed. Each unrestricted or Mixed batch covered all eight checkpoints. Medium alone covers the seven eligible checkpoints.
- A standalone TypeScript 7 check of the chapter tests reported 64 existing JSON import assertion errors. An isolated copy passed after changing just that import syntax. The original imports were left in place.

These tests cover new questions. Previously saved English questions can still fail source verification if their text has changed. No saved question was overwritten.
