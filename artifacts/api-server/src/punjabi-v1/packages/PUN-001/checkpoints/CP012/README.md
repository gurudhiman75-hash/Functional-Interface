# PUN-001 CP012 — ਅਖਾਣ / ਕਹਾਵਤਾਂ

Status: **REVIEW_ONLY / AWAITING_HUMAN_REVIEW**

## Audited authority surface
- 156 distinct Punjabi proverb concepts
- unique first half, second half and reviewed meaning for every authority
- authored situation for every proverb
- three reviewed meaning distractors per authority

The legacy CP012/V2 donor was inspected exhaustively. The parsed donor exposed 200 usable records and 155 distinct proverb strings. Orthographic/wording variants were clustered into 133 distinct proverb concepts, and all 133 surviving concepts are retained. No fixed authority cap is applied.

## PSSSB previous-year additions (2026-12-28)
23 proverbs that appeared in PSSSB papers were added, taking the pool from 133 to 156. Each lists `nearIds`: other entries close enough in meaning to be a second right answer. The engine never offers those as wrong options. These additions have not been reviewed by a person, so the earlier approval does not cover them.

## Families
- F01 Direct proverb → meaning — Easy
- F02 Forward proverb completion — Easy
- F03 Meaning → proverb — Easy
- F04 Reverse proverb completion — Medium
- F05 Authored situation → proverb — Medium
- F06 Correct proverb–meaning mapping — Medium
- F07 Ordered two-meaning → proverb mapping — Hard
- F08 Two-statement proverb verification — Hard

## Governed semantic breadth
7,176 semantic combinations before option-order permutations.

Difficulty is structural:
- Easy uses one target proverb for direct recognition/completion.
- Medium requires reverse recall, contextual application or mapping discrimination.
- Hard combines two independent proverb judgments.

## Approval
Approval of the earlier corpus: PR #2009 chapter integration on 2026-09-20. Runtime remains REVIEW_ONLY.

## Lifecycle
No permanent QL allocation, Question Studio registration, Question Bank write, test/mock eligibility, or public/student publication is authorized by this checkpoint.
