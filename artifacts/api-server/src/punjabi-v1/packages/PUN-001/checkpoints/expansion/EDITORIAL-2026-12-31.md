# Punjabi Grammar · CP001–027 · 31 December 2026

Policy 1.0. Base 1802f12d. All new entries are original exercises for manual review. No publication or test eligibility change.

## Source ledger and coverage

[Clerk / CCDEO paper, 5 October 2024](https://www.careerpower.in/blog/wp-content/uploads/2026/02/14132344/PSSSB-Clerk-5-October-2024-Question-Paper.pdf#page=11), printed pp. 10–11, Q41–49, is a third-party scan used to identify skills. OCR and annotated options are unsuitable as a spelling authority. No official key attribution.

| Practice IDs in grammar-forms.ts | Skill and decision | Reference and uncertainty |
|---|---|---|
| CP001-SIGN-0…8 and CP001-WRONG-0…2 | F41, reject an incompatible vowel sign or carrier combination | Q46 motivated the format. CP001-authorities.ts LAG-02…10 govern independent vowels only. No claim about all consonants. |
| CP004-BOTH-0…15, suffix 0…3 | F11, change gender and number together in both directions | Q49. Direct forms only, contrasting four different forms per paradigm. F01–06 test individual changes and CP018 tests agreement. |
| CP004-CLASS-0…31 | F12, identify a noun by gender | Q47–48. Agreement examples are authored clues. The four alternatives include only one noun of the requested gender. |
| CP005-TYPES-0…19 | F22, count distinct types among five modifiers | Q44 and CP018 KC-03 give the topic. Apply CP005's five categories to examples rather than repeating the definition. F19 counts words. |
| Existing CP008 F05, CP002 | Affix and spelling recognition retained | Q41–43 and Q45. No unverified OCR form imported. |

Each new row is one registered exercise record. Shared vocabulary is not a new headword. The 128 new records are balanced across answer positions. Expand only where an additional format tests a different operation.

## Verification

Run expansion/expansion.test.ts, supplement/grammar.test.ts, pun001-orthography-audit.test.ts, the CP013–017 tests and the PUN-001 Studio adapter, history and selection tests. The local checkout contains 13 such test files. The expansion test reconstructs new keys from inflection classes, the gender list, the modifier group map and the independent vowel chart. Integration checks include rejection after exhaustion. CP017 F21–24 use 100, 75, 220 and 105 records.

The audit compared 81,145 original draws plus the 128 additions. For each family and target level, use seeds 1–250 at CP001–014, family capacity capped at 3,000 or 250 when unspecified at CP015–020, registered capacity at CP021–027. Count new cases once. Group distinct NFC and whitespace-normalized stems by explanation, using the last sampled note per stem. Repeated notes fell from 7,231 to 1,365. Reuse is sometimes appropriate, especially for one grammatical rule. All original sampled option arrays and answer positions matched. The sample does not certify every reading, dialectal choice or generated combination. Changed prompt text may affect historical matching when a key depends on wording.
