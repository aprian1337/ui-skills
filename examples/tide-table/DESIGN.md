# Low Water design

The first screen answers one question: can I get my boat over the bar right now? The sky and the water carry all the color. Everything below them is quiet.

Low Water is an invented product, made to try these skills. Its tides are calculated from sample values, so do not sail by them.

## References

| Reference | What we took | Where it is used | How we know |
| --- | --- | --- | --- |
| [Tide Guide](https://developer.apple.com/news/?id=4r9b23wx) | The answer comes first ("low in 2 hours and 54 minutes"). One smooth curve for the day with a dot on the current moment. Each day gets its own small curve. Colors follow the sky through the day | First screen, week | Published feature with described screens |
| [Surfline](https://screensdesign.com/showcase/surfline-wave-surf-reports) | A scrubber along the bottom of the picture moves the whole view through time. Its reviewer calls the spot page overwhelming, so secondary data stays out of the first screen | Dragging the curve | Published breakdown of the screens |
| [Jitter](https://www.webdesignhot.com/design.md/jitter/) | Near-black on white outside the picture, headings at weight 800 with tight tracking, durations of 120, 240 and 520 ms | Type, week, motion | Published breakdown, not measured |

## Principles

1. **Answer, then evidence.** The headline is a sentence a skipper would say. The curve proves it.
2. **The chart is the picture.** The curve is the surface of the water. There is no separate illustration and no card around it.
3. **Color means time of day.** Outside the picture there is one accent, for hours that are deep enough.

## Color

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `canvas` | `#ffffff` | `#0c1319` | Page |
| `muted` | `#eef2f4` | `#1a242d` | Tracks behind the small curves |
| `ink` | `#08121c` | `#f1f5f7` | Text |
| `ink-secondary` | `#47565f` | `#a9b8c1` | Supporting text |
| `accent` | `#0b7285` | `#58c4d6` | Hours with enough water, slider, focus |
| `shallow` | `#9db0ba` | `#465764` | Hours without enough water |

Sky by hour: night `#13213a`, dawn `#f2b48c`, day `#bfe1ee`, dusk `#ee9a76`. Water: night `#0a1424`, dawn `#3d6470`, day `#1d6a80`, dusk `#4a4f66`. The page blends between them.

## Type

Overpass, from the lettering of road and harbor signs, for everything. Figures are tabular.

| Role | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Answer | 52 to 128px | 800 | 0.95 | -0.04em |
| Heading | 36 to 60px | 800 | 1 | -0.035em |
| Day, value | 20px | 700 | 1.2 | -0.01em |
| Body | 18px | 400 | 1.5 | 0 |

## Shape and layout

- The picture touches the edges of the window. Nothing in it is boxed.
- Content width 1200px, side padding 40px, 20px on a phone.
- Radius: 6px on the small curves, full on the slider.
- On a phone, a day in the week becomes two lines, with the crossing times under the curve.

## Motion

| Duration | Easing | Use |
| --- | --- | --- |
| 120 ms | ease-out | Hover and press |
| 520 ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Returning to now |
| Direct | none | Dragging: water, sky and sentence follow the finger |

With reduced motion, returning to now is instant. Nothing loops.

## Words

Short, spoken, no jargon beyond "draught". Times on a 24-hour clock, heights in meters.
