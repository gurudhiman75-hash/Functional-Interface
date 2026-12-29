# PUN-001 · CP007 · ਕਾਰਕ, ਸੰਬੰਧਕ, ਯੋਜਕ ਤੇ ਵਿਸਮਿਕ

ExamTree audit policy v1.0, 29 December 2026. Repository gurudhiman75-hash/Functional-Interface. New-main 33197619c825c057d615482fd99adbad8ef7812f, working branch audit/pun007. GitHub blob checks matched the targeted Punjabi sources and existing tests. The open spelling work on CP008–009 and bank permissions were left untouched. All changes remain review-only with manual approval required.

## Registered inventory

| Unit | Original | Current |
|---|---:|---:|
|Core source records|197|269|
|Shared fixed exercises|8|136|
|Families|10|18|
|Ranks outside F08 and F09|418|690|
|Ordered combinations and verdict variants|6049|6913|
|Distinct NFC prompts / generation ranks|6467|7603|
|Distinct Gurmukhi tokens in prompts|620|1109|
|Easy / Medium / Hard|221 / 197 / 6049|325 / 317 / 6961|
|Whole package families / records|385 / 9831|393 / 10031|
|Package capacity|7976108190407|7976108191543|

These figures are for CP007 applied independently. The combined CP006 and CP007 build has 399 families, 10,175 source records and 7,976,108,192,311 ranks. Gurmukhi counts use contiguous Unicode block runs after NFC, including instructions and inflected forms. They do not measure dictionary lemmas. The 128 new exercises include 48 pairs and 80 single contexts, giving 176 distinct examples including incomplete and deliberately incorrect sentences. Difficulty is editorial.

## Coverage and decisions

|Skill|Depth|Decision and verification|
|---|---:|---|
|F01 case classification|95|Check marked targets against all eight project labels. Replace the passive agent misidentified as a tool.|
|F02 case marker|95|Specify the role so a modifier inside a phrase cannot supply the competing marker.|
|F03 reverse phrase|95|Verify all options occur in the source. Remove repetitive movement and beneficiary examples.|
|F04 postposition|42|Keep 20 expressions in the existing three-way school classification. Usage contrast is tested separately.|
|F05 conjunction|95|Distinguish words separated in the sentence. Retain saved answer tokens.|
|F06 conjunction type|95|Mark gaps in paired forms. Preserve the two main classes.|
|F07 interjection completion|37|Supply the intended emotion and a sentence-specific reason. Replace an uncertain spelling and vague calls.|
|F08 dual classification|2473|95 × 23 plus 72 × 4. Check both keys and avoid repeating the same conclusion in the explanation.|
|F09 two statements|4440|(42 × 23 + 72 × 2) × 4. Evaluate both printed labels independently with 1,110 of each verdict. Rotate pair before revisiting.|
|F10 concepts|8|Retain and test the existing shared supplement.|
|F11 ਨੂੰ|16 new|Distinguish the affected object from the recipient.|
|F12 ਨਾਲ|16 new|Distinguish a tool from a companion.|
|F13 paired conjunctions|16 new|Compare coordination with subordination in displayed order.|
|F14 agreement|16 new|Select ਦਾ, ਦੀ, ਦੇ or ਦੀਆਂ using the related noun.|
|F15 reverse emotion|16 new|Read the interjection and infer its function.|
|F16 connective meaning|16 new|Cause, purpose, contrast and choice.|
|F17 correction|16 new|Repair the marked case indicator in context.|
|F18 contextual use|16 new|Place, time, instrument or ownership.|

Each new paired family covers both orders and both same-role outcomes four times each. Matching and odd-one-out would repeat the same classifications. Counting is deferred because separated conjunctions require an explicit counting convention. ## Conjunction expansion

The preceding pass had 6,595 ranks, 964 prompt tokens and 23 conjunction sentences with 19 forms. YE001–072 add 36 examples per class. Totals are 47 coordinate and 48 subordinate sentences with 25 distinct token strings. The 72 new contexts contribute 144 direct questions and 864 combined variants. Before the source correction all 6,595 prior outputs replayed unchanged. The following correction supersedes that result. The 128 earlier application exercises remain separate. After replacing a draft duplicate of F13-002, no complete new sentence matched another downloaded checkpoint TS source after punctuation and spacing were removed. This screen cannot detect all paraphrases.

Y evidence for YE001–072 uses the functional test in the Punjabi University ਬਾਲ ਵਿਸ਼ਵਕੋਸ਼ entry, examples 1–10, and the paired forms in the technical glossary on the same page. These are new examples, not exam quotations. F06 seed 25 embeds reported content (ਉਸ ਨੇ ਕਿਹਾ ਕਿ ਬੱਸ ਲੰਘ ਗਈ ਹੈ।), while seed 30 offers alternatives (ਤੁਸੀਂ ਚਾਹ ਲਓਗੇ ਕਿ ਕੌਫ਼ੀ?). Compare examples 6 and 3. The latter cannot be keyed by memorizing a single label for ਕਿ.

### Source decisions · 29 December 2026

- **P6 · 2 overlapping Y rows**. [PSEB Punjabi grammar, Class 6](https://static.pseb.ac.in/media/1655273547_Punjabi-Vayakaran-ate-lekh-rachna-6.pdf#page=42), printed page 38, ਸਮਾਨ-ਯੋਜਕ example 3 and its explicit summary. The school text lists ਸਗੋਂ as coordinate. Follow it for YR006 and F13-007, in preference to a conflicting word list in the terminology glossary. The explanations identify the two parallel actions and the corrected assertion respectively. Source check used the indexed text and its explicit classification.
- **Y · YC020**. The standalone result use of ਇਸ ਲਈ did not establish a unique classification across sources. Retire YR020 and its classification. Follow Punjabi University’s ਬਾਲ ਵਿਸ਼ਵਕੋਸ਼, ਯੋਜਕ example 10(ਅ), discussion of discontinuous conjunctions and dependent clauses. The replacement tests the complete cause pair ਇਸ ਲਈ … ਕਿਉਂਕਿ. It makes no general claim about standalone use.
- Against the expanded build, 7,072 outputs are unchanged, 266 explanations change without ID changes, and 265 outputs have new IDs (F05 and F06 one each, F08 95, F09 168). The 7,338 retained IDs keep their keys. No production history was rewritten. New IDs must undergo review. The audit checks editorial examples, not past-paper frequency.

A further limitation is uneven reuse after the first cycles because existing combinations are retained for compatibility.

New F08 and F09 ranks are appended. The Studio order walks 95 distinct conjunctions first, with 95 or 42 distinct left sources respectively before the first reuse. F09 walks every pair before cycling through other verdicts. The 12-seed test per paired family checks 50 draws followed by 45 with the same history. It does not promise globally unique component sentences across unrelated families or changing seeds.

## Identity and scope

The 12 replaced case records are KE017, KE019, KE031, KE034, KE037, KE046, KE056, KE059, KE070, KE077, KE082 and KE090. Each affects 3 direct and 23 dual ranks. Four interjection replacements are VE025, VE027, VE028 and VE030. All have new source and generated IDs. After the additional YC020 replacement, 5,898 original IDs replay at canonical seeds. The 12 changed case rows already included one pairing each with YR020. Prior stems serve only to retain identity when wording changes. No saved production rows were rewritten.

Two core sentences recur intentionally. The student receiving an award tests recipient versus classification of ਨੂੰ. Watering the plants tests recipient versus agent. Reusing case, postposition and conjunction contexts across recognition, reversal and paired decisions is intentional. Screening the 176 new examples after NFC and removal of punctuation found no whole-example repeats in the downloaded CP003–007, CP013, CP016 and supplement sources outside the new module. This is a text screen, not an exhaustive comparison with other chapters' generated combinations.

One answer per normalized prompt makes shuffled distractors irrelevant. The adapter checks the current history and legacy option keys when present. Mixed batches rotate families. Within a family, ranks are visited once per request. Exhaustion returns 409. Clearing history starts a fresh cycle. Prior saved hashes that predate rewritten wording may not match. No production database migration or live history test was performed.

## Evidence legend

The 405-row evidence.tsv records representative targets and source rules. Code counts overlap. All new examples are authored applications. The evidence establishes grammar rules, not individual dictionary verification, frequency in exams or independent human approval. Source checks used the accessible entries and indexed excerpts. No key depends on an OCR-sensitive reading of a scanned example.

- **K · 167** [Government College Dera Bassi, ਕਾਰਕ ਅਤੇ ਕਾਰਕੀ ਸੰਬੰਧ](https://gcderabassi.ac.in/e-learning/ਕਾਰਕ%20ਅਤੇ%20ਕਾਰਕੀ%20ਸਬੰਧ.PDF#page=4), recipient and location sections. [Punjabi postpositions](https://en.wikibooks.org/wiki/Punjabi/Grammar/Postposition), secondary reference on ਨੂੰ for direct and indirect objects. Some references count six cases. The existing project also recognizes relationship and address. No question asks for a universal count.
- **S · 98** [Punjabi University Patiala, ਬਾਲ ਵਿਸ਼ਵਕੋਸ਼ via Punjabipedia](https://ns1.punjabipedia.org/topic.aspx?txt=ਸੰਬੰਧਕ), entry on postpositions. [Class 7](https://psebsolutions.com/pseb-7th-class-punjabi-vyakaran-sambandhak/) and [Class 8](https://psebsolutions.com/pseb-8th-class-punjabi-vyakaran-sambandhak-1st-language/) are third-party solution transcriptions. See CP007-SOURCES.md for inherited form-specific references.
- **Y · 135** [Punjabi University Patiala, ਬਾਲ ਵਿਸ਼ਵਕੋਸ਼ via Punjabipedia](https://punjabipedia.org/topic.aspx?txt=ਯੋਜਕ), coordination and subordination section. [PSEB grammar for Classes 9–10](https://psebfiles.s3.ap-south-1.amazonaws.com/media/1670478337_Adhunik%20Punjabi%20Vyakaran%20Ate%20Lekh%20Rachna-9.pdf), ਯੋਜਕ section and exercise. The direct page image was unavailable.
- **V · 61** [Punjabi University Patiala, ਬਾਲ ਵਿਸ਼ਵਕੋਸ਼ via Punjabipedia](https://ns2.punjabipedia.org/topic.aspx?txt=ਵਿਸਮਕ), emotion categories. [Class 7 exercise](https://psebsolutions.com/pseb-7th-class-punjabi-vyakaran-vismik/) is secondary.
- **G · 16** [Wikibooks Punjabi Grammar](https://en.wikibooks.org/wiki/Punjabi/Grammar/Postposition), relational markers and agreement. Secondary rule support.

## Verification

Node 24, extensionless TypeScript import resolution. Existing CP007 tests enumerate 7,467 core ranks. CP007-application.test.ts covers all 7,603 registered ranks, deterministic replay, keys, order, lifecycle and cycle reset. Selector tests exhaust every family with history and test Easy, Medium, Hard and Mixed. The separate expansion and CP006–009 tests cover registration, balanced new options and manual approval. The chapter orthography screen samples eight seeds per family and checks stem layout through seed 250. The composite adapter test isolates English adapters. No full repository typecheck, live service, deployment or human approval.
