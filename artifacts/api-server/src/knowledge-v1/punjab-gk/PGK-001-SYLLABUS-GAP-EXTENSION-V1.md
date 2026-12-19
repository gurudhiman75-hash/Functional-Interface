# PGK-001 Syllabus Gap Extension V1

Status: additive and generation-enabled inside the single `PGK-001` Question Studio package. There is no separate package: the 23 gap concepts and the 24 match-the-following concepts are drawn from `PGK-001` together with the frozen 1,092-question core, which is untouched.

How they are drawn: for a chapter-wide or CP-level request, each slot is filled from the extension pool with probability equal to its share of the pool, and the core selection for a given seed is unchanged. A question-line (QL) selector stays core-only. Gap questions belong to real checkpoints (Adi Granth CP-012, Sufi CP-022, water CP-004, dialects CP-021, movements CP-017), so CP selectors include them. The legacy `PGK-001-MTF-V1` id is still accepted for generation but is no longer listed.

Package: 23 multiple-choice concepts x 3 locales (en, hi, pa) = 69 rows. Source: `localization-v1/pgk-syllabus-gap-extension-v1.ts`. Wiring: `question-studio/engines/knowledge-v1-pgk001-extensions-v1.ts`. Tests: `pgk-001-syllabus-gap-extension-v1.test.ts` and `knowledge-v1-pgk001-extensions-v1.test.ts`.

## Why

A keyword sweep of the 1,092 core questions against the PSSSB and PPSC Punjab syllabus found no coverage of: the Bhagats in the Guru Granth Sahib, Adi Granth compilation facts, Sufi orders, Indus Waters Treaty and SYL, Punjabi dialects, and the 19th-century socio-religious movements. This package covers them.

## Coverage

| Topic | Concepts |
|---|---|
| Adi Granth and Guru Granth Sahib | 6 |
| Sufi orders and poets | 5 |
| River water (Indus Waters Treaty, SYL) | 4 |
| Punjabi dialects | 2 |
| Socio-religious movements | 6 |

## Language standard

Punjabi follows the PUN-001 policy (nuktas, ਉਹਨਾਂ forms, ’ਤੇ, । sentence ends, ਵਿੱਚ). Hindi and Punjabi carry no Latin letters.

## Facts to confirm before promotion

Facts were checked against web sources, not the official PSSSB/PPSC syllabus PDFs, which could not be fetched. Enabled for generation on the owner's instruction without a separate human review. Still worth a reviewer's check: the Bhagat count (15), the Ahmadiyya first-gathering date (December 1891), and the Nirankari founder's name form (Baba Dyal Das).

## Not covered

Animal husbandry and dairy, cooperatives and Markfed, and power and transport. These change often, so each needs a dated source. Politically sensitive 1980s items (Punjab Accord, Anandpur Sahib Resolution) and volatile ones (human development indices, budgets, schemes) were left out on purpose.
