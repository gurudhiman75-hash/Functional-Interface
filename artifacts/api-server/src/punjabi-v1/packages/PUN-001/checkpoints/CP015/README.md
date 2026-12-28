# PUN-001 CP015 — ਗਿਣਤੀ, ਸਮਾਂ, ਦਿਨ ਅਤੇ ਮਹੀਨੇ

**Review only.** Generator revision 2.0.0 contains 716 prompts in 23 families. The original 1,826 included 879 arithmetic exercises and 495 month permutations. The new set keeps 48 month selections using all 23 non-chronological presentation orders. The old F11 and F12 IDs now select different tasks. F12 is Medium. Previously saved items are unchanged. Seeds from the old revision do not reproduce the old questions.

| Family | Task | Level | Count |
|---|---|---|---:|
| F01–02 | Numbers 11–99 in both directions | Easy | 178 |
| F03 | Day, month and number spelling | Easy | 26 |
| F04–05 | Fractions in words and figures | Medium | 120 |
| F06–08 | Approximate date spans, order and seasons | Medium | 72 |
| F09 | Detect correct or incorrect number pairs | Medium | 32 |
| F10 | Order four months from Chet | Hard | 48 |
| F11 | Proofread two number words | Hard | 12 |
| F12 | Read three-digit Gurmukhi numerals | Medium | 48 |
| F13–14 | Clock time in both directions | Medium | 72 |
| F15 | Ordinals in context | Hard | 12 |
| F16 | Whole groups | Easy | 8 |
| F17 | Agreement of multiples | Hard | 12 |
| F18 | Approximate counts | Medium | 6 |
| F19 | Counting units | Easy | 4 |
| F20 | Interpret ਪਰਸੋਂ using tense | Medium | 14 |
| F21 | Evaluate two calendar statements | Hard | 24 |
| F22 | Thousands, lakhs and crores | Medium | 24 |
| F23 | Lohri and Vaisakhi at month boundaries | Easy | 4 |

CP005 asks for adjective classification. CP015 asks for the appropriate word or form in context. A family-specific request exceeding its unused prompts returns 409. Checkpoint requests can use other families of the same difficulty.

## Before and after

- F11 formerly asked how much to add to ਚੌਦਾਂ to reach a hundred. Now students proofread pairs such as 16 and 30 (ਸੋਲਾਂ / ਤੀਹ).
- F12 formerly asked for ੨੧੨ minus ੫੧. Now students read ੭੮੬ as ਸੱਤ ਸੌ ਛਿਆਸੀ.
- F09 formerly had one stem with eight possible keys. Each of its 32 prompts now names a distinct set of four numbers.

## Reference checks

- [PSEB grammar, grade 6](https://static.pseb.ac.in/media/1655273547_Punjabi-Vayakaran-ate-lekh-rachna-6.pdf#page=34) for numerical adjectives.
- [Punjabi University school dictionary](https://punjabipedia.org/topic.aspx?txt=ਨੜਿੰਨਵੇਂ) for 99. No competing spelling of 99 is used as a distractor.
- [Clock expressions](https://www.simplypunjabi.com/lessons/lesson6) for quarter hours and special half hours.
- [Lohri](https://punjabipedia.org/topic.aspx?txt=ਲੋਹੜੀ) and [Vaisakhi](https://punjabipedia.org/topic.aspx?txt=ਵਿਸਾਖੀ) for month boundaries.

The new exercises are original practice material. These references support selected rules and examples. All items still require editorial approval.

## Spelling choices to confirm
PSSSB papers disagree on 59 (ਉਨਾਹਠ, ਉਨਾਹਟ). This package prints ਉਣਾਹਠ, never offers another form of 59 as a wrong option, and has no spelling question on it. The same rule covers ਪੱਚੀ/ਪੰਝੀ, ਬਤਾਲੀ/ਬਿਆਲੀ, ਸ਼ਨਿੱਚਰਵਾਰ/ਸ਼ਨੀਵਾਰ, ਸਾਉਣ/ਸਾਵਣ, ਵੈਸਾਖ/ਵਿਸਾਖ, ਭਾਦੋਂ/ਭਾਦਰੋਂ, ਹਾੜ/ਹਾੜ੍ਹ and ਅਪਰੈਲ/ਅਪ੍ਰੈਲ. `CP015.test.ts` checks it.

## Lifecycle
Questions reach the Question Bank only through manual approval, as with CP001–CP014.
