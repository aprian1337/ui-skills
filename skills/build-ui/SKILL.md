---
name: build-ui
description: Design and build web interfaces that look like a real product team made them, by copying how real products solve the same problem instead of using the model's own taste. Use for any landing page, website, dashboard, editor, web app screen, component or redesign, and whenever someone says the UI looks generic, boring, AI-generated or like "AI slop", asks for a beautiful, modern or premium design, or wants better UX, even if they never say "design".
license: MIT
compatibility: The scripts need Node 20 or newer and Playwright with Chromium.
---

# Build UI

Generic UI is what you get when nobody chooses. Asked for "something modern", a model returns the average of everything it has seen. Banning the average only moves it: forbid purple gradients and you get cream paper with a serif, black with acid green, or warm gray with nothing on it. More taste words do not help either.

What works is evidence. Find products that already solved this problem, work out the mechanism, and build that with the user's own content. Your taste is for choosing between references and noticing when the build falls short of them.

## Workflow

### 1. Understand the job

Read the code, any `DESIGN.md`, the brand assets and the user's words. Then answer in a sentence each:

- Who opens this, and what do they want done in the first ten seconds?
- What can this product show that no competitor could? That is the hero, not a sentence about it.
- What must stay? An existing design system wins over everything below when the task is an extension or a fix. Redesign only what the user asked to redesign.

For a small fix, skip to step 5, follow the existing system, then run step 7 on what you changed.

### 2. Ask the user

For a new page or a redesign, ask before you design. The user knows things no search will find, and a wrong direction costs them a whole round. Ask once, in one message, in their language, using the question tool if you have one. Skip whatever they already told you.

1. **References:** "Which sites or apps should this feel like? Links or screenshots are best. If you have none, I will look for some that fit."
2. **Direction:** offer two or three choices written for this product. Run the library first (step 3) so that they are really different and at least one surprises. Say what each would look like and name a real thing, because people can react to "your savings are a dam, and you see how full it is" but not to "modern". Always leave room for their own words.
3. **Limits:** logo, colors, fonts, photos or content that must be used, and anything they dislike.
4. **Only if it changes the work:** light or dark, how much motion, phone or desktop first.

Then follow the answers:

| They gave | You do |
| --- | --- |
| References | Those lead. Measure them first, and search only for what they do not cover |
| A preference but no references | Search for products that already look and work that way, and show which you picked |
| "Up to you", or nobody is there to answer | Get directions from the library, choose the boldest one that still explains the product, say what you chose and why, and go on |

What the user says about their own taste outranks every guideline in these skills. After that comes what a chosen reference really does. The defaults these skills warn about are only a problem when nothing led to them.

### 3. Get references

Use the `find-ui-references` skill (`../find-ui-references/SKILL.md`). You need two to four real products and, from each, mechanisms you can build, with numbers. The user's own references go first.

Unless those settle the look, run the library that comes with that skill. It gives three directions that differ in world, layout, color and type, and names the look that everyone else uses so you can avoid it:

```bash
node <find-ui-references>/scripts/library.mjs brief "what it is and who it is for, in English"
```

Choose with this rule: the world must explain the product, and a competitor would not have dared. A theme painted over a normal page fails both. Then look on the internet for how good products handle the core task.

Do not start on layout before this. A direction invented first will quietly bend every reference to fit it.

### 4. Write DESIGN.md

Copy [assets/DESIGN.template.md](assets/DESIGN.template.md) to the project root and fill it in. Every value comes from a reference, the brand or the content. Fill the blanks before you write components: later screens stay consistent only because this file exists. If the user asked for a single file, keep it in `.ui/DESIGN.md` instead and say it is there.

Then read it as a stranger. If the product name were removed, could you still tell what the product is? If not, the design is still generic: return to "what can only this product show".

### 5. Prepare the content first

Pages look generic mostly because they have nothing to show. Before styling, collect:

- **Real output of the product:** run it, render it, screenshot it. A working piece of the product beats a picture of it.
- **Real words:** the user's domain, plausible data with uneven lengths, names that fit the audience. Never invent customers, reviews, usage numbers, prices or promises. If a fact is missing, leave the block out and tell the user. Sample data inside a demo or an empty app is fine when the page says it is sample data.
- **Pictures:** use the `make-ui-images` skill (`../make-ui-images/SKILL.md`) to suggest, find or make them. A page or a main screen without any picture is usually the reason it looks dull. This includes tools.
- **Type and icons:** see [references/assets.md](references/assets.md) for free sources and licenses.

### 6. Build

Build the hardest, most specific screen first, then the ones that borrow from it.

- Read [references/craft.md](references/craft.md) for type, color, space, layout and words.
- For tools, dashboards, editors, forms and settings, also read [references/app-screens.md](references/app-screens.md).
- For anything that moves, use the `add-ui-motion` skill (`../add-ui-motion/SKILL.md`). Plan motion with the layout, because it changes the markup.

Build every state a person can reach: loading, empty, error, long text, one item, many items. Use real elements for controls, and make each control do something.

### 7. Check, compare, fix

Use the `check-ui` skill (`../check-ui/SKILL.md`). It has two halves and you need both: scripts find what is broken, and your own eyes compare the screenshots with the references. A page that passes the scripts can still be dull.

### 8. Hand over

Say what you built, which references it follows and what came from each, what you checked, and what is still a guess. Attach desktop and phone screenshots.

## When you are stuck

| Symptom | Usual cause | Do this |
| --- | --- | --- |
| Tidy but forgettable | Everything has the same size and weight | Make the one important thing two or three times bigger, and delete something next to it |
| Looks like a template | Sections explain features instead of showing them | Replace the text with the feature working |
| Correct but dull, one long gray list | Color is only in dots and links, and every row has the same shape | Read the color part of craft.md again. Give color whole blocks, and give the main screen a real picture with the `make-ui-images` skill |
| Busy | Color, borders and labels all compete | Remove color from controls, then borders, then labels |
| Reference looks better and you cannot say why | You copied the look, not the numbers | Measure both and compare sizes, weights, space and image area |
| User says "still slop" | You are adjusting your own idea | Ask which site they wish it looked like, and go back to step 3. Do not polish |
