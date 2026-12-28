# CP012 Source and Donor Boundary

## Donor reference
- Legacy Punjabi CP012 and merged semantic V2 PR #1641 were inspected as donor material.
- The parsed donor contained 200 usable proverb records and 155 distinct proverb strings.
- Repeated proverb variants and learner-facing English glosses were not treated as authority.

## Forward-port policy
The audited checkpoint retains all 133 distinct high-confidence proverb concepts after clustering orthographic/wording variants. Every retained authority satisfies:
- unique proverb text;
- unique first half;
- unique second half;
- unique reviewed meaning;
- authored situation;
- three Punjabi-only reviewed distractors;
- Punjabi-only explanation.

No fixed numerical cap is used. Variant donor IDs remain traceable on each authority. No synthetic situation shells are generated. All CP012 authorities remain review material until human editorial approval.

## PSSSB previous-year papers
PRV-A134 to PRV-A156 come from the same papers (`donorId: "PSSSB-PYQ"`). Situations, distractors and explanations were written for this package. Proverbs whose wording could not be read clearly were left out.
