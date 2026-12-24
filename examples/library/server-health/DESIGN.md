# Drumline design
The first thing seen: whether something is broken (the colored verdict) and which trace is shaking. Everything else is quiet.

## Direction
- Everybody does: black, glowing gradient, terminal, grid of stat tiles.
- We do: a seismograph drum. In this world the station is our server, the tremor is our errors, the pen is now.
- Dropped: punched cards (holes are a worse reading of rates), papel picado and jukebox (theme only).
- Product name "Drumline" and all data are made up.

## References
| Reference | What we took | Where | How we know |
| --- | --- | --- | --- |
| [Seismogram drum, library world](https://en.wikipedia.org/wiki/Seismogram) | thin lines, calm almost blank, red event, small sans time labels | server traces | library (colors approximate) |
| [Sentry issue details](https://docs.sentry.io/product/issues/issue-details) | order: headline, graph with release markers, stack trace, suspect commit, logs | verdict, deploy mark, error block | read, not seen |
| [Atlassian Statuspage](https://support.atlassian.com/statuspage/docs/display-historical-uptime-of-components) | history links to the incident | Earlier today | read, not seen |
No reference was measured or seen (sites blocked), so sizes and proportions are our own.

## Principles
1. State owns the big color; controls stay neutral.  2. A shake always means failed requests, on one shared scale.
3. Every problem sits next to its next action.  4. No number tile without a server it belongs to.

## Color
Block red #b8331f / amber #f0b43c / green #1d5a43 / slate #46546b by state; chart paper #f8faf7 with green rules #d3dfd5; ink #15233b; trace #21385f. Dark: see tokens in index.html. State always has shape + word.

## Type
Archivo (display at 68% width, 850; headings 118% width, 750; body 400) and Spline Sans Mono for names, code, logs.

## Layout and motion
Radii 6/8/10. Phone: trace goes under the name, full width; detail stacks. Motion: traces draw once (.9s); after rollback the pen writes recovery minutes. Reduced motion: finished state.
