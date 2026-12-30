# Punjabi Grammar review · CP001–CP027

The current supplement adds 146 families and 10,764 prompts from 1,716 entries. CP017 owns its phonetics exercises. CP016 owns its paired punctuation family, including the original twelve examples.

| Checkpoint | Changes | Added prompts |
|---|---|---:|
| CP018 | Gurbani and grammar retain all original selectors. | 0 |
| CP019 | All 1580 prompts moved to the dedicated CP019 generator | 0 |
| CP020 | Word origins now live in [CP020](../CP020). | 0 |
| CP021 | Vowel sandhi, compounds and contrasts with reduplication | 840 |
| CP022 | Active, passive and impersonal voice | 2,832 |
| CP023 | Multiple meanings, moved from the draft CP018 | 3,352 |
| CP024 | Direct and indirect speech, interjections and quotation punctuation | 1,368 |
| CP025 | Subject and predicate in statements, instructions and clauses | 768 |
| CP026 | Functions and boundaries of dependent clauses | 764 |
| CP027 | Phrase roles, agreement, boundaries and transformation | 840 |

Originally, of the 432 draft prompts, 72 duplicated existing tasks and were removed. This also removes the disputed Sangrur dialect example. CP022 supports 752 easy, 1,040 medium and 1,040 hard questions. CP023 supports 1,112 easy, 1,112 medium and 1,128 hard questions. The counts exclude option permutations. Correct positions are balanced across each complete family. A single family or difficulty can run out before the whole checkpoint does.

For example, the original CP019 prompt opened with “ਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸਹੀ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?” and then gave the sentence. The revised prompt puts the context first.

> “ਉਸ ਨੇ ਬਾਰਾਂ ਮਹੀਨਿਆਂ ਦਾ ਕੋਰਸ ਇੱਕ ___ ਵਿੱਚ ਪੂਰਾ ਕੀਤਾ।”
> ਖ਼ਾਲੀ ਥਾਂ ਲਈ ਸਹੀ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?

Answer **ਸਾਲ**. ਬਾਰਾਂ ਮਹੀਨਿਆਂ ਨੂੰ ‘ਸਾਲ’ ਕਹਿੰਦੇ ਹਨ। ‘ਸ਼ਾਲ’ ਮੋਢਿਆਂ ਉੱਤੇ ਲੈਣ ਵਾਲਾ ਕੱਪੜਾ ਹੈ।

The adapter checks exclusions within the requested checkpoint and difficulty. Chapter-level seed rotation changes with the number of checkpoints. All additions require manual approval.

## Editorial references

- [PSEB Punjabi grammar and composition, classes 6–8](https://static.pseb.ac.in/media/1668575281_Punjabi%20Vyakaran%20ate%20lekh%20rachna-6-8.pdf#page=68) for punctuation.
- [NIOS Punjabi, language science](https://cdn.nios.ac.in/cms/documents/2020/Jul/04/1_pdfsam_310-Punjabi.pdf#page=17) for compound words.
- [Punjabi Tribune on regional speech](https://www.punjabitribuneonline.com/news/dastak/the-role-of-language-and-life-development/amp) for dialect context. A regional association describes traditional usage and does not determine an individual speaker’s language.
- [ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਵਿਆਕਰਣ, §364](https://upload.wikimedia.org/wikipedia/commons/c/c7/%E0%A8%AA%E0%A9%B0%E0%A8%9C%E0%A8%BE%E0%A8%AC%E0%A9%80_%E0%A8%AD%E0%A8%BE%E0%A8%B8%E0%A8%BC%E0%A8%BE_%E0%A8%A6%E0%A8%BE_%E0%A8%B5%E0%A8%BF%E0%A8%86%E0%A8%95%E0%A8%B0%E0%A8%A3.pdf#page=172) for impersonal voice.

These references guide topic selection. The authored examples and distractors still require Punjabi editorial review, particularly word origins, alternative spellings and regional variation.

## CP021 · ਸੰਧੀ ਤੇ ਸਮਾਸ · revision 2

The original 20 examples produced 60 questions. The new set has 40 vowel combinations, 40 coordinated expressions, 40 other compounds and 20 comparison forms. Each of the 21 families has 40 questions. There are 280 easy, 280 medium and 280 hard questions. Positions and option permutations do not add capacity.

The first twenty authority IDs retain their words. F01–03 retain their difficulties. Seed outputs, explanations, fingerprints and options can change. A saved exclusion key based on an earlier stem may not match revised wording. The adapter tracks family usage and tries unused vocabulary first, then unused targets. Question exclusions always apply.

| Families | Skills |
|---|---|
| F01–06, F07–12, F13–18 | Three sets of 40 targets. Each tests recognition, application, two-part matching, expansion, vowel or meaning analysis, and claim evaluation. |
| F19–21 | Identify a relationship, choose a parallel form, count examples. Ten examples each of kinship or titles, opposites, full repetition and echo formation. |

Sanskrit forms in Gurmukhi illustrate the stated Sanskrit rules. They are not prescriptions for everyday Punjabi spellings. Hyphenation alone does not establish a compound. Full repetition and echo forms appear as contrasts. CP008 covers affixes, CP010 covers one-word substitutions, and CP016 covers punctuation. Shared words can occur in different tasks.

### Evidence and limits

- [SCERT Sanskrit, vowel combinations](https://scert.cg.gov.in/pdf/textbook2019-20-Unicode1-10/8th%20Sanskirt%20book.pdf#page=85) for the long-vowel, guna and vriddhi rules.
- [Punjabi University's technical dictionary entry on compounds](https://mail.punjabipedia.org/topic.aspx?txt=ਸਮਾਸ) for structure, examples such as ਘੋੜਸਵਾਰ, and the distinction from reduplication.
- [Punjab Police, 4 June 2025, shift 1](https://testbook.com/question-answer/ques--69009eda4384c526c49130c4) and [PSPCL ALM, 23 June 2024, Q109](https://cdn.testbook.com/1777532721084-PSPCL%20ALM%20Official%20Paper%20%28Held%20On_%2023%20Jun%2C%202024%29.pdf/1777532722.pdf#page=46) informed the construction and matching tasks. These are third-party exam reproductions. The exercises are original and do not claim that every example appeared on a past paper.
- The source check covers the rules and selected examples. Individual lexical approval is still required. All records are review-only.

## CP022 · ਵਾਚ ਤੇ ਵਾਚ ਬਦਲੀ · first pass

The original pool used 20 past-tense pairs and 12 impersonal examples across 72 questions. The new pool uses 120 transitive contexts, 40 impersonal examples and 40 motion sentences across 960 distinct prompts. All 24 selectors support 40 questions. Each difficulty has 320.

| Families | Task |
|---|---|
| F01–03, F08–10, F14–16 | Single and paired blanks, active to passive in past, habitual present and future |
| F05–07, F11–13, F17–19 | Full reverse transformations, recognition and evaluation of two proposed conversions |
| F04, F20–21 | Impersonal construction, comparison and equivalent statement of inability |
| F22–24 | Omitted agent, progressive action and motion versus passive auxiliary |

The original 32 authority IDs keep their subject matter, with quantities added where the noun alone did not determine number. F03 now uses paired blanks because the original task exposed both requested verb forms. Seeds and fingerprints can change. Existing saved questions remain untouched. Exclusions based on older wording might not match new stems. Rotation prefers fresh examples, then unused primary targets, and always respects question history.

The course uses the three-way classroom comparison in [ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਵਿਆਕਰਣ, §§361–364](https://upload.wikimedia.org/wikipedia/commons/c/c7/ਪੰਜਾਬੀ_ਭਾਸ਼ਾ_ਦਾ_ਵਿਆਕਰਣ.pdf#page=172). The [Punjabi University technical dictionary entry on voice](https://ns2.punjabipedia.org/topic.aspx?txt=ਵਾਚ) illustrates a different analytical grouping. No exercise asks for a universal number of voices. Recognition practice is informed by a [third-party reproduction of the Punjab Police paper, 6 August 2024, shift 1](https://testbook.com/question-answer/ques--67daf5ee5c69bb8d91786649). The questions are original exercises.

Agreement examples are restricted to the illustrated sentence patterns. Each tense set has ten examples per object gender and number combination. The examples with ਨੇ use unmarked objects. The contexts do not establish general rules for marked objects, imperatives or dialect forms. CP004 owns noun inflection, CP006 tense, CP007 case markers and CP013 general transformation. These exercises test the change of voice. Independent Punjabi editorial approval remains pending.

### CP022 second pass · 29 December 2026

This cumulative change includes the first pass. The original 72 questions became 960, then 2,832. The original four families became 24, then 51. An item counts once per distinct task and normalized stem. The same event can support several tasks. No option permutation counts. Source records increased from 32 to 200 to 632. These are teaching records, not independently attested quotations.

| Selectors | Target | Cases |
|---|---|---:|
| F25–29 | Present, past and future perfect | 480 |
| F30–34 | Past and future progressive | 480 |
| F35–39 | Possibility, advice after a request and necessity after an instruction | 480 |
| F40–48 | Impersonal inability, direct-object boundary and mixed voice | 360 |
| F49–51 | Speaker and actor in a short report, conversion and error | 72 |

A201–488 use 96 object and verb pairings in three series. A489–608 use 40 situations across three times. A609–632 are 24 authored passages. Pronoun changes and negation are embedded in the tasks. Converting an instruction to advice or obligation explicitly changes its force. These exercises are separate from meaning-preserving voice changes. The source glossary applies to the ledger [cp022-sources.tsv](cp022-sources.tsv).

- G — ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦਾ ਵਿਆਕਰਣ, voice chapter, scan pages 170–172, linked above. G364 specifies §364 for intransitive impersonal constructions.
- R — [A Reference Grammar of Punjabi](https://pt.learnpunjabi.org/assets/A%20Reference%20Grammar_Final.pdf), verb forms and coordinated catenatives, §6.11. The event and tense combinations are derived classroom examples. This reference is not an attestation of each string.
- P — Punjab Police Constable, 6 August 2024, shift 1, third-party reproduction linked above. It supports recognition as an exam task. The passages and distractors were newly authored.

Local validation covers every selector through the adapter in pages of at most 50, replay, exhaustion, mixed difficulty, key reconstruction and position balance. Normalized exact stem comparison covers CP004, CP006, CP007, CP013 and CP016–023. Shared words and reused contexts are expected. No assertion of independent human sign-off or of complete semantic deduplication across other chapters is made.

## CP023 · ਬਹੁਅਰਥਕ ਸ਼ਬਦ

The 256 slots contain 600 contextual readings. 88 words have a third reading. Four of the 16 passages changed in this pass. The 56 replacement slots reuse numeric IDs, including A012, A014, A016 and A017. Review caches or saved selections keyed by ID before activation.

The source ledger lists links for A, B and where applicable C. This pass replaced 132 readings, including all 77 unresolved readings and 55 previously sourced ones. Each new word has one reference covering its readings. Examples are authored practice. Links indicate evidence, not independent linguistic certification. Phrase evidence applies only in context. Two retained idioms use Punjabi.com idiom entries.

NFC comparisons found 79 headwords in CP002 spelling and 67 in CP019 contrasts. None match the 12 CP019 multiple-meaning targets. The stem comparison includes 38,000 CP002 prompts and 1,580 CP019 prompts. Semantic overlap remains possible. Run grammar.test.ts for answer reconstruction, balance and fresh and exhaustive batches.
PSEB Punjabi grammar grade 6, page 49, illustrates contrast across contexts.
https://static.pseb.ac.in/media/1655273547_Punjabi-Vayakaran-ate-lekh-rachna-6.pdf#page=49
No past-paper provenance is asserted. Keep the package review-only.

## CP024 · ਸਿੱਧਾ ਤੇ ਅਸਿੱਧਾ ਕਥਨ

At 3bf78aad the selector was rejected. The first pass added 96 situations, each used by six families. The second adds 96 three-turn dialogues and another six families. A001–024 are statements, A025–048 questions, A049–072 requests and A073–096 prohibitions. The two action phrases in each row form a contrast. Only the first is the source action. They are not two independent contexts.

| Level | Families | Fixed prompts |
|---|---|---:|
| Easy | Speaker and intent, day reference, intent and place | 384 |
| Medium | Report a quotation, reconstruct a quotation in single statements and dialogues | 384 |
| Hard | Diagnose a report, evaluate two accounts, locate a change and evaluate linked claims | 384 |

CP013 covers sentence transformation, CP016 punctuation and CP022 voice. This set tests preservation of speaker, listener, intent, action and date. No normalized stem matched in 4,596 CP013 comparisons including eight expansion prompts, 643 CP016 comparisons, or the CP021–023 supplement. Similar concepts may recur.

The two Punjabi University Patiala ਬਾਲ ਵਿਸ਼ਵਕੋਸ਼ (ਭਾਸ਼ਾ, ਸਾਹਿਤ ਅਤੇ ਸੱਭਿਆਚਾਰ) entries hosted by Punjabipedia support the roles of speaker and listener and the treatment of quotations.

- [ਪੁਰਖ](https://punjabipedia.org/topic.aspx?txt=ਪੁਰਖ)
- [ਵਿਸ਼ਰਾਮ ਚਿੰਨ੍ਹ](https://ns1.punjabipedia.org/topic.aspx?txt=ਵਿਸ਼ਰਾਮ+ਚਿੰਨ੍ਹ)

These are concept references. No question is attributed to an exam paper. Past events disambiguate ਕੱਲ੍ਹ. Future tasks use ਭਲਕੇ. Weekdays refer to the stated conversation. Names are repeated in reports to avoid a second possible referent. The exercise checks the alternatives shown, without claiming a single permissible Punjabi phrasing.

Run grammar.test.ts for family counts, independent keyed checks, 48 fresh batches, replay and exhaustion. speech-check.ts lists the verb forms separately from the generation logic. Keep independent language review and publication approval pending.


### CP024 dialogue expansion

F07–F12 use A097–A192. The 16 themes each have six final turns and six distinct location descriptions, one for each speech act. The two introductory turns establish where each caller is. The openings draw from eight sentence frames. The six groups have 16 situations each covering delight, regret, wishes, orders, information questions and joint actions. In the last group, a named companion shares the speaker's location. In this closed two-location exercise, ਉੱਥੇ refers to the other caller's location. This is a constraint of the scenarios.

The additional concept reference for information questions is ਪੰਜਾਬੀ ਵਿਆਕਰਨ ਅਤੇ ਭਾਸ਼ਾ ਵਿਗਿਆਨ ਤਕਨੀਕੀ ਸ਼ਬਦਾਵਲੀ ਦਾ ਵਿਸ਼ਾ-ਕੋਸ਼, [ਪ੍ਰਸ਼ਨ-ਸੂਚਕ ਸ਼ਬਦ / ਵਾਕ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%AA%E0%A9%8D%E0%A8%B0%E0%A8%B6%E0%A8%A8-%E0%A8%B8%E0%A9%82%E0%A8%9A%E0%A8%95+%E0%A8%B6%E0%A8%AC%E0%A8%A6%5C%E0%A8%B5%E0%A8%BE%E0%A8%95). All 1,152 tasks are authored practice. The earlier 576 items retain their stems, correct answers and explanations. The options in F03 and F04 changed to remove frequency clues.

### CP024 editorial pass 3

The pool stays at 192 contexts and 1,152 questions. F03, F04, F09 and F10 cross two contrasts. Each whitespace-delimited token must occur in two or four options in these families. This check addresses one answer shortcut, not every possible cue. F11 keeps single errors for diagnosis. The competing actions for F10 and F11 now belong to the same topic. Changed prompts have new fingerprints. Old review histories can therefore show revised versions of a previously seen context.

### CP024 exam practice

A193–264 add eight contexts for each of the nine interjection categories in [PSEB Punjabi grammar 6, pp. 44–45](https://static.pseb.ac.in/media/1655273547_Punjabi-Vayakaran-ate-lekh-rachna-6.pdf#page=44). F13 classifies a quoted interjection. F14 checks both quotation boundaries and punctuation. F15 tests the ordered interpretation of two quotations, covering all 72 ordered pairs of distinct categories once. Each difficulty has 456 prompts. F06 avoids repeating the day rule. F07–F12 use the reported event to explain delight.

The [2023 Patwari joint paper copy, Q21](https://files.houseofaspirants.in/content/previous-year-questions/psssb-patwari/2023-question-paper-joint-exam.pdf#page=5) and [Punjab Police Constable 6 August 2024 shift 1 reproduction](https://testbook.com/question-answer/%E0%A8%B8%E0%A8%B9%E0%A9%80-%E0%A8%B5%E0%A8%BF%E0%A8%B8%E0%A8%BC%E0%A8%B0%E0%A8%BE%E0%A8%AE-%E0%A8%9A%E0%A8%BF%E0%A9%B0%E0%A8%A8%E0%A9%8D%E0%A8%B9--67daf38e007a377922881a1a) informed F13 and F14 respectively. F15 extends those skills. All examples are original. The reproductions do not establish conversion frequency or certify the new answers. Tests compare visible answers against authored data and cannot replace linguistic review.

## CP025 · ਵਾਕ ਦੇ ਅੰਗ — ਉਦੇਸ਼ ਤੇ ਵਿਧੇਯ

The CP025 selector was previously rejected. CP013 covers sentence classification. The first six families focus on boundaries inside a simple sentence following the distinction in [PSEB Punjabi grammar 6–8, ਵਾਕ-ਭੇਦ](https://static.pseb.ac.in/media/1668575281_Punjabi%20Vyakaran%20ate%20lekh%20rachna-6.pdf#page=46). The 64 original examples use overt subjects in ordinary subject-first order. The rule should not be extended mechanically to inverted sentences or omitted subjects.

F01 and F02 distinguish a head noun from its full subject. F03 asks for the full predicate and F04 asks where to divide the sentence. F05 tests two proposed analyses and F06 combines the subject of one sentence with the predicate of another. Each family contributes 64 prompts, with 16 keys per position. Six uses of the same source do not represent six independent sentences. No exam frequency or official question attribution is claimed.

### CP025 second pass

A065–128 add 64 settings with two tasks each. The names identify female participants in the progressive examples. The six new families each contribute 64 questions. F07 identifies coordinated subjects. F08 resolves the omitted addressee in a polite instruction from the reporting clause. F09 places the location before the subject. F10 keeps time and place inside the predicate. F11 alternates the order of temporal and main clauses. F12 contrasts an instruction with an observed action. No conclusion about completion follows from an instruction alone.

See [A Start in Punjabi](https://apnaorg.com/books/gurmukhi/a-start-in-punjabi/a-start-in-punjabi.pdf#page=96) for imperative forms and [Columbia University](https://punjabi.lrc.columbia.edu/?page_id=101) for basic sentence structure. These are original questions. The place-first examples do not cover every inversion pattern. The checker reads the displayed clauses independently of the selection seed.

### CP025 editorial review

F09 has 16 items each with a location first, time followed by a location, time followed by a personal pronoun, or contrasting objects first. The direct pronoun task follows the format in a [third-party reproduction of PSSSB Punjabi Paper A](https://sarkariportal360.web.app/previous-year-papers/psssb-punjabi-paper-a-official-2023-solved/). The inversion tasks are original extensions. F10 varies the order of time and place. F11 explains both parts of the selected clause. F12 pairs two possible answers for each role so identifying the listener alone cannot determine the key.

## CP026 · ਅਧੀਨ ਉਪਵਾਕਾਂ ਦੇ ਭੇਦ

The first draft covers noun and adjective clauses plus temporal and causal adverbial clauses. The [Class 8 grammar explanation](https://psebsolutions.in/pseb-8th-class-punjabi-vyakaran-vakam-diam-kisamam/) informs the classification. All 64 contexts are original. No previous-paper attribution is claimed. CP013 tests sentence structure and CP025 focuses on subject and predicate. Here F01 classifies a marked clause, F02 tests its complete boundary and F03 compares two clauses. The contrast between a relative clause modifying ਦਿਨ and a temporal clause tests function beyond the opening word.

### CP026 expansion and source ledger

All 156 contexts are original editorial examples under manual review. Each range below uses the suffix of PUN-001-CP026-CLAUSE_FUNCTION-A. A001–064 retain the previous rows in order (16 each for noun, adjective, time and cause). A065–076 test conditions, A077–088 purpose, A089–100 place, A101–112 manner and A113–124 concession. A125–132 modify time nouns and A133–140 modify place nouns. F13 also reuses adverbial examples from A033–040 and A089–096 for contrast. Shared examples are counted once.

- The [Punjabi language section, REET 2015 Level 2, printed p. 31 Q53](https://wpassets.adda247.com/wp-content/uploads/multisite/sites/3/2021/02/12123012/reet-2015-Level-2-paper-.pdf#page=31) is a third-party scan. It tests sentence structure with a causal clause. This supports contextual classification for A049–064. The narrower clause roles and other exercises are editorial extensions. It provides no Punjab recruitment frequency estimate.
- Punjabi University’s Punjabipedia entries [ਭਾਵੇਂ](https://punjabipedia.org/topic.aspx?txt=ਭਾਵੇਂ-ਕਿਰਿਆ+ਵਿਸ਼ੇਸ਼ਣੀ+ਉਪਵਾਕ) and [ਕਿਉਂਕਿ](https://punjabipedia.org/topic.aspx?txt=ਕਿਉਂਕਿ-ਕਿਰਿਆ+ਵਿਸ਼ੇਸ਼ਣੀ+ਉਪਵਾਕ), from ਪੰਜਾਬੀ ਵਿਆਕਰਨ ਅਤੇ ਭਾਸ਼ਾ ਵਿਗਿਆਨ ਤਕਨੀਕੀ ਸ਼ਬਦਾਵਲੀ ਦਾ ਵਿਸ਼ਾ-ਕੋਸ਼, inform the distinction between adverbial markers and the causal and concessive readings. These are rule references, not individual sentence attestations.

F04–06 test relation, reverse selection and completion. F07–09 correct a marked connector, isolate the odd relation and retain the full main part including any correlate. F10–12 match, count and evaluate two claims. Each uses 60 targets. F13 has 32 ordered contrasts, including same-role pairs and both directions for ਜਦੋਂ and ਜਿੱਥੇ. A repeated context tests a different operation. F07 shows a proposed incorrect connector separately from the sentence. Temporal examples put the time clause first. Each A065–124 example has a contextual clue. Difficulty is editorial.

A141–156 place the exact dependent clauses from A125–140 in adverbial contexts. F13 seeds 17–32 compare these with noun modifiers. F06 requires inference from the sentence. F08 contrasts two different adverbial functions and a temporal or causal clause with one noun or adjective clause. The [Punjab Police SI 9 July 2023 paper I, shift 1, Q92–93 reproduction](https://www.mocksutra.com/exams/punjab-police/asi/previous-papers/punjab-police-si-2023-07-09-paper-1-shift-1) supports distinguishing clause structure and classifying examples. This secondary source concerns broader sentence classification. It does not establish frequency or certify the original CP026 questions.

## CP027 · ਵਾਕੰਸ਼ਾਂ ਦੀ ਪਛਾਣ ਤੇ ਵਰਤੋਂ

A001–A060 are original review examples with explicit subjects and unmarked direct objects. F01–F06 test noun phrase roles, complete verbal groups, object extent, segmentation, paired claims and comparison across sentences. The same contexts recur across tasks. These first six families give 120 questions per difficulty. CP025 covers subject and predicate and CP026 covers dependent clauses.

Terminology reference: Punjabipedia, [ਕਰਤਾ ਨਾਂਵ ਵਾਕੰਸ਼](https://punjabipedia.org/topic.aspx?txt=ਕਰਤਾ+ਨਾਂਵ++ਵਾਕੰਸ਼). REET 2015 Level 2, p. 31 Q52 addresses a related verb phrase topic. These questions are original and have no verified Punjab exam attribution.

### CP027 expansion · 30 December 2026

The first 360 stems and keys were retained. The final editorial pass revised explanations, strengthened all 40 marked-object option sets and clarified A110, which received a new question fingerprint. All answer positions were retained. Each new family adds 40 tasks, bringing each difficulty to 280. Difficulty is editorial. All 140 authority records are original teaching examples pending independent approval. A061–A100 each group a setting with related noun and verb material, not a single sentence. A101–A140 each record a time, place, agent, marked object and verb. IDs follow the one-based row order in phraseContexts.ts after A060. See the authorityIds on each generated question for secondary references.

| Family | Prior tasks | Decision and task | Independent check |
|---|---:|---|---|
| F01 | 60 | Retain role identification | Compare marked span to subject |
| F02 | 60 | Retain complete verbal group | Compare recorded verb |
| F03 | 60 | Retain unmarked object | Compare full object |
| F04 | 60 | Retain boundaries | Reconstruct all three spans |
| F05 | 60 | Retain statement evaluation | Evaluate both claims |
| F06 | 60 | Retain cross-sentence matching | Compare both sources |
| F07 | 0 | Add adjective extent including degree | Compare adjective group |
| F08 | 0 | Distinguish manner from place | Check manner field |
| F09 | 0 | Identify complete postpositional span | Check location field |
| F10 | 0 | Supply interrogative agreeing with noun | Derive gender and number form |
| F11 | 0 | Reduce relative clause preserving degree | Rebuild noun phrase |
| F12 | 0 | Match agent, place and manner | Locate numbered spans |
| F13 | 0 | Identify exception among locations | Compare manner |
| F14 | 0 | Repair deliberately incorrect agreement | Reject input form and verify correction |
| F15 | 0 | Contrast identical span across roles | Check both lines and all four outcomes |
| F16 | 0 | Count clauses among three groups | Identify finite endings including past tense |
| F17 | 0 | Expand modifier inside a full sentence | Rebuild relative and main clauses |
| F18 | 0 | Identify marked object under inversion | Compare patient field |

Terminology and rule references on Punjabipedia, ਪੰਜਾਬੀ ਵਿਆਕਰਨ ਅਤੇ ਭਾਸ਼ਾ ਵਿਗਿਆਨ ਤਕਨੀਕੀ ਸ਼ਬਦਾਵਲੀ ਦਾ ਵਿਸ਼ਾ-ਕੋਸ਼, indexed by entry title. See ਕਰਤਾ ਨਾਂਵ ਵਾਕੰਸ਼ above for F01–06, F15 and F18. See [ਵਿਸ਼ੇਸ਼ਣ ਵਾਕੰਸ਼](https://ns1.punjabipedia.org/topic.aspx?txt=ਵਿਸ਼ੇਸ਼ਣ+ਵਾਕੰਸ਼) for F07 and modifier boundaries in F11/F17, and [ਕਿਰਿਆ ਵਿਸ਼ੇਸ਼ਣ ਵਾਕੰਸ਼ / ਸਬੰਧਕੀ ਵਾਕੰਸ਼](https://punjabipedia.org/topic.aspx?txt=ਕਿਰਿਆ+ਵਿਸ਼ੇਸ਼ਣ++ਵਾਕੰਸ਼%5Cਸਬੰਧਕੀ+ਵਾਕੰਸ਼) for F08–09 and F12–13. F10, F14 and F16 are editorial rule exercises. No Punjab paper or official answer key attribution is claimed.

Reused settings support distinct operations. F11 shortens an isolated clause while F17 restores the full sentence. CP025 addresses subject and predicate and CP026 analyzes clause function. In the 79,960 earlier generated samples screened, no exact normalized CP027 prompt matched. This comparison is a sample across earlier checkpoints, not proof of semantic uniqueness.
