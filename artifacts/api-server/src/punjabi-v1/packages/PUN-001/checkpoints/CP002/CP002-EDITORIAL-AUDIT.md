# CP002 Punjabi spelling review · 28 December 2026

Base revision `e6d2d123`. The review covers 375 spelling targets across eight categories. F02 and F03 draw on 252 original contexts. F08 covers the other 123 words. Every target has at least one sentence. No questions were approved or published during this audit.

## What counts as a repeat

The same spelling exercise on the same source word or pair is one task. New distractors, a different erroneous spelling or a different verdict on a sentence pair no longer give that task a new identity. Different exercises can still test a word. Saved rows without source IDs use the older text and choice comparison.

| Family | Task | Distinct source targets | Generated checks | Mixed draws |
|---|---|---:|---:|---:|
| F01 | Recognize a correctly spelled word | 375 | 375 | 125 |
| F02 | Correct a word in a sentence | 252 | 756 | 124 |
| F03 | Complete a sentence | 252 | 252 | 124 |
| F04 | Correct two sentences | 31,626 | 10,000 | 126 |
| F05 | Select the correctly spelled pair | 70,125 | 10,000 | 126 |
| F06 | Find the misspelling among four choices | 375 | 10,000 | 126 |
| F07 | Judge the spelling in two sentences | 31,626 | 10,000 | 126 |
| F08 | Complete a sentence from the additional set | 123 | 123 | 123 |

The CP002 test checks the key against the stored word, pair or sentence. For F04–F07 the sample spans each family's rank range. Correct positions in 41,506 checks were A 10,450, B 10,420, C 10,219 and D 10,417. The F06 generator also has a separate check that reaches every tested word, regardless of the other three options.

## Fresh generation

Local tests used the CP002 generator and the CP002 path of the Studio adapter with unrelated packages omitted. Each run used accumulated history. The ten batches per mode used 25 items per batch and seeds `cp002-audit-0` to `cp002-audit-9`. History started empty for each mode.

| Mode | Repeated tasks before | After |
|---|---:|---:|
| Easy | 0 | 0 |
| Medium | 28 | 0 |
| Hard | 0 | 0 |
| Mixed | 2 | 0 |

The Mixed column in the family table came from a separate 40 × 25 run using seeds `cp002-mixed-long-0` through `cp002-mixed-long-39`. All 1,000 tasks were distinct. A/B/C/D counts were 255/241/245/259. The four F07 verdicts appeared 31 or 32 times each. F08 ran out after its 123 tasks. Explicit fixed-family runs stop when exhausted.

## Editorial scope

Revised choices for 35 words, including ambiguous standalone alternatives and doubled vowel marks. Sentence material precedes the instruction and paired corrections have individual explanations. The review export includes every family with 80 items per difficulty. Checks test consistency against the stored spelling corpus and cannot certify every possible regional or literary variant. Manual editorial approval remains required.
