# RNK-002 — Ranking and Order, exam gap types

Three question types that SSC and banking papers ask and RNK-001 did not cover. They are served on
request (`packageId: "RNK-002"`, or an `RNK-QL-043..045` / `RNK-CP-009..011` selector) in English,
Hindi and Punjabi.

| QL | Checkpoint | What is asked |
|---|---|---|
| `RNK-QL-043` | `RNK-CP-009` | Class strength from a rank among those who passed, plus failed and absent students; or a rank from the bottom among everyone who wrote the test (absent students are not ranked). |
| `RNK-QL-044` | `RNK-CP-010` | A third person stands exactly midway between two people placed from opposite ends; give that person's place from the left or right. |
| `RNK-QL-045` | `RNK-CP-011` | Two people interchange places and one gets a new position; find the length of the row or the other person's new position. |

Wrong options come from the usual mistakes: forgetting to subtract the person counted twice, adding the
absent students, or counting from the wrong end. `rnk-002.test.ts` re-solves every answer from the numbers
alone and checks that each language shows the same question.
