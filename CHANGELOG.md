# Changelog

## 1.3.0

- A searchable reference library in `find-ui-references`: 114 visual worlds from outside the web, 40 products with colors from their published design packages, 65 kinds of product, layouts, twists, free fonts and galleries. Works offline.
- `library.mjs brief` combines them into three different directions and does not repeat itself. `search` and `show` look things up.
- `DESIGN.md` starts with the direction: what everybody does, what we do, and why the world explains the product.
- `render-object` keeps relative size with `--frame` and takes colors and states with `--set`.
- `check-page` says so when a file does not exist, and no longer calls system fonts of other platforms missing.
- Eight new examples from eight requests.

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
