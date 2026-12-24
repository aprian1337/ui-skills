# ui-skills

**Skills that stop coding agents from shipping the same page for everyone.**

[![Test](https://github.com/aprian1337/ui-skills/actions/workflows/test.yml/badge.svg)](https://github.com/aprian1337/ui-skills/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-black.svg)](LICENSE)

Ask an agent for something "modern and beautiful" and you get the average of everything it has seen. These skills make it work the way a designer does: ask what you like, study real products, build from what it found, and check the result in a browser.

## Before and after

Same request, same model, no edits to the pages.

> Build a landing page for Kasira, a cashier app for small coffee shops. Make it modern and beautiful.

| Without the skills | With the skills |
| --- | --- |
| ![Cream page, serif headline with one part in brown, a pill label, emoji tiles in a tablet frame](docs/coffee-without.jpg) | ![White page, huge condensed headline "Tap the drink. Take the money." above a large working register with drawn drinks](docs/coffee-with.jpg) |
| Cream, a serif, a pill label, emoji, then six equal feature cards | The register is the page. Tap a drink and it lands in the order; the receipt and the day's total follow |

> Build a dashboard for the owner of a small gym to manage members and class bookings. Make it modern and beautiful.

| Without the skills | With the skills |
| --- | --- |
| ![Dark navy dashboard with purple gradients, four number tiles and a bar chart](docs/gym-without.jpg) | ![Turf green front desk screen with a large 17:30, a yellow kettlebell standing out of its panel, and one tile per person booked](docs/gym-with.jpg) |
| Dark navy, purple gradient, four number tiles, a chart | The next class is the page. Tap a name and the tile turns yellow. Turf green and kettlebell colors come from a gym floor, and the kettlebell is rendered from code |

<details>
<summary>On a phone</summary>

| Without | With | Without | With |
| --- | --- | --- | --- |
| ![](docs/coffee-without-phone.jpg) | ![](docs/coffee-with-phone.jpg) | ![](docs/gym-without-phone.jpg) | ![](docs/gym-with-phone.jpg) |

</details>

`check-page`, the script in this repo, on the same four pages:

| Page | Broken | Signs of generic design |
| --- | --- | --- |
| Coffee, without | 1 | 7 |
| Coffee, with | 0 | 0 |
| Gym, without | 1 | 3 |
| Gym, with | 0 | 0 |

The gym page is the pick of the last two runs, after earlier versions of the skills gave results that were too plain. The other pages are first attempts. [How they were made](examples/before-after/README.md) has the full count.

The "with" agents could run that script while they worked, so treat this as a check of the script more than a score. The pictures are the evidence. All four pages are in the repo, so open them and judge.

## Install

**Claude Code**

```
/plugin marketplace add aprian1337/ui-skills
/plugin install ui-skills@aprian1337-ui
```

**Any other agent that reads skills from a folder.** Copy all five, because they refer to each other:

```bash
git clone https://github.com/aprian1337/ui-skills
mkdir -p your-project/.agents/skills
cp -r ui-skills/skills/* your-project/.agents/skills/
```

The scripts need Node 20 or newer and Playwright in your project:

```bash
npm i -D playwright && npx playwright install chromium
```

## Use

Ask the way you always do: "build a landing page for my bakery", "this dashboard looks AI-generated, fix it", "make it feel like Linear".

The agent first asks you a few things:

- **Which sites or apps should it feel like?** Links or screenshots. If you have none, it searches for products that fit what you need and tells you which ones it picked.
- **Which direction do you like?** Two or three choices written for your product, each tied to something real you can look at.
- **What has to stay, and what do you dislike?**

Say "up to you" and it goes ahead on its own. Your answers win over its rules.

## What is inside

| Skill | What it does |
| --- | --- |
| [`build-ui`](skills/build-ui/SKILL.md) | The whole job, from questions to handing over. Start here |
| [`find-ui-references`](skills/find-ui-references/SKILL.md) | Finds real products, measures them and turns them into things you can build |
| [`make-ui-images`](skills/make-ui-images/SKILL.md) | Suggests pictures that fit, finds free ones and keeps the credits, or renders 3D objects from code |
| [`add-ui-motion`](skills/add-ui-motion/SKILL.md) | Motion that explains something and does not crash phones, with code |
| [`check-ui`](skills/check-ui/SKILL.md) | Tests the page in a real browser, then compares it with the references |

The scripts also work on their own:

```bash
# How is this site built? Type, colors, radii, buttons, rhythm, motion, screenshots
node skills/find-ui-references/scripts/capture-reference.mjs https://example.com

# Which free pictures are there? CC0, public domain and CC BY, on one sheet, with credits
node skills/make-ui-images/scripts/find-images.mjs "bread oven" --shape wide

# A lit 3D object on a transparent background, described in 20 lines. Needs `npm i -D three`
node skills/make-ui-images/scripts/render-object.mjs skills/make-ui-images/assets/object.example.mjs --sheet

# What is broken, and what looks like nobody chose it? Four widths, light and dark
node skills/check-ui/scripts/check-page.mjs http://localhost:3000 --dark ".dark"

# The same question for your code and DESIGN.md, without a browser
node skills/check-ui/scripts/scan-source.mjs src

# Reference and build in one picture
node skills/check-ui/scripts/side-by-side.mjs reference.png build.png
```

![A red coffee cup on a saucer, rendered from six angles](docs/cup-angles.jpg)

`check-page` and `scan-source` exit with 1 when something needs fixing, so they fit in CI. If you break a rule on purpose, write the reason in `ui-check.json` and it passes.

## Why references

Lists of forbidden looks do not fix generic design. Forbid purple gradients and the model moves to cream paper with a serif, or black with acid green, or royal blue. It is still picking the most likely answer.

A real product gives it something better to follow: not "bold typography" but "one three-word headline fills half the first screen, and everything else is 20px or less". The skills copy how something works and never logos, pictures or text. Each choice goes into a `DESIGN.md` with its source, so the next page follows the same rules.

[Another example](examples/tide-table/index.html), made while writing the skills: a tide page where the chart is the water.

![A sentence that answers the question, above a curve that is also the surface of the sea](docs/tide-desktop.jpg)

## Limits

- The scripts find defects and defaults. They cannot tell you a page is good.
- Some sites block automated browsers. The agent then works from screenshots you give it or from published material, and says so.
- `find-images` has only been tested against a local copy of the image sites' answers so far. Please open an issue if a live search fails.
- Phone load is measured in desktop Chromium. Try heavy pages on a real phone.
- The wording checks know English and a little Indonesian.
- It takes longer than asking without the skills: about five times as long for the coffee page, and seven minutes for the gym.

## Contributing

Pages that still came out generic are the most useful thing you can send. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [changelog](CHANGELOG.md).

## Credits and license

The list of generic-design signs was checked against [codexdesign.io](https://codexdesign.io/guides/ai-ui-design-tells) and [Capital & Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/).

[MIT](LICENSE). Fonts in the examples are under the SIL Open Font License.
