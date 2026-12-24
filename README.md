# ui-skills

Skills and scripts that help coding agents build web UI worth keeping. They work from one idea: **copy how real products solve the problem, do not trust the model's taste.**

![A tide page with a huge sentence that answers the question, above a curve that is also the surface of the water](docs/tide-desktop.jpg)

This page was built with the skills to try them on a new subject. Its [design record](examples/tide-table/DESIGN.md) says what came from which product. Open [examples/tide-table/index.html](examples/tide-table/index.html) and drag the water.

## The skills

| Skill | What it does |
| --- | --- |
| [`build-ui`](skills/build-ui/SKILL.md) | The whole job, from understanding the product to handing over. Start here |
| [`find-ui-references`](skills/find-ui-references/SKILL.md) | Finds real products, measures them and turns them into mechanisms you can build |
| [`add-ui-motion`](skills/add-ui-motion/SKILL.md) | Motion that explains something and does not crash phones, with code patterns |
| [`check-ui`](skills/check-ui/SKILL.md) | Tests the result in a real browser, then compares it with the references |

## Install

The scripts need Node 20 or newer and Playwright (`npm i -D playwright && npx playwright install chromium`). The skills can be read without them.

**Claude Code**, as a plugin:

```
/plugin marketplace add aprian1337/ui-skills
/plugin install ui-skills@aprian1337-ui
```

**Any agent that reads skills from a folder.** Copy all four, because they refer to each other:

```bash
git clone https://github.com/aprian1337/ui-skills
cp -r ui-skills/skills/* your-project/.claude/skills/   # or .agents/skills/
```

Then ask as usual: "build a landing page for my bakery", "this dashboard looks AI-generated, fix it", "make it feel like Linear".

## The scripts

They work on their own too.

```bash
# How is this site built? Type, colors, radii, buttons, section rhythm, motion, screenshots.
node skills/find-ui-references/scripts/capture-reference.mjs https://example.com

# What is broken, and what looks like nobody chose it? Four widths, light and dark.
node skills/check-ui/scripts/check-page.mjs http://localhost:3000 --dark ".dark"

# The same question for the code and DESIGN.md, without a browser.
node skills/check-ui/scripts/scan-source.mjs src

# Reference and build in one picture.
node skills/check-ui/scripts/side-by-side.mjs reference.png build.png
```

`check-page` and `scan-source` exit with 1 when something needs fixing, so they can run in CI. A deliberate choice that trips a rule goes in `ui-check.json` with its reason.

## Limits

- Rules find defaults and defects. They cannot say that a page is good. The comparison step is not optional.
- Copy rules know English and a little Indonesian.
- Phone load is measured in desktop Chromium. Try heavy pages on a real phone.
- Sites that block automated browsers cannot be measured. The skill says what to use instead.

## Development

`npm install && npx playwright install chromium && npm test`. The tests check that a deliberately generic page is caught and that the example page passes.

The list of generic-design signs was checked against [codexdesign.io](https://codexdesign.io/guides/ai-ui-design-tells) and [Capital & Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/).

MIT licensed. The Overpass font in the example has its own [license](examples/tide-table/overpass-LICENSE.txt).
