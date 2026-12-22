# Morphera Home — Design System v2

Redesign v2 (2026-12-22). The v1 design was scrapped on Varun's feedback; only the
verified content/facts were kept. Old version restorable at commit `ee34782`.

Direction: DTC editorial. The product and its dimensions are the design. One idea
per section, huge type, hairline rules instead of card boxes, a single ember accent.

## Research annotations (why it looks like this)

- **Product spotlight** — DTC kitchen brands lead with one hero product shot at
  large scale, not a grid of cards. The hero is asymmetric: giant type left,
  product image bleeding to the right/bottom edge, so the liner is the first
  thing seen, not decoration around text.
- **Hierarchy** — one dominant element per viewport. Headlines are set at
  display size (Archivo 800, uppercase, tight tracking); everything else steps
  down hard (mono labels, quiet body text) so the eye lands in one place.
- **Whitespace** — generous section padding and narrow text measures. Empty
  bone-coloured space is what makes a two-product range feel premium instead of
  thin; sections are separated by hairlines, not boxes or shadows.
- **60-30-10 colour** — ~60% bone/paper neutrals, ~30% ink (type, dark section,
  footer, matte-black product), ~10% ember, used only for the serif accent word,
  primary CTA, numerals and the closing CTA band. One accent, never two.
- **Data as design** — the real dimensions (Ø220 mm, 22×23 cm, 60 mm deep) are
  set in display type in the spec rail under the hero. Specs are the strongest
  honest selling point this product has, so they get headline treatment instead
  of hiding in a table.
- **Variant specs near CTA** — on product pages the size/fit rows sit directly
  above the WhatsApp enquiry button, so the fit check happens at the moment of
  decision. Every product CTA repeats "check basket dimensions first".
- **Serif italic accent** — one Instrument Serif italic word per headline
  ("rinse.", "square?", "fast.") breaks the uppercase block and gives the brand
  a voice without extra colour or graphics.
- **No invented proof** — no prices, ratings, testimonials, stats or heat
  rating anywhere. Material/Amazon claims are always qualified "as stated on
  Morphera Home product artwork". Trust comes from exact dimensions and a
  direct WhatsApp line, not badges.

## Palette

| Token | Value | Use |
|---|---|---|
| `--bone` | `#ece5d8` | page background |
| `--paper` | `#f6f1e7` | raised surfaces, text on dark |
| `--ink` | `#12100d` | type, dark section, footer |
| `--ember` | `#c2511f` | single accent: serif word, CTA, numerals |
| `--line` | ink at 18% | hairline rules |

## Type

- **Archivo** 500/600/800 — headlines (800, uppercase, letter-spacing −0.02em,
  line-height 0.92), UI labels, body.
- **Instrument Serif** italic 400 — one accent word per headline, ember,
  lowercase, ~1.05em of the headline size.
- **IBM Plex Mono** 400/500 — uppercase spec labels, kickers, nav, buttons,
  footer meta. Letter-spacing 0.08em.

Scale: hero `clamp(64px, 9.5vw, 148px)`, section heads `clamp(40px, 6vw, 84px)`,
page heads `clamp(48px, 8vw, 110px)`, spec rail figures `clamp(34px, 4.5vw, 58px)`,
body 17px/1.65, lede 19–20px.

## Layout & components

- Fixed minimal nav (bone blur, hairline bottom), mono links, ink pill CTA;
  mobile burger opens a full-width panel with large uppercase links.
- Hero: asymmetric grid, type left / image right bleeding to edge, mono caption
  chip on the image. Spec rail directly under: 4 figures divided by hairlines.
- Product panels: 1.5px ink border, shared edge, image zoom on hover
  (scale 1.04, 600ms), mono spec rows, arrow link.
- Dark section: ink background, numbered rows `/01 /02 /03`, ember numerals,
  hairlines at paper 20%.
- Measure steps: outlined numerals (text-stroke, transparent fill), hairline top.
- FAQ: native `details`, `+`/`–` marker, hairline separators, 56px+ targets.
- Ember CTA band before footer; giant footer wordmark "MORPHERA *home*".
- Sticky mobile Call / WhatsApp bar (≤860px), 56px, safe-area padding.
- Reveal-on-scroll (IntersectionObserver, translateY 24px → 0), fully disabled
  under `prefers-reduced-motion`. Content is visible without JS.
- Touch targets ≥48px. Mobile-first checks at 320/390/768/1440; no horizontal
  overflow, viewport `width=device-width, initial-scale=1`.

## Content rules (unchanged from v1 facts)

- Only verified facts: New Hafeezpet, Miyapur, Hyderabad; +91 90598 78774;
  support.morpherahome@gmail.com; Instagram @morphera.home; Mon–Sat 24 hours,
  Sunday closed; StaffArc credit in every footer.
- Round liner Ø220 mm, 60 mm deep, for air fryers above 5L. Square liner
  22×23 cm top, 19×19 cm base, 60 mm deep, above 5.5L.
- Platinum-cure / food-grade / BPA free / dishwasher safe / Amazon availability
  only as "as stated on artwork". No heat rating (artwork versions conflict:
  220 vs 240 — awaiting client confirmation). No prices until client confirms.
- Images: use `hero-round-food`, `round-pair`, `square-pair`, `round-single`,
  `square-size`, `square-food-clean`, `round-side`, `logo-mark`. Never
  `both-sizes-art` or `square-food` (baked headline text/icons).
- Banned words: seamless, elevate, unlock, empower.
