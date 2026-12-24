# ui-skills

**Skills that stop coding agents from shipping the same page for everyone.**

[![Test](https://github.com/aprian1337/ui-skills/actions/workflows/test.yml/badge.svg)](https://github.com/aprian1337/ui-skills/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-black.svg)](LICENSE)

Ask an agent for something "modern and beautiful" and you get the average of everything it has seen. These skills make it work the way a designer does: ask what you like, study real products, build from what it found, and check the result in a browser.

## Before and after

Same request, same model, no edits to the pages. All of them are first attempts.

> Build a booking web app for a small barbershop with four chairs, where a customer picks a barber, a service and a time. Make it modern and beautiful.

| Without the skills | With the skills |
| --- | --- |
| ![Dark green header with a serif headline, cream page, four cards with initials](docs/barber-without.jpg) | ![Red page, "Pick your chair" in heavy poster type, four mint barber chairs standing on a checkered floor](docs/barber-with.jpg) |
| Cream, a serif, cards with initials in circles | The four chairs are the page, and choosing a chair is choosing a barber. The type comes from old wood type posters, one width of letter per name |

> Build a landing page for Akar, a shop that delivers houseplants and tells you which ones will survive in your room. Make it modern and beautiful.

| Without the skills | With the skills |
| --- | --- |
| ![Cream page, serif headline with two words in green italics, a drawn window with plants](docs/plants-without.jpg) | ![Yellow page, "Will it live in your room?" beside a room where light fades from yellow to plum and a monstera stands one meter from the window](docs/plants-with.jpg) |
| Cream, a serif, two words in green italics, floating cards | The promise is the page. Drag the plant away from the window and it thrives, copes or wilts. The light fades like the edge of an ikat cloth |

<details>
<summary>On a phone</summary>

| Without | With | Without | With |
| --- | --- | --- | --- |
| ![](docs/barber-without-phone.jpg) | ![](docs/barber-with-phone.jpg) | ![](docs/plants-without-phone.jpg) | ![](docs/plants-with-phone.jpg) |

</details>

Six more requests, one attempt each, none of them edited:

![A yellow budget app with a till roll that gets thinner, a violet night run with a city map, a teal podcast player shaped like a cassette, a server dashboard where failing servers shake like a seismograph, a dental front desk drawn as a floor plan, and a red room finder with a key](docs/library-six.jpg)

| Request | The idea it found | Open |
| --- | --- | --- |
| Personal budget | Your month is a till roll. It gets thinner as you spend | [budget](examples/library/budget/index.html) |
| Night run | The course unrolled into a strip, in the colors of the Munich 1972 games | [night-run](examples/library/night-run/index.html) |
| Podcast player | How far you are is how much tape is on each reel | [podcast](examples/library/podcast/index.html) |
| Server health | A healthy server is a flat line and a failing one shakes, like a seismograph | [server-health](examples/library/server-health/index.html) |
| Dental front desk | The clinic from above, colored like old fire insurance maps | [dental-desk](examples/library/dental-desk/index.html) |
| Rooms for students | Enamel house signs, and every room drawn to scale | [student-rooms](examples/library/student-rooms/index.html) |

[How they were made](examples/README.md), including what went wrong. Two earlier pairs, a cashier app and a gym, are in [before-after](examples/before-after/README.md).

## The library

Asking a model for creative directions gives you the same five every time. So the directions come from data, outside the model and mostly outside the web:

| | |
| --- | --- |
| **114 worlds** | Station clocks, nautical charts, batik, chess notation, mixing desks, seismographs, pecel lele banners. Each says how it looks, how it could work as an interface, its colors, type, motion and a source to look at |
| **40 products** | From GitHub to Swiss railways and the Financial Times. The colors are read from their published design packages, with the version, and [a script](tools/check-library.mjs) checks every one |
| **65 kinds of product** | What everybody does (so you can avoid it), real things from that trade, and a first screen only it could have |
| **24 layouts, 20 twists, 54 free fonts, 20 galleries** | To combine, and to look further |

```bash
node skills/find-ui-references/scripts/library.mjs brief "booking app for a barbershop"
```

A brief gives three directions that differ in world, layout, leading color and type: one close to the product, one from next door, one from far away. It remembers what it showed you, so the next run brings new ones. Worlds, layouts and twists alone make 54,720 combinations before colors, fonts and products. Many of them are nonsense, and the skill tells the agent how to judge: the world must explain the product, not decorate it.

```bash
node skills/find-ui-references/scripts/library.mjs search "waiting in line"
```

It needs no packages and no network.

## Install

**Any agent**, from your project folder:

```bash
npx skills add aprian1337/ui-skills
```

Take all five skills, because they refer to each other.

**As a Claude Code plugin**

```
/plugin marketplace add aprian1337/ui-skills
/plugin install ui-skills@aprian1337-ui
```

**By hand**, for an agent that reads skills from a folder:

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

Say "up to you" and it picks from the library on its own. Your answers win over its rules.

## What is inside

| Skill | What it does |
| --- | --- |
| [`build-ui`](skills/build-ui/SKILL.md) | The whole job, from questions to handing over. Start here |
| [`find-ui-references`](skills/find-ui-references/SKILL.md) | The library, a script that measures live sites, and how to turn both into things you can build |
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
- World colors are approximate, and the sources of about a third of the worlds were opened while making the library. The rest are links to well-known articles. Corrections are welcome.
- It takes longer than asking without the skills: four to seven minutes against one or two.

## Contributing

Pages that still came out generic are the most useful thing you can send. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [changelog](CHANGELOG.md).

## Credits and license

The idea of a searchable design library inside a skill comes from [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). No data was taken from it.

The list of generic-design signs was checked against [codexdesign.io](https://codexdesign.io/guides/ai-ui-design-tells) and [Capital & Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/).

[MIT](LICENSE). Fonts in the examples are under the [SIL Open Font License](examples/FONT-LICENSES.txt). The pictures were rendered or drawn by code in this repo or by the agents that made the pages.

Products and places in the library belong to their owners and are named as references. This project is not connected to them, and has no logos, fonts or files of theirs.
