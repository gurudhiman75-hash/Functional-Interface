# CP019 · ਸਮਰੂਪੀ ਭਿੰਨਾਰਥਕ ਸ਼ਬਦ

The previous supplement had 72 questions across four selectors. Those selectors
and difficulties remain available. Existing saved questions are unchanged.
Seeded output and exclusion keys for rewritten prompts can change. A008 was
retired when the praise expression changed to ਬੱਲੇ. The replacement uses A093.
A021–A032 still identify the twelve same-spelling readings.

| Family | Skill | Level | Before | Now |
| --- | --- | --- | ---: | ---: |
| F01 | Select a word for a meaning | Easy | 20 | 80 |
| F02 | Complete a sentence | Medium | 20 | 80 |
| F03 | Resolve two definitions | Hard | 20 | 80 |
| F04 | Compare meanings of one word | Hard | 12 | 12 |
| F05 | Place similar words in two sentences | Medium | 0 | 40 |
| F06 | Interpret a word in a sentence | Easy | 0 | 80 |
| F07 | Judge two uses and correct errors | Hard | 0 | 40 |
| F08 | Find the incorrect meaning | Medium | 0 | 40 |
| F09 | Resolve three gaps | Hard | 0 | 40 |
| F10 | Identify one reading in context | Medium | 0 | 24 |
| F11 | Resolve readings of two different words | Hard | 0 | 24 |
| F12 | Complete a short passage | Hard | 0 | 20 |
| Total | | | 72 | 560 |

## Editorial review

- F01 and F02 now offer two contrast pairs per question. The correct pair cannot be identified simply by spotting two similar spellings.
- F02 previously asked “ਇਸ ਲੋਕ-ਕਥਾ ਵਿੱਚ ਹਰ ___ ਦੇ ਲੋਕਾਂ ਨੂੰ ਬਰਾਬਰ ਮੰਨਿਆ ਗਿਆ ਹੈ।” Both ਦੀਨ and ਕੁਲ fit the context. Now “ਕਵੀ ਨੇ ਮਜ਼ਹਬ ਦੇ ਅਰਥ ਵਿੱਚ ‘___’ ਸ਼ਬਦ ਵਰਤਿਆ ਹੈ।” The intended answer is ਦੀਨ.
- F04 previously used “ਘਰ ਵਿੱਚ ਪੰਜਾਬੀ ਬੋਲੀ ਜਾਂਦੀ ਹੈ।” The new example “ਪੰਜਾਬੀ ਮੇਰੀ ਮਾਂ ਬੋਲੀ ਹੈ।” tests the noun ਭਾਸ਼ਾ alongside the auction bid. The answer and explanation changed together.
- F07 has ten examples for each verdict. Its explanation identifies each incorrect form and gives the replacement.
- F12 uses twenty separately written passages. In “ਡਾਕੀਏ ਨੇ ਘਰ ਦਾ ___ ਲੱਭਣ ਲਈ ਗੁਆਂਢੀਆਂ ਤੋਂ ਪੁੱਛਿਆ। ਆਖ਼ਰ ਉਸ ਨੇ ਦਾਦੀ ਨੂੰ ਪੁੱਤਰ ਦੀ ___ ਦੇ ਦਿੱਤੀ।” the address is ਪਤਾ and the letter is ਚਿੱਠੀ.
- The same words recur across skills. The 560 stems draw on 40 pairs, 12 same-spelling entries and 20 passages. Option permutations contribute zero additional capacity.

## Checks and limits

CP019.test.ts checks each ordinal against the vocabulary, sentence and passage keys,
including agreement between the displayed examples and the verdict. The adapter
tests exercise exclusions, deterministic replay and exhaustion. Automated checks
cannot certify linguistic accuracy. Manual approval remains required.

Dictionary spot checks included Punjabi University's school dictionary entries
for [ਸ਼ਾਬਾਸ਼](https://punjabipedia.org/topic.aspx?txt=ਸ਼ਾਬਾਸ਼) and
[ਦਾਨਾ](https://punjabipedia.org/topic.aspx?txt=ਦਾਨਾ), and the irrigation
sense under [ਰਜਵਾਹਾ](https://punjabipedia.org/topic.aspx?txt=ਰਜਵਾਹਾ).
