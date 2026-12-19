# PGK-001 Syllabus Gap Extension V1

Status: additive and registered in Question Studio as package `PGK-001-GAP-V1`, eligible for normal generation. The frozen 1,092-question core and the match-the-following extension are untouched.

Generation: English, Hindi and Punjabi; Easy, Medium, Hard or Mixed; count 1 to 23 without repeats; deterministic per seed. Selectors: a concept id (`PGK-001-GAP-001`) or a topic id (`PGK-001-GAP-GRANTH`, `-SUFI`, `-WATER`, `-DIALECT`, `-MOVEMENTS`). Adapter: `question-studio/engines/knowledge-v1-pgk001-syllabus-gap-adapter-v1.ts`.

Package: 23 multiple-choice concepts x 3 locales (en, hi, pa) = 69 rows. Source: `localization-v1/pgk-syllabus-gap-extension-v1.ts`. Test: `pgk-001-syllabus-gap-extension-v1.test.ts`.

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
