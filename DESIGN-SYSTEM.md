# Morphera Home — Design System v3 (wow rebuild, 2026-12-22)

Varun rejected v1, v2 and 5 mock versions. v3 is built from inspiration research, not a template. Old versions restorable at `ee34782` (v1) and `eda62b0` (v2).

## Inspiration research — annotated takeaways
- **Our Place**: warm cream canvas (never pure white), light-weight serif display at large scale, one clay CTA colour, lifestyle food photography leads. → Bone/cream canvas, Fraunces light serif, single brass/clay accent, food shot is the hero.
- **Caraway** (Shopify case study): product photographed "like sculptures", design framing over chef clichés. → Matte-black liner as sculptural object: white-bg cutouts blended (multiply) onto cream so the object floats, no card boxes.
- **Fellow**: matte-black hardware as design icon, high-contrast neutral framing, precise labels. → Black product on warm neutral, hairline rules, small precise labels.
- **Material Kitchen**: cream copy panel beside food-foreground photo; expressive hero, then uniform comparison for choosing. → Asymmetric hero split; calm spec rows for round vs square.
- **Balmuda**: bright kitchen photography + elegant serif statement. → Serif statement headline, generous light and whitespace.
- **HexClad / premium DTC**: one clear idea proved on every page, size/fit facts up front, phone-first.
- **Awwwards winners' habits**: dramatic type scale, 60-30-10 colour restraint, large section rhythm, asymmetry broken once per page, meaningful motion, imagery as differentiator, designed hover states.

## System
- Palette: bone `#f3ede1`, paper `#faf6ec`, ink `#16130e`, brass `#a87c3f` (logo), clay `#b44a22` sparingly.
- Type: Fraunces light (italic accent words) display; Instrument Sans body/UI; uppercase letterspaced micro-labels.
- Hero: asymmetric split — serif statement left, tall arch-cropped food photo right, rotating circular badge, giant outlined MORPHERA behind, hairline spec row.
- Components: pill ink buttons, underline links, hairline spec rows, editorial product splits alternating, dark ink section, serif marquee, FAQ hairlines, giant footer wordmark, sticky mobile Call/WhatsApp.
- Motion: staggered hero entrance, slow image scale, marquee, rotating badge, reveal-on-scroll, hover zoom; off under prefers-reduced-motion.
- Rules: real content only; no prices/stats/testimonials/ratings/heat rating (220/240 conflict unpublished); StaffArc footer credit; CTAs to +91 90598 78774; no buzzwords, gradients or glassmorphism.

## v4 — button / font / motion fix (2026-12-22, Varun: "button font motion animation not at all good")
- **Type:** Clash Display 500/600/700 (display, tight hierarchy scale) + Switzer 400–700 (body/UI/buttons) + Instrument Serif italic (accent words only). Self-hosted woff2 in `assets/fonts/`, preloaded, no CDN. Replaces thin Fraunces-light + Instrument Sans.
- **Buttons (21st.dev split-arrow pattern, clean-room):** 56–58px pill, arrow in its own 40px circular chip that rotates diagonal on hover, clay colour sweep, layered shadow, press scale .975, brass focus-visible ring, ghost-pill secondary with 36px chip, filled nav CTA 48px, sticky mobile bar 60px + safe-area.
- **Motion (GSAP 3.12.5 + ScrollTrigger, vendored in `assets/vendor/`):** hero timeline (nav → kicker → line-mask headline stagger → lede → CTAs → specs, arch clip reveal + image settle, badge), ScrollTrigger.batch reveals stagger .09 power3.out, image parallax scrub, hero-word drift, footer rise, magnetic primary buttons (fine-pointer only, ≤4px), marquee/badge pause offscreen + marquee pause on hover, mobile-menu link stagger. Transform/opacity only, no bounce/elastic, `prefers-reduced-motion` fully static, CSS/IO fallback if GSAP absent.

## v5 — design audit fix (2026-12-22, Varun: "font and image placing not best")
Audit findings: Clash Display + Instrument Serif accent had mismatched x-height/weight; a `word-spacing` hack broke spaces after commas; hero landscape food render was forced into a tall arch crop cutting the liner; white-background product renders were cover-cropped like lifestyle photos; hero image sat below the fold on mobile; rotating badge overlapped the spec row; hero image was reused in the round panel and About.
Fixes: **Fraunces 500/600 + italic** display (proper weight, Our Place/Balmuda serif statement) + **Public Sans** 400–800 body/UI, self-hosted woff2, tracking/leading reset (display 1.04, body 1.65), clay darkened to `#a03d1a` and muted ink raised for contrast. Images Fellow/Caraway style: whole product object, `contain` + `multiply` on warm `#f7f1e3` panel with padding, aspect ratios matched to source (hero 16/10.4, panels 16/10.5, detail 4/3.1) — nothing cropped. Round panel now uses round-single, About uses round-pair, hero food shot only in hero + round detail thumb. Mobile hero tightened (smaller headline, one-row CTAs, 3-col specs) so the food image enters the first screen; badge moved inside the image panel.

## v6 — Our Place / Caraway style rebuild (2026-12-22, Varun approved after font research)
Reference fonts checked: Our Place uses Cheltenham light serif + Plaid sans on cream `#fcfaf6` with terracotta CTA; Caraway uses Suisse Works serif + Moderat with pill CTAs. Both are paid/custom, so v6 uses the free close match: **Newsreader light 300/400 (+ italic accents)** display, self-hosted subset woff2, + **Public Sans** body/UI. Cream canvas `#fcfaf6`, ink `#35312e`, single terracotta `#af5a3c` for pill CTAs/badge/accents, food photography leads, generous whitespace, calm editorial hierarchy. Removed: giant outline MORPHERA word, tilted black marquee (now quiet hairline serif marquee), pure-black sections (soft deep brown `#3d3833`), Fraunces. Content unchanged: real facts only, no prices/stats/heat rating, StaffArc credit, +91 90598 78774.

## v7 — premium polish pass (2026-12-22, Varun feedback)
Varun asked: better buttons, layout fixes, all motion + text animation, hero
improvement, scrolling theme, navbar fix, more info. Kept v6 Our Place
direction (Newsreader light + Public Sans, cream, terracotta).
- **Buttons:** sheen sweep on hover, deeper lift/press, arrow-chip shadow,
  nav CTA fill-from-bottom, sticky bar blur + safe-area.
- **Navbar fix:** compacts 72→60px with shadow on scroll (56px mobile),
  burger morphs to X, mobile menu capped to viewport with body scroll-lock,
  scroll progress bar, back-to-top (desktop).
- **Hero:** warm clay-soft disc + dot texture behind, floating spec chips
  (Side handles / 60 mm deep) with mouse parallax + gentle frame tilt
  (fine-pointer only), inner hairline frame, spec numbers count up with
  terracotta rule draw, animated scroll cue to #shapes.
- **Motion/text:** word-by-word heading reveals (sec-head/page-head/CTA,
  accent underline draw), kicker rule grows, steps light up in viewport,
  info-card/checklist/fact-strip group stagger, dark/CTA band settle,
  smooth FAQ height animation, gentler image parallax (contain-safe scale),
  spec-row/num-row hover shifts. Reduced-motion stays fully static.
- **More real info (no invented prices/stats/heat):** home "At a glance"
  cards + fit checklist + 3 new FAQs; products compare table + choosing
  checklist; how-to-use care cards + FAQs; round/square fit-cook-care cards;
  about fact strip; contact "include these three things" card.
- **Layout fixes:** other-shape/buy-box/form-box card shadows + wrap,
  full-width form button, contact rows stack on mobile, footer word clip,
  detail thumbs zoom, scroll-padding for sticky nav anchors.

## v9 — client feedback + Vite React migration (2026-12-26)
Client points: (1) logo fits navbar, no containing shape, gold transparent mark + wordmark;
(2) fonts match logo/reference: Playfair Display serif display + Jost geometric sans (MH mark match);
(3) call option removed everywhere — order on WhatsApp after payment, or Amazon (Amazon URL still
unconfirmed, button asks on WhatsApp for the buying link); (4) white-background product photos on
home, click product for gallery with thumbnails/arrows; (5) only 3 colours besides photos: golden
letters (#8a6508 / #c99700), cream/milk-white background (#fffaf0/#fffdf7), black letters only on
golden background (#e9c766 buttons/pills). Reference specs now published: round Ø220mm 5L+, square
22x23cm 5.5L+, 60mm deep, heat resistant up to 220°C. Stack: Vite + React + TypeScript + Tailwind.

## v10 — proper website rebuild (2026-12-26 night, Varun: "I want proper Website not current one")
Research: Our Place hero-product identity + job list; Caraway product-as-sculpture, set comparison; Amazon PDP white-bg gallery, dimension callouts, feature icons, specs table, FAQ. Hero rebuilt as client reference poster: LAUNCHING NOW pill, PREMIUM PLATINUM-CURE, gold SILICONE, black AIR FRYER LINER, both liners with dimension labels + gold shape pills, 6 feature icons. Home adds choose-your-shape cards, food lifestyle split, comparison table, how-to-use, FAQ accordion, final CTA. 3 colours only: gold letters, cream/milk background, black on gold (poster headline black as in reference). No call option; WhatsApp after payment / Amazon.

## v11 — whole-site redesign (2026-12-26 night, Varun: "redesign whole website, check design rules and reference all")
Zip re-extracted: 11 client images + MH logo PNG/SVG + chat. Latest reference (26 Dec) overrides older posters: heat 220°C (older 240°C posters not published), round Ø220 5L+, square 22x23 5.5L+, 60mm.
Research: Our Place editorial cream + serif statement + food-first hero + product-family nav; Caraway cream canvas, product-as-sculpture on white, 4px buttons, 12-18px cards, modest type weights, hairlines; Amazon PDP white-bg gallery/thumbs/specs/size help beside buy box.
System: Playfair Display (logo-match serif) + Jost; only 3 colours besides photos — antique gold letters #755207/#b8860b, cream/milk #fffaf0/#fffdf7, black only on gold #e9c766. Arch food hero with gold product tag, marquee, alternating editorial product panels (white-bg), interactive size finder, numbered how-it-works, gold order-process band (details -> UPI QR -> UTR -> WhatsApp), FAQ hairlines. Checkout logic/config unchanged (UPI ID, prices, Amazon URL still client-pending). No call option, StaffArc credit.

## v12 — B direction built site-wide (2026-12-26 night, Varun picked B)
Varun rejected v11 font/UX, picked B from A/B/C board: Caraway minimal product.
System: Marcellus (display/logo, 400 only — no italic/bold) + Manrope Variable body/UI,
self-hosted via Fontsource. Centred hero "The liner your air fryer was missing", product-as-
sculpture stage (pair on white, rounded 18), hairline spec row, hairline-divided product
grid (gap-px gold hairlines, milk cards, white photo wells rounded 12), square 4px buttons,
nav Round/Square/Care/Company, wordmark MORPHERA only, no announcement bar/marquee/arch.
Only 3 colours besides photos: gold letters #755207/#b8860b, cream/milk #fffaf0/#fffdf7,
black only on gold #e9c766. Checkout unchanged: details -> UPI QR -> UTR -> WhatsApp
919059878774. Design-options board removed. Client-pending: UPI ID, prices, Amazon URL.

## v13 — compact buttons + more imagery (2026-12-27, Varun: "Buttons so big and less images")
Buttons site-wide normalised to 44px height (40px header), tighter padding/font/icons,
sticky mobile Buy is a compact corner button not full-width. Imagery expanded with clean
client views only: 6-image captioned home gallery, 3-photo strips on product cards,
food collage in How-it-works, 7-photo galleries + More Views grid on product pages,
gallery on Products, step photos on Care, photo rows on Company/Contact. B system,
3 colours and checkout flow unchanged.

## v14 — Apple-style product explainer (2026-12-27, Varun)
Research: Apple product pages — slim sticky nav + chapter nav, one idea per section,
quiet hero (name, one line, Buy/Learn), full-bleed product image, feature close-ups,
horizontal gallery, comparison/tech specs, buy finale. Prompt libraries checked first
per skill (Superdesign, Claude Code library, cursorrules). Applied in Morphera 3 colours:
gold letters, cream/milk, black only on gold. Marcellus+Manrope kept (logo match),
compact 44px buttons, many client images, checkout details->QR->UTR->WhatsApp unchanged.
Home flow: chapter nav -> hero -> design close-up -> full-bleed cook -> heat -> clean ->
horizontal gallery -> sizes + size finder -> tech specs compare -> features -> buy + FAQ.

## v15 — text + scroll motion (2026-12-27, Varun: animations, text motion, scrolling letter view)
- Letter-by-letter heading reveals (blur+rise+slight rotate, 38ms stagger) on hero, chapters, sizes/specs/why/buy, product + inner-page titles; word-by-word paragraph reveals.
- Reveal variants up/left/right/scale/clip with stagger delays; gallery/feature cards clip-reveal staggered.
- GSAP ScrollTrigger: image parallax scrub, hero product drift, gold scroll-progress bar. CSS marquee (pause on hover), button shine + arrow slide, nav underline, floating caption, gallery/size/checkout swap transitions.
- Content never hidden: hidden states only under html.motion (set pre-render, skipped for prefers-reduced-motion); observer fallback timeout reveals everything; reduced motion fully static verified.
