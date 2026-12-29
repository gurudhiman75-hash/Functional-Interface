# PUN-001 · CP006 · ਕਿਰਿਆ ਤੇ ਕਾਲ

ExamTree policy v1.0, 29 December 2026. Local branch audit/pun006 based on the Punjabi modules of gurudhiman75-hash/Functional-Interface New-main f9b959aec172c47a80de39613a54bfc635b34031. Baseline files checked against GitHub blob IDs. Open spelling work on CP008–009 and bank permissions excluded. No release or human approval.

## Counting and scope

| Unit | Original | First review | Current |
|---|---:|---:|---:|
| Core authorities |331|331|379|
| Tense contexts / distinct verb lemmas |12|12|60|
| Fixed supplemental exercises |8|104|104|
| Families |13|19|19|
| F06 transformations |72|72|360|
| F08 ordered statement ranks |528|528|912|
| All other ranks |870|966|966|
| Total ranks |1470|1566|2238|
| NFC stems |1470|1566|2238|
| Distinct Gurmukhi tokens in stems |801|1040|1197|
| Easy / Medium / Hard |422 / 382 / 666|422 / 446 / 698|422 / 734 / 1082|
| Chapter families / source records |385 / 9831|391 / 9927|391 / 9975|
| Chapter aggregate capacity |7976108190407|7976108190503|7976108191175|

Gurmukhi tokens are contiguous Unicode block runs in NFC prompts including instructions and inflections. F14–F19 use 128 distinct sentence or blank contexts in 96 authored exercises. The 138 verb contexts recur across skills. The 57 auxiliary and 72 object contexts are subsets. Difficulty is editorial.

## Second review

The 48 new contexts each supply one verb lemma, a sentence prefix, a habitual form, a future form, a progressive base and an agreement label. Twelve cover each of masculine singular, feminine singular, masculine plural and feminine plural. All 144 new target sentences are distinct. These are authored examples with rule-derived forms. The 672 extra ranks are not independently written questions.

F06 uses all six directed transformations per context. F08 retains 132 ordered legacy pairs, then adds two partners per new row with offsets 5 and 16 for contrasting and matching agreement. This gives 228 pairs × 4 verdicts. The selector uses a request-local cache for bounded retries. Canonical seeds for all 1,566 first-review ranks preserve their IDs. Arbitrary out-of-range seeds wrap with the new capacities, so old production seed-only replay outside the original bounds is unverified.

## Family decisions and verification

| Family | Depth | Decision and test |
|---|---:|---|
|F01 verb phrase|138|Ask for the complete span. Check all options against the sentence and distinguish manner from action.|
|F02 transitivity|138|Specify the object criterion to avoid competing structural classifications.|
|F03 tense|138|Keep identification separate from transformation. Replay each context.|
|F04 auxiliary|57|Ask for the tense marker, including multiword progressives.|
|F05 object|72|Ask for the head noun. F19 asks for the entire phrase.|
|F06 conversion|360|Keep all six directions. Require habitual present on all 120 present targets.|
|F07 combined diagnosis|138|Keep a two-part answer requiring both tense and object analysis.|
|F08 statement evaluation|912|Recompute both printed claims independently against the source. Check 228 per verdict and explain in order.|
|F09 aspect|35|Retain recognition and add the inverse task in F18.|
|F10 conversion|72|Specify simple future or ongoing meaning. Remove three F06 collisions and check all 432 conversions.|
|F11 transitivity pairs|39|Check all 19 reversed displays. Retire two context-sensitive pairs.|
|F12 compound operator|35|Keep the operator within its source phrase and screen distractors.|
|F13 concepts|8|Keep the shared supplement and test exhaustion.|
|F14 auxiliary blank|16 new|Combine time and number with four competing forms.|
|F15 correction|16 new|Repair habitual agreement without changing the subject.|
|F16 same word|16 new|Contrast noun and verb roles, four pairs per outcome.|
|F17 paired transitivity|16 new|Separate objects from places or causes, four pairs per outcome.|
|F18 reverse aspect|16 new|Supply a habitual or progressive form at the specified time.|
|F19 object phrase|16 new|Distinguish complete object from noun, attribute and subject.|

Matching and odd-one-out would mostly repeat classification here. Counting verbs is deferred until a consistent treatment of embedded and compound predicates is sourced. The 60 tense contexts now cover third-person singular and plural. First- and second-person agreement and the eight flagged lexical contexts remain priorities for future review.

## Identity and overlap

The original F06 / F10 overlaps were seeds 41 / 45 and 19 / 58. Seeds 8 / 9 also tested the same future conversion with ਗਾਏਗੀ and ਗਾਵੇਗੀ. SHIFT-A073, A074 and A075 replace SHIFT-R045, R058 and R009. TRN-A026 and A034 replace TRN-R026 and R034 because ਭੁੱਲਣਾ and ਹਾਰਨਾ can appear with objects. New editorial IDs identify local examples, not external donors. The other 1,457 core IDs replay unchanged at canonical seeds. Prior wording is used solely for legacy identity. Old saved rows are not rewritten. No production history migration was tested.

NFC stem identity ignores distractor rotation for CP006. Check current provider-aware exclusions and legacy option keys when supplied. A fixed selection ends with HTTP 409 on exhaustion and restarts with cleared history. Mixed selection balances eligible families and favors unused source IDs within a batch. It does not ban reuse of a word across distinct skills. Normalized source-text screening found no complete new example repeated in the downloaded CP003, CP004, CP005, CP006 core, CP007, CP013 or supplement sources. Common targets are intentional for noun function, agreement, modifier scope and voice. This text screen cannot exhaust generated combinations from other packages.

## Evidence legend

The ledger contains 483 unique rows. Codes identify relevant rules, including for inherited data. Counts overlap. They do not certify individual headwords, attest all senses or identify past-paper questions. For F01–F07 one authority may serve several families. The ledger records a representative prompt. F08 shares the triplets. All new sentences are editorial. Source pages were checked through accessible entries or indexed excerpts. No official exam frequency or independent approval is claimed.

|Code|Rows|Source and locator|
|---|---:|---|
|A|273|[ਸਹਾਇਕ](https://mail.punjabipedia.org/topic.aspx?txt=ਸਹਾਇਕ), Punjabi University Patiala, ਬਾਲ ਵਿਸ਼ਵਕੋਸ਼, ਸਹਾਇਕ ਕਿਰਿਆ section on ਹੈ and ਸੀ.|
|B|16|[ਸਨ](https://punjabipedia.org/topic.aspx?txt=ਸਨ), Punjabi University Punjabi Kosh, school edition, plural past auxiliary sense. Contrast rule for all four options.|
|C|324|[Columbia University, Verbs and Tenses](https://punjabi.lrc.columbia.edu/?page_id=389), present habitual and progressive formation. Past examples also use auxiliary rules.|
|D|217|[ਸਕਰਮਕ ਕਿਰਿਆ](https://punjabipedia.org/topic.aspx?txt=ਸਕਰਮਕ+ਕਿਰਿਆ++%28ਵਾਕੰਸ਼+ਉਪਵਾਕ+ਵਾਕ%29), ਪੰਜਾਬੀ ਵਿਆਕਰਨ ਅਤੇ ਭਾਸ਼ਾ ਵਿਗਿਆਨ ਤਕਨੀਕੀ ਸ਼ਬਦਾਵਲੀ ਦਾ ਵਿਸ਼ਾ-ਕੋਸ਼, syntactic function and object distinction.|
|E|55|[ਪਰੇਰਨਾਰਥਕ ਕਿਰਿਆ](https://punjabipedia.org/topic.aspx?txt=ਪਰੇਰਨਾਰਥਕ+ਕਿਰਿਆ), same glossary, paragraph on object requirements.|
|F|16|[ਵਿਸ਼ੇਸ਼ਣ](https://ns2.punjabipedia.org/topic.aspx?txt=ਵਿਸ਼ੇਸ਼ਣ), same glossary, adjective membership in noun phrases.|
|G|51|[ਦੋਹਰੀ ਕਿਰਿਆ](https://ns1.punjabipedia.org/topic.aspx?txt=ਦੋਹਰੀ+ਕਿਰਿਆ), same glossary, role in a phrase. Background only for F16. Individual noun and verb senses remain editorial.|
|H|60|[Punjabi University, Patiala, Online Punjabi Teaching](https://pt.learnpunjabi.org/lesson15.aspx?l=15), §15.7 on future agreement.|
|P|14|Punjabipedia entries with individual attribution and link in tense-sources.tsv. Twelve school dictionary entries and two ਪੰਜਾਬੀ ਕੋਸ਼ volume entries.|
|W|19|Punjabi WordNet via TransLiteral, headword or related sense.|
|L|26|Punjabi App common verb table, a third-party teaching glossary.|
|V|1|AQA GCSE Panjabi vocabulary list, ਦੌੜਨਾ. Vocabulary evidence only.|

The 60 primary vocabulary locators in tense-sources.tsv are mutually exclusive. A, C and H are overlapping grammar references. No form-by-form dictionary attestation is implied. Eight records flag contextual extensions for human review. The last two columns of tense-sources.tsv distinguish contextual evidence from the primary locator. In particular, changing buses has only general lexical support. The cloth example concerns covered baskets. No passage is reproduced. F06 and F08 use shared records. The source matching screen found no complete new target sentence in the downloaded CP003–007, CP013 and supplement source texts outside the added module.

## Verification and handoff

Node 24 with extensionless TypeScript import resolution. CP006.test.ts enumerates 2,134 core ranks. CP006-application.test.ts checks all 2,238 prompts and IDs plus statement keys, order and restart. CP006-tense.test.ts checks morphology, direction, pair identity, source balance and draws with seeds a, b and verb-review. CP006-009-editorial, expansion and pun-selection cover neighboring packages, metadata, gate flags, deterministic history, all 19 selectors and exhaustion. The orthography audit samples 3,128 generated questions across 391 families and scans source text. The composite adapter test isolates unrelated English adapters. No full repository typecheck, live database test, independent human review or deployment. The review file includes seed, ID, exact options and explanations for each prompt. Next verify inherited lexical senses and review the new examples with a Punjabi editor before release.
