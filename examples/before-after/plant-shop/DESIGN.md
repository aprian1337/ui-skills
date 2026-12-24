# Akar design

The visitor should notice the plant standing in their room; everything else is a control for that room.

## Direction
- **Everybody does:** sage green, cream, a monstera leaf, a grid of product cards.
- **We do:** the visitor's own room as a window scene. Light falls across it in woven (ikat-edged) steps.
- **In this world** the window is our direction picker, the floor is our distance scale, and a wilting plant is our "no".
- **Considered and dropped:** Ikat wall (grid does not explain survival), Memphis (themed furniture), climbing topos (needs a real photo), seed packets as objects (only its palette kept), field guides, jukebox (themed, no link).

## References
No live site could be measured or screenshotted (browser traffic blocked), so sizes are our own, set with the craft guide. The first two rows come from page text only.

| Reference | What we took | Where | How we know |
| --- | --- | --- | --- |
| [Patch Plants light guide](https://www.patchplants.com/gb/en/care/how-much-light-plants-need/) | South brightest, north dimmest; compass on phone; closer is brighter; buildings take light | Controls, "three things to check" | page text |
| [Greenscape plant finder](https://mygreenscape.ca/pages/plant-finder) | Pet safety is one of the finder's questions | Pet checkbox | page text |
| Library composition "The window" | Live scene of actual conditions, data below the sill | Hero | library |
| Library world "Ikat" | Feathered stepped edges between color fields | Light bands | library |
| Library world "Seed packets" | Sun yellow, soil ink, tomato spark | Palette | library (colors approximate, tuned) |

## Principles
1. Show survival, don't describe it. 2. Green belongs to plants only. 3. No price, review or delivery promise we don't have. 4. Say the light figures are estimates.

## Color
canvas #f5bd30 · ink #34162b · ink2 #5c3650 · cream #fdf4dc · tomato #b9301d (refusal, hover). Light bands #ffe38a #f5bd30 #dd7d2c #b4533f #7d3a57 #5b2c4a. One theme: the light/shade colors are data.
Two palettes considered: sun yellow with plum soil (chosen) vs deep cobalt with terracotta (reads as any tech page).

## Picture
Nine plants rendered with three.js (sources in .ui/build/plants.mjs), healthy and wilted.

## Type
Bricolage Grotesque 700-800 display, -0.03em; Schibsted Grotesk body 16-18px.

## Shape and layout
Radius 6 / 14 / 24 / pill. Desktop: controls left, room right, shelf below. Phone: headline, window direction, room, verdict, other controls, shelf.

## Motion
120ms hover; 350-500ms light and plant changes with cubic-bezier(.22,1,.36,1). Reduced motion: instant.

## Words
Plain and specific. "It won't survive here", never "plant parents".
