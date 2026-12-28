# CP020 · ਸ਼ਬਦਾਂ ਦੀ ਉਤਪਤੀ

Revision 2 replaces the supplement's 60 prompts. F01–03 retain their selectors and difficulty levels. Old seeds can produce new material. Saved records are unchanged. Every new candidate requires manual review.

| Families | Skills | Prompts |
|---|---|---:|
| F01–03 | Classification, sentence editing and paired classification | 96 |
| F04 | Concepts and misconceptions | 8 |
| F05–07 | Shared class, exception and count | 96 |
| F08–10 | Punjabi reflex, Sanskrit source and pair correction | 96 |
| F11–15 | Language, related examples, exception, count and two sources | 160 |
| F16–19 | Correct and incorrect labels, three-way matching | 128 |
| F20–22 | Two independent claims about class, relationship or source | 96 |

There are 104 Easy, 256 Medium and 320 Hard prompts. The 680 distinct stems reuse 166 vocabulary records to test different skills. For example, F08 asks for the Punjabi descendant of ਹਸਤ, F09 reverses the direction and F18 requires matching three roots. Option permutations add no capacity.

## Reference check · 28 December 2026

Each authority in [authorities.ts](./authorities.ts) carries its word, class, source form or language, reference URL and explanation. Question metadata links to these records. The references support the vocabulary and classification. All questions and distractors are authored exercises.

- [ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਵਿਆਕਰਣ](https://upload.wikimedia.org/wikipedia/commons/c/c7/ਪੰਜਾਬੀ_ਭਾਸ਼ਾ_ਦਾ_ਵਿਆਕਰਣ.pdf#page=29), chapter ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਸ਼ਬਦ-ਭੰਡਾਰ, supplies the classroom framework. See the opening classification for ਉਖਲੀ and ਪੰਘਾ, the tables on body parts, relatives and household objects for the final six inherited pairs, and the lists under ਵਿਦੇਸ਼ੀ ਭਾਸ਼ਾਵਾਂ ਦੇ ਸ਼ਬਦ for Persian, Arabic, English and Portuguese. The two ਦੇਸੀ examples are expressly attributed to this book. A sound imitation alone does not establish the origin of a word.
- [PSEB Punjabi Bhasha Bodh XI](https://static.pseb.ac.in/media/1670582121_Punjabi%20Bhasha%20Bodh-11.pdf#page=14) supports the distinction between retained and changed forms. This exercise uses that distinction for Sanskrit examples and separately groups foreign loans. Other analyses can classify changed foreign forms differently.
- For 32 ਤਤਸਮ examples compare the [Sanskrit borrowing index](https://en.wiktionary.org/wiki/Category:Punjabi_terms_borrowed_from_Sanskrit) with the headword entries. ਇਤਿਹਾਸ uses the index and ਦਾਸੀ the grammar book. Excluded ਗੁਰੂ because its individual entry describes inheritance. The first 26 ਤਦਭਵ records link to their Punjabi headwords. Sanskrit forms are given in Gurmukhi for classroom use. An arrow represents historical development, which may include intermediate languages.
- The 100 loans comprise 32 Persian, 32 Arabic, 32 English and four Portuguese examples. Use the book's language grouping, including its English transmission category. For additional examples see the linked headwords and [English borrowing index](https://en.wiktionary.org/wiki/Category:Punjabi_terms_borrowed_from_English). The book's ਫਸਲ and ਫਕੀਰ are rendered with modern nukta spelling. Distinguish Arabic origin from transmission through Persian, e.g. [ਕਿਤਾਬ](https://en.wiktionary.org/wiki/ਕਿਤਾਬ#Punjabi). The source label is a classroom convention, not a claim about the oldest reconstructible root.
- The dictionary is community edited. Reference checking does not replace Punjabi editorial sign-off or establish previous exam usage.

## Checks

CP020.test.ts reconstructs the keyed options from the supplied words, checks authority coverage and replays every seed after wrapping. The supplement suite checks normalized overlap with CP016–18 and the remaining supplement. Question Studio tests exhaust each selector and then the mixed pool across batches.
