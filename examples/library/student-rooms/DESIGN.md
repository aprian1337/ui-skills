# Dekat design
Notice first: the red enamel sign that asks for your campus. Cards and map stay quiet, price and walk time stand out.

## Direction
- Everybody does: blue app, laptop student, house photo with price pill.
- We do: enamel signs (gate signs, room-number plates, street plates).
- The enamel plate is our price/walk label; the single line on the page is our walking route from the campus gate.
- Dropped: Polish poster school (a painted metaphor hides listings); Ikat (no link to the product).

## References
No live site could be measured (network policy blocked them); none were seen. Sizes and spacing are our own.
| Reference | What we took | Where | How we know |
| --- | --- | --- | --- |
| Vitreous enamel signs | glossy color block, inset white border, four screws | hero, walk plates, pins | library world description |
| [Twilio](https://www.twilio.com) | state shown by color | selected card (red) and pin (ink) | library |
| [Uniplaces](https://www.uniplaces.com/help/tenants/finding-a-place/how-to-search-for-a-room-by-area-or-university/) | search starts from the university | hero | search result title only |
| [Mamikos](https://apps.apple.com/id/app/mami-kos/id1055272843) | monthly kos, men/women/mixed houses | filters | general knowledge, page not read |

## Color
canvas #ebe8dc, surface #f9f8f2, ink #17181a, ink2 #4d4e52, red #c1272d (lead: header, price, primary), cobalt #123f8c (walking and campus). From enamel signs.

## Picture
Rendered room key with enamel tag (.ui/build/key.mjs); floor plans drawn to scale from room data; sketch map.

## Type
Abril Fatface (headline, prices, numerals); Archivo (everything else). Display 40-76px, h2 30px, body 16px, meta 14px.

## Shape and layout
Radius: 10 field, 12 button, 18 card, 22-28 panel, pill. Max 1320px. Phone: list first, map behind a bottom toggle, dialog becomes bottom sheet.

## Motion
Hover/press 120-200ms; dialog 320ms; signature: route draws in 800ms. Reduced motion: all off.

## Words
Plain, student-facing English. No claims of verification; sample data is labeled.
