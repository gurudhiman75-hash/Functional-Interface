# CP010 · ਬਹੁਤੇ ਸ਼ਬਦਾਂ ਦੀ ਥਾਂ ਇੱਕ ਸ਼ਬਦ

## Copyable handoff

- ExamTree audit policy v1.0, 29 December 2026. Punjabi Grammar, PUN-001, CP010.
- gurudhiman75-hash/Functional-Interface, New-main at 078ad8e42a88de7b7b4ae936a427faf89ff02099. Use the [branch comparison](https://github.com/gurudhiman75-hash/Functional-Interface/compare/New-main...codex/punjabi-cp010-one-word) for the latest commit and PR. No merge or release in this pass.
- All changes are in the branch. Run export-review.ts for 120 review questions (40 per difficulty) plus the contextual appendix. Human review is pending.
- 177 → 241 core terms across ten domains. The eight [supplemental prompts](../expansion/practice.ts) add seven distinct words. ਚਸ਼ਮਦੀਦ appears twice, now contrasting first-hand and reported knowledge in F09. Unique answer vocabulary goes from 184 to 248. Distractors and spelling variants do not add vocabulary.
- Nine → thirteen selectors. Capacity counts deterministic ranks, including permutations of different source pairs. It does not measure individually written items.

| Selector | Task | Before | After |
|---|---|---:|---:|
| F01, F02 | Phrase to word and reverse | 354 | 354 |
| F03, F04 | Distinguish related terms and definitions | 354 | 354 |
| F05 | Find the incorrect pair | 4068 | 4064 |
| F06 | Find the correct pair | 177 | 177 |
| F07 | Resolve two definitions in order | 4068 | 4064 |
| F08 | Evaluate two claims | 16272 | 16256 |
| F09 | Shared practice | 8 | 8 |
| F10 | Choose the term for a situation | 0 | 64 |
| F11 | Identify the situation for a term | 0 | 64 |
| F12 | Match three definitions in order | 0 | 64 |
| F13 | Count valid links | 0 | 64 |
| Total | | 25301 | 25533 |

The new cases support F10–F13. The original pool gains 177 usage notes and 21 revised definitions relative to New-main at 078ad8e4. Excluding both orders of ਅਤੁੱਲ / ਬੇਮਿਸਾਲ and ਕੁਆਰਾ / ਛੜਾ removes 24 ambiguous ranks. Keep the terms in direct recognition. F08 avoids reusing one wrong answer for both false statements. F13 distributes the four answer counts evenly.

Of 25,293 prior core IDs, 9,355 retain their answer and option index. 15,938 retire and 16,170 enter. Old exclusion lists are not migrated. Previously seen material may recur in revised form. Check replay against the same version.

## Evidence and remaining checks

[Evidence ledger](CP010-evidence.tsv) records intended senses and source locations. Each row has a single primary evidence code. Original donor IDs remain in CP010-authorities.ts. All decisions are pending independent human review.

| Code and evidence | Original | Added | Shared F09 |
|---|---:|---:|---:|
| P · PSEB textbook | 20 | 20 | 0 |
| U · named dictionary via PunjabiPedia | 61 | 25 | 1 |
| K · Gurmukhi kinship lessons | 2 | 0 | 0 |
| W · Punjabi WordNet via TransLiteral | 6 | 0 | 2 |
| H · Mahan Kosh via Punjabi.com | 2 | 0 | 0 |
| G · Brar and Singh glossary | 6 | 0 | 1 |
| E · indexed lexical extract, check full entry and scope | 15 | 0 | 0 |
| M · MockSutra secondary notes | 35 | 19 | 0 |
| S · community gloss only | 4 | 0 | 0 |
| B · school glossary or bilingual textbook | 6 | 0 | 0 |
| L · secondary learning or Q&A source | 13 | 0 | 1 |
| C · cross-check using multiple sources | 7 | 0 | 3 |

### Reference review at 2e4197f and follow-up

All 249 rows now point to external evidence. An indexed definition (E), community gloss (S), or secondary learning resource (M or L) remains weaker than an opened dictionary entry. C combines the ledger source with the specific independent evidence below. Component meanings alone do not establish the spelling of a compound. These checks cover the intended senses, with human approval still pending.

| ID | Additional evidence and decision |
|---|---|
| OW-R011 | The [school dictionary under ਸ਼ੱਕ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%B6%E0%A9%B1%E0%A8%95) lists ਸ਼ੰਕਾ. The course example applies the derived term to people expressing doubt. The habitual sense is an editorial inference. |
| OW-R052 | The [ਥਲ](https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%A5%E0%A8%B2) and [ਜੀਵ](https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%9C%E0%A9%80%E0%A8%B5) entries support the component meanings. The hyphenated compound follows the editor’s preference. A standalone dictionary entry was not located. [ਭੂਚਰ](https://punjabi.com/dictionary/search_by_alphabets?page=177&script=shahmukhi&search=%E0%A8%AD) also denotes a land dweller. |
| OW-R044 | Punjabi University's cultural dictionary defines [ਵਿਸ਼ਵਾਸ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%B5%E0%A8%BF%E0%A8%B6%E0%A8%B5%E0%A8%BE%E0%A8%B8) as trust and [ਪਾਤਰ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%AA%E0%A8%BE%E0%A8%A4%E0%A8%B0) as deserving. The WordNet example concerns a trusted appointee. Keep the person sense distinct from reliable information. |
| OW-R069 | The [bilingual entry](https://www.translate.com/dictionary/english-punjabi/dispensary-8665617) maps the borrowed word to [dispensary](https://dictionary.cambridge.org/dictionary/english/dispensary). The local example supports a place where patients obtain medicines. |
| OW-R103 | [ਅਲਪ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%85%E0%A8%B2%E0%A8%AA) denotes a small amount. Pingalwara's example supports limited knowledge indirectly. The addak follows the cited Punjabi example. |
| OW-R104 | Compare [ਵਿਸ਼ਵਾਸ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%B5%E0%A8%BF%E0%A8%B6%E0%A8%B5%E0%A8%BE%E0%A8%B8) and [ਯੋਗ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%AF%E0%A9%8B%E0%A8%97). The negative form in the court translation describes an unconvincing reason. Its spelling differs, so this checks meaning only. |
| OW-R174 | The school entries [ਬਾਅਦ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%AC%E0%A8%BE%E0%A8%85%E0%A8%A6) and [ਦੁਪਹਿਰ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%A6%E0%A9%81%E0%A8%AA%E0%A8%B9%E0%A8%BF%E0%A8%B0) explain the municipal 2 PM example. The notice uses spaces. |
| CP010-EX-003 | The NIOS doctor–patient example aligns with [Kingston's Punjabi interpreter label](https://moderngov.kingston.gov.uk/Data/Schools%20Forum/20050407/Agenda/AxSEN%20ConsultationAnnex%201.pdf#page=2). The prompt asks about oral communication. |
| CP010-EX-005 | NCERT explicitly applies ਬਹੁਭਾਸ਼ੀ to people. [Cambridge](https://dictionary.cambridge.org/dictionary/english/multilingual) distinguishes a multilingual speaker from a text. [WordNet](https://www.transliteral.org/dictionary/%E0%A8%AC%E0%A8%B9%E0%A9%81%E0%A8%AD%E0%A8%BE%E0%A8%B6%E0%A9%80/word) illustrates the latter only. |
| CP010-EX-006 | Compare the Punjabi example with the [same speech in English](https://www.pmindia.gov.in/en/news_updates/pms-address-at-the-42nd-convocation-of-anna-university-chennai/) and [unprecedented](https://dictionary.cambridge.org/dictionary/english/unprecedented?topic=new). The key is lack of a prior occurrence, not surprise. |

### Decisions on the original terms

- OW-R049 uses ਜਲ-ਥਲੀ. The school glossary prints ਜਲਥਲੀ. The [ਚਮੜੀ entry](https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%9A%E0%A8%AE%E0%A9%9C%E0%A9%80) uses ਜਲ-ਥਲੀ ਪ੍ਰਾਣੀ, and [Class 5 study notes](https://psebsolutions.in/category/class-5/page/3/) use the hyphenated form for both habitats.
- OW-R052 keeps ਥਲ-ਜੀਵ parallel to ਜਲ-ਜੀਵ. ਭੂਚਰ remains a synonym and must not be offered as a distractor.
- OW-R144 and OW-R145 now contrast ਮੁਦਈ and ਮੁਦਾਲਾ for a civil claim. Compare the [legal dictionary’s entry for parties](https://punjabipedia.org/topic.aspx?txt=%E0%A8%A7%E0%A8%BF%E0%A8%B0+%E0%A8%A7%E0%A8%BF%E0%A8%B0%E0%A8%BE%E0%A8%82) and the two individual ledger entries. Retire ਮੁਦੱਈ and ਮੁੱਦਾਅਲੈਹ in this exercise without treating other spellings as universally wrong.
- The cultural dictionary supports ਦਕਿਆਨੂਸੀ. The ਪੰਸਾਰੀ prompt now distinguishes a grocer also selling traditional medicines. For ਅਮਿੱਟ compare [the school entry for ਅਟੱਲ](https://punjabipedia.org/topic.aspx?txt=%E0%A8%85%E0%A8%9F%E0%A9%B1%E0%A8%B2) for spelling and the ledger under ਅਮਿਟ for meaning.
- For ਪੰਦਰਵਾੜਾ the school entry under ਪਖਵਾੜਾ connects the word with ਪੱਖ. The [cultural dictionary](https://punjabipedia.org/topic.aspx?txt=%E0%A8%AA%E0%A9%B1%E0%A8%96) and [15-day example](https://punjabtimesusa.com/print/CA-2022-38.pdf#page=11) support the count. The English word fortnight alone would be misleading.

F01 Easy replay, generated before and after this pass. IDs below omit the common PUN-001-CP010-F01-CP010- prefix.

| Seed | Previous answer and ID | Current answer and ID |
|---|---|---|
| 49 | ਉਭੈ-ਚਰ · e18295a9 | ਜਲ-ਥਲੀ · 88715da6 |
| 52 | ਥਲ-ਜੀਵ · 0bd0dc6a | ਥਲ-ਜੀਵ · 0bd0dc6a |
| 144 | ਮੁਦੱਈ · f8aac782 | ਮੁਦਈ · 258093fb |
| 145 | ਮੁੱਦਾਅਲੈਹ · 59c826d9 | ਮੁਦਾਲਾ · b48ac370 |

Against 3dd05bd, 170 IDs change and 25,355 retain their answer and index. Against 2e4197f, 24,041 core IDs retain their correct answer and index and 1,484 change. New-main comparison above uses 078ad8e4. Original authority IDs remain for provenance. The generated examples below are first-pass snapshots.

Use the [Clerk paper copy, Q94](https://www.careerpower.in/blog/wp-content/uploads/2026/02/14132344/PSSSB-Clerk-5-October-2024-Question-Paper.pdf#page=24) for task style only. Duplicated options in extracted text make it unsuitable for answer verification.

Overlap is intentional where a different skill is tested, including CP004 inflection, CP008 word formation, CP009 semantic relationships and CP015 time or number. No chapter-wide duplicate clearance is claimed.

## Validation

Follow-up run with Node 24 and a temporary resolver passed CP010.test.ts including all 25,525 core ranks, 249 evidence rows and eight shared practice rows. The wider suites below were run in the first pass only.

Local Node 24 runs used a temporary TypeScript resolver and isolated unrelated English imports for the composite adapter. 71 tests passed (51 + 14 + 6), with the standalone exhaustive CP010 suite and manual-approval integration also passing. Checked all 25,525 core ranks for repeatability, unique IDs and option sets with their stems, and answer consistency. Shared practice was tested separately. Studio checks cover selection, replay, exclusions, exhaustion and reset. Orthography sampling generated 3,696 questions across 462 families with zero warnings. No full repository typecheck or production release was performed.

## Generated review examples

### F01 · seed 1

**Before** · `PUN-001-CP010-F01-CP010-d6778529`

‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ਢੁਕਵਾਂ ਇੱਕ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?

- A. ਪੁਸਤਕਾਲਾ
- B. ਕ੍ਰਿਤਘਣ
- C. ਆਲ੍ਹਣਾ
- D. ਦੈਨਿਕ

**B** · ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ‘ਕ੍ਰਿਤਘਣ’ ਢੁਕਵਾਂ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ।

**After** · `PUN-001-CP010-F01-CP010-d6778529`

‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ਢੁਕਵਾਂ ਇੱਕ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?

- A. ਪੁਸਤਕਾਲਾ
- B. ਕ੍ਰਿਤਘਣ
- C. ਆਲ੍ਹਣਾ
- D. ਦੈਨਿਕ

**B** · ‘ਕ੍ਰਿਤਘਣ’ — ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ। ਉਸ ਨੇ ਮਦਦ ਲੈ ਕੇ ਵੀ ਮਦਦ ਕਰਨ ਵਾਲੇ ਦਾ ਅਹਿਸਾਨ ਨਾ ਮੰਨਿਆ।

### F01 · seed 3

**Before** · `PUN-001-CP010-F01-CP010-c2e75d55`

‘ਜੋ ਆਪਣੀ ਗੱਲ ਤੋਂ ਕਦੇ ਨਾ ਟਲੇ’ ਦੀ ਥਾਂ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।

- A. ਮਾਹਰ
- B. ਅਟੱਲ
- C. ਅਸਹਿ
- D. ਉਪਜਾਊ

**B** · ‘ਜੋ ਆਪਣੀ ਗੱਲ ਤੋਂ ਕਦੇ ਨਾ ਟਲੇ’ ਲਈ ‘ਅਟੱਲ’ ਢੁਕਵਾਂ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ। ਮਿਸਾਲ ਵਜੋਂ, ਕਈ ਮੁਸ਼ਕਲਾਂ ਦੇ ਬਾਵਜੂਦ ਉਸ ਦਾ ਫ਼ੈਸਲਾ ਨਹੀਂ ਬਦਲਿਆ।

**After** · `PUN-001-CP010-F01-CP010-345d6271`

‘ਜੋ ਕਿਸੇ ਵੀ ਹਾਲਤ ਵਿੱਚ ਟਲ ਜਾਂ ਬਦਲ ਨਾ ਸਕੇ’ ਦੀ ਥਾਂ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।

- A. ਸ਼ਮਸ਼ਾਨ
- B. ਅਟੱਲ
- C. ਪ੍ਰਭਾਤ
- D. ਸਦੀ

**B** · ‘ਅਟੱਲ’ — ਜੋ ਕਿਸੇ ਵੀ ਹਾਲਤ ਵਿੱਚ ਟਲ ਜਾਂ ਬਦਲ ਨਾ ਸਕੇ। ਘੜੀ ਦੀ ਸੂਈ ਰੋਕਣ ਨਾਲ ਸਮੇਂ ਦਾ ਬੀਤਣਾ ਨਹੀਂ ਰੁਕਦਾ।

### F01 · seed 156

**Before** · `PUN-001-CP010-F01-CP010-3656fee7`

‘ਜਿਸ ਇਸਤਰੀ ਦੀ ਸੰਤਾਨ ਨਾ ਹੋਵੇ’ ਦੀ ਥਾਂ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।

- A. ਸੂਰਬੀਰ
- B. ਬਾਂਝ
- C. ਹੱਥ-ਲਿਖਤ
- D. ਬੰਜਰ

**B** · ‘ਜਿਸ ਇਸਤਰੀ ਦੀ ਸੰਤਾਨ ਨਾ ਹੋਵੇ’ ਲਈ ‘ਬਾਂਝ’ ਢੁਕਵਾਂ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ।

**After** · `PUN-001-CP010-F01-CP010-31bfe8f3`

‘ਸੰਤਾਨ ਜਣਨ ਤੋਂ ਅਸਮਰੱਥ ਇਸਤਰੀ ਲਈ ਰਵਾਇਤੀ ਸ਼ਬਦ’ ਦੀ ਥਾਂ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।

- A. ਸੂਰਬੀਰ
- B. ਬਾਂਝ
- C. ਹੱਥ-ਲਿਖਤ
- D. ਬੰਜਰ

**B** · ‘ਬਾਂਝ’ — ਸੰਤਾਨ ਜਣਨ ਤੋਂ ਅਸਮਰੱਥ ਇਸਤਰੀ ਲਈ ਰਵਾਇਤੀ ਸ਼ਬਦ। ਇਸ ਰਵਾਇਤੀ ਸ਼ਬਦ ਵਿੱਚ ਸੰਤਾਨ ਜਣਨ ਦੀ ਅਸਮਰੱਥਾ ਦਾ ਭਾਵ ਹੈ। ਸਿਰਫ਼ ਬੱਚੇ ਨਾ ਹੋਣ ਤੋਂ ਅਜਿਹਾ ਸਿੱਟਾ ਨਹੀਂ ਕੱਢਿਆ ਜਾ ਸਕਦਾ।

### F02 · seed 1

**Before** · `PUN-001-CP010-F02-CP010-c31ca3d7`

‘ਕ੍ਰਿਤਘਣ’ ਦਾ ਸਹੀ ਅਰਥ ਕਿਹੜਾ ਹੈ?

- A. ਪੁੱਤਰ ਦੀ ਪਤਨੀ
- B. ਜਿਸ ਕੋਲ ਸਭ ਸ਼ਕਤੀਆਂ ਹੋਣ
- C. ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ
- D. ਪਾਣੀ ਵਿੱਚ ਰਹਿਣ ਵਾਲਾ ਜੀਵ

**C** · ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ‘ਕ੍ਰਿਤਘਣ’ ਢੁਕਵਾਂ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ।

**After** · `PUN-001-CP010-F02-CP010-bceb1334`

‘ਕ੍ਰਿਤਘਣ’ ਦਾ ਸਹੀ ਅਰਥ ਕਿਹੜਾ ਹੈ?

- A. ਪੁੱਤਰ ਦੀ ਪਤਨੀ
- B. ਜਿਸ ਕੋਲ ਸਭ ਸ਼ਕਤੀਆਂ ਹੋਣ
- C. ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ
- D. ਜਿਸ ਜੀਵ ਦਾ ਮੁੱਖ ਵਾਸ ਪਾਣੀ ਹੋਵੇ

**C** · ‘ਕ੍ਰਿਤਘਣ’ — ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ। ਉਸ ਨੇ ਮਦਦ ਲੈ ਕੇ ਵੀ ਮਦਦ ਕਰਨ ਵਾਲੇ ਦਾ ਅਹਿਸਾਨ ਨਾ ਮੰਨਿਆ।

### F03 · seed 1

**Before** · `PUN-001-CP010-F03-CP010-5fbc2b0a`

‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ਸਭ ਤੋਂ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।

- A. ਨਿਰਪੱਖ
- B. ਦੇਸ਼-ਭਗਤ
- C. ਭਗੌੜਾ
- D. ਕ੍ਰਿਤਘਣ

**D** · ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ‘ਕ੍ਰਿਤਘਣ’ ਢੁਕਵਾਂ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ।

**After** · `PUN-001-CP010-F03-CP010-5fbc2b0a`

‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ਸਭ ਤੋਂ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।

- A. ਨਿਰਪੱਖ
- B. ਦੇਸ਼-ਭਗਤ
- C. ਭਗੌੜਾ
- D. ਕ੍ਰਿਤਘਣ

**D** · ‘ਕ੍ਰਿਤਘਣ’ — ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ। ਉਸ ਨੇ ਮਦਦ ਲੈ ਕੇ ਵੀ ਮਦਦ ਕਰਨ ਵਾਲੇ ਦਾ ਅਹਿਸਾਨ ਨਾ ਮੰਨਿਆ।

### F04 · seed 1

**Before** · `PUN-001-CP010-F04-CP010-e8add6e0`

‘ਕ੍ਰਿਤਘਣ’ ਦੀ ਸਭ ਤੋਂ ਸਹੀ ਪਰਿਭਾਸ਼ਾ ਚੁਣੋ।

- A. ਜੋ ਕਿਸੇ ਵਿਚਾਰਧਾਰਾ ਜਾਂ ਮੱਤ ਦਾ ਕੱਟੜ ਸਮਰਥਕ ਹੋਵੇ
- B. ਜੋ ਬਹੁਤ ਘੱਟ ਬੋਲਦਾ ਹੋਵੇ
- C. ਕਿਸੇ ਮਿੱਤਰ ਦਾ ਭੇਤ ਗੁਪਤ ਰੱਖਣ ਵਾਲਾ ਵਿਸ਼ਵਾਸੀ ਸਾਥੀ
- D. ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ

**D** · ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ‘ਕ੍ਰਿਤਘਣ’ ਢੁਕਵਾਂ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ।

**After** · `PUN-001-CP010-F04-CP010-b5c0226a`

‘ਕ੍ਰਿਤਘਣ’ ਦੀ ਸਭ ਤੋਂ ਸਹੀ ਪਰਿਭਾਸ਼ਾ ਚੁਣੋ।

- A. ਜੋ ਆਪਣੇ ਮੱਤ ਤੋਂ ਬਿਨਾਂ ਹੋਰ ਕਿਸੇ ਵਿਚਾਰ ਨੂੰ ਪ੍ਰਵਾਨ ਨਾ ਕਰੇ
- B. ਜੋ ਬਹੁਤ ਘੱਟ ਬੋਲਦਾ ਹੋਵੇ
- C. ਕਿਸੇ ਮਿੱਤਰ ਦਾ ਭੇਤ ਗੁਪਤ ਰੱਖਣ ਵਾਲਾ ਵਿਸ਼ਵਾਸੀ ਸਾਥੀ
- D. ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ

**D** · ‘ਕ੍ਰਿਤਘਣ’ — ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ। ਉਸ ਨੇ ਮਦਦ ਲੈ ਕੇ ਵੀ ਮਦਦ ਕਰਨ ਵਾਲੇ ਦਾ ਅਹਿਸਾਨ ਨਾ ਮੰਨਿਆ।

### F05 · seed 1

**Before** · `PUN-001-CP010-F05-CP010-d5ee8a3b8018dae9`

ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਾਕੰਸ਼–ਸ਼ਬਦ ਮੇਲ ਗ਼ਲਤ ਹੈ?

- A. ਜਿਸ ਦੇ ਦਿਲ ਵਿੱਚ ਕੋਈ ਦਇਆ ਨਾ ਹੋਵੇ — ਨਿਰਦਈ
- B. ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ — ਅਗਾਂਹਵਧੂ
- C. ਕਿਸੇ ਖ਼ਾਸ ਧਿਰ ਜਾਂ ਵਿਅਕਤੀ ਦੀ ਅੰਨ੍ਹੀ ਹਮਾਇਤ ਕਰਨ ਵਾਲਾ — ਪੱਖਪਾਤੀ
- D. ਕਿਸੇ ਦਾ ਕਹਿਣਾ ਨਾ ਮੰਨ ਕੇ ਆਪਣੀ ਮਰਜ਼ੀ ਕਰਨ ਵਾਲਾ — ਆਪਹੁਦਰਾ

**B** · ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ‘ਕ੍ਰਿਤਘਣ’ ਵਰਤਦੇ ਹਾਂ। ‘ਅਗਾਂਹਵਧੂ’ ਦਾ ਅਰਥ ਹੈ ‘ਜੋ ਨਵੇਂ ਅਤੇ ਉੱਨਤੀਸ਼ੀਲ ਵਿਚਾਰਾਂ ਦਾ ਧਾਰਨੀ ਹੋਵੇ’।

**After** · `PUN-001-CP010-F05-CP010-d5ee8a3b8018dae9`

ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਵਾਕੰਸ਼–ਸ਼ਬਦ ਮੇਲ ਗ਼ਲਤ ਹੈ?

- A. ਜਿਸ ਦੇ ਦਿਲ ਵਿੱਚ ਕੋਈ ਦਇਆ ਨਾ ਹੋਵੇ — ਨਿਰਦਈ
- B. ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ — ਅਗਾਂਹਵਧੂ
- C. ਕਿਸੇ ਖ਼ਾਸ ਧਿਰ ਜਾਂ ਵਿਅਕਤੀ ਦੀ ਅੰਨ੍ਹੀ ਹਮਾਇਤ ਕਰਨ ਵਾਲਾ — ਪੱਖਪਾਤੀ
- D. ਕਿਸੇ ਦਾ ਕਹਿਣਾ ਨਾ ਮੰਨ ਕੇ ਆਪਣੀ ਮਰਜ਼ੀ ਕਰਨ ਵਾਲਾ — ਆਪਹੁਦਰਾ

**B** · ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ‘ਕ੍ਰਿਤਘਣ’ ਵਰਤਦੇ ਹਾਂ। ‘ਅਗਾਂਹਵਧੂ’ ਦਾ ਅਰਥ ਹੈ ‘ਜੋ ਨਵੇਂ ਅਤੇ ਉੱਨਤੀਸ਼ੀਲ ਵਿਚਾਰਾਂ ਦਾ ਧਾਰਨੀ ਹੋਵੇ’।

### F06 · seed 1

**Before** · `PUN-001-CP010-F06-CP010-60fcc37ae1b88102`

ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਵਾਕੰਸ਼ ਅਤੇ ਇੱਕ ਸ਼ਬਦ ਦਾ ਸਹੀ ਮੇਲ ਕਿਹੜਾ ਹੈ?

- A. ਜੰਗ ਦੇ ਮੈਦਾਨ ਵਿੱਚੋਂ ਡਰ ਕੇ ਭੱਜ ਜਾਣ ਵਾਲਾ — ਪੱਖਪਾਤੀ
- B. ਕਿਸੇ ਖ਼ਾਸ ਧਿਰ ਜਾਂ ਵਿਅਕਤੀ ਦੀ ਅੰਨ੍ਹੀ ਹਮਾਇਤ ਕਰਨ ਵਾਲਾ — ਕੱਟੜਪੰਥੀ
- C. ਜੋ ਕਿਸੇ ਵਿਚਾਰਧਾਰਾ ਜਾਂ ਮੱਤ ਦਾ ਕੱਟੜ ਸਮਰਥਕ ਹੋਵੇ — ਭਗੌੜਾ
- D. ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ — ਕ੍ਰਿਤਘਣ

**D** · ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ‘ਕ੍ਰਿਤਘਣ’ ਸਹੀ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ।

**After** · `PUN-001-CP010-F06-CP010-ec3260a0f8a16f44`

ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਵਾਕੰਸ਼ ਅਤੇ ਇੱਕ ਸ਼ਬਦ ਦਾ ਸਹੀ ਮੇਲ ਕਿਹੜਾ ਹੈ?

- A. ਜੰਗ ਦੇ ਮੈਦਾਨ ਵਿੱਚੋਂ ਡਰ ਕੇ ਭੱਜ ਜਾਣ ਵਾਲਾ — ਪੱਖਪਾਤੀ
- B. ਕਿਸੇ ਖ਼ਾਸ ਧਿਰ ਜਾਂ ਵਿਅਕਤੀ ਦੀ ਅੰਨ੍ਹੀ ਹਮਾਇਤ ਕਰਨ ਵਾਲਾ — ਕੱਟੜਪੰਥੀ
- C. ਜੋ ਆਪਣੇ ਮੱਤ ਤੋਂ ਬਿਨਾਂ ਹੋਰ ਕਿਸੇ ਵਿਚਾਰ ਨੂੰ ਪ੍ਰਵਾਨ ਨਾ ਕਰੇ — ਭਗੌੜਾ
- D. ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ — ਕ੍ਰਿਤਘਣ

**D** · ‘ਕ੍ਰਿਤਘਣ’ — ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ। ਉਸ ਨੇ ਮਦਦ ਲੈ ਕੇ ਵੀ ਮਦਦ ਕਰਨ ਵਾਲੇ ਦਾ ਅਹਿਸਾਨ ਨਾ ਮੰਨਿਆ।

### F07 · seed 1

**Before** · `PUN-001-CP010-F07-CP010-ea136040678337aa`

ਹੇਠ ਲਿਖੇ ਵਾਕੰਸ਼ ਪੜ੍ਹੋ:<br>1. ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ<br>2. ਜੋ ਨਵੇਂ ਅਤੇ ਉੱਨਤੀਸ਼ੀਲ ਵਿਚਾਰਾਂ ਦਾ ਧਾਰਨੀ ਹੋਵੇ<br>ਦੋਵਾਂ ਵਾਕੰਸ਼ਾਂ ਲਈ ਕ੍ਰਮਵਾਰ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।

- A. ਕ੍ਰਿਤਘਣ — ਦਿਆਲੂ
- B. ਰਾਜ਼ਦਾਰ — ਅਗਾਂਹਵਧੂ
- C. ਰਾਜ਼ਦਾਰ — ਦਿਆਲੂ
- D. ਕ੍ਰਿਤਘਣ — ਅਗਾਂਹਵਧੂ

**D** · ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ‘ਕ੍ਰਿਤਘਣ’ ਢੁਕਵਾਂ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ।<br>‘ਜੋ ਨਵੇਂ ਅਤੇ ਉੱਨਤੀਸ਼ੀਲ ਵਿਚਾਰਾਂ ਦਾ ਧਾਰਨੀ ਹੋਵੇ’ ਲਈ ‘ਅਗਾਂਹਵਧੂ’ ਢੁਕਵਾਂ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ।

**After** · `PUN-001-CP010-F07-CP010-ea136040678337aa`

ਹੇਠ ਲਿਖੇ ਵਾਕੰਸ਼ ਪੜ੍ਹੋ:<br>1. ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ<br>2. ਜੋ ਨਵੇਂ ਅਤੇ ਉੱਨਤੀਸ਼ੀਲ ਵਿਚਾਰਾਂ ਦਾ ਧਾਰਨੀ ਹੋਵੇ<br>ਦੋਵਾਂ ਵਾਕੰਸ਼ਾਂ ਲਈ ਕ੍ਰਮਵਾਰ ਸਹੀ ਸ਼ਬਦ ਚੁਣੋ।

- A. ਕ੍ਰਿਤਘਣ — ਦਿਆਲੂ
- B. ਰਾਜ਼ਦਾਰ — ਅਗਾਂਹਵਧੂ
- C. ਰਾਜ਼ਦਾਰ — ਦਿਆਲੂ
- D. ਕ੍ਰਿਤਘਣ — ਅਗਾਂਹਵਧੂ

**D** · ‘ਕ੍ਰਿਤਘਣ’ — ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ। ਉਸ ਨੇ ਮਦਦ ਲੈ ਕੇ ਵੀ ਮਦਦ ਕਰਨ ਵਾਲੇ ਦਾ ਅਹਿਸਾਨ ਨਾ ਮੰਨਿਆ।<br>‘ਅਗਾਂਹਵਧੂ’ — ਜੋ ਨਵੇਂ ਅਤੇ ਉੱਨਤੀਸ਼ੀਲ ਵਿਚਾਰਾਂ ਦਾ ਧਾਰਨੀ ਹੋਵੇ। ਉਸ ਨੇ ਪੁਰਾਣੇ ਢੰਗਾਂ ਨਾਲ ਚਿੰਬੜੇ ਰਹਿਣ ਦੀ ਥਾਂ ਨਵੇਂ ਸੁਝਾਵਾਂ ਨੂੰ ਜੀ ਆਇਆਂ ਕਿਹਾ।

### F08 · seed 1

**Before** · `PUN-001-CP010-F08-CP010-83275cc0`

ਕਥਨ 1: ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ਇੱਕ ਸ਼ਬਦ ‘ਕ੍ਰਿਤਘਣ’ ਹੈ।<br>ਕਥਨ 2: ‘ਜੋ ਨਵੇਂ ਅਤੇ ਉੱਨਤੀਸ਼ੀਲ ਵਿਚਾਰਾਂ ਦਾ ਧਾਰਨੀ ਹੋਵੇ’ ਲਈ ਇੱਕ ਸ਼ਬਦ ‘ਅਗਾਂਹਵਧੂ’ ਹੈ।<br>ਕਥਨਾਂ ਦੀ ਜਾਂਚ ਕਰਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।

- A. ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ
- B. ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ
- C. ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ
- D. ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ

**B** · ਕਥਨ 1 ਸਹੀ ਹੈ। ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ‘ਕ੍ਰਿਤਘਣ’ ਢੁਕਵਾਂ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ।<br>ਕਥਨ 2 ਸਹੀ ਹੈ। ‘ਜੋ ਨਵੇਂ ਅਤੇ ਉੱਨਤੀਸ਼ੀਲ ਵਿਚਾਰਾਂ ਦਾ ਧਾਰਨੀ ਹੋਵੇ’ ਲਈ ‘ਅਗਾਂਹਵਧੂ’ ਢੁਕਵਾਂ ਇੱਕ-ਸ਼ਬਦੀ ਰੂਪ ਹੈ।

**After** · `PUN-001-CP010-F08-CP010-83275cc0`

ਕਥਨ 1: ‘ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ’ ਲਈ ਇੱਕ ਸ਼ਬਦ ‘ਕ੍ਰਿਤਘਣ’ ਹੈ।<br>ਕਥਨ 2: ‘ਜੋ ਨਵੇਂ ਅਤੇ ਉੱਨਤੀਸ਼ੀਲ ਵਿਚਾਰਾਂ ਦਾ ਧਾਰਨੀ ਹੋਵੇ’ ਲਈ ਇੱਕ ਸ਼ਬਦ ‘ਅਗਾਂਹਵਧੂ’ ਹੈ।<br>ਕਥਨਾਂ ਦੀ ਜਾਂਚ ਕਰਕੇ ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।

- A. ਦੋਵੇਂ ਕਥਨ ਗ਼ਲਤ ਹਨ
- B. ਦੋਵੇਂ ਕਥਨ ਸਹੀ ਹਨ
- C. ਕੇਵਲ ਕਥਨ 1 ਸਹੀ ਹੈ
- D. ਕੇਵਲ ਕਥਨ 2 ਸਹੀ ਹੈ

**B** · ਕਥਨ 1 ਸਹੀ ਹੈ। ‘ਕ੍ਰਿਤਘਣ’ — ਜੋ ਕੀਤੇ ਉਪਕਾਰ ਨੂੰ ਨਾ ਮੰਨੇ। ਉਸ ਨੇ ਮਦਦ ਲੈ ਕੇ ਵੀ ਮਦਦ ਕਰਨ ਵਾਲੇ ਦਾ ਅਹਿਸਾਨ ਨਾ ਮੰਨਿਆ।<br>ਕਥਨ 2 ਸਹੀ ਹੈ। ‘ਅਗਾਂਹਵਧੂ’ — ਜੋ ਨਵੇਂ ਅਤੇ ਉੱਨਤੀਸ਼ੀਲ ਵਿਚਾਰਾਂ ਦਾ ਧਾਰਨੀ ਹੋਵੇ। ਉਸ ਨੇ ਪੁਰਾਣੇ ਢੰਗਾਂ ਨਾਲ ਚਿੰਬੜੇ ਰਹਿਣ ਦੀ ਥਾਂ ਨਵੇਂ ਸੁਝਾਵਾਂ ਨੂੰ ਜੀ ਆਇਆਂ ਕਿਹਾ।

### F10 · seed 1

**After** · `PUN-001-CP010-F10-CP010-f66b0dfb`

“ਉਸ ਨੇ ਪਿੰਡਾਂ ਵਿੱਚੋਂ ਹਜ਼ਾਰਾਂ ਸ਼ਬਦ ਇਕੱਠੇ ਕੀਤੇ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਅਰਥ ਲਿਖ ਕੇ ਸ਼ਬਦਕੋਸ਼ ਛਪਵਾਇਆ।”<br>ਇਹ ਕੰਮ ਕਰਨ ਵਾਲੇ ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਢੁਕਵਾਂ ਹੈ?

- A. ਇਤਿਹਾਸਕਾਰ
- B. ਕੋਸ਼ਕਾਰ
- C. ਆਲੋਚਕ
- D. ਅਨੁਵਾਦਕ

**B** · ‘ਕੋਸ਼ਕਾਰ’ ਦਾ ਅਰਥ ਹੈ ‘ਸ਼ਬਦਾਂ ਦੇ ਅਰਥ ਇਕੱਠੇ ਕਰ ਕੇ ਕੋਸ਼ ਤਿਆਰ ਕਰਨ ਵਾਲਾ’। ਇੱਥੇ ਕੰਮ ਸ਼ਬਦਕੋਸ਼ ਬਣਾਉਣ ਦਾ ਹੈ। ਕਿਸੇ ਇੱਕ ਲਿਖਤ ਦੀ ਭਾਸ਼ਾ ਬਦਲਣਾ ਵੱਖਰਾ ਕੰਮ ਹੈ।

### F11 · seed 1

**After** · `PUN-001-CP010-F11-CP010-6f88300c`

ਕਿਹੜੀ ਮਿਸਾਲ ‘ਕੋਸ਼ਕਾਰ’ ਦਾ ਭਾਵ ਸਭ ਤੋਂ ਚੰਗੀ ਤਰ੍ਹਾਂ ਸਮਝਾਉਂਦੀ ਹੈ?

- A. ਉਸ ਨੇ ਬੰਗਾਲੀ ਨਾਵਲ ਦਾ ਭਾਵ ਕਾਇਮ ਰੱਖਦਿਆਂ ਉਸ ਨੂੰ ਪੰਜਾਬੀ ਵਿੱਚ ਲਿਖਿਆ।
- B. ਉਸ ਨੇ ਪੁਰਾਣੀਆਂ ਚਿੱਠੀਆਂ ਤੇ ਸਰਕਾਰੀ ਰਿਕਾਰਡ ਦੀ ਪੜਤਾਲ ਕਰ ਕੇ ਪੰਜਾਬ ਦੇ ਪਿਛਲੇ ਦੋ ਸੌ ਸਾਲਾਂ ਦਾ ਬਿਰਤਾਂਤ ਲਿਖਿਆ।
- C. ਉਸ ਨੇ ਦੱਸਿਆ ਕਿ ਨਾਟਕ ਦੇ ਸੰਵਾਦ ਕਿੱਥੇ ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਹਨ ਤੇ ਕਿੱਥੇ ਕਥਾ ਦੀ ਚਾਲ ਮੱਠੀ ਪੈਂਦੀ ਹੈ।
- D. ਉਸ ਨੇ ਪਿੰਡਾਂ ਵਿੱਚੋਂ ਹਜ਼ਾਰਾਂ ਸ਼ਬਦ ਇਕੱਠੇ ਕੀਤੇ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਅਰਥ ਲਿਖ ਕੇ ਸ਼ਬਦਕੋਸ਼ ਛਪਵਾਇਆ।

**D** · ‘ਕੋਸ਼ਕਾਰ’ ਦਾ ਅਰਥ ਹੈ ‘ਸ਼ਬਦਾਂ ਦੇ ਅਰਥ ਇਕੱਠੇ ਕਰ ਕੇ ਕੋਸ਼ ਤਿਆਰ ਕਰਨ ਵਾਲਾ’। ਇੱਥੇ ਕੰਮ ਸ਼ਬਦਕੋਸ਼ ਬਣਾਉਣ ਦਾ ਹੈ। ਕਿਸੇ ਇੱਕ ਲਿਖਤ ਦੀ ਭਾਸ਼ਾ ਬਦਲਣਾ ਵੱਖਰਾ ਕੰਮ ਹੈ।

### F12 · seed 1

**After** · `PUN-001-CP010-F12-CP010-a21eebb5`

1. ਸ਼ਬਦਾਂ ਦੇ ਅਰਥ ਇਕੱਠੇ ਕਰ ਕੇ ਕੋਸ਼ ਤਿਆਰ ਕਰਨ ਵਾਲਾ<br>2. ਬੀਤੀਆਂ ਘਟਨਾਵਾਂ ਦੇ ਸਰੋਤ ਪਰਖ ਕੇ ਇਤਿਹਾਸ ਲਿਖਣ ਵਾਲਾ<br>3. ਲਿਖਤ ਨੂੰ ਇੱਕ ਭਾਸ਼ਾ ਤੋਂ ਦੂਜੀ ਵਿੱਚ ਉਤਾਰਨ ਵਾਲਾ<br>ਇਨ੍ਹਾਂ ਵਾਕੰਸ਼ਾਂ ਲਈ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਢੁਕਵੇਂ ਸ਼ਬਦ ਚੁਣੋ।

- A. ਅਨੁਵਾਦਕ — ਇਤਿਹਾਸਕਾਰ — ਕੋਸ਼ਕਾਰ
- B. ਕੋਸ਼ਕਾਰ — ਇਤਿਹਾਸਕਾਰ — ਅਨੁਵਾਦਕ
- C. ਇਤਿਹਾਸਕਾਰ — ਕੋਸ਼ਕਾਰ — ਅਨੁਵਾਦਕ
- D. ਕੋਸ਼ਕਾਰ — ਅਨੁਵਾਦਕ — ਇਤਿਹਾਸਕਾਰ

**B** · 1. ਕੋਸ਼ਕਾਰ — ਸ਼ਬਦਾਂ ਦੇ ਅਰਥ ਇਕੱਠੇ ਕਰ ਕੇ ਕੋਸ਼ ਤਿਆਰ ਕਰਨ ਵਾਲਾ।<br>2. ਇਤਿਹਾਸਕਾਰ — ਬੀਤੀਆਂ ਘਟਨਾਵਾਂ ਦੇ ਸਰੋਤ ਪਰਖ ਕੇ ਇਤਿਹਾਸ ਲਿਖਣ ਵਾਲਾ।<br>3. ਅਨੁਵਾਦਕ — ਲਿਖਤ ਨੂੰ ਇੱਕ ਭਾਸ਼ਾ ਤੋਂ ਦੂਜੀ ਵਿੱਚ ਉਤਾਰਨ ਵਾਲਾ।

### F13 · seed 1

**After** · `PUN-001-CP010-F13-CP010-11dac928`

1. ਸ਼ਬਦਾਂ ਦੇ ਅਰਥ ਇਕੱਠੇ ਕਰ ਕੇ ਕੋਸ਼ ਤਿਆਰ ਕਰਨ ਵਾਲਾ — ਇਤਿਹਾਸਕਾਰ<br>2. ਬੀਤੀਆਂ ਘਟਨਾਵਾਂ ਦੇ ਸਰੋਤ ਪਰਖ ਕੇ ਇਤਿਹਾਸ ਲਿਖਣ ਵਾਲਾ — ਅਨੁਵਾਦਕ<br>3. ਲਿਖਤ ਨੂੰ ਇੱਕ ਭਾਸ਼ਾ ਤੋਂ ਦੂਜੀ ਵਿੱਚ ਉਤਾਰਨ ਵਾਲਾ — ਕੋਸ਼ਕਾਰ<br>ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿੰਨੇ ਜੋੜੇ ਸਹੀ ਹਨ?

- A. ਇੱਕ
- B. ਤਿੰਨੇ
- C. ਦੋ
- D. ਕੋਈ ਵੀ ਨਹੀਂ

**D** · 1. ਗ਼ਲਤ। ਸ਼ਬਦਾਂ ਦੇ ਅਰਥ ਇਕੱਠੇ ਕਰ ਕੇ ਕੋਸ਼ ਤਿਆਰ ਕਰਨ ਵਾਲਾ — ਕੋਸ਼ਕਾਰ।<br>2. ਗ਼ਲਤ। ਬੀਤੀਆਂ ਘਟਨਾਵਾਂ ਦੇ ਸਰੋਤ ਪਰਖ ਕੇ ਇਤਿਹਾਸ ਲਿਖਣ ਵਾਲਾ — ਇਤਿਹਾਸਕਾਰ।<br>3. ਗ਼ਲਤ। ਲਿਖਤ ਨੂੰ ਇੱਕ ਭਾਸ਼ਾ ਤੋਂ ਦੂਜੀ ਵਿੱਚ ਉਤਾਰਨ ਵਾਲਾ — ਅਨੁਵਾਦਕ।<br>ਸਹੀ ਜੋੜਿਆਂ ਦੀ ਗਿਣਤੀ 0 ਹੈ।
