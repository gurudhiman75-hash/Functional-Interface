# PUN-001 CP015 — ਗਿਣਤੀ, ਦਿਨ ਅਤੇ ਮਹੀਨੇ

Status: **REVIEW_ONLY / AWAITING_HUMAN_REVIEW**

Added from the PSSSB Punjabi Qualifying paper analysis. 12 families, 1,826 questions before option variation.

## Families
- F01 number → word — Easy
- F02 word → number — Easy
- F03 correct spelling of days, months and numbers — Easy
- F04 fraction → ਸਵਾ / ਸਾਢੇ / ਪੌਣੇ / ਡੇਢ / ਢਾਈ — Medium
- F05 the reverse — Medium
- F06 desi month ↔ English span — Medium
- F07 month before, after, or by position — Medium
- F08 months ↔ season — Medium
- F09 correct number–word pair among ਉੱਨੀ … ਉਣਾਨਵੇਂ — Medium
- F10 order of four desi months — Hard
- F11 what makes the number up to a hundred — Hard
- F12 sums in Gurmukhi digits — Hard

## Spelling choices to confirm
PSSSB papers disagree on 59 (ਉਨਾਹਠ, ਉਨਾਹਟ). This package prints ਉਣਾਹਠ, never offers another form of 59 as a wrong option, and has no spelling question on it. The same rule covers ਪੱਚੀ/ਪੰਝੀ, ਬਤਾਲੀ/ਬਿਆਲੀ, ਸ਼ਨਿੱਚਰਵਾਰ/ਸ਼ਨੀਵਾਰ, ਸਾਉਣ/ਸਾਵਣ, ਵੈਸਾਖ/ਵਿਸਾਖ, ਭਾਦੋਂ/ਭਾਦਰੋਂ, ਹਾੜ/ਹਾੜ੍ਹ and ਅਪਰੈਲ/ਅਪ੍ਰੈਲ. `CP015.test.ts` checks it.

## Lifecycle
Questions reach the Question Bank only through manual approval, as with CP001–CP014.
