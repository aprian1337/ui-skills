# Craft

These are starting points for when a reference does not answer the question. A measured reference wins over any number here.

## Hierarchy

Squint at the screen. One thing should stay readable, and it should be the thing the visitor came for.

- Make big things clearly big. Neighboring levels need a ratio of about 1.5 or more, or a clear change of weight. Slightly bigger reads as a mistake.
- Emphasize by quieting the neighbors before you make the subject louder.
- Use one filled button per screen for the next step. Other actions are gray, outlined or plain text.
- Say each thing once. A label above a heading that repeats the heading is noise.

## Type

- One display family and one text family are enough. Pick them for the product: look at what the references use and find a free family with the same proportions, not the same mood word.
- Large type needs tighter tracking (about -0.02 to -0.05em) and line height near 0.9 to 1.1. Body text wants 1.45 to 1.65 and 45 to 75 characters a line.
- Set display size from the longest real headline and test it at 390px. Short headlines can be enormous, long ones cannot.
- Use tabular figures where numbers change or line up in columns.
- Load the fonts for real, with a similar fallback, and check that they arrived.

## Color

Off-white, black text and a few small colored dots is not restraint. It is the default that replaced the purple gradient, and people read it as dull. Decide how much color there is before you decide which.

**1. Who carries the color?**

| The first screen has | Then |
| --- | --- |
| Photos, video, artwork, products | Keep the interface neutral and give that content most of the area |
| Only names, times, numbers and text | The interface has to carry it. Fill whole blocks, a whole side or the whole page with color |

Most tools are in the second row. Quiet neutrals work for a product with rich content or a famous brand, and leave everything else looking like a wireframe.

**2. Where do the colors come from?** Look at the real thing: its materials, places, signs, packaging, uniforms, equipment. A ferry has safety orange and deck green; a post office has the pink of customs forms. List five such things with their colors, then pick:

- one **dominant** color, covering a quarter or more of the first screen;
- one **partner** that is clearly different in lightness as well as hue;
- one **spark**, small, for the thing that matters most now;
- an ink that is a very dark version of the dominant color, and plain white or a tint you can defend.

Blue between royal and indigo is not a choice unless the user's brand is that blue. It is where models land when asked for color, whatever story is told about it afterwards, so people have seen it on every generated dashboard. If your list leads to it, take the next thing on the list. Write down two palettes with different dominant hues before you settle, and pick the one a competitor would not have.

**3. Mix them until they belong together.** Pure red, blue, yellow and green side by side look like toys or a chart library, and every hue at full strength on white looks like a template. Nudge every color toward the same light: warmer or cooler, a little darker or dustier. Vary lightness a lot, so that one is deep, one is middle and one is pale. Pairs with some surprise stay in memory; pairs you have seen on ten other sites do not. Two or three hues in large areas are plenty; when more kinds need a color, use tints and shades of those.

**4. Give each color a job.** If a color stands for a kind of thing, show it as the whole block and not as a dot beside the text. A meaning worth coding is worth seeing from across the room.

**5. Look at it small.** Shrink the first screen to 240px wide. Is there a shape and a color you would recognize tomorrow? If it is a gray rectangle with specks, go back to 1.

- Copy saturation and area from a reference, not only hue. The same blue is a different design at 2% and at 40%.
- Colored blocks still need readable text: dark ink on light and middle tones, white only on deep ones.
- Dark mode is a second palette, not an inversion. Lift surfaces with lighter tones and soften saturated colors.
- A gradient needs something to represent: sky, heat, depth, time.

## A picture

Type and rectangles alone get dry, in tools as well. Give the main screen one thing to look at that belongs to this product and no other: a photo, a piece of real output, or an object from its world. A pharmacy could show the pill box filling up over the day, a bakery its shelf emptying. The `make-ui-images` skill finds photos with free licenses and renders 3D objects.

- Rows of rounded rectangles with names in them are a layout, not a picture. So is an icon repeated in every tile. One large object that changes as the data changes is what people remember.
- Tie it to live data where you can, so that it informs and is not wallpaper.
- Make it large, crop it with nerve and let it touch an edge or overlap its frame.
- A lit photo or render has depth that flat shapes do not. Use SVG for diagrams and for parts that change with data, and combine the two when you need both.

## Space and layout

- Space inside a group must be visibly smaller than space between groups. Try that before adding a border or a card.
- Use a card only when the thing is an object people open, move or compare.
- Align to a few strong edges. Text starts at the left edge unless it is one short line standing alone.
- Avoid monotony inside a screen too. If every row has the same height, weight and shape, the eye finds nothing. Use at least three kinds of form, such as one very large figure, a field of blocks, and a quiet list.
- Vary the sections. Next to each other they should differ in at least two of these: height, density, background, media side, number of columns.
- Let something break the grid once: a figure standing in front of its frame, a picture running off the edge. Once.
- Use at most five radii and about eight text sizes. Radius grows with the object: small on a field, larger on a panel. A nested corner is the outer radius minus the gap.

## Phone

Design the phone version, do not just let columns stack.

- Decide what comes first when only one thing fits.
- Side panels become a bottom bar or a sheet. Tables become rows with the key value large.
- Controls people use often are at least 44px, within reach of the thumb.
- Hover does not exist. Anything it revealed needs another way in.

## Words

- The headline says what people can do here that they could not do before, in words they would use.
- Buttons name the result: "Export video", "See today's tides".
- Errors say what happened and what to do next.
- Empty screens show what will be here and offer the one action that starts it.
- Test each sentence: if a competitor could paste it on their page, replace it with something only this product can say.
- Follow the language and tone the user's product already has.
