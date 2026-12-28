# CP003 nouns and pronouns

Following CP002 #3983, this pass covers the existing bank and fresh selection. It adds sentence contexts and retains the 225 noun entries, 60 pronoun contexts, 40 form relations and 12 F13 practice rows. Combinations are not independently authored items. External source matching and bank expansion as in #3994 remain separate work.

- Use the target noun for F01, the correct choice for F04/F06/F09, all four nouns for F05, unordered sentences for F10 and unordered nouns for F12. Other tasks use the prompt within their family. Historical matching needs the question ID and correct index. Reworded prompts may differ from older saved versions.
- Rotate eligible families on fresh draws. Skip exhausted families and return 409 on exhaustion. Fixed requests replay deterministically under this revision.
- Clarify plural ਤੁਸੀਂ, personal references and collective nouns. Balance both halves of F09–F11 choices. Keep review and approval status unchanged.

## Verification

Node 24 with a local TypeScript import resolver, using the CP003 portion of expansion without loading CP002.

- CP003.test.ts passed 5,646 generated cases.
- CP003-fresh.test.ts checked 37,108 ranks and their next cycles. Above 10,000 ranks per family the test samples evenly.
- An isolated run of the adapter selection loop repeated the same seed for ten batches of 25 in each of Easy, Medium, Hard and Mixed. No repeated keys within each mode. Mixed covered all 13 families. Easy exhausted after 301 tasks and F03 after four.
- export-review.ts generated 240 review rows including F13, 80 per difficulty. This is a sample for human review. No full app build or database test.
