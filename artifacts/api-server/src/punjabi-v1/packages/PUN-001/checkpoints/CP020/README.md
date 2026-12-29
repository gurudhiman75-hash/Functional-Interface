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
| F23 | Classification and attributed textbook lists | 640 |
| F24 | Find another example of the same class | 620 |
| F25–26 | Paired classification and two-claim reasoning | 1,240 |
| F27–28 | Additional historical pairs in both directions | 160 |

There are 824 Easy, 956 Medium and 1,560 Hard prompts. The 3,340 distinct stems reuse 806 vocabulary records to test different skills. For example, F08 asks for the Punjabi descendant of ਹਸਤ, F09 reverses the direction and F18 requires matching three roots. Option permutations add no capacity.

## Reference check · 28 December 2026

Each authority in [authorities.ts](./authorities.ts) carries its word, class, source form or language, reference URL and explanation. Question metadata links to these records. The references support the vocabulary and classification. All questions and distractors are authored exercises.

- [ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਵਿਆਕਰਣ](https://upload.wikimedia.org/wikipedia/commons/c/c7/ਪੰਜਾਬੀ_ਭਾਸ਼ਾ_ਦਾ_ਵਿਆਕਰਣ.pdf#page=29), chapter ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਸ਼ਬਦ-ਭੰਡਾਰ, supplies the classroom framework. See the opening classification for ਉਖਲੀ and ਪੰਘਾ, the tables on body parts, relatives and household objects for the final six inherited pairs, and the lists under ਵਿਦੇਸ਼ੀ ਭਾਸ਼ਾਵਾਂ ਦੇ ਸ਼ਬਦ for Persian, Arabic, English and Portuguese. The two ਦੇਸੀ examples are expressly attributed to this book. A sound imitation alone does not establish the origin of a word.
- [PSEB Punjabi Bhasha Bodh XI](https://static.pseb.ac.in/media/1670582121_Punjabi%20Bhasha%20Bodh-11.pdf#page=14) supports the distinction between retained and changed forms. This exercise uses that distinction for Sanskrit examples and separately groups foreign loans. Other analyses can classify changed foreign forms differently.
- For the original 32 ਤਤਸਮ examples compare the [Sanskrit borrowing index](https://en.wiktionary.org/wiki/Category:Punjabi_terms_borrowed_from_Sanskrit) with the headword entries. ਇਤਿਹਾਸ uses the index and ਦਾਸੀ the grammar book. Excluded ਗੁਰੂ because its individual entry describes inheritance. The first 26 ਤਦਭਵ records link to their Punjabi headwords. Sanskrit forms are given in Gurmukhi for classroom use. An arrow represents historical development, which may include intermediate languages.
- The original 100 loans comprise 32 Persian, 32 Arabic, 32 English and four Portuguese examples. Use the book's language grouping, including its English transmission category. For additional examples see the linked headwords and [English borrowing index](https://en.wiktionary.org/wiki/Category:Punjabi_terms_borrowed_from_English). The book's ਫਸਲ and ਫਕੀਰ are rendered with modern nukta spelling. Distinguish Arabic origin from transmission through Persian, e.g. [ਕਿਤਾਬ](https://en.wiktionary.org/wiki/ਕਿਤਾਬ#Punjabi). The source label is a classroom convention, not a claim about the oldest reconstructible root.
- The dictionary is community edited. Reference checking does not replace Punjabi editorial sign-off or establish previous exam usage.

## Checks

CP020.test.ts reconstructs the keyed options from the supplied words, checks authority coverage and replays every seed after wrapping. The supplement suite checks normalized overlap with CP016–18 and the remaining supplement. Question Studio tests exhaust each selector and then the mixed pool across batches.

## Vocabulary extension · revision 2.1

The 640 additions appear in [references.ts](./references.ts). Each index group stores the precise page consulted. Index entries support membership in a dictionary category, not a full independent etymological analysis. The original 32 historical pairs and 80 additional pairs support 112 direct root exercises in each direction. The additional root transcriptions use the linked Punjabi headwords or the grammar tables. Do not infer a specific Sanskrit form for the other inherited words.

| Teaching category | Entries |
|---|---:|
| Sanskrit loans treated as ਤਤਸਮ | 208 |
| Inherited or developed forms treated as ਤਦਭਵ | 184 |
| ਦੇਸੀ with named textbook | 5 |
| Persian | 148 |
| Arabic | 160 |
| English | 80 |
| Portuguese | 9 |
| Turkish | 8 |
| French, Russian and Tibetan | 4 |

The 620 general additions cover Sanskrit borrowing, Sanskrit inheritance, Arabic derivation and borrowing from Classical Persian or English. The Persian and English categories describe transmission. An Arabic etymon may also have a Persian intermediary. F26 keeps those questions separate. The remaining 20 additions ask specifically about textbook lists. See [LPU Punjabi I, chapter 5, printed page 23](https://ebooks.lpude.in/arts/ba/year_1/DPBI101_PUNJABI-I.pdf#page=30) and the foreign-language tables in the grammar book above. For example, ਇੱਟ is tested only under the named LPU classification. This convention avoids treating conflicting accounts as universal. Dictionary categories can change after the review date.

Selection prefers unused authority IDs across the current batch, then unseen primary targets, then any unused question. Only the vocabulary preference can relax. Exact question history applies across batches when supplied. Authority IDs track the teaching records, not every incidental word in a sentence. Tests include 48 batches of 50, wraparound and complete exhaustion. These are review candidates. Independent linguistic approval remains pending.
