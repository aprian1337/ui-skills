# Examples

| Folder | What it is |
| --- | --- |
| [`library/`](library) | Six pages made with version 1.3.0, the first with the reference library |
| [`before-after/`](before-after/README.md) | The same request with and without the skills |
| [`tide-table/`](tide-table/index.html) | A page made by hand while writing the skills |

## How the library pages were made

On 24 December 2026, by Claude Sonnet in Claude Code, a new agent for each page, one attempt per request. Nobody edited the pages, answered questions or picked the best of several. `barber-booking` and `plant-shop` in `before-after` come from the same runs.

| Folder | Request |
| --- | --- |
| `budget` | Build a personal budget app that shows how much I can still spend this month. Make it modern and beautiful. |
| `dental-desk` | Build a dashboard for the front desk of a dental clinic to manage today's patients and the waiting room. Make it modern and beautiful. |
| `podcast` | Build a podcast player app where I can follow shows and continue where I stopped. Make it modern and beautiful. |
| `student-rooms` | Build a web app where students find a monthly room to rent near their campus. Make it modern and beautiful. |
| `night-run` | Build a landing page for a 10K night run through the city, with the route and sign-up. Make it modern and beautiful. |
| `server-health` | Build a dashboard for developers to see if their servers are healthy and what went wrong. Make it modern and beautiful. |

- The pages were made in two rounds of four. In the first, two of the four agents dropped the library's color for warm yellow, and several suggested layouts did not fit. The library and the skill were changed before the second round.
- Agents were told to read `build-ui` and to report problems. Most rolled the library two or three times, and many directions were rejected, which is how it is meant to work.
- Live sites were blocked on their network, so no reference was measured. Each `DESIGN.md` says so.
- Every page passes `check-page` in the light theme. Three use `ui-check.json` to allow a tell, with the reason in the file.
- They were tried in desktop Chromium at desktop and phone sizes, not on a real phone and not with a screen reader.

All names, people, prices, rooms, servers and patients are invented sample data. The universities in `student-rooms` exist, and the rooms do not. The light limits and pet warnings in `plant-shop` are the agent's estimates, so check them before you rely on them.

The pages embed fonts under the SIL Open Font License 1.1. Names and license text: [FONT-LICENSES.txt](FONT-LICENSES.txt).
