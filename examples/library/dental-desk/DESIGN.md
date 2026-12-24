# Harbour Lane Dental front desk (sample) design

First thing seen: who is waiting and how long, then which room can take them. Navigation and chrome stay quiet.

## Direction
- **Everybody does:** pale blue, stat tiles, a table of appointments, a smiling doctor.
- **We do:** the clinic drawn as a Sanborn-style plan: thick walls, rooms filled with flat colour by state, facts written inside the room.
- **In this world** the footprint is our room, the note inside it is our patient, and recolouring the footprint is our status change.
- **Considered and dropped:** park brochures (nothing to show a queue), samplers (themed, not explanatory), modular synth (cables add nothing), pill organiser (kept only its "now line" for the day list), flight strips (the obvious queue metaphor; loses where each person physically is).

## References
| Reference | What we took | Where | How we know |
| --- | --- | --- | --- |
| [Toast Tables waitlist](https://support.toasttab.com/en/article/Using-Toast-Tables-Waitlist) | drag a waiting party onto a free table or press Seat; timer changes colour near/over the quote; floor plan shows turn progress | seats, rooms, progress bars | help page text only |
| [OrthoTrac patient flow](https://help.carestreamdental.com/rh/web/server/OrthoTrac/projects_responsive/OH_OR215/PtntFlw.htm) | lobby / operatory / checked out as places | plan zones | help page text only |
| [Sanborn maps](https://en.wikipedia.org/wiki/Sanborn_maps) | flat colour by kind, notes inside shapes | plan | library description |
| Pill organiser direction (library) | a fixed "now" line, past is quiet | day list | library |

No reference was seen as a picture (live sites are blocked here), so all sizes and colours are our own, not measured.

## Principles
1. A person is shown where they physically are. No stat tiles.
2. Colour fills whole rooms and means one thing each.
3. Every wait shown comes with what happens next (estimate = time left in chair + 5 min cleaning + those ahead).
4. One filled button per room or panel.

## Color
ink #2c1c2d; white; brick #eea59d (waiting room, dominant); wood #f5d777 (in treatment, >=10 min wait); mint #d5ebdc (free); stone #b5cbe0 (cleaning); dye #a8144f (action, >=15 min wait, over time; from plaque disclosing dye). Light only.
Palettes considered: disclosing-dye plum on brick pink, or nitrile mint on teal. Chose the first: mint/teal is what dental software already looks like.

## Picture
The floor plan itself, with top-view dental chairs drawn in SVG that change when a room is busy, free or being cleaned.

## Type
Overpass variable (OFL), inlined. 92 count, 32 clock and seat minutes, 26 headings, 15 body, 13 secondary.

## Shape
Radius 6 (controls), 12 (plan, dialog), seat backs 22. Walls 4px. Below 900px the waiting room comes first, rooms 2x2, patient detail is a bottom sheet, walk-in sits in a bottom bar.

## Motion
120ms hover; 260ms sheet; 650ms once when a patient moves from their seat to a room (signature). Reduced motion: state changes instantly.
