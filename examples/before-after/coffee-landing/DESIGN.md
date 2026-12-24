# Kasira design

A visitor notices a working register first. Page chrome stays black, white and quiet so the drinks carry the color.

## References

Live sites were blocked by the network, so nothing here was measured or seen. Values come from published breakdowns and help pages.

| Reference | What we took | Where it is used | How we know |
| --- | --- | --- | --- |
| [Square help: build a cart](https://squareup.com/help/us/en/article/8238-build-your-customer-s-cart-in-the-square-retail-pos-app) | Tap a tile to add, tap the line to change options, one Charge button | Register | Published help page |
| [Square design breakdown](https://www.shadcn.io/design/square/raw) | Black pill buttons 41px, 72px nav, 1200px container, flat surfaces, #f7f6f5 mid band, 80-120px sections | Whole page | Published breakdown (unofficial) |
| [Family style reference](https://styles.refero.design/style/1bcae895-2245-4d33-aa43-1c1e80719554) | Condensed display at -0.03em and line height 1.0-1.1, color only in content, 10px cards, 32px pills | Headlines, drinks | Published breakdown |

## Principles
1. The product works on the page; no screenshot or feature list stands in for it.
2. Color means a drink. Controls are black, white or grey.
3. No claim the product owner has not given: no prices for Kasira, customers, ratings or offline promises.

## Color
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| canvas | #ffffff | #121110 | Page |
| muted | #f7f6f5 | #1c1a19 | Bands, tiles |
| ink | #111111 | #f5f2ee | Text, filled buttons |
| ink-secondary | #5c5955 | #b3ada6 | Supporting text |
| line | #e4e1dd | #34302d | Dividers |

## Type
| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display | Bricolage Grotesque, width 80% | clamp 50-108px | 700 | 0.95 | -0.03em |
| Heading | Bricolage Grotesque | clamp 36-64px | 700 | 1.02 | -0.025em |
| Body | Figtree | 17px | 400 | 1.55 | 0 |
| Control | Figtree | 15-16px | 600 | 1.2 | 0 |

## Shape and layout
- Radius: field 10px, tile 14px, register 24px, buttons pill.
- 1200px wide, 20px side padding on phone. On phone the ticket sits under the menu with a fixed total bar.

## Motion
| Duration | Easing | Use |
| --- | --- | --- |
| 120ms | ease-out | Press, hover |
| 260ms | cubic-bezier(.22,1,.36,1) | Ticket lines, panels |
| 600ms | the same | Drink flies to ticket, receipt prints |

Reduced motion: finished state, no flying dot or printing.

## Words
Counter words: tap, charge, change, receipt. No "seamless", "powerful", "all-in-one".
