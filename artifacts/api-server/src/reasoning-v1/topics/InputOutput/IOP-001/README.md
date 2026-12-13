# IOP-001 — Machine Input–Output & Sequential Rearrangement

Status: **MULTILINGUAL_FROZEN — 8 permanent QLs, 19 source-whitelisted modes, 14 exam question forms, EN/HI/PA exam learner layer, standard Question Studio review-only integration active**.

`IOP-001` is the Reasoning V1 implementation package for student-facing **Input–Output** (`REAS-INP`). It uses explicit sequence-of-states engines, independent oracles and rule-identifiability gates rather than static rearrangement templates.

## Permanent machine authorities

Strict source normalization and semantic merge/split reduce the 30 temporary discovery prototypes plus the source-backed RBI gap to **8 permanent machine QLs**:

```text
IOP-QL-001  Single Select-and-Fix Rearrangement
IOP-QL-002  Blocked Multi-Category Rearrangement
IOP-QL-003  Simultaneous Multi-Action Rearrangement
IOP-QL-004  Alternating / Interleaved Rearrangement
IOP-QL-005  Numeric Transformation Pipeline
IOP-QL-006  Text / Alphanumeric Transformation Pipeline
IOP-QL-007  Mixed Word–Number Transformed-Pair Machine
IOP-QL-008  Box / Table Arithmetic Machine
```

CP010 contributes solve/query modes rather than duplicate machine QLs. All eight permanent QLs now carry `englishProductionStatus: ENGLISH_FROZEN`.

Authority: `permanent-authorities.ts`.

## English V1 source whitelist

Frozen English V1 exposes **19 source-whitelisted modes** across the 8 permanent QLs.

Important advanced boundaries:

- `IOP-QL-005`: source-backed odd-reverse / even-increment two-ended numeric machine;
- `IOP-QL-006`: source-backed RBI-style **text** pipeline; alphanumeric production remains outside V1 until separately source-backed;
- `IOP-QL-007`: source-pinned RBI Grade B 2024 mixed transformed-pair family;
- `IOP-QL-008`: source-backed cross-product / digit-combine / quotient / difference box family.

Executable synthetic reverse/rotate/pair-rewrite combinations remain discovery evidence and are not automatically authorized as frozen English content.

See `ENGLISH-SOURCE-MODE-WHITELIST-V1.md`.

## Frozen learner quality

The approved review remediation is part of the frozen content authority:

- every MCQ has a worked, question-specific explanation;
- explanations state what is asked, infer the rule, apply it to the new input and show the relevant trace/arithmetic;
- the general word authority contains 188 words;
- the general two-digit authority contains 89 numbers;
- word-length buckets contain at least 20 alternatives per length;
- RBI text vowel-count buckets contain at least 24 alternatives per bucket;
- the mixed RBI three-digit authority contains 900 candidates.

The approved 38-caselet learner artifact exposed **149 distinct words and 105 distinct numbers**, with **0 duplicate target inputs**.

## Safety architecture

A caselet is rejected unless:

- the learner-visible machine has exactly one supported semantic interpretation;
- independent executor/oracle traces agree;
- child answers independently recompute;
- visible states do not repeat;
- learner-visible selection keys do not depend on hidden ties;
- option semantics are unique and exactly one option is correct;
- answer-specific explanations are substantive;
- lifecycle flags remain fail-closed.

The implementation retains separate classical, advanced, mixed-source, numeric-production, text-production and constructive box-production authority paths so source-specific production constraints do not weaken discovery regressions.

## Solve/query modes

Frozen English covers all eight solve modes:

- `STEP_OUTPUT`
- `FINAL_OUTPUT`
- `ELEMENT_AT_POSITION`
- `POSITION_OF_ELEMENT`
- `STEP_NUMBER`
- `PREVIOUS_STEP`
- `MISSING_STEP`
- `REMAINING_STEP_COUNT`

These are query overlays, not extra machine QLs.

## Proof scale

```text
CP001–CP004 foundation:          960 caselets / 3,840 children
CP005–CP010 advanced:            720 caselets / 2,880 children
RBI mixed-source gap:            160 caselets /   640 children
permanent QLs:                     8
whitelisted English modes:        19
English scaled caselets:           96
English scaled child questions:   384
English solve modes covered:        8
English review caselets:            38
English review questions:          152
box visible arithmetic:           PASS
rich object/explanation audit:    PASS
```

The permanent human-review pack is query-balanced:

```text
STEP_OUTPUT              20
FINAL_OUTPUT             20
ELEMENT_AT_POSITION      18
POSITION_OF_ELEMENT      18
STEP_NUMBER              19
PREVIOUS_STEP            19
MISSING_STEP             19
REMAINING_STEP_COUNT     19
```

## Exam learner layer (learner-v2, Dec 2026)

Question Studio no longer prints the frozen review children directly. Each request
generates the English machine trace and then writes a five-question exam set through
`learner-v2/build.ts`, in English, Hindi or Punjabi:

- Exam directions ("Directions: Study the following information carefully…") and two
  formats: an illustration plus a new input (all machine families), or a given input
  with its first steps shown (select-and-place families, only when those steps fix the rule).
- 14 question forms: STEP_OUTPUT, FINAL_OUTPUT, STEPS_TO_COMPLETE, ELEMENT_AT_POSITION,
  RELATIVE_ELEMENT, POSITION_OF_ELEMENT, ELEMENTS_BETWEEN, NUMBER_SUM, STEP_NUMBER,
  PREVIOUS_STEP (second last step), MISSING_STEP, REMAINING_STEP_COUNT,
  PARTIAL_STEP_FORWARD (Step II of another input, find its last step) and STEP_VALUE_SUM
  (box machine). Positions are counted from either end.
- Explanations state the rule in plain words, work the new input step by step and end on
  the answer. Box values print as (8,1) rather than engine labels.
- Hindi and Punjabi are written on their own; only the machine's tokens stay as printed,
  as in bilingual bank papers.
- `learner-v2/student-solver.ts` is an independent solver. A set is rejected when two fair
  readings of the rule (for example, alternating rules where one pick is already in place)
  give different steps.

`learner-v2.test.ts` reads only the printed directions and stem, re-solves every question
with the student solver, checks the marked option is the only correct one, checks HI/PA
parity and the absence of stray English, and pins the learner text hash.

## Human approval and content-addressed freeze

Human/product-owner approval was granted on **2026-08-18** after review of the revised rich-pool/full-explanation learner artifact.

The approved artifact and its inner HTML/JSON hashes are pinned in `ENGLISH-FREEZE-EVIDENCE-V1.md` and `english-freeze-authority.ts`.

`english-freeze-authority.test.ts` regenerates the exact 38 approved caselets and checks the canonical learner-content SHA-256:

```text
fc916374276a2d843dd7c026cc40bce417557d3cb24559ab47b56fb6a2dc4c6a
```

If learner content changes, this proof fails and a new review/approval is required.

## Current chapter lifecycle

```text
maturity:                     MULTILINGUAL_FROZEN
sourceFamilySaturation:       PASS_V1
permanentQlCount:             8
whitelistedSourceModeCount:   19
English automated proof:      PASS
English audit pack:           PASS
English artifact audit:       PASS
English human approval:       APPROVED_2026_08_18
English freeze:               true
Question Studio:              REGISTERED_STANDARD_REVIEW_ONLY
Question Bank writes:         false
test eligibility:             false
public publication:           false
Hindi/Punjabi:                FROZEN_V1
```

`IOP_001_LIFECYCLE` remains the discovery-caselet lifecycle for regression isolation. `IOP_001_CHAPTER_LIFECYCLE` is the current chapter-level authority.

## Next gate

The next content phase is **content deep-audit closure**, after verifying current Question Studio semantics, generated-surface quality and governance state.

English approval alone did **not** authorize Question Studio. The later human-approved multilingual freeze now authorizes the current standard Question Studio review-only integration. Question Bank writes, test/mock delivery, public publication and automatic activation remain separate locked gates.
