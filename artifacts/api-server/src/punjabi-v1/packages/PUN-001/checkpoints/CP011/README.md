# PUN-001 CP011 Retrofit — ਮੁਹਾਵਰੇ

Status: **REVIEW_ONLY / AWAITING_HUMAN_REVIEW**

## Why this retrofit exists
The earlier forward-port intentionally retained 64 idiom authorities. The historical donor contained 252 rows / 177 unique idiom strings. This retrofit removes the cap and audits the full donor corpus.

## Final audited surface
- **204 distinct idiom concepts**
- **40,438 semantically safe ordered pairs**
- **243,648 governed semantic combinations**
- all 64 previously approved idioms retained

Seven spelling/inflection duplicates were collapsed, including nukta, ਆਸਮਾਨ/ਅਸਮਾਨ, ਦਿਖਾਉਣਾ/ਵਿਖਾਉਣਾ, ਚੱਟਣੀ/ਚੱਟਣਾ and ਪੀਹਣਾ/ਪੀਸਣਾ variants.

Distinct idioms with similar meanings remain separate. Six exact-meaning collisions were rewritten more precisely so reverse meaning→idiom questions have one defensible answer.

Named historical/national donor contexts were generalized while preserving the idiom.

## PSSSB previous-year additions (2026-12-28)
34 idioms that appeared in PSSSB papers were added, taking the pool from 170 to 204. Each lists `nearIds`: other entries close enough in meaning to be a second right answer. The engine never offers those as wrong options. These additions have not been reviewed by a person, so the earlier approval does not cover them.

## Families
- F01 idiom → meaning — Easy
- F02 meaning → idiom — Easy
- F03 authored context → idiom — Medium
- F04 figurative precision — Medium
- F05 correct idiom–meaning pair — Medium
- F06 incorrect idiom–meaning pair — Medium
- F07 ordered two-meaning → idiom mapping — Hard
- F08 two-statement idiom verification — Hard

Wrong-option pairing is similarity-aware. Near-equivalent meanings are never used as false alternatives.

## Approval
Approval of the earlier corpus: PR #2009 chapter integration on 2026-09-20. Runtime remains REVIEW_ONLY.

## Lifecycle
This retrofit was subsequently included in owner-approved chapter integration PR #2009 on 2026-09-20.

The [source review](CP011-SOURCES.md) records eight retained or revised readings and ten replacements. The 204 active entries remain in review. Studio adds eight F09 exercises to the core count for a total of 243,656. Historical approval does not cover this revision.
