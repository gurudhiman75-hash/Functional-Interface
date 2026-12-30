# Punjabi Grammar review · CP001–CP023

The current supplement adds 88 families and 7,024 prompts from 1,028 entries. CP017 owns its phonetics exercises. CP016 owns its paired punctuation family, including the original twelve examples.

| Checkpoint | Changes | Added prompts |
|---|---|---:|
| CP018 | Gurbani and grammar retain all original selectors. | 0 |
| CP019 | All 1580 prompts moved to the dedicated CP019 generator | 0 |
| CP020 | Word origins now live in [CP020](../CP020). | 0 |
| CP021 | Vowel sandhi, compounds and contrasts with reduplication | 840 |
| CP022 | Active, passive and impersonal voice | 2,832 |
| CP023 | Multiple meanings, moved from the draft CP018 | 3,352 |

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
