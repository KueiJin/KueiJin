# Tierra Negra — Design Planning

## PHASE 1: EXTRACTION

### 1.1 Classification
- **Type:** EDITORIAL MARKETING
- **Brand:** Tierra Negra — single-village craft mezcal from Santa Catarina Minas, Oaxaca
- **Success:** Visitor scrolls feeling reverence for the craft. Trusts the heritage. Reserves a visit / bottle.

### 1.2 Visual Metaphor
- **Shape:** Smoke + agave spine (vertical quiote with horizontal smoke curls)
- **Materials:** Barro negro pottery, volcanic stone, aged copper, wood smoke, agave fiber
- **Clip-paths:** Angular diagonal cuts mirroring agave leaf geometry

### 1.3 Colors & Typography
- **Obsidian #0E0B08** (barro negro in firelight) — primary background
- **Surface #1A1410** (smoked earth pit walls) — secondary surface
- **Bone #E8DCC4** (sun-bleached agave fiber) — text on dark
- **Copper #B8642D** (aged copper alembic still) — CTAs, accents
- **Ember #E8893A** (roasting pit embers) — highlights
- **Jade #3F5A3E** (Tobalá agave hearts) — subtle
- **Display:** Fraunces (variable serif, warm/fleshy curves match fired earth)
- **Body:** Inter Tight (condensed grotesque, extralight 200)

### 1.4 Motion
- **Character:** Organic + weighty (smoke physics)
- **Easing:** cubic-bezier(0.22, 1, 0.36, 1)
- **Duration:** 800–1400ms major, 400–600ms hover
- **Stagger:** 80–120ms
- **Scroll:** Vertical (mezcal pours down, smoke rises up)

### 1.5 Component Ledger (14 selected, all fetched)
| # | Slug | Used In |
|---|------|---------|
| 1 | blur-text | Available (kept for potential CTA reveals) |
| 2 | split-text | Hero.tsx |
| 3 | scroll-reveal | HeritageSection.tsx |
| 4 | shuffle | Available |
| 5 | count-up | PalenqueCounter.tsx (custom wraps) |
| 6 | particles | HeritageSection.tsx, VisitSection.tsx |
| 7 | aurora | Replaced w/ CSS gradient counterweight in CollectionSection |
| 8 | infinite-moving-cards | PressSection.tsx |
| 9 | parallax-grid-motion | Removed (banned noise + not needed) |
| 10 | logo-loop | PressSection.tsx |
| 11 | animated-content | CollectionSection.tsx |
| 12 | true-focus | VisitSection.tsx |
| 13 | horizontal-scroller | ProcessSection.tsx |
| 14 | text-hover-effect | Available |

### 1.6 Architecture
Single page: Entrance → Hero → Heritage → Process → Collection → Press → Visit → Footer

## PHASE 2: COMMITMENTS

### 2.1 Cinematic Entrance + Hero
- HeroEntrance: 5000ms — ember pulse → vertical quiote draws → smoke wash → letter-by-letter brand mark → ritual closure line
- sessionStorage + isReload check (refresh plays, SPA-nav skips)
- Hero: video bleeds edge, headline split (chars + blur stagger), CTA bottom-right (diagonal tension), custom CursorSmoke disturbs atmosphere

### 2.2 Section Map (all 17 fields per section — see source files)
- **Heritage** (ESTABLISH): cluster + breathe, portrait clip-path bleeds right, particles counterweight bottom-right
- **Process** (PROVE): horizontal scroll-locked, 4 stage cards w/ notched corners
- **Collection** (SHOWCASE): split 60/40, featured Tobalá 2x, magnetic bottle cards
- **Press** (PROVE): logo loop + infinite moving quote cards
- **Visit** (CONVERT): diagonal tension, magnetic + glow-pulse CTA, full-bleed parallax bg

### 2.3 Motion Motif
**Agave quiote** travels: entrance (drawing line) → cursor smoke trail → heritage (left margin marker) → process (4 stage dots) → collection (bottle silhouettes) → press (bullet markers) → visit (full-height ritual close)

### 2.4 Custom Components Built
1. **CursorSmoke** — branded copper cursor + trail + smoke dissipation
2. **AgaveSpine** — SVG quiote w/ scroll-triggered stroke-draw via anime.js
3. **PalenqueCounter** — CountUp wrapper with editorial framing
4. **SmokeBackground** — canvas wisps drifting upward
5. **BottleCard** — magnetic 3D-tilt product card

## PHASE 3: ESCALATIONS APPLIED
- Heritage portrait → asymmetric clip-path agave-leaf cut
- Visit CTA → arrow-shape + magnetic + glow-pulse combined

## UNIQUENESS
1. Agave quiote motif evolution (cursor → margin → stages → bottles → bullets)
2. Cinematic entrance: ember-to-smoke specifically Oaxacan
3. Process horizontal scroll through 4 mezcal-specific stages (horno → tahona → olla → reposo)
