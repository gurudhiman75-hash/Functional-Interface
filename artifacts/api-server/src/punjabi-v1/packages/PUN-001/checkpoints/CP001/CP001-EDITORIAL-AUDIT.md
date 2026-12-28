# Punjabi Grammar CP001 review, 28 December 2026

Base revision `0151bef8`. All checks used generated candidates. Manual approval remains required.

## Repetition and balance

The old saved key used the full option set. A new distractor could make a familiar task appear unused. CP001 now normalizes prompts and ignores distractors, including permutations of ordering exercises. F15, F30, F38 and F40 include the correct example in their key because the same instruction can ask for a different word. The same prompt cannot appear twice in one batch. Other checkpoints keep their existing keys.

Ten batches of 25 per mode used seeds `audit-0` through `audit-9`, with separate accumulated history per mode. A repeat means the same exact prompt and correct text occurred earlier in the run.

| Mode | Repeats before | Repeats after | Families per batch after |
|---|---:|---:|---:|
| Easy | 64 | 0 | 8–10 as small pools ran out |
| Medium | 11 | 0 | 23 |
| Hard | 0 | 0 | 7 |
| Mixed | 9 | 0 | 25 |

For fresh, CP001-only Mixed requests, selection prioritizes family coverage. The available mix starts with 10 Easy, 23 Medium and 7 Hard families. Fixed difficulty and explicit family requests remain constrained. A full F01 cycle of 25 + 25 + 18 unique questions rejected the next request. Explicit seed replay remains available.

## Family review

The sweep covers 169,655 cases. F11 uses 51,250 evenly spread ranks out of 9,691,375. Other rows cover one advertised cycle, excluding additional randomized option variants. These are automated content checks with template and example review, not individual human approvals. The regenerated review pack has 400 distinct prompts, 10 per family.

The final column uses a separate CP001 Mixed run with one shared history, 40 batches of 25, seeds `mixed-history-0` through `mixed-history-39`. The run produced 1,000 distinct prompt and answer pairs. Correct positions were A 261, B 259, C 214, D 266. Positions are not forced to match a quota.

| Family | Editorial check | Cases checked | Mixed draws |
|---|---|---:|---:|
| F01 | Neighbour in the 35-letter sequence | 68 | 27 |
| F02 | Basic and supplementary group membership | 41 | 19 |
| F03 | Place of articulation by consonant | 25 | 23 |
| F04 | Independent vowel, carrier and sign | 10 | 10 |
| F05 | Written form, sign position and vowel length | 30 | 25 |
| F06 | Target consonant including repeated letters and nukta | 80 | 29 |
| F07 | Vowel adjacent to the named mark | 13 | 13 |
| F08 | Presence and absence of lagakhar | 40 | 30 |
| F09 | Presence and absence of subjoined letters | 20 | 20 |
| F10 | Two word labels and balanced distractor components | 2,400 | 29 |
| F11 | Four word labels, per-word evidence and balanced alternatives | 51,250 | 30 |
| F12 | Letter group, independent vowel and word feature | 51,250 | 30 |
| F13 | Counts against the reference key | 12 | 12 |
| F14 | Functions of marks and vowel distinctions | 14 | 14 |
| F15 | Exactly one spelling satisfies the positive or negative instruction | 30 | 27 |
| F16 | All choices preserve the same letters and the key follows alphabet order | 52,360 | 34 |
| F17 | Inclusive interval counts both endpoints | 561 | 27 |
| F18 | Count written signs across two words | 5,995 | 25 |
| F19 | Order by first letter with all words retained | 1,820 | 24 |
| F20 | Letter to ordinal position | 35 | 27 |
| F21 | Position to letter | 35 | 27 |
| F22 | Exclusive interval omits both endpoints | 528 | 30 |
| F23 | Complete four consecutive letters | 33 | 31 |
| F24 | Position in the articulation group | 25 | 25 |
| F25 | One outsider among three consonants in the same group | 100 | 28 |
| F26 | Final nasal consonant in the group | 25 | 25 |
| F27 | Sort by second letter within one initial | 288 | 33 |
| F28 | Sequence of visible vowel signs | 140 | 27 |
| F29 | Count written vowel signs including zero | 463 | 26 |
| F30 | Equal sign counts with evidence for every option | 463 | 27 |
| F31 | Exactly one mislabelled pair | 229 | 21 |
| F32 | Both statement verdicts against the spelling | 229 | 24 |
| F33 | Consonant after addak | 70 | 25 |
| F34 | Base and nukta remain together | 52 | 26 |
| F35 | Two vertical lists and the matching code | 229 | 30 |
| F36 | Substitution keeps the base consonant | 288 | 27 |
| F37 | Contextual spelling for each sentence | 20 | 20 |
| F38 | Shared lagakhar with evidence for distractors | 135 | 26 |
| F39 | Two group-final nasals in order | 20 | 20 |
| F40 | Shared written vowel sign | 229 | 27 |
