---
name: Mitra Constructions
description: A shaded measuring cloth for a West Bengal rooftop and electrical firm.
colors:
  ground: "#12110f"
  field: "#1a2420"
  chalk: "#f4ece3"
  ink: "#ddd2c4"
  brass: "#d4b483"
  pin: "#d4b483"
  rule: "rgba(244, 236, 227, 0.28)"
typography:
  display:
    fontFamily: "Commissioner, Arial Narrow, sans-serif"
    fontSize: "clamp(3.1rem, 7vw, 6rem)"
    fontWeight: 300
    lineHeight: 0.96
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Commissioner, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.4rem)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Commissioner, Arial Narrow, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Commissioner, Arial Narrow, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.02em"
  question:
    fontFamily: "Commissioner, Arial Narrow, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.03em"
  caption:
    fontFamily: "Commissioner, Arial Narrow, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
rounded:
  none: "0px"
spacing:
  margin: "clamp(1.25rem, 4vw, 4.5rem)"
  section: "clamp(5.5rem, 12vh, 8.5rem)"
  stack: "0.9rem"
components:
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.chalk}"
    rounded: "{rounded.none}"
    padding: "0.75rem 0"
  button-line-hover:
    backgroundColor: "transparent"
    textColor: "{colors.pin}"
    rounded: "{rounded.none}"
    padding: "0.75rem 0"
  input-line:
    backgroundColor: "transparent"
    textColor: "{colors.chalk}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0 0.55rem"
---

# Design System: Mitra Constructions

## Overview

**Creative North Star: "The roof, measured"**

The page is a length of cloth in a shaded room. Nothing is cut until it is measured. Lines of unequal length carry the offer: the roof, the load, the scheme step. The visit is the end of the longest line, not a banner.

The personality is a dealer’s quiet and a tailor’s care. Density is low. Colour stays inside chalk, dust, and a muted pin. Motion is one line drawing itself, then small state changes on the same ink. West Bengal is in the sentences, in English.

**Key Characteristics:**

- One gothic face, Commissioner, light for display and regular for reading
- Hairline rules instead of boxes
- Unequal line lengths as the component
- Three photographs in one late-light grade: the terrace, the parapet, the stair board
- Brass for the visit and the scheme field; no sun yellow
- Text stays visible before any motion

## Colors

A shaded ground, chalk for what is being read, and a warmer pin for marks that are not the main sentence.

### Primary

- **Chalk** (#efe8dc): Headings, the active rule, and the words a person must read first.

### Secondary

- **Brass** (#d4b483): The visit control, the shortest measure, table headers, step names, and errors. On the photograph it sits on a dark ground so it stays readable. Hover fills the control with brass and sets the words in the night plaster.

### Neutral

- **Night plaster** (#12110f): The page.
- **Verandah** (#1a2420): The scheme section, a full field of colour.
- **Ink** (#ddd2c4): Body sentences.
- **Rule** (rgba(239, 232, 220, 0.34)): Dividers, input underlines, and rules that are not the active measure.

### Named Rules

**The Same Ink Rule.** Progress, hover, and the current step change weight or which line is chalk. They do not introduce a new hue.

## Typography

**Display Font:** Commissioner (with Arial Narrow, sans-serif)
**Body Font:** Commissioner (with Arial Narrow, sans-serif)

**Character:** One face. Light weight does the luxury. Regular weight does the measuring. Numbers in the subsidy table use tabular figures.

### Hierarchy

- **Display** (300, clamp(3.1rem, 7vw, 6rem), 0.96): The first line only, held to about eleven characters.
- **Headline** (300, clamp(2rem, 4vw, 3.4rem), 1.05): Section headings, held to about 16 characters so they break like a label.
- **Body** (400, 1.0625rem, 1.5): Sentences, at most 68 characters wide.
- **Label** (400, 1rem, −0.02em): The visit control, step names, and field names.

### Named Rules

**The One Pencil Rule.** Do not add a second typeface for “technical” numbers or for a logo.

## Layout

The first screen is a full viewport. The firm name sits on a hairline at the top. The three measures sit at the bottom. Later sections share the same side margin, `clamp(1.25rem, 4vw, 4.5rem)`, and open with `clamp(5.5rem, 12vh, 8.5rem)` of space above the heading. Reading copy stops at 68ch. The scheme list and the subsidy table may run wider, up to about 52rem and 46rem. Below 720px the navigation stacks, each measure becomes one column, and the shorter rules run the full width so nothing is clipped.

## Elevation & Depth

No shadows. Depth is the difference between a full chalk rule, a shorter rule, and a faint divider. The ground does not lift.

**The Flat Cloth Rule.** Do not float a card or a button off the cloth.

## Shapes

Corners are square (`0`). A control is an underline. A field is an underline. A selected choice is a longer, thicker underline. Nothing is a pill, a circle, or a clipped photograph.

## Components

### Buttons

- **Shape:** Square, no fill. The shape is the bottom border.
- **Primary:** Chalk text, 1px chalk underline, transparent ground, about `0.75rem 0` of padding, at least 44px tall.
- **Hover / Focus:** The text and the line shift to pin. Focus is a 1px chalk outline, 4px outside the control. Disabled text is ink, and the line falls back to the faint rule.

### Inputs / Fields

- **Style:** Transparent, square, chalk text, faint rule along the bottom, caret in chalk.
- **Focus:** The shared 1px chalk outline.
- **Error / Disabled:** The error is a pin sentence under the field that names what to enter. The submit control waits in ink while the note is prepared.

### Navigation

The firm name is on the left. Three text links sit on the right, or underneath on a narrow screen. Links are chalk, with no fill. Hover adds a pin underline. The bar is a faint rule, not a solid band.

### The measure

The signature. A heading, an optional sentence, and a rule. The first rule is full width and draws once from the left. The second is 64% wide. The third is 38% wide and uses the pin. The visit control sits at the end of the first measure. Reduced motion shows every rule already drawn.

### The step

A name in pin and a sentence in ink, divided by faint rules. Hover or keyboard focus brings that row to chalk. The other rows stay readable.

## Do's and Don'ts

### Do:

- **Do** keep the visit at the end of a line.
- **Do** let line length carry importance.
- **Do** keep body text at ink `#ddd2c4` or lighter on the ground `#12110f`.
- **Do** write scheme figures as the government’s, and point to the national portal.

### Don't:

- **Don't** use a sun yellow, a leaf green, or a filled button.
- **Don't** open with a stock smile, a sun icon, or a row of equal photographs.
- **Don't** lay the page out as equal cards of icon, heading, and text.
- **Don't** call a generated photograph a completed Mitra project.
- **Don't** invent a phone, address, price, or installation count.
- **Don't** add a second accent hue.
