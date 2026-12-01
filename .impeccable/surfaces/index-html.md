---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

## Direction contract

THESIS: The page is the paladar's own printed paper menu — cheap paper ground, ink-stamped
labels, dotted-leader menu lines with hand-checked marks — where the offer (criolla + four
other cuisines, a domicilio, horario) reads like a real menu and WhatsApp is the only action
that matters. It refuses the category default: full-bleed food-photo hero over subcopy and a
button, followed by a row of equal icon cards.

OWN-WORLD: Warm paper ground (menú/libreta paper, never white), one ink family
(deep warm brown for text) plus a brief-pinned terracotta ink accent; the ONLY green on the
site lives on WhatsApp actions. Signature elements: dotted leaders between menu name and
meta, rubber-stamp check marks, "PLATO DEL DÍA"-style stamped chips, torn/dashed cut lines as
section dividers like a ticket. Type: Montserrat (self-hosted, display + labels), Inter
(self-hosted, body), both with system fallbacks.

STORY: A mobile visitor from La Habana lands, recognizes a menu in one second, learns what
Paladar 3.2.1 cooks, sees it is open every day 11–10 and delivers, and taps WhatsApp — the
one action — within the first viewport. A scrolling visitor finds the photo grid, the story,
the map and the form. The owner sees craft, not a template.

FIRST VIEWPORT: Full-bleed paper sheet. Masthead lettering "Paladar 3.2.1" with
"Guanabacoa · La Habana" set line, the six specialties as numbered menu lines with dotted
leaders (one line hand-starred), horario chip row, and the primary WhatsApp button stamped
into the first viewport's lower third; secondary text link to the photo grid. No big photo
above the fold.

FORM: candidate 7 of the grounded list — el menú de papel del paladar (paper menu), raised
with two donated disciplines from declined challengers: numbered items with dashed leaders
and tables (sewing-pattern envelope) and flat print pigments as the material ground
(Đông Hồ shell-ground woodblock). Verdicts: all six dealt challengers declined on both axes
(audience identification and product clarity); donations recorded above. seed: c8ebd014fb509edf

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review,
the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Surface

- Scope: `index.html` (single-page landing, mobile-first). Related: `404.html`,
  `robots.txt`, `favicon.svg`, `data/negocio.json`.
- Mode: Persuade (demo de venta: el propietario evalúa; el comensal pide por WhatsApp).
- Audience: comensales de La Habana/Guanabacoa (móvil, WhatsApp-first) + propietario del
  negocio que revisa la demo.
- Action: WhatsApp `wa.me/5359753413` desde hero, nav, contacto y botón flotante.
- Proof: datos reales (servicios, horario, dirección, contactos alternos); sin datos
  inventados; lo desconocido queda "pendiente de confirmar".
- Constraints: vanilla HTML/CSS/JS, GitHub Pages, sin frameworks ni build; galería con
  placeholders (fotos reales no accesibles); TODO(alpha) para fase alpha.
- Memorable moment: el hero como hoja de menú impreso, con el sello del WhatsApp.
- Open: sin fotos reales (placeholder); email del negocio desconocido → el formulario cae a
  WhatsApp hasta confirmar email/Formspree.
