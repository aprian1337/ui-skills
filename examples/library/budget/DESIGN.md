# Till design

The number you can still spend is noticed first; the receipt below or beside it shows how it was worked out.

## Direction
- **Everybody does:** green number, donut chart, a credit card at an angle.
- **We do:** a till receipt and the paper roll in the till.
- **In this world** the paper on the roll is the money still free, a printed line is a purchase, the double-height total is what you can still spend.
- **Considered and dropped:** banknote guilloche (decoration, explains nothing), terrazzo chips (hard to read), climbing topo and signal flags (themed), origami (unrelated).

## References
| Reference | What we took | Where | How we know |
| --- | --- | --- | --- |
| [PocketGuard Leftover](https://pocketguard.com/help/leftover/) | income − expenses − goals, resets monthly | the calculation | help page text; screens not seen |
| [Monzo Left to Spend](https://monzo.com/help/budgeting-overdrafts-savings/what-is-left-to-spend/) | payments still due are already taken off | bills held back | help page text; screens not seen |
| Till receipt (library world) | narrow strip, one mono size, dot leaders, double-height total, torn ends | receipt | library; real thing not photographed |

No reference was measured (sites blocked). Sizes and colors are our own.

## Principles
1. One large number. Nothing else competes with it.
2. Every figure can be traced on the receipt.
3. No charts except the day bars.
4. Red only means over, delete or the selected day.

## Color
canvas #f4b61a / #1b1405 (marigold of carbon-copy receipt books, ~60% of first screen), paper #fdfcf7 / #2b230f, ink #231a06 / #f6ecd0, red #a92416 / #ff9a86.
Second palette considered: banknote violet with thermal paper; dropped, closer to the fintech default.

## Picture
Rendered 57 mm till roll in five states (100, 72, 46, 20, 0 %), chosen by share of free money left.

## Type
Martian Mono (number 800/75% width up to 190px, receipt 400 13px/1.5). Bricolage Grotesque (headings 700, body 16px).

## Shape and layout
Radii 6, 12, 20, pill. Desktop: sticky money column + receipt. Phone: number, roll, receipt, add button docked at the bottom.

## Motion
120ms press; 280ms dialog; 520ms number count and roll change; 700ms line prints. None with reduced motion.

## Words
Plain and direct: "You can still spend", "Add a purchase". Sample data is labelled.

Also used: ink-secondary #685b3d / #bdae86, on-canvas-secondary #47360a / #d9c48c, line #cfc6ac / #57492a, muted #f1ecdc / #392f17, button text #fff6d8 / #231a06.
