# PUN-001 CP014 — ਪਾਠ-ਬੋਧ ਅਤੇ ਨਿਯੰਤਰਿਤ ਅਨੁਵਾਦ

Status: **REVIEW_ONLY / AWAITING_HUMAN_REVIEW**

## Exhaustive audited authority surface
- 50 curated Punjabi passages (13 retained donor passages + 37 new breadth-expansion passages)
- 190 authored passage-question authorities
  - 52 factual
  - 48 inferential
  - 50 title
  - 40 summary
- 215 distinct administrative terminology concepts
- 30 passage vocabulary-in-context authorities
- 30 passage supported-statement authorities
- 36 controlled sentence-translation equivalences across 9 practical domains
- 88 everyday and office words and 20 look-alike English words
- 609 total atomic authorities

The donor administrative bank contained 300 rows. Case, spacing, hyphen, punctuation and duplicate concept variants collapse to 215 distinct English administrative concepts. Each concept has one concise exam-facing Punjabi term; all donor variant IDs remain traceable.

No fixed numerical authority target is used.

## Families
- F01 Factual passage retrieval — Easy
- F02 Inferential comprehension — Medium
- F03 Title / summary selection — Medium
- F04 English → Punjabi administrative terminology — Easy
- F05 Punjabi → English administrative terminology — Medium
- F06 Correct administrative terminology pair — Medium
- F07 Two-question passage resolution — Hard
- F08 Two-statement terminology verification — Hard
- F09 Vocabulary in passage context — Medium
- F10 Passage supported-statement selection — Medium
- F11 Controlled English → Punjabi sentence translation — Easy
- F12 Controlled Punjabi → English sentence translation — Medium
- F13 Meaning-changing translation error detection — Hard
- F14 Everyday sentence translation — Medium (in `../expansion`)
- F15 English word → Punjabi — Easy
- F16 Punjabi word → English — Medium
- F17 Look-alike English word — Medium

## Changes on 2026-12-28 (not yet reviewed)
- F15 to F17 cover the single-word translations asked in PSSSB papers. `fromPaper` marks words taken from the papers. Wrong options come from the same group of words.
- Corrected three terms: Defendant is ਮੁੱਦਾਅਲਾ (was ਮੁੱਦਈ), Plaintiff is ਮੁੱਦਈ (was ਦਾਅਵੇਦਾਰ), and ਹਿਬਾਨਾਮਾ is a Gift Deed (was Conveyance Deed).

## Governed semantic breadth
2,671 semantic combinations before answer-order permutations. The original approved 2,235 combinations are preserved; the blueprint-gap layer adds 240 governed context/translation combinations.

### Passage breadth
F07 enumerates every ordered pair of two distinct questions from the same passage.

### Passage context breadth
Thirty vocabulary authorities are tied to exact passage tokens, and thirty supported-statement authorities test whether a claim is actually backed by the passage.

### Controlled sentence translation
Thirty-six reviewed equivalence records cover nine practical domains. Forward translation uses curated near-error Punjabi alternatives; reverse translation is restricted to four-item semantic groups; F13 asks the learner to detect a pair where the translation changes the original meaning.

### Terminology breadth
Every retained terminology authority participates in forward translation, reverse translation, mapping and hard verification. F08 exposes all four truth outcomes.

## Editorial controls
- passage learner text is Punjabi-only
- administrative English appears only where the bilingual task requires it
- Punjabi answer terms are concise single forms, not slash/parenthesis bundles
- duplicate administrative variants are collapsed by concept
- no trick/shortcut/option-analysis filler
- review lifecycle remains closed to runtime publication

## Lifecycle
Owner approval is recorded for the blueprint-gap review head `20e78288f6e4e5ee8a5488a05ed3780ea6b79cc2` on 2026-09-24. The previously approved passage/terminology surface remains preserved. Runtime lifecycle remains REVIEW_ONLY; no Question Bank write, test/mock eligibility, or public/student publication is authorized by this approval.
