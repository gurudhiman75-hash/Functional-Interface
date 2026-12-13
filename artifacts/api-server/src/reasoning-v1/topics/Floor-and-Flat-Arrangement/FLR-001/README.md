# FLR-001 — Floor and Flat Arrangement

Reasoning V1 chapter `REAS-FLR`. Every question is printed as a caselet, the
way bank and SSC papers set floor puzzles: one building, a list of
conditions, and four questions on it. Caselets are built by the shared
puzzle builder in `shared/linear-puzzle-v2`.

Question types (one QL per exam shape):
- `FLR-QL-001`: one person on each floor;
- `FLR-QL-002`: one person on each floor, with one more detail (colour, city, subject or sport);
- `FLR-QL-003`: two flats on each floor;
- `FLR-QL-004`: two flats on each floor, one flat has two persons;
- `FLR-QL-005`: more floors than persons, some floors vacant;
- `FLR-QL-006`: three flats on each floor;
- `FLR-QL-007`: one person on each floor, with two more details;
- `FLR-QL-008`: one floor has two persons.

Every QL: Easy / Medium / Hard; English, Hindi and Punjabi, each written in
its own script; Question Studio review-only; learner and public release
locked.

Proofs:
- `shared/linear-puzzle-v2/linear-puzzle-v2-exam-standard.test.ts` reads each
  printed English puzzle back, solves it on its own, and checks that it has
  exactly one arrangement, that each question has exactly one true option,
  and that every line of the explanation is a printed condition or follows
  from them;
- `flr-001-standalone-closure.test.ts` checks the QL registry, the runtime
  and the Question Studio wiring.

The 2026-10-03 audit notes in this folder describe the earlier four-QL
version and are kept for history.
