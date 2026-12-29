# CP019 · ਸਮਰੂਪੀ ਭਿੰਨਾਰਥਕ ਸ਼ਬਦ

The previous supplement had 72 questions across four selectors. Those selectors
and difficulties remain available. Existing saved questions are unchanged.
Seeded output and exclusion keys for rewritten prompts can change. A008 was
retired when the praise expression changed to ਬੱਲੇ. The replacement uses A093.
A021–A032 still identify the twelve same-spelling readings.

| Family | Skill | Level | Before | Now |
| --- | --- | --- | ---: | ---: |
| F01 | Select a word for a meaning | Easy | 20 | 96 |
| F02 | Complete a sentence | Medium | 20 | 96 |
| F03 | Resolve two definitions | Hard | 20 | 96 |
| F04 | Compare meanings of one word | Hard | 12 | 12 |
| F05 | Place similar words in two sentences | Medium | 0 | 48 |
| F06 | Interpret a word in a sentence | Easy | 0 | 96 |
| F07 | Judge two uses and correct errors | Hard | 0 | 48 |
| F08 | Find the incorrect meaning | Medium | 0 | 48 |
| F09 | Resolve three gaps | Hard | 0 | 48 |
| F10 | Identify one reading in context | Medium | 0 | 24 |
| F11 | Resolve readings of two different words | Hard | 0 | 24 |
| F12 | Complete a short passage | Hard | 0 | 20 |
| F13 | Choose words for two meanings | Medium | 0 | 446 |
| F14 | Choose meanings for two words | Hard | 0 | 446 |
| F15 | Choose words for two sentences | Medium | 0 | 32 |
| Total | | | 72 | 1580 |

## Editorial review

- F01 and F02 now offer two contrast pairs per question. The correct pair cannot be identified simply by spotting two similar spellings.
- F02 previously asked “ਇਸ ਲੋਕ-ਕਥਾ ਵਿੱਚ ਹਰ ___ ਦੇ ਲੋਕਾਂ ਨੂੰ ਬਰਾਬਰ ਮੰਨਿਆ ਗਿਆ ਹੈ।” Both ਦੀਨ and ਕੁਲ fit the context. Now “ਕਵੀ ਨੇ ਮਜ਼ਹਬ ਦੇ ਅਰਥ ਵਿੱਚ ‘___’ ਸ਼ਬਦ ਵਰਤਿਆ ਹੈ।” The intended answer is ਦੀਨ.
- F04 previously used “ਘਰ ਵਿੱਚ ਪੰਜਾਬੀ ਬੋਲੀ ਜਾਂਦੀ ਹੈ।” The new example “ਪੰਜਾਬੀ ਮੇਰੀ ਮਾਂ ਬੋਲੀ ਹੈ।” tests the noun ਭਾਸ਼ਾ alongside the auction bid. The answer and explanation changed together.
- F07 has twelve examples for each verdict. Its explanation identifies each incorrect form and gives the replacement.
- F12 uses twenty separately written passages. In “ਡਾਕੀਏ ਨੇ ਘਰ ਦਾ ___ ਲੱਭਣ ਲਈ ਗੁਆਂਢੀਆਂ ਤੋਂ ਪੁੱਛਿਆ। ਆਖ਼ਰ ਉਸ ਨੇ ਦਾਦੀ ਨੂੰ ਪੁੱਤਰ ਦੀ ___ ਦੇ ਦਿੱਤੀ।” the address is ਪਤਾ and the letter is ਚਿੱਠੀ.
- The same words recur across skills. The first 656 stems draw on 48 pairs, 12 same-spelling entries and 20 passages. Option permutations contribute zero additional capacity.

## Checks and limits

CP019.test.ts checks each ordinal against the vocabulary, sentence and passage keys,
including agreement between the displayed examples and the verdict. The adapter
tests exercise exclusions, deterministic replay and exhaustion. Automated checks
cannot certify linguistic accuracy. Manual approval remains required.

Dictionary spot checks included Punjabi University's school dictionary entries
for [ਸ਼ਾਬਾਸ਼](https://punjabipedia.org/topic.aspx?txt=ਸ਼ਾਬਾਸ਼) and
[ਦਾਨਾ](https://punjabipedia.org/topic.aspx?txt=ਦਾਨਾ), and the irrigation
sense under [ਰਜਵਾਹਾ](https://punjabipedia.org/topic.aspx?txt=ਰਜਵਾਹਾ).


## Vocabulary and cross-checks

CP019 has 494 word pairs and 12 terms with two readings, giving 1,000 distinct NFC headwords. The earlier review had 108. F13 and F14 test each of the added 892 terms in opposite directions. F15 adds 64 independently written contexts in 32 paired questions. Each of the four answer positions occurs 395 times overall.

The 2,000 active CP002 spellings share 249 words with CP019, including 21 in the 108-word batch. Spelling and meaning are different tasks. The CP002 distractor ਟਲਣਾ has been replaced because it is a valid verb. ਕੰਮ ਟਾਲਣਾ means to postpone work. ਖ਼ਤਰਾ ਟਲਣਾ means the danger passes. CP019.test.ts checks all 6,000 spelling distractors for conflicts.

The 20 CP023 entries share eight targets with CP019 (ਪੱਤਾ, ਹਾਰ, ਤਾਰ, ਕੰਨ, ਚਾਲ, ਕੱਲ੍ਹ, ਫਲ, ਸੋਨਾ). None of the 892 additions duplicates a CP023 target.

[Source index](sources.tsv) lists each practice meaning and dictionary lookup. The English lookup identifies a place where the Punjabi form occurs in Punjabi University’s seventh revised English–Punjabi Dictionary, sometimes within an example or a secondary sense. This supports spelling verification. It does not establish that the English heading translates to the selected sense. Keep the package in editorial review until independent linguistic sign-off.

The [2023 Patwari paper](https://files.houseofaspirants.in/content/previous-year-questions/psssb-patwari/2023-question-paper-joint-exam.pdf#page=1) and [2024 Clerk paper](https://www.careerpower.in/blog/wp-content/uploads/2026/02/14132344/PSSSB-Clerk-5-October-2024-Question-Paper.pdf#page=24) informed the question formats. These are original practice questions.

Dictionary lookups on Punjabi University’s PunjabiPedia, including the school dictionary, cultural vocabulary dictionary and Mahan Kosh

- [ਸੂਤ](https://ns1.punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A9%82%E0%A8%A4) — ਕੱਤਿਆ ਹੋਇਆ ਧਾਗਾ
- [ਸੂਦ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%B8%E0%A9%82%E0%A8%A6) — ਕਰਜ਼ੇ ਉੱਤੇ ਲੱਗਣ ਵਾਲਾ ਵਿਆਜ
- [ਧੁੱਪ](https://ns1.punjabipedia.org/topic.aspx?txt=%E0%A8%A7%E0%A9%81%E0%A9%B1%E0%A8%AA) — ਸੂਰਜ ਦੀ ਰੌਸ਼ਨੀ ਤੇ ਨਿੱਘ
- [ਧੂਪ](https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%A7%E0%A9%82%E0%A8%AA) — ਖ਼ੁਸ਼ਬੂ ਲਈ ਬਾਲੀ ਜਾਣ ਵਾਲੀ ਸੁਗੰਧਿਤ ਸਮੱਗਰੀ
- [ਮੁੱਲ](https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%AE%E0%A9%81%E0%A9%B1%E0%A8%B2) — ਕਿਸੇ ਚੀਜ਼ ਦੀ ਕੀਮਤ
- [ਮੱਲ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%AE%E0%A9%B1%E0%A8%B2) — ਅਖਾੜੇ ਵਿੱਚ ਘੁਲਣ ਵਾਲਾ ਪਹਿਲਵਾਨ
- [ਖੇਤ](https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%96%E0%A9%87%E0%A8%A4) — ਖੇਤੀ ਲਈ ਜ਼ਮੀਨ ਦਾ ਟੁਕੜਾ
- [ਖੇਡ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%96%E0%A9%87%E0%A8%A1) — ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਕੀਤਾ ਜਾਣ ਵਾਲਾ ਮਨੋਰੰਜਕ ਮੁਕਾਬਲਾ
- [ਭੁੱਖ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%AD%E0%A9%81%E0%A9%B1%E0%A8%96) — ਕੁਝ ਖਾਣ ਦੀ ਇੱਛਾ
- [ਦੁੱਖ](https://ns2.punjabipedia.org/topic.aspx?txt=%E0%A8%A6%E0%A9%81%E0%A9%B1%E0%A8%96) — ਮਨ ਦੀ ਪੀੜ ਜਾਂ ਗ਼ਮ
- [ਪਲ](https://ns2.punjabipedia.org/topic.aspx?txt=%E0%A8%AA%E0%A8%B2) — ਸਮੇਂ ਦਾ ਬਹੁਤ ਛੋਟਾ ਹਿੱਸਾ
- [ਪਾਲ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%AA%E0%A8%BE%E0%A8%B2) — ਇੱਕ ਸੇਧ ਵਿੱਚ ਲੱਗੀ ਕਤਾਰ
- [ਕਣ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%95%E0%A8%A3) — ਕਿਸੇ ਚੀਜ਼ ਦਾ ਬਹੁਤ ਛੋਟਾ ਅੰਸ਼
- [ਕਣਕ](https://ns2.punjabipedia.org/topic.aspx?txt=%E0%A8%95%E0%A8%A3%E0%A8%95) — ਹਾੜ੍ਹੀ ਦਾ ਉਹ ਅਨਾਜ ਜਿਸ ਨੂੰ ਪੀਹ ਕੇ ਰੋਟੀਆਂ ਲਈ ਆਟਾ ਬਣਦਾ ਹੈ
- [ਰੋਗ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%B0%E0%A9%8B%E0%A8%97) — ਸਰੀਰ ਦੀ ਬਿਮਾਰੀ
- [ਰੋਜ਼](https://punjabipedia.org/topic.aspx?txt=%E0%A8%B0%E0%A9%8B%E0%A9%9B) — ਹਰ ਦਿਨ
