# CP013 Status

- Topic: ਵਾਕ-ਵਟਾਂਦਰਾ ਅਤੇ ਸ਼ੁੱਧੀ
- Lifecycle: `REVIEW_ONLY / AWAITING_HUMAN_REVIEW`
- Classification authorities: 200
- Transformation authorities: 200
- Correction authorities: 250
- Total audited linguistic authorities: 650
- Families: 11 core and one shared
- Added blueprint operations: no-error selection, controlled grammatical blank completion, mixed-rule verification
- Controlled grammatical-blank surfaces: 242
- Governed semantic combinations: 241,792 core and 50 shared, 241,842 total
- Review target: 120 questions = 40 Easy + 40 Medium + 40 Hard
- All 11 core families must be represented
- Every retained authority must be reachable through every applicable family
- All 4 mixed-rule truth outcomes must be represented
- Historical approval only for earlier SHA `20e78288f6e4e5ee8a5488a05ed3780ea6b79cc2` on 2026-09-24
- Runtime/publication promotion remains blocked pending a separate lifecycle-promotion decision

The [reference ledger](CP013-SOURCES.md) covers 650 core entries and 50 shared applications. The review export samples 120 core questions. Changes can give exercises new fingerprints. No history migration or publication is included.

## Regression checks

- The F08 check exercised 39,800 distinct ordered pairs. F11 covered all 50,000 pairings with each of the four truth outcomes.
- The expansion preserves all 33,751 core generated questions from 81158bd9 at their original ranks. Additional pairs include the ordered authority IDs in their fingerprints. Mixed pairs also include their verdict. Against 3fedfa8, 4,328 of the 33,696 original core IDs survived and all retained their correct option indexes. The same number of prior Studio history keys matched. Changed wording or alternatives can cause an older exercise to appear again.
- The composite adapter test builds all 241,842 keys independently, holds back the last rank of each family, and checks the exhausted and reset states. The regular pagination regression covers up to 200 per family to limit repeated scans of large histories.
