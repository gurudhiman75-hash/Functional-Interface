# PUN-001 CP016 — ਵਿਸਰਾਮ ਚਿੰਨ੍ਹ

Review only · generator 2.0.0 · 1,295 distinct prompts in 22 families

This revision expands 643 prompts to 1,295 and 251 source records to 495. Selectors and difficulty levels are unchanged. Old seeds can resolve to different questions. Existing Question Bank records are unchanged.

[Reference ledger](CP016-AUDIT.tsv) · [Evidence and conventions](CP016-SOURCES.md)

| Family | Skill | Level | Before | Now |
|---|---|---|---:|---:|
| F01 | Identify a symbol | Easy | 13 | 13 |
| F02 | Select a named mark | Easy | 13 | 13 |
| F03 | Distinguish hyphenated pairs from ordinary phrases | Easy | 60 | 84 |
| F04 | Select a mark by function | Medium | 15 | 15 |
| F05 | Recognize a function | Medium | 15 | 15 |
| F06 | Insert a missing mark | Medium | 47 | 95 |
| F07 | Expand and contract ਛੁੱਟ-ਮਰੋੜੀ forms | Medium | 48 | 96 |
| F08 | Choose a correctly punctuated sentence | Medium | 44 | 132 |
| F09 | Evaluate two statements | Hard | 60 | 60 |
| F10 | Supply marks in two sentences | Hard | 59 | 107 |
| F11 | Repair an incorrect mark | Medium | 47 | 95 |
| F12 | Fill three gaps | Hard | 12 | 36 |
| F13 | Direct and indirect questions | Medium | 16 | 48 |
| F14 | Locate the speaker’s exact words | Medium | 16 | 48 |
| F15 | Contrast pauses in lists and clauses | Hard | 12 | 36 |
| F16 | Inline and multiline list punctuation | Medium | 12 | 36 |
| F17 | Separate a form of address | Easy | 16 | 36 |
| F18 | Interpret the scope of ਨਾ | Hard | 16 | 32 |
| F19 | Abbreviate titles | Easy | 8 | 16 |
| F20 | Match three marks and uses | Hard | 30 | 30 |
| F21 | Edit exchanges and short passages | Hard | 28 | 84 |
| F22 | Count written punctuation in a given text | Medium | 56 | 168 |

## Review examples

- F06 previously gave “ਵਾਹ ▢ ਕਿੰਨਾ ਸੋਹਣਾ ਨਜ਼ਾਰਾ ਹੈ” with no final mark. The revised sentence is “ਵਾਹ▢ ਕਿੰਨਾ ਸੋਹਣਾ ਨਜ਼ਾਰਾ ਹੈ।” Only the intended gap remains.
- F08 now supplies the unpunctuated words before asking for a corrected sentence.
- F09 uses 60 distinct rule pairs. The explanation identifies which claim needs correcting.
- F18 contrasts “ਯਾਤਰੀਆਂ ਨੂੰ ਰੋਕੋ ਨਾ, ਜਾਣ ਦਿਓ।” with “ਯਾਤਰੀਆਂ ਨੂੰ ਰੋਕੋ, ਨਾ ਜਾਣ ਦਿਓ।” The comma changes which action is prohibited.

## Checks and limitations

The totals count different prompts. Some source sentences recur in different tasks. Option permutations do not add capacity. Each ordinal keeps its options and fingerprint across seed cycles. The generator records the requested seed and distributes correct positions within one question of parity per family. Family-specific requests beyond unused capacity return 409.

Use the [PSEB Punjabi grammar chapter](https://static.pseb.ac.in/media/1668575281_Punjabi%20Vyakaran%20ate%20lekh%20rachna-6-8.pdf#page=66) for terminology and usage review. The catalog retains its label ਬਿੰਦੀ-ਕਾਮਾ for the semicolon. F15 specifies the intended pause and F16 the list layout. F22 counts individual written marks in the sentence, including each quotation mark separately. It does not ask for a fixed number of punctuation categories.

Manual review remains required, particularly for punctuation with more than one acceptable convention.
