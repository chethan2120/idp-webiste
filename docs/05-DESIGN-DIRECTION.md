# 05 — Design Direction

## Inspiration mix (verified live, Nov 2026)

### 70% — CA Film Creatives · https://www.charlesalexandertv.com/
Awwwards Nominee (Aug 2026, by The Moss). Spanish studio that turns 3D architectural visualisation into films for luxury real estate — the closest real-world match to IDP's offer.
Stack seen: GSAP + ScrollTrigger + SplitText + Lenis + Swiper, background video, one canvas. Dark (#010101), Manrope.
**Take (the backbone):**
- "Screening, not a website" feel: full-bleed looping hero film with a running timecode + "Scroll to explore" cue
- Huge two-line statement headlines ("VISUALIZATION SHOWS. CINEMA SELLS.") revealed line by line
- Bracketed micro-labels `[ DIRECTION ] [ PRODUCTION ] [ POST ]`, numbered sections, mono-style meta
- Selected-projects list with big numbers + metric + title, hover-to-preview video
- Pinned process sequence (Concept → Pre-production → Production → Post)
- Manifesto section with oversized scrolling text, closing CTA "THE 3D IS READY. Now it needs a film."
- Footer with large nav + social, cursor "play" follower on video

### 20% — Belgrade Arbor · https://belgradearbor.rs/en
Awwwards Nominee. Cinematic residential-project site. Ivory background (#FDFBEF), GSAP + Lenis + Three.js, 7 videos.
**Take:** the **ivory editorial sections** the improvement report asks for (alternating light/dark), calm luxury spacing, image/clip-path reveals, tabbed "type" selector (use for our Styles + package switcher), clean data tables (use for bundles/delivery). This softens the all-dark base into "premium architectural studio".

### 10% — Union Properties · https://up.ae/
Awwwards Nominee. Dubai master developer since 1987, bilingual EN/AR. GSAP + ScrollTrigger + Swiper.
**Take (small regional details):** header quick actions (WhatsApp · Call), Gulf-luxury tone and serif headline use, project/community cards, Arabic-ready layout thinking (keep components RTL-safe for a later AR version).

### Client reference (structure, not visuals) — Vidimize
Pricing as 2 big contrasting cards + bundle row, 3-step section, free-preview form, prefilled WhatsApp on every CTA, floating WhatsApp button, "We reply in English and Arabic". Used mainly for Phase B landing; pricing/WhatsApp patterns also used on Home.

## Tokens (from improvement report — keep brand lime)
```
--ivory      #F1F0E9   light sections
--ivory-2    #E7E6DD   cards/lines on ivory
--black      #151713   dark sections
--dark-2     #242721   cards on dark
--lime       #B8D82E   buttons, active, small details only (~10%)
--lime-ink   #1A1F05   text on lime
--white      #FFFFFF
--mute-dark  #9A9D92   secondary text on dark (check AA)
--mute-light #55594F   secondary text on ivory
--wa         #25D366   ONLY for real WhatsApp actions
```
Balance ≈ 45% ivory / 45% dark / 10% lime. Italic serif line: ivory on dark, black on ivory (not lime everywhere).

## Typography
- Display/UI: **Inter Tight** (400/500/600/700) · Accent italic: **Instrument Serif Italic** — via `next/font/google` (self-hosted at build, `display: swap`).
- H1 64–88px desktop / 36–44px mobile, weight 500–700, line-height 1.0–1.1, uppercase line + italic serif line.
- H2 48–64px, lighter. Body 16–18px high contrast. Labels 11–13px uppercase, tracked +0.08em.
- Use `clamp()` fluid scale.

## Layout
Content width 1,200–1,320px · side margins 5–8% · section padding 88–112px (mobile 48–64px) · column gap 40–64px · card gap 16–24px · button height 46–50px · radius 6–12px (buttons full pill) · header 64–76px · thin 1px lines instead of heavy card fills.

## Animation system (GSAP, shared tokens)
```
ease.out   "power3.out"      reveals
ease.inOut "power2.inOut"    transitions
ease.expo  "expo.out"        hero/mask
dur.fast 0.4 · dur.base 0.8 · dur.slow 1.2 · stagger 0.06–0.08
```
| Pattern | Where | Notes |
|---|---|---|
| Preloader (logo + count) | first visit only | ≤1.5s, skipped on reduced motion / repeat visit |
| SplitText line reveal (mask + yPercent) | all H1/H2 | `autoSplit` + revert on resize |
| Video mask expand | Home hero | clip-path inset → full-bleed |
| Scrubbed before/after wipe | Home #work | pinned, clip-path |
| Pinned horizontal steps | Home #process | desktop only via `gsap.matchMedia()` |
| Flip | Styles accordion, Projects filter | |
| Count-up (once) | prices, project count | only verified numbers |
| Marquee | proof strip, footer | pauses offscreen |
| Bg colour shift ivory↔dark | section boundaries | ScrollTrigger on body var |
| Magnetic buttons + cursor "Play/View" | desktop pointer only | off on touch |
| Page transition curtain | Home ↔ Projects ↔ Contact | then scroll to 0 (Lenis immediate) |
| Hover video preview | project + service cards | load `preload="none"`, play only in view |

Rules: animate transform/opacity only · `useGSAP()` with scope + auto cleanup · kill ScrollTriggers on route change · `ScrollTrigger.refresh()` after fonts/videos load · Lenis ↔ ScrollTrigger synced via `gsap.ticker` · reduced motion = no pin/scrub/smooth-scroll, instant reveals.

## Media
Posters WebP/AVIF with fixed aspect ratio (9:16 reels, 16:9 films). Videos H.264 MP4 + WebM, ≤ 3–5 MB loops, muted/playsinline, lazy, IntersectionObserver play/pause, visible play/pause + sound toggle. Never ship "9:16 MP4 slot" placeholders.

## Logo / favicon
Live site serves `/favicon.ico`, `/favicon-16x16.png`, `/favicon-32x32.png`, `/apple-touch-icon.png`. Header is a text mark "AI Creative Studio · IDP". Need official vector logo (SVG) from client.
