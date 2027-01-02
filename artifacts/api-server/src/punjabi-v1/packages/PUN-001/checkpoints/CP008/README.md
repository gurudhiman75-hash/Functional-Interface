# PUN-001 CP008 Retrofit — ਅਗੇਤਰ, ਪਿਛੇਤਰ ਅਤੇ ਸ਼ਬਦ-ਰਚਨਾ

Status: **REVIEW_ONLY / HUMAN_APPROVED**

## Final audited surface
- **69 affix concepts**
- **371 high-confidence word↔affix membership authorities**
- **63 explicit root-derivation authorities**
- **503 total atomic authorities**
- **8 operation families**
- **38,927 governed semantic combinations**

## Audit model
The historical donor mixed three different evidence levels:
1. an affix exists and has a governed meaning;
2. a word genuinely uses that affix;
3. the exact recoverable root is known.

This retrofit keeps those levels separate.

### Membership layer
A donor word is retained only when:
- the affix is materially present in the word;
- the word is not in the donor's known false-root/trap surface;
- the mapping is not ambiguous with another governed affix;
- the formation is exam-grade and non-synthetic.

All 48 previously reviewed derivations remain represented in the membership bank.

### Root layer
Root-recovery families use only explicit audited root records.

Four donor root rows are excluded from root testing:
- `ਗ਼ੈਰਕਾਨੂੰਨੀ` — more than one morphological operation is involved;
- `ਲਿਖਾਵਟ` — stem/suffix change is not represented by simple root + affix;
- `ਸਮਾਜਿਕ` — donor affix label does not match the audited affix surface cleanly enough for simple decomposition;
- `ਲੋੜਵੰਦ` — donor root affix is absent from the audited donor affix inventory.

These words may remain valid lexical formations elsewhere, but they are not simplified into misleading root equations.

## Families
- F01 prefix identification — Easy
- F02 suffix identification — Easy
- F03 explicit root recovery — Medium
- F04 affix function/meaning — Medium
- F05 valid affix-word recognition — Easy
- F06 explicit formation analysis — Medium
- F07 dual prefix + suffix diagnosis — Hard
- F08 two-statement root/affix verification — Hard

## Exam-pattern options (January 2027)
PSSSB and Punjab Police papers set affix questions by cutting the same word at the
wrong place (‘ਕੁਕਰਮ’: ਕੁਕਰ / ਕੁ / ਕੁਕ / ਕ) and by using look-alike words
(‘ਹਮ’: ਹਮੇਸ਼ਾ). The engine now does the same.

- F01, F02, F03, F06, F07, F08, F13: wrong options and false claims are wrong cuts of
  the printed word (`word-cuts.ts`). Hyphenated words keep rival affixes.
- F04: wrong meanings are built on the same root (`meaning-traps.ts`).
- F05: wrong options start or end like the affix but lack it (`lookalikes.ts`).
- F18 word without the affix, F19 one affix for three roots, F20 correct word pair,
  F21 prefix / suffix / both / neither (`exam-sets.ts`).

Cuts that some grammar books accept as suffixes (ਵਟ for ਆਵਟ, ਊ for ਆਲੂ) and words with a
disputed derivation (ਪੜਨਾਂਵ, ਸਰਕਾਰ) are never used as wrong answers.

Pattern references: PSSSB Jail Warder paper (pb.jobsoftoday.in, January 2026) and PSSSB
Clerk Punjabi qualifying paper, 6 August 2023 (dailyjobalert.in).

## Approval
Owner approval basis: PR #2009 chapter integration on 2026-09-20. Runtime remains REVIEW_ONLY.

## Lifecycle
This material retrofit was subsequently included in owner-approved chapter integration PR #2009 on 2026-09-20.

No Question Bank, Question Studio, test/mock or public delivery promotion is authorized.
