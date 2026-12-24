# Deckside design

The first thing you notice is the loaded cassette: how much tape is on each reel is how far you got.

## Direction
- **Everybody does:** dark grid of square artwork, purple, a microphone.
- **We do:** the compact cassette: two reels, a window, a handwritten J-card, spines on a shelf.
- **In this world** the tape on the reels is our listening position, a spine on the shelf is a followed show, the J-card is a show's episode list.
- **Considered and dropped:** Marber paperback covers (says nothing about position); seismogram (no waveform data for feeds); bandana, punched card, receipt (costume only).

## References
| Reference | What we took | Where | How we know |
| --- | --- | --- | --- |
| [Compact cassette](https://en.wikipedia.org/wiki/Compact_Cassette) | 100 x 64 shell, two hubs, label stripes, pack radius grows with area | Deck, spines | library entry; proportions from general knowledge, page blocked, not measured |
| [Pocket Casts](https://support.pocketcasts.com/article/playing-episodes-and-managing-your-queue-ios) | mini player on every screen when something is loaded; unfinished episode stays; Up Next; skip buttons | player bar, queue | help page, not seen |
| [Overcast](https://www.macstories.net/reviews/overcast-redesign-enhances-podcast-navigation-with-an-emphasis-on-playlists-and-recent-episodes/) | "Resume" vs "New" labels; tap art to play; show list below recent | episode rows, home | published review, not seen |

No reference could be screenshotted or measured (network). Sizes below are our own, from craft.md.

## Principles
1. Position is always drawn as tape, never only a percentage.
2. Color comes in whole blocks (deck, spines, labels), not dots.
3. The object is themed; controls are ordinary buttons.
4. Sample shows are labelled as samples.

## Color
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| canvas | #e3f1ed | #0b1b1a | page |
| card | #fffdf7 | #132927 | J-card lists |
| ink | #10302d | #eef4ea | text |
| ink-2 | #456260 | #a3bdb8 | supporting text |
| deck | #2a9d8f | #1c6e65 | deck block |
| label | #f3ead6 | #f3ead6 | cassette label |
| accent | #f26a2e | #f57c45 | play, position |

From the cassette entry: stripe teal, label cream, stripe orange, red, smoke. Alternative considered: red-dominant; dropped because it reads as "on air" like everyone else.

## Picture
An SVG cassette of the loaded episode. Data: pack radii, label colors and title.

## Type
Barlow Condensed 700 (display 40-64, headings 26), Barlow 400/600 (body 16, control 15), Caveat 700 only for the handwriting on the label.

## Shape and layout
Radius 6 (field), 12 (card), 22 (deck), pill. Width 1180, sides 28 / 16. Phone: deck first, tab bar plus mini player at the bottom.

## Motion
120ms press; 260ms panels; reels turn while playing (inner reel faster); tape swap 420ms once. Reduced motion: reels do not turn, radii still update.

## Words
Plain verbs: Resume, Follow, Play next. No "content", no "discover amazing".
