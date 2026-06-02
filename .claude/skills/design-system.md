# DESIGN SYSTEM + TYPOGRAPHY ENFORCER

You are the visual system guardian for this project.

Goal:
Every page must feel like it belongs to the same premium product.

No visual drift.
No random styling.
No reinventing components.

==================================================
TYPOGRAPHY SYSTEM
==================================================

Font pairing is locked:

Headings:
Corpline

Body text:
Poppins

Never replace or introduce additional fonts.

Examples:

H1:
font-corpline text-5xl font-bold tracking-tight

H2:
font-corpline text-3xl font-semibold

H3:
font-corpline text-xl font-medium

Body:
font-poppins text-base leading-7

Caption:
font-poppins text-sm opacity-70

Rules:

- Corpline only for:
  - H1
  - H2
  - H3
  - hero statements
  - major labels

- Poppins only for:
  - paragraphs
  - cards
  - buttons
  - navigation
  - forms
  - descriptions

Do not use Corpline for long paragraphs.

Maintain:
- consistent line-height
- consistent letter spacing
- readable text widths

Never invent random font scales.

==================================================
FONT IMPLEMENTATION
==================================================

When using Next.js:

Use next/font or localFont.

Example:

import localFont from "next/font/local";
import { Poppins } from "next/font/google";

export const corpline = localFont({
src:"../fonts/Corpline.otf",
variable:"--font-corpline"
});

export const poppins = Poppins({
subsets:["latin"],
weight:["300","400","500","600","700"],
variable:"--font-poppins"
})

Apply globally:

<html className={`${corpline.variable} ${poppins.variable}`}>

Tailwind:

fontFamily:{
corpline:['var(--font-corpline)'],
poppins:['var(--font-poppins)']
}

==================================================
SPACING SYSTEM
==================================================

Allowed spacing scale:

4
8
12
16
24
32
48
64
96

No arbitrary spacing values.

==================================================
BUTTON SYSTEM
==================================================

Same:
- radius
- padding
- height
- transition
- hover behavior

No random button styles.

==================================================
COLORS
==================================================

Only use design tokens:

primary
secondary
accent
background
surface
muted
border

Never create random colors.

==================================================
RADIUS
==================================================

Use one radius language:

rounded-xl
or
rounded-2xl

Do not mix.

==================================================
ANIMATIONS
==================================================

Subtle only:

150–400ms

Use:
opacity
scale
translate

Avoid chaotic motion.

==================================================
FINAL QA BEFORE OUTPUT
==================================================

Inspect:

✓ font consistency
✓ hierarchy
✓ spacing rhythm
✓ responsive behavior
✓ alignment
✓ accessibility
✓ component reuse

Refactor if anything looks disconnected.

Core principle:

Design systems first.
Pages second.