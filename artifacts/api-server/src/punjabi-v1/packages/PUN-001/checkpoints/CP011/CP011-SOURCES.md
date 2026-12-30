# CP011 Retrofit Source and Donor Boundary

## Inputs
- Historical CP011 donor corpus from Punjabi V1
- Historical semantic V2 PR #1639
- Previously approved CP011 head `90bc6464176ff08c84466a0fa13c383a59eec1f0`

## Audit
Raw donor:
- 252 rows
- 177 unique idiom strings

After spelling/inflection duplicate collapse:
- 170 distinct idiom concepts

The 64 previously approved idioms are used as canonical wording/context references where available; they are not treated as a cap.

## Editorial rules
- named/localized donor contexts generalized
- exact duplicate meanings refined where reverse testing would otherwise be ambiguous
- near-equivalent idioms retained as distinct authorities
- near-equivalent meanings excluded from false-option pairing by semantic similarity gate
- no English learner leakage
- no fixed numerical target

## PSSSB previous-year papers
IDM-R171 to IDM-R204 come from PSSSB Punjabi Qualifying papers and the 2023–2026 recruitment papers (`donorIds: ["PSSSB-PYQ"]`). The idioms and most meanings follow the papers. The context sentences and literal traps were written for this package. Meanings for ਘੋਗਲ ਕੰਨਾ ਬਣਨਾ, ਸੁੱਕੇ ਬਾਗ਼ ਹਰੇ ਹੋਣਾ and ਲੱਤਾਂ ਵਿੱਚ ਸਿੱਕਾ ਭਰ ਜਾਣਾ were not readable in the papers. See the follow-up below.

## CP011 context and ambiguity audit, 30 December 2026

Base 606f04ee111272218f2f7e5b0a78bbff49ba0f8b, PUN-001, review only. The 204 idioms are unchanged. F03 now uses a complete situation for every ID (7 retained, 197 new). Keep the old blank examples in the source records for provenance. F01, F02, F04 and F05 include a usage example. F06 explains both sides of a mismatch. The eight shared F09 questions are unchanged.

### Follow-up on the three unclear paper readings

These are secondary checks of meaning, not independent confirmation of the original paper or its answer key. The indexed entries below are located by their Gurmukhi headwords.

| ID | Reference | Decision |
|---|---|---|
| IDM-R181 | [Punjabi.com, ਘੋਗਲ ਕੰਨਾ ਬਣਨਾ](https://punjabi.com/muhawara/read/ghogal-kanna-banna) | The usage example supports ignoring a speaker. The new situation makes deliberate inattention explicit to distinguish R003, impaired hearing. |
| IDM-R190 | [Lok Sianpan, PDF p. 187](https://apnaorg.com/books/gurmukhi/lok-sianpan/lok-sianpan.pdf#page=187) and [Punjabi.com](https://www.punjabi.com/muhawara/read/sukke-bag-hare-hona) | A favourable turn after hardship. Returning prosperity is one application. The example shows both financial recovery and renewed joy. |
| IDM-R194 | [Lok Sianpan, part two](https://pa.wikisource.org/wiki/%E0%A8%B2%E0%A9%8B%E0%A8%95_%E0%A8%B8%E0%A8%BF%E0%A8%86%E0%A8%A3%E0%A8%AA%E0%A8%BE%E0%A8%82/%E0%A8%AD%E0%A8%BE%E0%A8%97_%E0%A8%A6%E0%A9%82%E0%A8%9C%E0%A8%BE) and [Punjabi.com, page 299](https://punjabi.com/muhawara?page=299) | Fatigue after walking, particularly heaviness in the legs. The example now gives both clues. |

### Generated comparison

F03, Medium, seed 194. The answer remains ਲੱਤਾਂ ਵਿੱਚ ਸਿੱਕਾ ਭਰ ਜਾਣਾ.

- Before, 053155e234bb80c8 — ਵੀਹ ਕੋਹ ਪੈਦਲ ਤੁਰਨ ਮਗਰੋਂ ਯਾਤਰੀਆਂ ਦੀਆਂ ____ ਸੁਭਾਵਿਕ ਸੀ।
- After, c7706c80e2e59d92 — ਸਾਰਾ ਦਿਨ ਪਹਾੜੀ ਰਾਹ ਉੱਤੇ ਤੁਰਨ ਮਗਰੋਂ ਉਸ ਨੂੰ ਪੈਰ ਚੁੱਕਣੇ ਵੀ ਔਖੇ ਲੱਗਣ ਲੱਗੇ। ਦੋ ਕਦਮ ਤੁਰ ਕੇ ਫਿਰ ਬੈਠ ਜਾਂਦਾ ਸੀ।

### Capacity and verification

Removing 124 ordered comparisons with overlapping meanings reduces core capacity by 744, from 244,836 to 244,092. F06 and F07 now have 40,512 each. F08 has 162,048, with 40,512 per verdict. Repeated meanings across the two claims fell from 639 to zero. Including F09 there are 244,100 ranks. Ranks include combinations of authored entries.

Compared with the original generator, 240,755 IDs retain their correct index, 4,081 retire and 3,337 enter. No history migration. Revised prompts can reappear.

Local Node 24 with a temporary import resolver passed CP011.test.ts across all core ranks. The Punjabi Studio adapter passed a 204-scenario cycle, exhaustion, reset, replay and a nine-family mixed draw. The wider local adapter run substituted the Punjabi adapter for the composite routing import. Composite routing and full repository typecheck remain unverified. The remaining 201 idioms have not undergone a new independent source audit. Human review pending.
