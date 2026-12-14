# Statistics Question Studio review

The 14 packages each have one canonical checkpoint. The 214 permanent question IDs are unchanged. The Statistics section in the Quant adapter applies the editorial pass after language selection. Both the preview and the accompanying question package, where present, receive the same worked solution. Mathematical states, correct positions, access controls and publication flags remain with the original generators.

## Paper comparison

These are method comparisons with selected SSC questions reproduced by Testbook. They are not a complete inventory of every previous paper. Related variants share an existing question ID, which keeps the chapter selection stable.

| STAT-QL | Method used in Studio | Reference |
| --- | --- | --- |
| 016 | Estimate the median from points on a less-than ogive | [SSC CGL Statistics, 19 January 2025](https://testbook.com/question-answer/o-gives-are-not-useful-for-locating--683ffe701f3f7ce188ec1c0f) |
| 014 | Use the class marks and frequencies of a frequency polygon | [SSC CGL Statistics, 19 January 2025](https://testbook.com/question-answer/for-a-frequency-polygon--684005406113635101be06c6) |
| 164 | Build a simple aggregative index from individual prices | [SSC CGL Statistics, 19 January 2025](https://testbook.com/question-answer/the-formula-used-for-finding-the-simple-aggregate--684002dc9d819db47fb77053) |
| 168 | Calculate Fisher’s index from the two component indices | [SSC CGL Statistics, 19 January 2025](https://testbook.com/question-answer/which-of-the-following-index-numbers-is-the-geomet--683ffe89cc5966bae5eb3926) |
| 159 | Select the correct three-year window from a longer series | [SSC CGL JSO, 2 December 2016](https://testbook.com/question-answer/if-a-time-series-data-is-given-below-then-find-thr--60cc63cf47f4899ea4bef6fd/amp) |

## Examples worth checking

- QL-005 asks for the median of the given list. The solution sorts the values before selecting the middle.
- QL-090 shows the exact product before rounding. For example, 0.25 × 0.5 gives 0.125, which rounds to 0.13.
- QL-104 asks for the variance given the mean of a Poisson variable, or the reverse. QL-107 to QL-110 show the two-by-two frequency table.
- QL-115 asks for the proportional allocation before integer allocation. This makes fractional answers meaningful.
- QL-200 uses the same p-value and significance level in all three languages. The native parser now stops at the sentence boundary.

## Checks

Run the following from the API server directory with tsx installed.

```sh
node --import tsx --test src/quant-v4/topics/Statistics/exam-paper.test.ts
node --import tsx src/quant-v4/topics/Statistics/shared/all-native-studio-v1.test.ts
```

The first test checks full package batches for SSC CGL Tier II and JSO. Targeted checks cover the table formats, answer values, hypothesis-test decisions and the numerical changes. The second exercises the Question Studio registry for Hindi and Punjabi.

In a matched two-seed before/after sample, 137 IDs showed a changed stem, 132 a changed explanation and six changed wrong options. These groups overlap. In total 166 IDs differed in at least one field. This includes shared presentation fixes. Existing text was retained where appropriate. The sample showed no changed answers, answer positions or mathematical states.
