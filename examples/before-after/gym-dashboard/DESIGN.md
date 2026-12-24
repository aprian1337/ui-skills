# Gym desk design

The next class is noticed first: its spots on the floor, who is in, who is waiting. Everything else is quiet.

## References
No product site could be opened (proxy refused teamup, wodify, pushpress, classpass), so nothing here is measured.
Only text behaviour was taken; sizes and colors are our own, from craft.md.

| Reference | What we took | Where it is used | How we know |
| --- | --- | --- | --- |
| [Gymdesk dashboard](https://gymdesk.com/features/dashboard) | Overdue payments and quiet members sit on the home screen next to today's sessions | "Needs you" list | published feature page |
| [Glofox class slide-out](https://support.glofox.com/hc/en-us/articles/46477725611796-Class-Slide-Out-Waiting-List) | A class opens as a panel; waitlisted people can be moved in or removed there | Class panel | help article |
| [Momence waitlists](https://help.momence.com/en/articles/9222610-how-does-each-waitlist-setting-work) | First come: the first waitlisted person is added automatically when a spot opens | Cancelling a booking | help article |

## Principles
1. One object per screen: the floor, the week, the roster. No row of KPI tiles.
2. A number appears only next to the action it leads to.
3. Color means class type (whole block) or the floor; controls stay neutral apart from one yellow button.
4. Every change can be undone; no confirm boxes.

## Color
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| canvas | #f6f7f5 | #101512 | Page |
| surface | #ffffff | #19201c | Panels |
| muted | #e9ede9 | #232c27 | Fields, quiet buttons |
| ink | #10221a | #edf2ee | Text |
| ink-2 | #506058 | #a3b2a9 | Supporting text |
| line | #d9dfda | #2d3831 | Dividers |
| turf | #14533c | #175c41 | Floor block, sidebar |
| plate | #f2bb30 | #f2bb30 | Primary button, checked-in spot |
| strength/conditioning/mobility/olympic | #b93a2b / #f2bb30 / #a9d5bc / #a8cbe0 | same, slightly dimmed | Class blocks |

Where the colors come from: sled turf, lifting chalk, competition kettlebells and bumper plates.
How much: turf about 45% of the first desktop screen, chalk white 45%, class colors 8%, yellow 2%.
Two palettes considered: bumper-plate yellow dominant with rubber black (too close to the black-and-acid default) and turf green dominant (chosen: it is the floor itself).

## Picture
The floor of the selected class, drawn as spots, with a rendered competition kettlebell in the class color (32 strength, 16 conditioning, 24 mobility, 12 olympic). Spots change with bookings and check-ins.

## Type
| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (time) | Archivo, width 70% | 104px (72 phone) | 800 | 0.9 | -0.01em |
| Heading | Archivo, width 85% | 24px | 750 | 1.15 | -0.01em |
| Body | Archivo | 14px | 400 | 1.5 | 0 |
| Control | Archivo | 14px | 600 | 1 | 0 |

## Shape and layout
- Radius: field 8px, card 14px, floor 22px, pill 999px
- Desktop: 216px sidebar, fluid main, max 1240px, 32px padding. Phone: 16px padding, bottom bar, floor first, panels become full-width sheets, week becomes a day picker and list.

## Motion
| Duration | Easing | Use |
| --- | --- | --- |
| 120ms | ease-out | Hover and press |
| 260ms | cubic-bezier(.22,1,.36,1) | Panel entry |
| 280ms | cubic-bezier(.34,1.56,.64,1) | A spot popping when someone checks in |

With reduced motion: no movement, state changes at once.

## Words
Plain verbs ("Check in", "Book", "Mark paid"). No invented prices. Data is labelled sample data.
