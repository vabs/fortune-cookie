---
name: Fortune Cookie Generator
description: A one-page matchbox label with a giant flat cookie you snap in half to read a fortune.
colors:
  ground: "#f25c9a"
  shell: "#ffc21a"
  over: "#f0561d"
  key: "#3a1240"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Jost, Futura, 'Century Gothic', sans-serif"
    fontSize: "clamp(1.25rem, min(7vw, 8vh), 2.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Jost, Futura, 'Century Gothic', sans-serif"
    fontSize: "clamp(1.35rem, min(5vw, 6vh), 2.4rem)"
    fontWeight: 600
    lineHeight: 1.2
  label:
    fontFamily: "Jost, Futura, 'Century Gothic', sans-serif"
    fontSize: "clamp(1.2rem, 1.9vw, 1.6rem)"
    fontWeight: 600
    lineHeight: 1.1
rounded:
  none: "0"
components:
  button-break:
    backgroundColor: "{colors.key}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.7em 1.5em 0.75em"
  button-break-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.key}"
  fortune-slip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.key}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.7em 1.1em"
    width: "min(86vw, 720px, max(130vh, 20em))"
---

# Design System: Fortune Cookie Generator

## Overview

**Creative North Star: "The Matchbox Label"**

The whole screen is one printed label: a hot pink ground, an oversized flat cookie, and the page name in small, heavy geometric lettering. Everything looks like a few solid inks laid on paper. There are no panels, navigation or supporting copy.

Motion belongs to the object. The cookie strains, squeezes, snaps and drops crumbs, and the fortune unfurls from the break. The lettering and the button's position hold still while it happens.

**Key Characteristics:**
- Five flat inks, each a solid fill
- One illustration at poster scale
- One type family in two weights
- Square-cornered controls against a curved cookie
- Physical motion on the cookie, stillness everywhere else

## Colors

Four loud, saturated inks and white, used as solid fills.

### Primary
- **Hot Pink Ground** (`ground`): the full-page background, browser theme colour and icon background.
- **Yolk Yellow** (`shell`): the cookie's front face, most crumbs, and selected text.

### Secondary
- **Red-Orange Overprint** (`over`): the cookie's back shell, fold shadow, broken edges and every third crumb. It is drawn as opaque shapes, not blended.

### Neutral
- **Plum Key** (`key`): all lettering on pink or white, the button, the slip's border, the cookie's pocket and the selection background. It does the work of black.
- **Paper White** (`paper`): the slip, the cookie's paper tab and highlight, button text, the button's hover fill and the focus outline.

### Named Rules
**The Five Inks Rule.** Every shape is a solid fill of one of the five inks. Shade comes from a second ink, never a tint or gradient.

**The Key Ink Rule.** Plum prints last. Lettering sits above the cookie wherever the two overlap.

## Typography

**Display Font:** Jost (with Futura, Century Gothic, sans-serif)
**Body Font:** Jost, same stack

**Character:** Heavy geometric sans in the Futura line. It is self-hosted (Latin only) and declared for weights 600 to 800; nothing is set lighter than 600.

### Hierarchy
- **Display** (800, `clamp(1.25rem, min(7vw, 8vh), 2.5rem)`, 1): the page name only, on one line unless browser text is enlarged.
- **Body** (600, `clamp(1.35rem, min(5vw, 6vh), 2.4rem)`, 1.2): the fortune, centred and balanced, at most 24em wide. On tall, narrow screens it is `clamp(1.25rem, min(6.2vw, 3.2vh), 2.4rem)`.
- **Label** (600, `clamp(1.2rem, 1.9vw, 1.6rem)`, 1.1): the button. On tall, narrow screens it is `clamp(1.3rem, 4vw, 2rem)`.

All text is in sentence or title case.

## Layout

One full-height screen with the cookie centred. "Fortune Cookie Generator" sits on one line at the top left, inset `min(48px, 5vw)` from the side and `min(40px, 5vh)` from the top.

The cookie is `min(1040px, 74vw, 112vh)` wide. The slip's bottom edge sits 52% down the cookie and the button starts 77% down, under the arch. Sizes are capped against viewport height as well as width.

One adjustment follows the screen's shape, not device widths:
- **Portrait** (aspect ratio 4/5 or narrower): the cookie widens to `min(94vw, 80vh)`. The slip's bottom edge rises to 22% down the cookie, into the space under the title, so the break stays in view. The button moves 28px below the cookie.

**The Clear Title Rule.** The slip never covers the page name. Title, slip and button sit in page flow, so when space runs out the page grows and scrolls instead of overlapping or shrinking text.

## Elevation & Depth

Flat, with no shadows, blur or gradients. Depth comes from overlap and ink order: pink, cookie, slip, plum lettering.

## Shapes

The cookie is all broad curves, broken along a jagged line. Crumbs, button and slip are square-cornered rectangles. The slip carries the only border (4px plum) and rests tilted at -2 degrees; the button and lettering stay level.

## Components

### Break Button
- **Shape:** square corners, no border, one line of text.
- **Default:** plum fill with white text.
- **Hover:** inverts to white fill with plum text over 160ms.
- **Active:** scales to 0.96.
- **Focus:** 4px white outline, offset 4px.

### Cookie
- **Build:** inline SVG of two clipped halves that show no seam at rest. The drawn cookie also takes presses, whole or broken; the bare ground around it does nothing, so a stray tap cannot replace a fortune. The button is the accessible control.
- **Load:** the overprint and highlight slide into register over 900ms.
- **Hover:** each half strains 1.6 degrees apart.
- **Break:** a 110ms squeeze, then the halves part and turn 17 degrees over 620ms. Each moves 52 units of the 400-unit drawing, or 26 in portrait. Meanwhile twelve crumbs arc and fall for 1000ms.
- **Repeat:** the old cookie and slip fall away in 340ms as a new cookie drops in; it snaps 440ms after the press.
- **Easing:** the settling curve is `cubic-bezier(0.16, 1, 0.3, 1)`.

### Fortune Slip
- **Style:** white paper, plum text, 4px plum border, laid across the broken halves, or above them in portrait.
- **Entrance:** unfurls from its centre over 520ms, starting 140ms after the snap.
- **Reading time:** further presses are ignored until the slip is fully open (770ms on the first break, 1100ms on repeats, 240ms with reduced motion).

### Reduced Motion
The cookie appears already parted, crumbs and the falling cookie are removed, and the slip fades in over 240ms.

## Do's and Don'ts

### Do:
- **Do** build new artwork from solid shapes in the five inks.
- **Do** cap large sizes by viewport height as well as width.
- **Do** time break effects from the snap, so squeeze, crumbs and slip stay in step.
- **Do** give every new movement a reduced-motion state that still shows the fortune.

### Don't:
- **Don't** add shadows, gradients or blur.
- **Don't** round the corners of the button or slip.
- **Don't** set type lighter than 600, the lowest weight the page declares.
- **Don't** set text in white directly on the pink ground; white text sits on plum.
