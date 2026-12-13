# DI-014 Radar + Pie Hybrid — Review V1

Status: ENGLISH_REVIEW_CANDIDATE · HI_PA_REVIEW_CANDIDATE · BANKING_MAINS · CONTROLLED_REVIEW

The radar chart shows applications received by five categories. The fully-labelled pie chart shows the distribution of all approved applications across the same categories. The two representations are mathematically linked, enabling meaningful cross-chart approval counts, gaps, rates and ratios.

All counts are exact integers. Category approval rates are exact 25% or 50% by construction.

Hindi/Punjabi wording is a review candidate and needs native-language review before it can be frozen. Lifecycle: Question Studio controlled review only; Question Bank writes, tests/mocks, public/student delivery and production release remain disabled.

## V2 native exact rewrite (Dec 2026)

- Five real contexts with named places: home loans at bank branches (Ludhiana…), post-matric scholarships by district (Hoshiarpur…), college admissions by department, new electricity connections by sub-division (Khanna…), ration cards by tehsil (Nabha…). No more "Branch A…E" labels.
- English, Hindi and Punjabi are written natively from the same seed (same charts, questions and option order); Hindi and Punjabi carry no Latin letters, including chart captions and the pie total line.
- Key ideas state the formula; the last step states the answer; every count, rate and ratio is exact. Approval rates come from 20, 25, 40, 50, 60, 75 and 80%.
- "Which place had the highest approval rate?" now answers with the place, as exams ask it. TWO_CATEGORY_APPLICATION_TOTAL moved to Medium, so Banking Mains Hard slots only draw the five cross-chart tasks.
- Tests: radar-pie-set.test.ts (600 sets, independent oracle from the visible charts), localization-review-v1.test.ts (400 sets × 2 locales), question-studio-integration.test.ts, ../di-cross-chart-independent-v2.test.ts.
