# GAM-001 · Games and Tournament

Initial REAS-GAM review package. The [games and tournaments practice index](https://thinkcat.in/cat-games-and-tournaments-questions) informed the formats. All instances are generated. Difficulty is provisional.

| Checkpoint | Easy | Medium | Hard |
|---|---|---|---|
| GAM-CP-001 League fixtures | 001 Total fixtures | 002 Recover group size | 003 Remaining fixtures |
| GAM-CP-002 Knockout rounds | 004 Matches to title | 005 Eliminations so far | 006 First-round byes |
| GAM-CP-003 Points | 007 Total points | 008 Draws from wins and points | 009 Wins from losses and points |
| GAM-CP-004 Standings | 010 Winner | 011 Runner-up | 012 Correct a reversed result |

IDs above carry the GAM-QL- prefix. The five-team standings model records ten unordered pairs, with three possible outcomes each. A tie at the requested rank rejects the instance. A correction must change the leader. Decisive results are winner first. Numeric problems specify the scoring convention or competition format in the stem.

Run games.test.ts with the API TypeScript runner. It independently reconstructs results from English text and checks parity, selectors and replay. For editorial review use package GAM-001 with count 12, the same seed and en, hi and pa. No linked multi-question sets, tie-break rules, learner release or UI sign-off in this version.
