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

Base 606f04ee111272218f2f7e5b0a78bbff49ba0f8b, PUN-001, review only. Each of the 204 active entries has a complete original F03 situation. F01, F02, F04 and F05 include a usage example. F06 explains both sides of a mismatch. The eight shared F09 questions are unchanged.

### Follow-up on the three unclear paper readings

These are secondary checks of meaning, not independent confirmation of the original paper or its answer key. The indexed entries below are located by their Gurmukhi headwords.

| ID | Reference | Decision |
|---|---|---|
| IDM-R181 | [Punjabi.com, ਘੋਗਲ ਕੰਨਾ ਬਣਨਾ](https://punjabi.com/muhawara/read/ghogal-kanna-banna) | The usage example supports ignoring a speaker. The new situation makes deliberate inattention explicit to distinguish R003, impaired hearing. |
| IDM-R190 | [Lok Sianpan, PDF p. 187](https://apnaorg.com/books/gurmukhi/lok-sianpan/lok-sianpan.pdf#page=187) and [Punjabi.com](https://www.punjabi.com/muhawara/read/sukke-bag-hare-hona) | A favourable turn after hardship. Returning prosperity is one application. The example shows both financial recovery and renewed joy. |
| IDM-R194 | [Lok Sianpan, part two](https://pa.wikisource.org/wiki/%E0%A8%B2%E0%A9%8B%E0%A8%95_%E0%A8%B8%E0%A8%BF%E0%A8%86%E0%A8%A3%E0%A8%AA%E0%A8%BE%E0%A8%82/%E0%A8%AD%E0%A8%BE%E0%A8%97_%E0%A8%A6%E0%A9%82%E0%A8%9C%E0%A8%BE) and [Punjabi.com, page 299](https://punjabi.com/muhawara?page=299) | Fatigue after walking, particularly heaviness in the legs. The example now gives both clues. |

### Meaning audit and regression results

The second pass resolved the 18 flagged records. Eight retain their IDs, including narrowed senses and one plural variant. Ten older readings are held outside generation. Their replacements have fresh IDs R205–R214 and occupy the same slots for deterministic selection. Historical wording used for rank ordering never supplies a learner answer. All entries remain subject to human review.

- R088 now illustrates getting by with scant resources. Exclude R019 in both directions because a family just making ends meet could fit either prompt.
- R105 now illustrates accomplishing a seemingly impossible task. The old example only showed someone boasting. Keep the conservative R042 exclusion for the older reading.
- F03 seed 194 retains ਲੱਤਾਂ ਵਿੱਚ ਸਿੱਕਾ ਭਰ ਜਾਣਾ. The new example describes legs growing heavy after a long walk.
- Node 24, full checkout, real language router. CP011.test.ts covered 243,648 core ranks. F06 and F07 have 40,438 each. F08 has 161,752, split equally across four verdicts. The eight shared F09 exercises bring the total to 243,656.
- Compared with the 244,836 original core ranks at 606f04ee, 182,524 IDs retained their correct index, 62,312 retired and 61,124 are new. No history migration. Revised prompts may reappear.
- Studio integration uses the actual composite and package adapters. The separate exhaustion test enumerates every history key, asks for the sole remaining item in each family, then expects HTTP 409 at full exclusion. Review flags stay closed.
- The CP011 TypeScript project passed in isolation. The language integration graph still has pre-existing diagnostics outside the changed files. The API-wide check reports the same 23 parser errors as 606f04ee in four unrelated tests or localization files.

### Disposition of the 18 flagged readings

The active table below gives the replacement evidence. A held reading was not substantiated in the required sense. This is not a finding that the phrase is invalid in all dialects. The full original rows and contexts remain available in [the pre-audit snapshot](https://github.com/gurudhiman75-hash/Functional-Interface/tree/0bd25b9f4a01b37d343fe2fdcaa0ad6324057ab1/artifacts/api-server/src/punjabi-v1/packages/PUN-001/checkpoints/CP011). Donor labels CP011-SOURCES-205 through CP011-SOURCES-214 refer to the corresponding active row in this file.

| Former ID | Donor | Earlier wording | Decision | Active ID |
|---|---|---|---|---|
| R038 | IDM-243 | ਸਿਰ ਧੁਣਨਾ | Revise | R038 |
| R048 | IDM-119 | ਹੱਥ ਪੈਰ ਫੁੱਲਣਾ | Hold original and replace | R205 |
| R052 | IDM-244 | ਹੱਥ ਵੇਖਣਾ | Retain | R052 |
| R064 | IDM-053 | ਖ਼ੂਨ ਸੜਨਾ | Hold original and replace | R206 |
| R083 | IDM-036 | ਜ਼ਮੀਨ ਅਸਮਾਨ ਇੱਕ ਕਰਨਾ | Retain | R083 |
| R096 | IDM-060 | ਡਕਾਰ ਨਾ ਲੈਣਾ | Retain | R096 |
| R097 | IDM-134 | ਡੱਡੂਆਂ ਨੂੰ ਤੋਲਣਾ | Hold original and replace | R207 |
| R101 | IDM-227 | ਢੋਲ ਦਾ ਪੋਲ ਖੋਲ੍ਹਣਾ | Hold original and replace | R208 |
| R117 | IDM-142 | ਧੱਜੀਆਂ ਉਡਾਉਣਾ | Revise | R117 |
| R118 | IDM-175 | ਧੰਨ-ਧੰਨ ਹੋ ਜਾਣਾ | Hold original and replace | R209 |
| R128 | IDM-143 | ਨਾਕੋ-ਚਣੇ ਚਬਾਉਣਾ | Hold original and replace | R210 |
| R129 | IDM-144 | ਪੱਗ ਨੂੰ ਦਾਗ਼ ਲੱਗਣਾ | Retain | R129 |
| R141 | IDM-234 | ਫੂਕ ਛਕਣੀ | Retain | R141 |
| R148 | IDM-149,IDM-204 | ਬੇੜੀ ਵਿੱਚ ਵੱਟੇ ਪਾਉਣਾ | Revise | R148 |
| R149 | IDM-094 | ਭੰਗ ਦੇ ਭਾਣੇ ਰੁਲਣਾ | Hold original and replace | R211 |
| R157 | IDM-238 | ਯਾਰੜੀ ਗੰਢਣਾ | Hold original and replace | R212 |
| R167 | IDM-241 | ਵਹਿੜਕਾ ਹੋਣਾ | Hold original and replace | R213 |
| R169 | IDM-156 | ਵਲੇਵੇਂ ਮਾਰਨਾ | Hold original and replace | R214 |

### Reference index

Search by the headword or the indicated variant. **L** refers to [ਲੋਕ ਸਿਆਣਪਾਂ, ਭਾਗ ਦੂਜਾ](https://pa.wikisource.org/wiki/%E0%A8%B2%E0%A9%8B%E0%A8%95_%E0%A8%B8%E0%A8%BF%E0%A8%86%E0%A8%A3%E0%A8%AA%E0%A8%BE%E0%A8%82/%E0%A8%AD%E0%A8%BE%E0%A8%97_%E0%A8%A6%E0%A9%82%E0%A8%9C%E0%A8%BE), **V** to [Veer Punjab](https://veerpunjab.com/viakaran/muhavre/), **M** to [MockSutra](https://www.mocksutra.com/notes/punjabi-idioms-proverbs/muhavare-idioms), **G** to [Punjabi Grammar](https://www.punjabigrammar.com/2023/02/200-best-punjabi-idioms-appears-in-pervious-years-punjabi-examination-of-class-10-and-12.html). A reference can support one contextual sense without exhausting the possible readings.

| ID | Headword | Evidence | Scope or follow-up |
|---|---|---|---|
| IDM-R001 | ਉਸਤਾਦੀ ਕਰਨੀ | L |  |
| IDM-R002 | ਉਂਗਲਾਂ 'ਤੇ ਨਚਾਉਣਾ | L | Singular finger variant. |
| IDM-R003 | ਉੱਚਾ ਸੁਣਨਾ | [srigranth.org](https://www.srigranth.org/servlet/gurbani.dictionary?Param=%E0%A8%AC%E0%A9%8B%E0%A8%B2%E0%A8%BE) | Dictionary usage under ਬੋਲਾ. |
| IDM-R004 | ਉੱਠਦੇ ਬਹਿੰਦੇ | [punjabipedia.org](https://punjabipedia.org/topic.aspx?txt=%E0%A8%89%E0%A8%A0%E0%A8%A3%E0%A8%BE) | ਉਠਣਾ, first adverbial sense. |
| IDM-R005 | ਉੱਲੂ ਸਿੱਧਾ ਕਰਨਾ | L |  |
| IDM-R006 | ਉੱਲੂ ਬੋਲਣਾ | L |  |
| IDM-R007 | ਅਸਮਾਨ ਟੁੱਟ ਪੈਣਾ | [ns1.punjabipedia.org](https://ns1.punjabipedia.org/topic.aspx?txt=%E0%A8%85%E0%A8%B8%E0%A8%AE%E0%A8%BE%E0%A8%A8) | ਅਸਮਾਨ, second sense. |
| IDM-R008 | ਅਸਮਾਨ ਨਾਲ ਗੱਲਾਂ ਕਰਨਾ | L |  |
| IDM-R009 | ਅਸਮਾਨ ਨੂੰ ਟਾਕੀਆਂ ਲਾਉਣਾ | L |  |
| IDM-R010 | ਅੱਖਾਂ ਖੁੱਲ੍ਹਣਾ | L |  |
| IDM-R011 | ਅੱਖਾਂ ਫੇਰ ਲੈਣਾ | L |  |
| IDM-R012 | ਅੱਖਾਂ ਵਿੱਚ ਘੱਟਾ ਪਾਉਣਾ | L |  |
| IDM-R013 | ਅੱਖਾਂ ਵਿੱਚ ਰੜਕਣਾ | L |  |
| IDM-R014 | ਅੱਖਾਂ ਵਿਛਾਉਣਾ | M |  |
| IDM-R015 | ਅੱਗ ਦੇ ਭਾਅ ਹੋਣਾ | [testbook.com](https://testbook.com/question-answer/%E0%A8%85%E0%A9%B1%E0%A8%97-%E0%A8%A6%E0%A9%87-%E0%A8%AD%E0%A8%BE%E0%A8%85-%E0%A8%B9%E0%A9%8B%E0%A8%A3%E0%A8%BE-%E0%A8%A4--68ad9443a360f28b2b49f167) |  |
| IDM-R016 | ਅੱਗ ਬਗੂਲਾ ਹੋਣਾ | [cbseacademic.nic.in](https://cbseacademic.nic.in/web_material/doc/languages/Sahitiak_Rang-A-%28color%29-final.pdf#page=4) | CBSE glossary has ਬਗੁਲਾ. |
| IDM-R017 | ਅੰਗੂਠਾ ਦਿਖਾਉਣਾ | M |  |
| IDM-R018 | ਅੱਗੇ ਲਾ ਲੈਣਾ | V | Use the defeat sense here. L also records compelling obedience. |
| IDM-R019 | ਆਈ ਚਲਾਈ ਕਰਨਾ | V | Income spent as it comes. Exclude R088. |
| IDM-R020 | ਆਸਮਾਨ ਸਿਰ 'ਤੇ ਚੁੱਕਣਾ | L |  |
| IDM-R021 | ਆਸਾਂ 'ਤੇ ਪਾਣੀ ਫਿਰਨਾ | L |  |
| IDM-R022 | ਆਸਾਂ 'ਤੇ ਪਾਣੀ ਫੇਰਨਾ | [mail.punjabipedia.org](https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%86%E0%A8%B8%E0%A8%BE) | Causative form, distinct from R021. |
| IDM-R023 | ਆਪਣੀ ਖਿਚੜੀ ਵੱਖਰੀ ਪਕਾਉਣਾ | L | Longer form with ਢਾਈ ਪਾ. |
| IDM-R024 | ਆਪਣੀ ਪੀੜ੍ਹੀ ਹੇਠ ਸੋਟਾ ਫੇਰਨਾ | L |  |
| IDM-R025 | ਆਪਣੇ ਪੈਰੀਂ ਆਪ ਕੁਹਾੜਾ ਮਾਰਨਾ | L |  |
| IDM-R026 | ਇੱਕ ਅੱਖ ਨਾਲ ਵੇਖਣਾ | L |  |
| IDM-R027 | ਇੱਕੋ ਰੱਸੇ ਫਾਹੇ ਦੇਣਾ | V | V explicitly includes lack of discrimination. |
| IDM-R028 | ਇੱਜ਼ਤ ਨੂੰ ਵੱਟਾ ਲਾਉਣਾ | L |  |
| IDM-R029 | ਇੱਟ ਕੁੱਤੇ ਦਾ ਵੈਰ | L |  |
| IDM-R030 | ਇੱਟ ਖੜੱਕਾ ਲਾਈ ਰੱਖਣਾ | L |  |
| IDM-R031 | ਇੱਟ ਦਾ ਜਵਾਬ ਪੱਥਰ ਨਾਲ ਦੇਣਾ | M |  |
| IDM-R032 | ਇੱਟ ਨਾਲ ਇੱਟ ਖੜਕਾਉਣਾ | L |  |
| IDM-R033 | ਈਦ ਦਾ ਚੰਦ ਹੋਣਾ | L |  |
| IDM-R034 | ਈਨ ਮੰਨਣੀ | L |  |
| IDM-R035 | ਸੱਪ ਦੇ ਮੂੰਹ ਕੋਹੜ ਕਿਰਲੀ | [punjabilibrary.com](https://punjabilibrary.com/wp-content/uploads/2016/11/Dhukhde-Masle-Bhakdha-Punjab-_PunjabiLibrary.pdf#page=171) | Literary example of competing choices. |
| IDM-R036 | ਸਿਰ ਅੱਖਾਂ 'ਤੇ ਬਿਠਾਉਣਾ | L | Shorter form without ਸਿਰ. |
| IDM-R037 | ਸਿਰ ਧੜ ਦੀ ਬਾਜ਼ੀ ਲਾਉਣਾ | L |  |
| IDM-R038 | ਸਿਰ ਧੁਣਨਾ | [Punjab Language Department, ਸੁਦਰਸ਼ਨ ਦੀਆਂ ਪ੍ਰਤੀਨਿਧ ਕਹਾਣੀਆਂ, PDF p. 156](https://bhashavibhagpunjab.org/ekosh/newbooks/%E0%A8%B8%E0%A9%81%E0%A8%A6%E0%A8%B0%E0%A8%B8%E0%A8%BC%E0%A8%A8%20%E0%A8%A6%E0%A9%80%E0%A8%86%E0%A8%82%20%E0%A8%AA%E0%A9%8D%E0%A8%B0%E0%A8%A4%E0%A9%80%E0%A8%A8%E0%A8%BF%E0%A8%A7%20%E0%A8%95%E0%A8%B9%E0%A8%BE%E0%A8%A3%E0%A9%80%E0%A8%86%E0%A8%82.pdf#page=156) | ਡੂੰਘਾ ਅਫ਼ਸੋਸ ਪ੍ਰਗਟ ਕਰਨਾ — Literary usage. Jagat Singh reacts to distressing news. Restrict to expressing dismay, without requiring personal fault or repentance. |
| IDM-R039 | ਸਿਰ ਫੇਰਨਾ | V | Refusal sense. |
| IDM-R040 | ਸਿਰ ਮੱਥੇ ਮੰਨਣਾ | L |  |
| IDM-R041 | ਸਿਰੋਂ ਪਾਣੀ ਲੰਘਣਾ | L |  |
| IDM-R042 | ਸ਼ੇਖ਼ੀਆਂ ਮਾਰਨਾ | M | Synonym in entry for ਫੜਾਂ ਮਾਰਨੀਆਂ. |
| IDM-R043 | ਸ਼ੇਰ ਦੀ ਮੁੱਛ ਫੜਨਾ | L | Courage in a risky undertaking. |
| IDM-R044 | ਸੋਨੇ 'ਤੇ ਸੁਹਾਗੇ ਦਾ ਕੰਮ ਕਰਨਾ | L |  |
| IDM-R045 | ਹੱਕ ਮਾਰਨਾ | [mail.punjabipedia.org](https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%AA%E0%A8%B0%E0%A8%BE%E0%A8%87%E0%A8%86+%E0%A8%B9%E0%A9%B1%E0%A8%95) | Usage includes taking another person’s property. |
| IDM-R046 | ਹੱਥ ਜੋੜਨਾ | L |  |
| IDM-R047 | ਹੱਥ ਧੋ ਕੇ ਪਿੱਛੇ ਪੈਣਾ | L | ਮਗਰ variant. |
| IDM-R205 | ਹੱਥਾਂ-ਪੈਰਾਂ ਦੀ ਪੈ ਜਾਣੀ | V · ਹੱਥਾਂ ਪੈਰਾਂ ਦੀ ਪੈ ਜਾਣੀ | ਅਚਾਨਕ ਘਬਰਾ ਜਾਣਾ — Gloss. The donor could also suggest physical exhaustion. Use the attested panic expression with an editorial hyphen. |
| IDM-R049 | ਹੱਥ ਪੈਰ ਮਾਰਨਾ | L |  |
| IDM-R050 | ਹੱਥ ਮਲਣਾ | L |  |
| IDM-R051 | ਹੱਥ ਵਟਾਉਣਾ | L |  |
| IDM-R052 | ਹੱਥ ਵੇਖਣਾ | [ਹੌਸਲੇ ਬੁਲੰਦ ਰੱਖੋ, PDF p. 6](https://apnaorg.com/books/gurmukhi/hosle-buland-rakho/hosle-buland-rakho.pdf#page=6) | ਕਿਸਮਤ ਜਾਂ ਭਵਿੱਖ ਦਾ ਅੰਦਾਜ਼ਾ ਲਾਉਣਾ — Contextual practice. The passage connects palm lines with prediction. The example attributes the claim to the reader. No endorsement of divination. |
| IDM-R053 | ਹੱਥਾਂ ਦੇ ਤੋਤੇ ਉੱਡਣਾ | L |  |
| IDM-R054 | ਹਵਾ ਨਾਲ ਗੱਲਾਂ ਕਰਨਾ | L |  |
| IDM-R055 | ਕੱਛਾਂ ਵਜਾਉਣਾ | [House of Aspirants](https://houseofaspirants.in/material-punjabi-grammar-muhavre-idioms-notes) | Grouped under joy. |
| IDM-R056 | ਕੰਨ ਖੜ੍ਹੇ ਹੋਣਾ | L |  |
| IDM-R057 | ਕੰਨ ਭਰਨਾ | L |  |
| IDM-R058 | ਕੰਨਾਂ ਨੂੰ ਹੱਥ ਲਾਉਣਾ | V |  |
| IDM-R059 | ਕਲੇਜਾ ਵਿੰਨ੍ਹਿਆ ਜਾਣਾ | L |  |
| IDM-R060 | ਕਲੇਜੇ ਠੰਢ ਪੈਣਾ | [houseofaspirants.in](https://houseofaspirants.in/material-punjabi-grammar-muhavre-idioms-notes) | ਕਲੇਜਾ ਠੰਢਾ ਹੋਣਾ variant. L gives a narrower revenge context. |
| IDM-R061 | ਕੁੱਜੇ ਵਿੱਚ ਸਮੁੰਦਰ ਬੰਦ ਕਰਨਾ | L |  |
| IDM-R062 | ਖ਼ਿਆਲੀ ਪੁਲਾਓ ਪਕਾਉਣਾ | L |  |
| IDM-R063 | ਖ਼ੂਨ ਸਫ਼ੈਦ ਹੋਣਾ | L |  |
| IDM-R206 | ਆਂਦਰਾਂ ਸਾੜਨਾ | L · ਆਂਦਰਾਂ ਸਾੜਨਾ | ਕਿਸੇ ਗੱਲ ਦਾ ਲਗਾਤਾਰ ਫ਼ਿਕਰ ਕਰ ਕੇ ਦੁਖੀ ਹੋਣਾ — Gloss. The combined anger and worry reading lacked support. Use continuing worry and distress. |
| IDM-R065 | ਖ਼ੂਨ ਖੌਲਣਾ | L |  |
| IDM-R066 | ਖ਼ੂਨ ਦਾ ਘੁੱਟ ਪੀਣਾ | [punjabipedia.org](https://punjabipedia.org/topic.aspx?txt=%E0%A8%96%E0%A9%82%E0%A8%A8) | Plural variant, enduring in silence. |
| IDM-R067 | ਗਲ ਪਿਆ ਢੋਲ ਵਜਾਉਣਾ | L |  |
| IDM-R068 | ਗਲ ਪੈਣਾ | L |  |
| IDM-R069 | ਗੁੱਡੀ ਚੜ੍ਹਨੀ | L |  |
| IDM-R070 | ਗੋਡੇ ਟੇਕਣਾ | L |  |
| IDM-R071 | ਘਿਓ ਖਿਚੜੀ ਹੋਣਾ | L |  |
| IDM-R072 | ਘਿਓ ਦੇ ਦੀਵੇ ਬਾਲਣਾ | M |  |
| IDM-R073 | ਚਾਦਰ ਵੇਖ ਕੇ ਪੈਰ ਪਸਾਰਨਾ | V |  |
| IDM-R074 | ਚਾਂਦੀ ਹੋਣੀ | L |  |
| IDM-R075 | ਚਾਂਦੀ ਦੀ ਜੁੱਤੀ ਮਾਰਨਾ | L |  |
| IDM-R076 | ਚਿਹਰੇ 'ਤੇ ਹਵਾਈਆਂ ਉੱਡਣਾ | L | See ਮੂੰਹ ਤੇ ਹਵਾਈਆਂ ਉੱਡਣੀਆਂ for fear. L also records shame with ਚਿਹਰੇ. |
| IDM-R077 | ਚਿੜੀ ਦਾ ਦੁੱਧ | [veerpunjab.com](https://veerpunjab.com/viakaran/muhavre-vaknsh/) | Plural variant. |
| IDM-R078 | ਛੱਕੇ ਛੁੱਟਣਾ | L |  |
| IDM-R079 | ਛੱਕੇ ਛੁਡਾਉਣਾ | M | Defeat sense. L also records panic. |
| IDM-R080 | ਛੱਜ ਵਿੱਚ ਪਾ ਕੇ ਛੱਟਣਾ | L |  |
| IDM-R081 | ਜ਼ਖ਼ਮਾਂ 'ਤੇ ਲੂਣ ਛਿੜਕਣਾ | L |  |
| IDM-R082 | ਜ਼ਬਾਨ ਨੂੰ ਲਗਾਮ ਦੇਣਾ | L |  |
| IDM-R083 | ਜ਼ਮੀਨ ਅਸਮਾਨ ਇੱਕ ਕਰਨਾ | [Punjabi Library scan, PDF p. 44, search for the book](https://punjabilibrary.com/wp-content/uploads/2017/03/BhartiLok_Neec_KIve_Bane_Punjabi_Library.pdf#page=44) | ਹਰ ਸੰਭਵ ਯਤਨ ਕਰਨਾ — Literary usage. The writer tried every means to obtain a book. ਇੱਕ is the classroom spelling of ਇਕ. |
| IDM-R084 | ਜ਼ਮੀਨ-ਅਸਮਾਨ ਦਾ ਫ਼ਰਕ ਹੋਣਾ | [punjabigrammar.com](https://www.punjabigrammar.com/2023/02/200-best-punjabi-idioms-appears-in-pervious-years-punjabi-examination-of-class-10-and-12.html) |  |
| IDM-R085 | ਜਾਨ ਤਲੀ 'ਤੇ ਧਰਨਾ | L |  |
| IDM-R086 | ਜਾਨ ਦੀ ਬਾਜ਼ੀ ਲਾਉਣਾ | L | ਜਿੰਦੜੀ variant. |
| IDM-R087 | ਝੱਗ ਵਾਂਗ ਬੈਠ ਜਾਣਾ | [punjabi.com](https://punjabi.com/muhawara/read/jhagg-vang-baith-jana) |  |
| IDM-R088 | ਝੱਟ ਟਪਾਉਣਾ | [punjabi.com](https://punjabi.com/muhawara/read/jhatt-tpauna) | Replaced waiting with subsistence. Also see G item 108. |
| IDM-R089 | ਝੋਲੀ ਚੁੱਕਣਾ | L |  |
| IDM-R090 | ਟੱਸ ਤੋਂ ਮੱਸ ਨਾ ਹੋਣਾ | L |  |
| IDM-R091 | ਟੱਕਰਾਂ ਮਾਰਨਾ | L |  |
| IDM-R092 | ਟਕੇ ਵਰਗਾ ਜਵਾਬ ਦੇਣਾ | L |  |
| IDM-R093 | ਟੁੱਟ ਕੇ ਪੈਣਾ | [punjabi.com](https://www.punjabi.com/muhawara/read/tutt-ke-paina) | Also L for rushing at food. |
| IDM-R094 | ਠੱਠਾ ਮਾਰਨਾ | [pa.wikisource.org](https://pa.wikisource.org/wiki/%E0%A8%B2%E0%A8%B9%E0%A8%BF%E0%A9%B0%E0%A8%A6%E0%A9%80_%E0%A8%AA%E0%A9%B0%E0%A8%9C%E0%A8%BE%E0%A8%AC%E0%A9%80_%E0%A8%A6%E0%A8%BE_%E0%A8%B8%E0%A8%BC%E0%A8%AC%E0%A8%A6_%E0%A8%95%E0%A9%8B%E0%A8%B8%E0%A8%BC/%28%E0%A8%A0%29) | Dictionary under ਠੱਠਾ. |
| IDM-R095 | ਠੰਢੀਆਂ ਛਾਵਾਂ ਮਾਣਨਾ | L |  |
| IDM-R096 | ਡਕਾਰ ਨਾ ਲੈਣਾ | [Punjabi.com, ਡ page 3, ਡੱਡੀ ਮੱਛੀ ਸਭ ਹਜ਼ਮ ਕਰ ਜਾਣੀ](https://punjabi.com/muhawara?category=%E0%A8%A1&page=3) | ਦੂਸਰੇ ਦਾ ਹੱਕ ਖਾ ਕੇ ਚੁੱਪ ਰਹਿਣਾ — Contextual inference. The negative verb occurs after exploitation. The adjacent ਡਕਾਰ ਜਾਣਾ example describes appropriation and secrecy. Keep that context. |
| IDM-R207 | ਖਾਲਾ ਜੀ ਦਾ ਵਾੜਾ ਨਾ ਹੋਣਾ | [ਲਹਿੰਦੀ ਪੰਜਾਬੀ ਦਾ ਸ਼ਬਦ ਕੋਸ਼, ਖ, ਖਾਲਾ ਜੀ ਦਾ ਵਾੜਾ](https://pa.wikisource.org/wiki/%E0%A8%B2%E0%A8%B9%E0%A8%BF%E0%A9%B0%E0%A8%A6%E0%A9%80_%E0%A8%AA%E0%A9%B0%E0%A8%9C%E0%A8%BE%E0%A8%AC%E0%A9%80_%E0%A8%A6%E0%A8%BE_%E0%A8%B8%E0%A8%BC%E0%A8%AC%E0%A8%A6_%E0%A8%95%E0%A9%8B%E0%A8%B8%E0%A8%BC/%28%E0%A8%96%29) | ਕੰਮ ਕਰਨਾ ਸੌਖਾ ਨਾ ਹੋਣਾ — Dictionary example. The frog comparison remains unconfirmed. The example negates ease when raising a large family. Test difficulty, without implying impossibility. |
| IDM-R098 | ਡੰਡੇ ਵਜਾਉਣਾ | L |  |
| IDM-R099 | ਢਿੱਡ ਵਿੱਚ ਚੂਹੇ ਦੌੜਨਾ | L | ਨੱਚਣੇ variant. |
| IDM-R100 | ਢੇਰੀ ਢਾਹ ਕੇ ਬੈਠਣਾ | L |  |
| IDM-R208 | ਪੋਲ ਖੁੱਲ੍ਹ ਜਾਣਾ | L · ਪੋਲ ਖੁੱਲ੍ਹ ਜਾਣਾ | ਲੁਕੀ ਹੋਈ ਅਸਲੀਅਤ ਸਾਹਮਣੇ ਆ ਜਾਣੀ — Gloss. No reliance on the OCR reading of ਢੋਲ. The secret comes to light, so the prompt uses the intransitive form. |
| IDM-R102 | ਤੱਤੀ ਵਾਅ ਨਾ ਲੱਗਣ ਦੇਣਾ | L | Intransitive variant. |
| IDM-R103 | ਤਲੀਆਂ ਚੱਟਣਾ | [punjabigrammar.com](https://www.punjabigrammar.com/2021/10/80-best-punjabi-idioms-and-their-uses-for-class-8-9-10-12-students-and-kids.html) |  |
| IDM-R104 | ਤਾਰੇ ਗਿਣਨਾ | L |  |
| IDM-R105 | ਤਾਰੇ ਤੋੜਨਾ | [punjabiforias.com](https://punjabiforias.com/wp-content/uploads/2019/01/book-compiled-by-satinder-sir.pdf#page=84) | Achievement sense in L and M as well. Remove the requirement to boast. |
| IDM-R106 | ਤਿਲ ਧਰਨ ਨੂੰ ਥਾਂ ਨਾ ਹੋਣਾ | [punjabiforias.com](https://punjabiforias.com/wp-content/uploads/2019/01/book-compiled-by-satinder-sir.pdf#page=84) |  |
| IDM-R107 | ਤਿਲਾਂ ਵਿੱਚ ਤੇਲ ਨਾ ਹੋਣਾ | [punjabi.com](https://punjabi.com/muhawara?category=%E0%A8%A4&page=4) |  |
| IDM-R108 | ਥਰ-ਥਰ ਕੰਬਣਾ | L |  |
| IDM-R109 | ਥਾਲੀ ਦਾ ਬੈਂਗਣ ਹੋਣਾ | [gurmattv.com](https://www.gurmattv.com/artical-detail.php?id=2175) | Usage describes switching sides. |
| IDM-R110 | ਥੁੱਕ ਕੇ ਚੱਟਣਾ | L |  |
| IDM-R111 | ਦੰਗ ਰਹਿ ਜਾਣਾ | [punjabipedia.org](https://punjabipedia.org/topic.aspx?txt=%E0%A8%B9%E0%A9%88%E0%A8%B0%E0%A8%BE%E0%A8%A8) | Synonym under ਹੈਰਾਨ. |
| IDM-R112 | ਦੰਦ ਖੱਟੇ ਕਰਨਾ | L |  |
| IDM-R113 | ਦੰਦ ਪੀਹਣਾ | L |  |
| IDM-R114 | ਦਿਨ ਫਿਰਨਾ | V |  |
| IDM-R115 | ਦਿਲ ਖੱਟਾ ਹੋਣਾ | L |  |
| IDM-R116 | ਦੁੱਧ ਦਾ ਦੁੱਧ ਤੇ ਪਾਣੀ ਦਾ ਪਾਣੀ ਕਰਨਾ | L | Shorter form ਦੁੱਧ ਪਾਣੀ ਵੱਖ ਕਰਨਾ. |
| IDM-R117 | ਧੱਜੀਆਂ ਉਡਾਉਣਾ | V · ਧੱਜੀਆਂ ਉਡਾਉਣੀਆਂ | ਕਿਸੇ ਦੇ ਔਗੁਣ ਨਸ਼ਰ ਕਰ ਕੇ ਉਸ ਨੂੰ ਭੰਡਣਾ — Gloss. Publicly exposing faults and denouncing someone. Removed the unconfirmed logical-refutation sense. |
| IDM-R209 | ਬੱਲੇ-ਬੱਲੇ ਹੋਣੀ | [Punjabi.com, Punjabi Dictionary, ਬੱਲੇ ਬੱਲੇ ਹੋਣੀ](https://punjabi.com/dictionary/wordmeaning?script=roman&search=%E0%A8%AC%E0%A9%B1%E0%A8%B2%E0%A9%87+%E0%A8%AC%E0%A9%B1%E0%A8%B2%E0%A9%87+%E0%A8%B9%E0%A9%8B%E0%A8%A3%E0%A9%80) | ਹਰ ਪਾਸੇ ਬਹੁਤ ਵਡਿਆਈ ਅਤੇ ਸ਼ੋਭਾ ਹੋਣੀ — Indexed dictionary entry. Use the attested praise expression with an editorial hyphen. The earlier praise formula alone did not establish the full idiom. |
| IDM-R119 | ਧੜਕੂ ਲੱਗਣਾ | L | ਧੁੜਕੂ variant. |
| IDM-R120 | ਧੂੜ ਚੱਟਣੀ | M |  |
| IDM-R121 | ਧੋਬੀ ਦਾ ਕੁੱਤਾ ਹੋਣਾ | [jugti.com](https://jugti.com/pa/kosh/words/dhobi-da-kutta/) | Expanded proverb. |
| IDM-R122 | ਧੌਲਿਆਂ ਦੀ ਲਾਜ ਰੱਖਣਾ | M |  |
| IDM-R123 | ਨਹੁੰ-ਮਾਸ ਦਾ ਰਿਸ਼ਤਾ | L |  |
| IDM-R124 | ਨੱਕ ਚਾੜ੍ਹਨਾ | L |  |
| IDM-R125 | ਨੱਕ ਰੱਖਣਾ | L |  |
| IDM-R126 | ਨੱਕ ਵਿੱਚ ਦਮ ਕਰਨਾ | V |  |
| IDM-R127 | ਨਜ਼ਰ ਲੱਗਣਾ | [punjabwiki.com](https://punjabwiki.com/pa/culture/nazar/) | Folk belief only. |
| IDM-R210 | ਨੱਕ ਨਾਲ ਚਣੇ ਚਬਾਉਣੇ | [Punjabi for IAS compilation, PDF p. 92, ਨੱਕ ਨਾਲ ਚਣੇ ਚਬਾਉਣੇ](https://punjabiforias.com/wp-content/uploads/2019/01/book-compiled-by-satinder-sir.pdf#page=92) | ਕਿਸੇ ਨੂੰ ਬਹੁਤ ਤੰਗ ਕਰਨਾ — Secondary gloss. Prefer the attested ਨਾਲ construction over the uncertain ਨਾਕੋ- form. Also see [Punjabi.com, p. 219](https://punjabi.com/muhawara?page=219) for inflected usage. |
| IDM-R129 | ਪੱਗ ਨੂੰ ਦਾਗ਼ ਲੱਗਣਾ | L · ਦਾਗ ਲੱਗਣਾ | ਇੱਜ਼ਤ ਉੱਤੇ ਕਲੰਕ ਲੱਗਣਾ — Derived application. The intransitive headword denotes disgrace. [Gurparsad on ਪੱਗ](https://gurparsad.com/turban/) supplies the honour association and the causative counterpart. Do not treat the two forms as interchangeable. |
| IDM-R130 | ਪੱਗ ਨੂੰ ਦਾਗ਼ ਲਾਉਣਾ | [gurparsad.com](https://gurparsad.com/turban/) | Honour context, family is one application. |
| IDM-R131 | ਪੱਲਾ ਛੁਡਾਉਣਾ | L |  |
| IDM-R132 | ਪਾਣੀ ਪਾਣੀ ਹੋਣਾ | L |  |
| IDM-R133 | ਪਾਣੀ ਵਿੱਚ ਮਧਾਣੀ ਪਾਉਣਾ | M |  |
| IDM-R134 | ਪਿੱਠ ਠੋਕਣਾ | L |  |
| IDM-R135 | ਪਿੱਠ ਦਿਖਾਉਣਾ | M |  |
| IDM-R136 | ਪੈਰ ਜੰਮਣਾ | V |  |
| IDM-R137 | ਪੈਰਾਂ ਹੇਠੋਂ ਜ਼ਮੀਨ ਖਿਸਕਣਾ | L | ਧਰਤੀ variant. |
| IDM-R138 | ਫੁੱਟ ਪੈਣਾ | [mail.punjabipedia.org](https://mail.punjabipedia.org/topic.aspx?txt=%E0%A8%98%E0%A8%B0) | See ਘਰ ਪਾਟਣਾ. |
| IDM-R139 | ਫੁੱਟ-ਫੁੱਟ ਕੇ ਰੋਣਾ | [ebooks.lpude.in](https://ebooks.lpude.in/arts/ba/year_1/DPBI101_PUNJABI-I.pdf#page=153) |  |
| IDM-R140 | ਫੁੱਲੇ ਨਾ ਸਮਾਉਣਾ | L |  |
| IDM-R141 | ਫੂਕ ਛਕਣੀ | [Parvasi, Facebook compliments and boasting](https://parvasinewspaper.com/?p=19597) | ਝੂਠੀ ਪ੍ਰਸ਼ੰਸਾ ਸੁਣ ਕੇ ਅਭਿਮਾਨੀ ਹੋ ਜਾਣਾ — Published usage. The recipient boasts after insincere praise. Cross-check L under ਫੂਕ ਛਕਾਉਣਾ for the giver’s role. |
| IDM-R142 | ਬਗਲਾ ਭਗਤ ਹੋਣਾ | [testbook.com](https://testbook.com/objective-questions/te/mcq-on-punjabi-grammar--6054987ebf30d4e19a7ecdc9) |  |
| IDM-R143 | ਬਾਗ਼-ਬਾਗ਼ ਹੋਣਾ | L | With ਦਿਲ. |
| IDM-R144 | ਬਾਜ਼ ਨਾ ਆਉਣਾ | L | Used in gloss for ਰਹਿ ਨਾ ਸਕਣਾ. |
| IDM-R145 | ਬਾਜ਼ੀ ਮਾਰ ਜਾਣਾ | M | Resultative form of R146. |
| IDM-R146 | ਬਾਜ਼ੀ ਮਾਰਨਾ | M |  |
| IDM-R147 | ਬਿੱਲੀ ਦੇ ਭਾਗੀਂ ਛਿੱਕਾ ਟੁੱਟਣਾ | L |  |
| IDM-R148 | ਬੇੜੀਆਂ ਵਿੱਚ ਵੱਟੇ ਪਾਉਣਾ | [Punjabi.com p. 256, ਬੇੜੀਆਂ ਵਿੱਚ ਵੱਟੇ ਪਾਉਣਾ](https://punjabi.com/muhawara?page=256) | ਕਿਸੇ ਦਾ ਨੁਕਸਾਨ ਕਰਨਾ — Indexed gloss. Adopt the plural and remove the restriction to teammates. [G item 174](https://www.punjabigrammar.com/2023/02/200-best-punjabi-idioms-appears-in-pervious-years-punjabi-examination-of-class-10-and-12.html) illustrates harm to family. |
| IDM-R211 | ਭੰਗ ਦੇ ਭਾ ਜਾਣਾ | [Punjabi.com, ਭੰਗ ਦੇ ਭਾ ਜਾਣਾ](https://punjabi.com/muhawara/read/bhang-de-bha-jana) | ਅਜਾਈਂ ਚਲੇ ਜਾਣਾ ਜਾਂ ਵਿਅਰਥ ਖ਼ਰਚ ਹੋ ਜਾਣਾ — Gloss. Wasted expenditure, also V under ਭੰਗ ਦੇ ਭਾਣੇ ਜਾਣਾ. The original loss-of-esteem reading was unsupported. |
| IDM-R150 | ਭੰਬਲਭੂਸੇ ਪੈਣਾ | L | ਭੰਬਲ ਭੂਸੇ ਖਾਣੇ variant. |
| IDM-R151 | ਮੱਖਣ ਵਿੱਚੋਂ ਵਾਲ਼ ਵਾਂਗ ਕੱਢਣਾ | V | V explicitly supports removal. L gives a narrower hostile sense. |
| IDM-R152 | ਮੱਖੀਆਂ ਮਾਰਨਾ | L |  |
| IDM-R153 | ਮੱਥਾ ਠਣਕਣਾ | L |  |
| IDM-R154 | ਮਿੱਟੀ ਵਿੱਚ ਮਿਲਾਉਣਾ | M |  |
| IDM-R155 | ਮੂੰਹ ਦੀ ਖਾਣੀ | M |  |
| IDM-R156 | ਮੂੰਹ ਵਿੱਚ ਪਾਣੀ ਆਉਣਾ | L |  |
| IDM-R212 | ਯਾਰੀ ਗੰਢਣੀ | [ਕਟਹਿਰਾ, PDF p. 25, ਯਾਰੀ ਗੰਢੀ](https://www.punjabikahani.punjabi-kavita.com/Katehra.pdf#page=25) | ਕਿਸੇ ਨਾਲ ਗੂੜ੍ਹੀ ਦੋਸਤੀ ਜਾਂ ਮਿੱਤਰਤਾ ਕਾਇਮ ਕਰਨੀ — Literary usage. Normalize the attested inflection to the infinitive. The diminutive ਯਾਰੜੀ was not established. See L under ਸਾਂਝ ਗੰਢਣਾ. |
| IDM-R158 | ਰੰਗ ਉੱਡ ਜਾਣਾ | L |  |
| IDM-R159 | ਰੰਗ ਉੱਡਣਾ | L |  |
| IDM-R160 | ਰੰਗ ਵਿੱਚ ਭੰਗ ਪੈਣਾ | L |  |
| IDM-R161 | ਰਾਈ ਦਾ ਪਹਾੜ ਬਣਾਉਣਾ | L |  |
| IDM-R162 | ਲਹੂ ਸੁੱਕਣਾ | [psebsolutions.com](https://psebsolutions.com/category/class-6/page/29/) | Worry sense. L separately records fear. |
| IDM-R163 | ਲਹੂ ਦਾ ਘੁੱਟ ਭਰਨਾ | M |  |
| IDM-R164 | ਲਹੂ ਪਸੀਨਾ ਇੱਕ ਕਰਨਾ | L |  |
| IDM-R165 | ਲੱਕ ਬੰਨ੍ਹਣਾ | L |  |
| IDM-R166 | ਲਾਲ ਪੀਲਾ ਹੋਣਾ | L |  |
| IDM-R213 | ਆਪਣੀ ਆਈ ਕਰਨਾ | L · ਆਪਣੀ ਆਈ ਕਰਨਾ | ਆਪਣੀ ਮਰਜ਼ੀ ਅਨੁਸਾਰ ਹੀ ਕੰਮ ਕਰਨਾ — Gloss. The [regional example](https://www.punjabijagran.com/lifestyle/sahit-and-sabhyachar-matha-pya-theth-punjabi-words-trends-9323579.html) describes an idle youth. Use a documented idiom for insisting on one’s own way. |
| IDM-R168 | ਵਲ਼ ਛਲ ਕਰਨਾ | L |  |
| IDM-R214 | ਵਲ਼ਾ-ਵਲ਼ਾ ਕੇ ਗੱਲ ਕਰਨੀ | L · ਵਲ਼ਾ ਵਲ਼ਾ ਕੇ ਗੱਲ ਕਰਨੀ | ਅਸਲ ਗੱਲ ਲੁਕਾ ਕੇ ਹੋਰ ਗੱਲਾਂ ਕਰੀ ਜਾਣੀਆਂ — Gloss. Use the documented expression for concealing the point by talking about other things, with an editorial hyphen. |
| IDM-R170 | ਵਾਛਾਂ ਖਿੜਨਾ | L |  |
| IDM-R171 | ਛਿੰਝ ਪਾਉਣੀ | L |  |
| IDM-R172 | ਅੰਨ੍ਹੇ ਖੂਹ ਵਿੱਚ ਛਾਲ ਮਾਰਨਾ | L |  |
| IDM-R173 | ਪਾਣੀ ਭਰਨਾ | V | Subordination sense. |
| IDM-R174 | ਥੱਪਾ ਮਾਰ ਕੇ ਬੈਠਣਾ | M |  |
| IDM-R175 | ਜ਼ਖ਼ਮਾਂ 'ਤੇ ਮੱਲ੍ਹਮ ਲਾਉਣਾ | L |  |
| IDM-R176 | ਹੱਥ ਦਾ ਸੁੱਚਾ ਹੋਣਾ | L | Honesty sense, also skilled workmanship in L. |
| IDM-R177 | ਦਸਾਂ ਨਹੁੰਆਂ ਦੀ ਕਿਰਤ ਕਰਨੀ | L |  |
| IDM-R178 | ਸੱਤੀਂ ਕੱਪੜੀਂ ਅੱਗ ਲੱਗਣਾ | L |  |
| IDM-R179 | ਅੱਖਾਂ ਵਿੱਚ ਘਸੁੰਨ ਦੇ ਕੇ ਰੋਣਾ | [testbook.com](https://testbook.com/question-answer/%E0%A8%85%E0%A9%B1%E0%A8%96%E0%A8%BE%E0%A8%82-%E0%A8%B5%E0%A8%BF%E0%A8%9A-%E0%A8%98%E0%A8%B8%E0%A9%81%E0%A9%B0%E0%A8%A8-%E0%A8%A6--6896061a7a81912fa17787fd) |  |
| IDM-R180 | ਗੁੰਦੇ ਸਿਰ 'ਤੇ ਕੰਘੀ ਫੇਰਨਾ | [testbook.com](https://testbook.com/question-answer/ques--689606a535dacd9d02aab00c) |  |
| IDM-R181 | ਘੋਗਲ ਕੰਨਾ ਬਣਨਾ | L | See prior follow-up. |
| IDM-R182 | ਕੱਖੋਂ ਹੌਲਾ ਕਰਨਾ | [punjabipedia.org](https://punjabipedia.org/topic.aspx?txt=%E0%A8%95%E0%A9%B1%E0%A8%96) |  |
| IDM-R183 | ਹਿੱਕ ਉੱਤੇ ਮੂੰਗ ਦਲਨਾ | L | ਮੂੰਗੀ variant. |
| IDM-R184 | ਗਿੱਲਾ ਪੀਹਣ ਪਾਉਣਾ | L |  |
| IDM-R185 | ਅੱਕਾਂ ਨੂੰ ਵਾੜ ਕਰਨਾ | L | ਬਾੜ variant. |
| IDM-R186 | ਅਲੂਣੀ ਸਿੱਲ ਚੱਟਣਾ | L |  |
| IDM-R187 | ਸ਼ਨਿੱਚਰ ਆਉਣਾ | L |  |
| IDM-R188 | ਨੌਂ-ਬਰ-ਨੌਂ ਹੋਣਾ | L |  |
| IDM-R189 | ਚਾਦਰ ਤਾਣ ਕੇ ਸੌਣਾ | [jagatgururampalji.org](https://www.jagatgururampalji.org/bhakti-se-bhagwan-tak-punjabi.pdf#page=27) |  |
| IDM-R190 | ਸੁੱਕੇ ਬਾਗ਼ ਹਰੇ ਹੋਣਾ | L | See prior follow-up. |
| IDM-R191 | ਘੱਟਾ ਛਾਣਨਾ | L |  |
| IDM-R192 | ਗੋਂਗਲੂਆਂ ਤੋਂ ਮਿੱਟੀ ਝਾੜਨਾ | M | M supports token effort. L records delay under a related form. |
| IDM-R193 | ਬੰਨ੍ਹ ਕੇ ਖੀਰ ਖੁਆਉਣਾ | L |  |
| IDM-R194 | ਲੱਤਾਂ ਵਿੱਚ ਸਿੱਕਾ ਭਰ ਜਾਣਾ | L | See prior follow-up. |
| IDM-R195 | ਅੱਖਾਂ ਵਿੱਚ ਚਰਬੀ ਆਉਣਾ | M |  |
| IDM-R196 | ਸਿਰ ਉੱਤੇ ਪਹਾੜ ਡਿੱਗਣਾ | [testbook.com](https://testbook.com/question-answer/______--68a6bfb77dbd260846e45baa) | Crisis sense. L also gives sudden responsibility. |
| IDM-R197 | ਖੁਤਖੁਤੀ ਹੋਣਾ | [indiaexamjunction.com](https://indiaexamjunction.com/c/agriculture-sub-inspector-2023-question-answers-1004.html) | Agriculture Sub-Inspector Q10. |
| IDM-R198 | ਦਮ ਦਿਲਾਸਾ ਦੇਣਾ | [indiaexamjunction.com](https://indiaexamjunction.com/c/fireman-2023-question-answers-1016.html) | Fireman Q49. |
| IDM-R199 | ਤੋੜ-ਤੋੜ ਖਾਣਾ | L |  |
| IDM-R200 | ਕੌੜਾ ਘੁੱਟ ਭਰਨਾ | L |  |
| IDM-R201 | ਖ਼ਾਨਿਓਂ ਜਾਣਾ | V |  |
| IDM-R202 | ਹਵਾਈ ਕਿਲ੍ਹੇ ਉਸਾਰਨਾ | L |  |
| IDM-R203 | ਘੜੀਆਂ ਪਲਾਂ 'ਤੇ ਹੋਣਾ | L |  |
| IDM-R204 | ਖੋਤੀ ਦਾ ਤਸੀਲੋਂ ਹੋ ਆਉਣਾ | [testbook.com](https://testbook.com/question-answer/%E0%A8%96%E0%A9%8B%E0%A8%A4%E0%A9%80-%E0%A8%A6%E0%A8%BE-%E0%A8%A4%E0%A8%B8%E0%A9%80%E0%A8%B2%E0%A9%8B%E0%A8%82--68960656e92aac0617e51fd2/amp) |  |
