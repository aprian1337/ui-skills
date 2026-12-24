# Changelog

## 1.2.0

- New skill `make-ui-images`: suggests pictures, finds free ones on Openverse and Wikimedia Commons with their credits, and renders 3D objects from code.
- Color guidance rewritten: who carries the color, where it comes from, and how much of the screen it covers. `DESIGN.md` now records the palettes considered and the main picture.
- `check-page` reports `colorless`, `warm-paper`, `stock-blue` and `text-overlap`, and accepts a hash route as the page to check.
- Fewer false alarms: initials above a name, small hints inside a heading, the link to the view that is already open, and `#add` in code.
- The gym example is remade.

## 1.1.0

- `build-ui` and `find-ui-references` ask about references, direction and limits first, and search the internet when the user has none.
- Before and after examples made from the same request.
- Guidance for single-file pages, sample data and references that cannot be opened.
- `check-page` understands hash routes, tells quiet gray text from decorative color, and notes a first screen with nothing to press.

## 1.0.0

- First version: `build-ui`, `find-ui-references`, `add-ui-motion`, `check-ui`.
