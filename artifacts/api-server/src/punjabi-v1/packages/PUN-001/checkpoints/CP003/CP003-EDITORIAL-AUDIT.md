# CP003 nouns and pronouns

This revision expands 13 families to 20. It keeps the 225 noun entries, 60 pronoun contexts, 40 form relations and 12 F13 questions. The 182 new authored contexts bring the total to 519 primary entries including F13. See [reference scope](CP003-sources.md) and [evidence](CP003-evidence.tsv).

| Family | Exercise | Distinct tasks |
|---|---|---:|
| F14 | Classify new nouns in sentences | 80 |
| F15 | Classify pronouns in context | 60 |
| F16 | Match possessive forms to gender and number | 16 |
| F17 | Choose the appropriate dative form | 16 |
| F18 | Classify a noun and a pronoun in two sentences | 5,400 |
| F19 | Contrast two different noun classes | 3,000 |
| F20 | Contrast two different pronoun classes | 1,500 |

Ten of the 90 new noun sentences use existing targets and appear only in pairs. The 10,072 added tasks include 9,900 combinations. Pairing reuses individual contexts. Each half of the correct pair appears twice among the options.

## Selection and review

- Use the target noun for F01, the correct choice for F04/F06/F09, all four nouns for F05, unordered sentences for F10 and unordered nouns for F12. Other tasks use the prompt within their family. Historical matching needs the question ID and correct index. Older reworded prompts may differ.
- Rotate eligible families on fresh draws. Skip exhausted families and return 409 on exhaustion. Fixed requests replay deterministically within this revision.
- Clarify plural ਤੁਸੀਂ, personal references and collective nouns. Keep manual approval required.

## Verification

Node 24 with a local TypeScript import resolver and the CP003 portion of expansion isolated from CP002 runtime initialization.

- CP003.test.ts passed 15,718 cases.
- CP003-fresh.test.ts checked 47,180 task identities and their next cycles. Families above 10,000 ranks were evenly sampled.
- CP003-evidence.test.ts checked all 537 evidence rows, including 18 alternative forms, and every added answer against the authored mapping. It checks source links and inherited codes offline. It does not query external pages.
- The isolated adapter selection loop repeated a fixed seed for ten batches of 25 per mode. No repeated keys within each mode. Mixed covered all 20 families. Easy exhausted after 441 tasks and F03 after four.
- export-review.ts produced 240 samples, 80 per difficulty, across all 20 families. Full application build, integration suite and database tests were not run.
