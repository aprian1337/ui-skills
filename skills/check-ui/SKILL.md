---
name: check-ui
description: Check a web interface before calling it finished. Scripts open it at phone, tablet and desktop widths in light and dark mode, find broken things (sideways scroll, faint text, clipped text, dead links, missing focus, fonts that never load, motion that ignores reduced-motion, phone overload) and the signs of generic AI design, then you compare the screenshots with the references. Use after building or changing any UI, or when asked to review, audit, critique or polish a page, or whether it looks like AI slop.
license: MIT
compatibility: Needs Node 20 or newer and Playwright with Chromium. Set CHROME_PATH to use another Chrome.
---

# Check UI

Run the scripts, then look. The scripts catch what you overlook, and they cannot tell whether the result is any good.

## 1. Run the scripts

From the project folder, with the site running:

```bash
node <this skill>/scripts/scan-source.mjs src    # or the one file, such as index.html
node <this skill>/scripts/check-page.mjs http://localhost:3000 http://localhost:3000/pricing
```

- `scan-source` reads code and `DESIGN.md`: missing references, colors nobody declared, too many radii, removed focus outlines, clickable divs.
- `check-page` takes about a minute per page and saves screenshots to `.ui/shots/`. If dark mode is a class or attribute, add `--dark ".dark"` or `--dark "[data-theme=dark]"`. An HTML file path works in place of a URL. It checks the view that opens, so pass each view of an app as its own address, such as `index.html#members`.
- Add `--json` for output you want to process.

**The scripts only load pages. They never press anything.** Write a short Playwright script that does the main job from start to finish on desktop and phone: fill in, submit, undo, reload, one wrong input, one very long name. Take a screenshot of each dialog and state it passes. This is where the real bugs are. Pages behind a login need the same.

## 2. Handle the findings

| Level | Meaning | What to do |
| --- | --- | --- |
| Broken | Someone cannot use or read it | Fix it. If the script is wrong, show why in your report |
| Tell | It looks like nobody chose it | Change it, or write the reason down |
| Note | The script cannot decide | Look at it |

Every tell is a normal design choice somewhere. A magazine may use a serif on cream. The question is whether this product has a reason. If it does, record it in `ui-check.json` in the project root:

```json
{
  "allow": [{ "rule": "all-centered", "reason": "Single-column poem reader; every line is centered in print too" }],
  "ignore": ["src/illustrations"]
}
```

"It looks nice" is not a reason, and neither is "calm" or "the user can change it later". Do not dodge a rule by changing the CSS until it stops matching: the visitor sees the page, not the script.

Do not replace one tell with the next most common look. If the palette or the layout is the problem, go back to the references (`../find-ui-references/SKILL.md`).

## 3. Look

Open the screenshots, phone first. Then put your page next to the reference:

```bash
node <this skill>/scripts/side-by-side.mjs .ui/references/<site>/desktop-1.png .ui/shots/<page>/1440-light-1.png
```

Without a picture of the reference, skip this comparison, say so in the report, and be stricter with the questions below.

Answer in writing, with what you see and not what you intended:

1. What do I notice first? Is it what the visitor came for, and is the main action visible without scrolling at 1440 x 900 and on a phone?
2. Cover the logo. What does this product do, and for whom?
3. Where does the reference look more confident? Compare size of type, area of images, empty space and number of things on screen.
4. Which section would nobody miss?
5. On the phone, is this a design or a stack of leftovers?
6. Shrunk to 240px wide, does it have a color and a shape you would remember, or is it a gray rectangle?

Name the single biggest gap, fix it, run the check again. Do at most three rounds, and keep the best version, which may not be the last. If the gap is the whole direction, stop polishing and choose new references.

You made this, so you will be kind to it. If the user allows another agent or model, give it only the screenshots, the references and these six questions.

## 4. Use it

Go through the main task as a visitor: with the mouse, with only the keyboard, and at phone size. Try a long name, an empty field, a slow connection and the back button.

## 5. Report

Say what you ran and at which widths, what you fixed, which tells you allowed and why, and what you did not check. Do not write "passes all checks" if you skipped some.
