# GAM-001 · Games and Tournament

Initial REAS-GAM review package. The [games and tournaments practice index](https://thinkcat.in/cat-games-and-tournaments-questions) informed the formats. All instances are generated. Difficulty is provisional.

| Checkpoint | Easy | Medium | Hard |
|---|---|---|---|
| GAM-CP-001 League fixtures | 001 Total fixtures | 002 Recover group size | 003 Remaining fixtures |
| GAM-CP-002 Knockout rounds | 004 Matches to title | 005 Eliminations so far | 006 First-round byes |
| GAM-CP-003 Points | 007 Total points | 008 Draws from wins and points | 009 Wins from losses and points |
| GAM-CP-004 Standings | 010 Winner | 011 Runner-up | 012 Correct a reversed result |

IDs above carry the GAM-QL- prefix. The original CP004 five-team standings model records ten unordered pairs, with three possible outcomes each. A tie at the requested rank rejects the instance. A correction must change the leader. Decisive results are winner first. Numeric problems specify the scoring convention or competition format in the stem.

Run games.test.ts with the API TypeScript runner. It independently reconstructs results from English text and checks parity, selectors and replay. For editorial review use package GAM-001 with count 30, the same seed and en, hi and pa. No learner release or UI sign-off in this version.

## Linked scorecards

| Checkpoint | Easy | Medium | Hard |
|---|---|---|---|
| GAM-CP-005 Scoring | 013 Two points per win | 014 Deduct three points from the original leader | 015 Bonus for wins by at least two goals |
| GAM-CP-006 Tie-breakers | 016 Goal difference | 017 Goals scored after equal goal difference | 018 Head-to-head result |

Select one of these CPs or QLs for a linked-only batch. Each scorecard shows ten matches. Children ask for first place, a team's points and another team's goals. The requested count measures questions. A request for one returns the ranking problem. Two return ranking and points. Four split into two pairs. Larger sets use three questions where possible. The shared passage ID and ordering fields follow the Seating Arrangement convention. The complete stem is available to standalone renderers.

Tied leaders are required in CP006. Only the specified rule can decide between them. CP005 deductions must change first place, and the bonus must break a tie or change the leader. The printed scorecard solver in games.test.ts checks these rankings independently and confirms the options and group order across languages.
