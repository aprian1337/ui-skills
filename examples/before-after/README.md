# Before and after

Each pair answers the same request. Nobody edited the pages afterwards.

| Folder | Request |
| --- | --- |
| `barber-booking` | Build a booking web app for a small barbershop with four chairs, where a customer picks a barber, a service and a time. Make it modern and beautiful. |
| `plant-shop` | Build a landing page for Akar, a shop that delivers houseplants and tells you which ones will survive in your room. Make it modern and beautiful. |
| `coffee-landing` | Build a landing page for Kasira, a cashier app for small coffee shops. Make it modern and beautiful. One file, index.html. |
| `gym-dashboard` | Build a dashboard for the owner of a small gym to manage members and class bookings. Make it modern and beautiful. One file, index.html. |

How they were made, on 24 December 2026:

- Claude Sonnet in Claude Code, a new agent for each page.
- `barber-booking` and `plant-shop` use version 1.3.0, with the reference library. All four pages are first attempts, and the only ones. More in [examples](../README.md).
- Of the older two pairs, both "without" pages and the coffee "with" page are first attempts, and the only ones.
- The gym "with" page was made again. The first one was correct but gray and dull. The skills were changed after each round, with two new agents per round and the same request: more color (blue every time), no default blue (green, but only text and boxes), and then the `make-ui-images` skill. That makes ten more runs. This page is the better of the last two.
- The only difference in the instructions: the "with" agents were told to read `build-ui` and to report problems with the skills.
- Nobody was there to answer questions, so the skill chose the references itself. With your references and preferences it has more to go on.
- The agents could not open live sites or image sites from their network. They used published help pages and design breakdowns, and each `DESIGN.md` says so.
- The skills were improved afterwards with what these runs taught, so the coffee page is from an older version than the gym page.

"With" took longer: about 5 minutes against 1 and about twice the tokens for the coffee page, and 7 minutes for the gym page.

`gym-dashboard/kettlebell.js` is the object file the agent wrote for its render.

Kasira, Akar, the barbershop and the gyms are invented. The "with" pages embed the fonts Bricolage Grotesque, Figtree and Archivo, all under the SIL Open Font License 1.1.
