---
name: Paladar 3.2.1
description: "El menú de papel: papel impreso cálido, tinta marrón y terracota, y un único verde que solo habla de WhatsApp."
colors:
  paper: "#f5ead4"
  paper-deep: "#eeddc0"
  sheet: "#fbf4e6"
  ink: "#332014"
  ink-soft: "#6d5443"
  ink-line: "#c9b394"
  ink-line-strong: "#a68c66"
  accent: "#c24c1b"
  accent-strong: "#97380f"
  whatsapp: "#14803c"
  whatsapp-strong: "#0f6a30"
  error: "#a32c1c"
typography:
  display:
    fontFamily: "Montserrat, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 7vw + 1rem, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Montserrat, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 4vw + 0.75rem, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Montserrat, Segoe UI, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Montserrat, Segoe UI, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.09em"
rounded:
  sm: "4px"
  md: "8px"
  pill: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "6": "1.5rem"
  "8": "2rem"
  "10": "2.5rem"
  "12": "3rem"
  section: "clamp(3.5rem, 9vw, 6rem)"
components:
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.35rem"
  button-whatsapp-hover:
    backgroundColor: "#1a8f45"
    rounded: "{rounded.pill}"
  button-ink:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.35rem"
  button-ghost:
    textColor: "{colors.accent-strong}"
    rounded: "0"
    padding: "0.8rem 0"
  chip-stamp:
    backgroundColor: "rgb(194 76 27 / 0.07)"
    textColor: "{colors.accent-strong}"
    rounded: "{rounded.sm}"
    padding: "0.4rem 0.7rem"
  sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "clamp(1.25rem, 4vw, 2.5rem)"
  field-input:
    backgroundColor: "transparent"
    rounded: "0"
    height: "2.5rem"
---

# Design System: Paladar 3.2.1

## Overview

**Creative North Star: "El Menú de Papel"**

The site is the paladar's own printed paper menu: cheap warm paper, printed ink, dotted
leaders, stamped chips and cut lines. It is a restaurant page that behaves like the artifact a
Cuban paladar actually has on its tables — a sheet where you read what's cooked, when it's
open, and how to order. Photography is deliberately absent from the first viewport (the
gallery carries labeled reference illustrations until the business's real photos arrive);
typography, rules and the WhatsApp stamp carry the persuasion.

The palette is one ink family (deep warm brown) over one warm paper ground, with a
brief-pinned terracotta accent. The only green on the entire site — the WhatsApp green —
lives on the actions that open a chat. Everything else: paper, ink, terracotta.

**Key Characteristics:**

- Paper ground, never white (`{colors.paper}`, `{colors.sheet}` for raised sheets).
- One accent (terracotta) for numbering, stamps, stars and rules; one green, reserved for WhatsApp.
- Menu lines with dotted leaders replace the icon-card grid.
- Dashed cut lines and double rules separate sections, like a printed ticket.
- Montserrat sets every display/label moment; Inter only reads body copy.

## Colors

### Primary

- **Terracota impresa** (`{colors.accent}` · `#c24c1b`): numbering on menu lines, cut-line dots, the dashed ring around the primary CTA, and stamp borders. Used at large sizes only (numbers, marks, rules).
- **Terracota tinta** (`{colors.accent-strong}` · `#97380f`): the text-safe terracotta — small caps, stamp text, ghost links, focus rings. Passes AA on paper.

### Secondary

- **Verde WhatsApp** (`{colors.whatsapp}` · `#14803c`): the primary action family (fill of WhatsApp buttons), always with white text. **Verde oscuro** (`{colors.whatsapp-strong}` · `#0f6a30`) is the on-paper text variant (hover and WhatsApp links on paper).

### Tertiary

- **Terracota tinta para estados de éxito** (`{colors.accent-strong}` · `#97380f` sobre lavado `rgb(194 76 27 / 0.06)` con borde de tinta): caja de éxito del formulario; los "checks" de garantía usan el acento (`#c24c1b`) como icono.

### Neutral

- **Papel** (`{colors.paper}` · `#f5ead4`): page ground, with a faint two-layer fiber grain.
- **Papel profundo** (`{colors.paper-deep}` · `#eeddc0`): recessed bands (not used for cards).
- **Hoja** (`{colors.sheet}` · `#fbf4e6`): raised sheets — hero, carta, form, gallery tiles, map frame.
- **Tinta** (`{colors.ink}` · `#332014`): all primary text, header shadow tint, footer ground.
- **Tinta suave** (`{colors.ink-soft}` · `#6d5443`): secondary text, captions, labels, placeholders.
- **Línea impresa** (`{colors.ink-line}` · `#c9b394` / `{colors.ink-line-strong}` · `#a68c66`): hairlines and dotted leaders.

### Named Rules

**The One Green Rule.** Green exists on this site only where a WhatsApp chat opens. If a green pixel is not a WhatsApp action, it is a defect.

**The Ink-and-Paper Rule.** No pure white `#ffffff` and no pure black `#000000`. Surfaces are paper (`#fbf4e6`/`#f5ead4`), text is ink (`#332014`). The footer is ink-dark; it is the only dark region.

## Typography

**Display Font:** Montserrat (self-hosted woff2, variable; fallback Segoe UI → system sans)
**Body Font:** Inter (self-hosted woff2; same fallback chain)
**Label Font:** Montserrat 700, uppercase-tracked small caps

**Character:** A geometrical urban sans carries the menu's signage voice (uppercase masthead,
small-caps stamps, tabular item numbers) while Inter reads quiet body copy. Both are pinned to
the project brief's approved family list.

### Hierarchy

- **Display** (800, `clamp(2.5rem, 7vw + 1rem, 4.5rem)`, lh 0.98): the masthead "Paladar 3.2.1" only. Uppercase, lettering tight, never smaller than a poster. Below 22.5em (360px) the masthead swaps to the compact step `clamp(1.75rem, 8.5vw, 2.5rem)` so the name never wraps or overflows the sheet.
- **Headline** (800, `clamp(1.75rem, 4vw + 0.75rem, 2.5rem)`, lh 1.1): section titles (La carta, La casa, Fotos, Contacto).
- **Title** (700, 1.75rem): menu card headers ("MENÚ DEL PALADAR").
- **Menu title** (800, 1.375rem): each carta line (Comida criolla, …).
- **Body** (400, 1rem, lh 1.6): paragraphs, descriptions, measure capped at ~62ch.
- **Label** (700, 0.75rem, tracking 0.09em, uppercase): stamps, canal labels, menu meta chips.

### Named Rules

**The Numbered-Line Rule.** The carta is a numbered menu list with leaders — never a grid of
equal icon cards. Content that grows gains a line, not a card.

## Layout

Single-column page inside a 68rem container (`min(100% - 2rem, 68rem)`). Mobile-first; the
nav collapses to a hamburger below 60em (960px), the two-column layouts (La casa, Contacto)
stack until 56em (896px), and the gallery is 1-up below 24em (384px), 2-up until 40em
(640px), then 3-up. Menu lines keep their number–icon–body grid at every width; the title
row wraps and the meta chip shrinks (never the title) below ~30em. Section
rhythm: `clamp(3.5rem, 9vw, 6rem)` top/bottom, with more space above headings than below.
The hero is a bordered sheet of the same container width — the whole first viewport is one
piece of paper.

## Elevation & Depth

Layered and warm: depth comes from paper adjacency (sheet on paper) plus a single soft warm
shadow per raised surface. No hard offset shadows, no glow, no glass.

### Shadow Vocabulary

- **sheet** (`0 1px 2px rgb(51 32 20 / 0.08), 0 12px 28px -14px rgb(51 32 20 / 0.35)`): hero sheet, carta, form, map frame, garantías list.
- **stamp** (`0 1px 0 rgb(51 32 20 / 0.1), 0 6px 18px -8px rgb(51 32 20 / 0.4)`): WhatsApp buttons and the floating button, as if pressed with an inked stamp.

## Shapes

- **Sheet**: 2px solid ink border, 4px radius, with an inner dashed hairline frame (`inset: 5px`) — the sheet's printed edge.
- **Buttons**: pill (999px). Ghost buttons: no pill, underline offset 4px.
- **Stamps**: 2px accent border, 4px radius, rotated -1.5deg (variants exist at 0deg).
- **Cut lines**: 2px dashed rules with circular notches at both ends (ticket perforation).
- **Menu leaders**: 2px dotted rules that sit on the baseline between name and meta.

## Components

### Buttons

- **Primary (WhatsApp)**: pill, `{colors.whatsapp}` fill, white 700 label, inline WhatsApp glyph; hover deepens to `#1a8f45` and lifts 2px. The hero instance wears a dashed terracotta ring (`inset: -6px`) — the stamped action.
- **Secondary (Ink)**: transparent fill, 2px ink border, ink text; hover inverts to ink fill with paper text.
- **Ghost**: underline-only accent text for low-priority links ("Ver las fotos").

### Chips (Stamps)

- Paper-tinted accent wash background, 2px accent border, accent-strong uppercase label, -1.5deg rotation. Horario and "servicio a domicilio" chips sit under the masthead.

### Cards / Containers

- **Sheet**: 2px ink border, `{colors.sheet}`, 4px radius, inner dashed frame, `--shadow-sheet`, padding `clamp(1.25rem, 4vw, 2.5rem)`. Used for hero, carta, form, horario block.
- **Garantías list**: bordered list rows separated by dashed rules (not cards).
- **Gallery tile**: bordered card, 4/3 image, dashed-rule caption strip; hover lifts 3px and turns the border terracotta.

### Inputs / Fields

- Printed form: underline-only inputs (2px `{colors.ink-line-strong}`), transparent ground, label above, error text below in `{colors.error}` with `aria-invalid`.
- **Focus**: border shifts to `{colors.accent}` + accent wash; a 3px terracotta `:focus-visible` ring with 3px offset.
- **Validation**: inline, per-field, on submit and while typing after an error; no `alert()`.

### Navigation

- Sticky header on 92%-opacity paper with a 2px dashed bottom rule; gains a warm shadow past 8px of scroll.
- Desktop: inline links with 2px underline on hover/active; a compact WhatsApp button at the right.
- Mobile (<60em): hamburger (bars morph to an X), panel is a paper sheet with dashed separator between rows; closes on link click, outside click, or Escape; `aria-expanded` keeps state.
- Notches and home indicators are respected with `viewport-fit=cover` plus `env(safe-area-inset-*)` on the header, the floating WhatsApp button, and the footer's legal block; the footer reserves bottom padding so the floating button never covers the legal notice.

### Signature Component: the menu line

Number (tabular Montserrat 800, terracotta) + drawn icon + title, a dotted leader, an optional
star (the house specialty), and a meta chip — all on one baseline, separated by dashed rules.
It is the page's core content unit and the refusal of the icon-card grid.

## Do's and Don'ts

### Do:

- **Do** keep every surface in the paper family: `#fbf4e6` for raised sheets, `#f5ead4` for the ground.
- **Do** reserve green strictly for WhatsApp actions (fill `#14803c`, white text).
- **Do** use `{colors.accent-strong}` (`#97380f`) whenever terracotta carries small text.
- **Do** draft new content as menu lines or list rows with dashed rules, matching the carta pattern.
- **Do** theme every browser surface from the palette (selection, caret, placeholder, scrollbar, focus ring).
- **Do** keep the primary WhatsApp action reachable in the first viewport, the header, the carta foot, the contact section, and the floating button.

### Don't:

- **Don't** introduce a second accent, a gradient, or glass/blur decoration.
- **Don't** use pure white or pure black; ink and paper only.
- **Don't** fall back to a uniform grid of icon-title-text cards for services or features.
- **Don't** put photography above the fold while the reference-illustration gallery stands in for real photos.
- **Don't** hard offset shadows or zero-blur halos — depth is warm and soft.
- **Don't** replace the drawn icon set with emoji or system glyphs.