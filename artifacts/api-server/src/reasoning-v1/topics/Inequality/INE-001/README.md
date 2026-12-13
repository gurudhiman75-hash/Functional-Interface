# INE-001 — Inequality

Standalone ExamTree Reasoning V1 chapter for direct, combined and coded inequalities (banking, SSC and Punjab exam forms).

Current authority (exam-standard rewrite, 13 Dec 2026, freeze `INE_001_CONTENT_FREEZE_2026_12_13_V2`):
- permanent QLs: `INE-QL-001..010`; next free id `INE-QL-011`;
- checkpoints: `INE-CP-001..005`;
- languages: English, Hindi and Punjabi, each written separately (no English words in Hindi or Punjabi text);
- Question Studio: review-only; learner/public release: locked.

| CP | QL | Exam form | Difficulty |
| --- | --- | --- | --- |
| CP-001 | QL-001 | Relation between two letters (with "Cannot be determined") | Easy, Medium |
| CP-001 | QL-005 | Which expression is definitely true / definitely false (with "None of these") | Easy, Medium |
| CP-002 | QL-002 | One chain, two conclusions (Only I / Only II / Either / Neither / Both) | Easy, Medium, Hard |
| CP-002 | QL-006 | Combined statements, two conclusions | Medium, Hard |
| CP-002 | QL-010 | Three conclusions, including an either–or pair | Hard |
| CP-003 | QL-003 | Two conclusions on the same pair of letters (either–or and its near misses) | Medium, Hard |
| CP-004 | QL-004 | Coded inequality with verbal definitions ("P is not smaller than Q") | Medium, Hard |
| CP-005 | QL-007 | Which expression makes one or two relations definitely true | Medium, Hard |
| CP-005 | QL-008 | Symbols to fill the blanks | Medium, Hard |
| CP-005 | QL-009 | Symbol in place of the question mark | Medium, Hard |

How it works:
- `ine-001-core.ts` builds random chains and combined statements (letters drawn from the alphabet without I, O and X), judges each relation with the path method a learner uses, and proves the same verdict with an exhaustive order search.
- `ine-001-text.ts` holds the three languages' wording.
- `ine-001-runtime.ts` plans each question once from the seed, then writes it in the requested language with a step-by-step explanation that ends with the answer.
- Coded questions never use `$` as a code, because the app renders `$…$` as LaTeX.

Tests:
- `ine-001-standalone-closure.test.ts` (CI): registry, determinism, difficulty and checkpoint coverage, Question Studio batches.
- `ine-001-exam-standard-audit.test.ts`: re-solves every English question with an independent solver that reads only the printed stem and options, and checks answer spread and the language rules in Hindi and Punjabi.

The 3 Oct 2026 closure notes are kept for history; this README and the authority file are current.
