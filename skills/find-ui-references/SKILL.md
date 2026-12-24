---
name: find-ui-references
description: Find real products and websites to base a UI on, measure how they are built (type, color, spacing, radius, buttons, motion) and turn that into mechanisms to copy. Use before designing any page or app screen, when the user names a site to follow ("like Linear", "copy the feel of this"), asks for design inspiration, Dribbble or Awwwards references, or when a design feels generic and needs a real source.
license: MIT
compatibility: The script needs Node 20 or newer and Playwright with Chromium. Reaching live sites needs network access.
---

# Find UI references

A reference is useful when you can say what it does and build that. "Clean like Stripe" is a mood. "Headline 188px at weight 800, line height 0.88, beside a live character that breaks out of its frame" is a mechanism.

## 1. Pick what to look for

**Start with the user.** If they have not named any reference, ask once: which sites or apps should this feel like, and what do they like about them? Take links, screenshots or a plain description. What they name leads, even if you would have chosen something else.

If they have none, or cannot answer, search the internet yourself. Search for the need, not for the style: "clinic booking app case study" finds products, "modern clean website" finds templates. Tell the user which ones you picked and why, so they can object early.

Split the job into questions, and find a reference for each:

- **The page or screen:** who presents this kind of product best?
- **The core interaction:** who solved this exact task? It may be in another industry.
- **The world:** what do people in this field already recognize?
- **Color and energy:** which product here, or next door, would people call good-looking? Note its main colors and how much of the screen they cover. Without this one, builds drift to gray: help pages and articles describe behavior and leave you to invent the looks. Brand guidelines, published design breakdowns and app store pages do give colors. Breakdowns by third parties are often generated, so treat their numbers as a hint unless the product's own site or a screenshot agrees.

Two to four products in total. More than that averages out, which is how generic design happens. Give each one a job, such as "one for the booking flow, one for the landing page", so they never compete for the same decision.

Prefer shipped products over concept shots. Dribbble is good for a color or a composition, but nobody has used those screens, so do not take UX from it. Do not use templates, UI kits or "50 best landing pages" lists as the source; open the products they mention.

## 2. Look at them

Work down this list until you have evidence:

1. **Measure the live site.** From the project folder:

   ```bash
   node <this skill>/scripts/capture-reference.mjs https://example.com https://other.com
   ```

   It saves screenshots and `measurements.md` to `.ui/references/<site>/`: type sizes, weights, tracking, colors by area, radii, buttons, section rhythm, durations and easing. Add `.ui/references/` and `.ui/shots/` to `.gitignore`.
2. **Open it in a browser tool** if you have one, and use it: hover, scroll, open menus, make it narrow. Apps behind a login need this, or the user's own screenshots.
3. **Read about it.** Search for the company's design blog, case studies (Codrops, Apple's "Behind the Design"), published `DESIGN.md` breakdowns, help pages and changelogs with screenshots. Help pages explain interactions better than marketing pages do.

If a site is blocked or shows a bot check, move down the list. Reading a page with a search or fetch tool you are allowed to use is fine; disguising a browser or getting past a check is not. Never describe a site from memory as if you had looked at it: products change, and memory is where the average comes from.

**If you never got to see a reference**, you know its behavior but not its proportions. Say so in `DESIGN.md`, take only what the text states, set sizes and colors yourself with the craft guide (`../build-ui/references/craft.md`), which starts from the real things around the product, and ask the user for a screenshot when they are around. Do not present your own numbers as measured.

**Look at the screenshots.** The numbers tell you what, only the picture tells you why.

## 3. Write down mechanisms

For each reference, write three to six lines like these:

| Weak | Strong |
| --- | --- |
| Bold typography | One three-word headline fills half the first screen; everything else is 20px or less |
| Playful colors | The interface is black on white. Saturated color appears only inside customer content |
| Smooth animations | Hover 120ms, panels 240ms, one 520ms change of color when the step changes |
| Great editor UX | Clicking a word in the script moves the playhead; the script and the timeline are one selection |

Then ask of each line: would it still work with our content? A huge headline needs a short sentence. A wall of moving clips needs clips. Drop what does not fit.

## 4. Record it

Put the result in the References table of `DESIGN.md`, with a link, what was taken, where it is used, and how you know: measured, screenshot or published breakdown. The next person can then check it instead of trusting you.

Copy structure, proportion, behavior and timing. Do not copy logos, illustrations, photos, text, licensed fonts or a layout so exactly that people would confuse the two. If the user asks for a clone of someone else's brand, say so and offer the mechanisms instead.
