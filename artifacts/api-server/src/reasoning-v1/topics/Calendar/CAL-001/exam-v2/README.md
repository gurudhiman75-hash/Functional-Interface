# CAL-001 Calendar, exam-v2

Question Studio's Calendar chapter (`CAL-001`) now generates from this folder.
Each of the 41 question types builds a fresh question from a seed in English,
Hindi and Punjabi, at Easy, Medium and Hard, with 4 options for SSC requests and
5 for banking requests (IBPS, SBI, RBI, RRB).

| Checkpoint | Question types | What is asked |
| --- | --- | --- |
| CAL-CP-001 | QL-001, 002, 037 | day after or before n days, next given weekday, yesterday/tomorrow chains |
| CAL-CP-002 | QL-003, 004, 005, 038 | weekday from a known date in the same year, days between dates, date after n days, date from clues |
| CAL-CP-003 | QL-006 to 009 | crossing month ends and February, inclusive and exclusive counts, which period holds 29 February |
| CAL-CP-004 | QL-010 to 012 | weekday of any date (odd-day method), nth day of a year, day number of a date |
| CAL-CP-005 | QL-013 to 016 | same date in another year, year when a date next falls on a weekday |
| CAL-CP-006 | QL-017 to 020 | leap-year rule, century years, counting leap years and 29 Februaries |
| CAL-CP-007 | QL-021, 022, 023, 040 | odd days in years and centuries, first or last day of a century |
| CAL-CP-008 | QL-024 to 027, 039 | repeating calendars of years and months, months that start alike |
| CAL-CP-009 | QL-028 to 030, 041 | first and last day of a year or month, nth weekday of a month |
| CAL-CP-010 | QL-031 to 036 | how many times a weekday occurs in a month, year or range, and on which dates |

A question id (`CALX2:<type>:<level>:<options>:<seed>`) fixes the whole question,
so Hindi and Punjabi review replays the exact English question
(`replayCal001ExamQuestion`, used by `question-studio/native-linked-localization.ts`).

`cal-001-exam-v2.test.ts` solves every generated question again from its printed
English stem and options, with its own calendar arithmetic built on the
JavaScript `Date` object, and requires exactly one correct option. It also
checks that the Hindi and Punjabi versions carry the same numbers, weekdays,
months and correct option, and contain no English words. Run it with
`pnpm dlx tsx <path>`; set `CAL_EXAM_V2_SEEDS` (default 150) for a longer sweep.

The older review runtime (`../question-studio-runtime.ts`) and the admin Calendar
review route still use the 36 frozen types and are unchanged.
