# Front desk design

The next class and who is in it is read first; navigation and chrome stay quiet.

## References

Read from published help pages and a design post. Live sites were blocked, so nothing was measured or seen; all sizes and colours below are our own.

| Reference | What we took | Where it is used | How we know |
| --- | --- | --- | --- |
| [PushPress check-ins](https://help.pushpress.com/en/articles/14790640-core-check-ins-page-how-to-manage-daily-attendance) | Day picker, one block per class, roster with statuses, walk-in add, backfill past days, plan and billing alerts where staff act | Today | published help page |
| [PushPress waitlist](https://help.pushpress.com/en/articles/2950397-waitlist) | First waitlisted person moves in by itself when a spot frees | Roster | published help page |
| [TeamUp calendar](https://support.goteamup.com/the-calendar) | Week view; each class shows coach, occupancy, waitlist; cancelled is struck through | Week | published help page |
| [Linear refresh](https://linear.app/now/behind-the-latest-design-refresh) | Dimmer sidebar, fewer and softer separators, warm low-saturation grey, few icons | Shell | published design post |

## Principles

1. A seat is a mark: every class shows its capacity as one segment per spot. No percentage tiles.
2. A number appears only next to the thing you can do about it.
3. Strong colour means class type or a problem, never decoration.
4. Undo instead of confirm.

## Color

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `canvas` | #f4f3f0 | #141412 | Page |
| `surface` | #fdfdfb | #1d1d1a | Roster, dialogs |
| `muted` | #e9e7e2 | #272723 | Fields, quiet buttons, empty seats |
| `ink` | #171714 | #f1efe9 | Text, filled buttons, checked-in seats |
| `ink-secondary` | #5d5b54 | #aca99f | Supporting text |
| `line` | #dedcd5 | #31312c | Dividers |
| `accent` | #1d55c4 | #86adff | Selection, focus, links |
| `alert` | #b3261e | #ff9a8f | Failed payment, cancelled |
| `plate-red/blue/yellow/green` | #d0392e #2765d8 #c99500 #2b8a57 | same | Class type only (competition plate colours) |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (class time) | Archivo, width 68% | 72px (56 phone) | 750 | 0.9 | -0.01em |
| Heading | Archivo, width 80% | 30px | 700 | 1.05 | -0.01em |
| Body | Archivo | 14px (16 inputs) | 420 | 1.45 | 0 |
| Control | Archivo | 13px | 600 | 1 | 0 |

## Shape and layout

- Radius: 6 field and button, 12 panel and dialog, 99 pills and seats.
- Sidebar 208px, class list fluid, roster 440px. Phone: bottom tabs, roster as a full sheet.

## Motion

| Duration | Easing | Use |
| --- | --- | --- |
| 120ms | ease-out | Hover and press |
| 240ms | cubic-bezier(0.22,1,0.36,1) | Sheet, toast, dialog |
| 300ms | cubic-bezier(0.34,1.56,0.64,1) | A seat filling when someone checks in, books or moves up |

With reduced motion: final state, no movement.

## Words

Front-desk language: "Check in", "Book", "Spot", "Waitlist". No "seamless", "insights", "elevate".
