# Stories Desk banking coverage

The existing Current Affairs **daily** job checks PIB national and regional news, RBI, NABARD, SIDBI, ADB and AIIB using small, separate queries through the existing Tavily discovery integration. They are metadata-only leads and never confer verification, selection, or publication authority. This adds seven search calls per daily run when `TAVILY_API_KEY` is configured. A missing key, failed search or result without a date does not stop the desk or count as confirmed coverage. The panel links to each official source for a manual check.

The target date's PIB archive check also independently retrieves banking items from the broader `reg=1` English archive, while leaving the existing national `reg=3` archive and exact-date validation in place. This still works without Tavily. It does not broaden the previous-day rescue path. The archive variant matters: the broader archive shows the Dec 12, 2026 PIB Mumbai NABARD–AIIB loan that was not found in the national archive; the Dec 11 ADB loans show in the national archive.

In Stories Desk, the Gemini handoff lists unselected material banking headlines with a source link and an **Include** action. It also reports the last recorded official-source search results for the selected edition where available. Priority banking headlines are placed ahead of the ordinary 400-item handoff cap; editors may still skip any lead. A search completing with zero leads is not an assertion that coverage is complete. Normal flow is unchanged when no result is available, and automated candidates never publish anything.

Production verification after the usual API, daily-job image, and Pages admin rollout:

1. Verify the genuine scheduler and job image, and check whether Tavily is configured.
2. On a test edition, confirm the daily job reports per-source outcomes and receives the dated regional banking candidates. Verify the Dec 11 and Dec 12 fixtures in a test database or replay; don't overwrite a published edition.
3. In Stories Desk, confirm a qualifying lead appears before download, Include selects it, the downloaded pick file contains the priority field, and an already-added story is not flagged again.
