# PUN-001 CP013 — ਵਾਕ-ਵਟਾਂਦਰਾ ਅਤੇ ਸ਼ੁੱਧੀ

Status: **REVIEW_ONLY / AWAITING_HUMAN_REVIEW**

## Exhaustive audited authority surface
- 200 sentence-classification authorities
- 200 meaning-preserving transformation authorities
- 250 high-confidence sentence-correction authorities
- 650 core examples plus 50 shared applications

The initial audit retained 223 examples. The expansion adds 427 core and 42 shared examples. The donor exposed 245 raw records:
- 90 classification
- 75 transformation
- 80 correction

The forward-port removes clear semantic duplicates and excludes correction claims that are prescriptive, debatable, or not reliably wrong in standard Punjabi. No fixed authority count is targeted.

## Excluded donor records
Duplicate or near-duplicate:
- CLS-083
- TRF-044
- TRF-057
- TRF-009
- TRF-010
- TRF-023
- TRF-030
- TRF-037
- TRF-060
- TRF-063
- TRF-066
- TRF-074
- TRF-075

Debatable correction authorities:
- COR-006
- COR-011
- COR-012
- COR-018
- COR-019
- COR-046
- COR-055
- COR-070
- COR-075

COR-048 now explicitly marks the plural. See the [reference ledger](CP013-SOURCES.md) for the current decisions and retired examples.

## Families
- F01 Combined structure + function classification — Medium
- F02 Function classification — Easy
- F03 Forward meaning-preserving transformation — Easy
- F04 Reverse transformation — Medium
- F05 Sentence correction — Easy
- F06 Grammatical error diagnosis — Medium
- F07 Valid transformation-pair discrimination — Hard
- F08 Dual structural analysis — Hard
- F09 No-error / correct-sentence selection — Easy
- F10 Controlled grammatical blank completion — Easy
- F11 Mixed-rule verification (sentence classification + correction) — Hard
- F12 Shared address and agreement exercises — Medium

## Governed semantic breadth
The original eight families contribute 41,300 combinations before answer-order permutations. The blueprint-gap pass adds:
- 250 no-error sentence decisions;
- 242 controlled blanks with a single aligned span. Eight broader edits stay in the sentence tasks only.
- 200,000 mixed-rule verification cases (200 classification × 250 correction × 4 truth patterns).

Total governed semantic breadth after gap closure: **241,792 core questions** before answer-order permutations.

The 50 F12 applications bring the Studio pool to **241,842** questions.

F08 still exhaustively enumerates every ordered pair of distinct classification authorities: 200 × 199 = 39,800 hard dual-analysis cases.

## Editorial controls
- Punjabi-only learner stems and explanations
- city-specific donor wording removed
- no “ਟਕਸਾਲੀ”, trick, shortcut, or option-analysis filler
- every retained authority must be exercised as a target by every applicable family
- Easy/Medium/Hard are structurally different tasks, not cosmetic wording changes
- grammatical blanks are derived only when the reviewed correction alternatives yield at least four distinct governed fills
- no-error and mixed-rule families reuse the existing audited CP013 authorities; no unreviewed grammar truth is introduced

## Lifecycle
This revision awaits editorial approval. Earlier owner approval is recorded for the blueprint-gap review head `20e78288f6e4e5ee8a5488a05ed3780ea6b79cc2` on 2026-09-24. Runtime remains REVIEW_ONLY. No permanent QL allocation, Question Bank write, test/mock eligibility, or public/student publication is authorized by this approval.
