# 10 — Design Upgrade Prompt (inspiration-matched rebuild)

Paste everything below the line into a fresh Claude Code session opened in this project folder.

---

Bring the IDP AI Creative Studio website in this folder up to the standard of its three inspiration sites. Extract their real design and motion systems from the live pages, then rebuild our existing pages so they hold up side by side with those sites at full screen. This is an upgrade of a site that already exists, not a fresh clone. IDP's brand, content and prices stay ours.

**First, read the project.** Read `CLAUDE.md`, `AGENTS.md` and every file in `docs/` (01–09), plus `TASK.md`. They win over anything in this prompt where they conflict. Pay special attention to:
- `docs/05-DESIGN-DIRECTION.md` — the inspiration mix, IDP tokens, type, layout and animation system
- `docs/03-SITEMAP-AND-PAGES.md` and `docs/04-COPY-DECK.md` — section structure and wording
- `docs/09-OPEN-QUESTIONS.md` — never invent answers to these

**Then read the methodology.** Clone `https://github.com/per-simmons/clone-app-pat-pro-public` into the scratchpad (not into this repo) and read `SKILL.md` and `references/00-contract.md` before doing anything else, then each stage reference as you reach it. Follow its workspace layout, artifact filenames, stage inputs/outputs, verification gate and convergence loop. Root the workspace at `design-audit/` in this project and add its screenshot folders to `.gitignore`. `scripts/assert-styles.mjs` is the gate.

Overrides to that repo (these win):
- **Run unattended.** Ignore the stop-and-check-in gate. Do not stop between stages or ask questions. Report when done.
- **Use the project's headless browser.** Playwright is already a dev dependency here (Chromium installed); use it wherever the repo says to use the Chrome extension. **Computed styles read through the CSSOM on the live page are the ground truth.** Screenshots are a visual reference only; never build the gate on a pixel diff.
- **The target is not one Awwwards site to copy.** The targets are the three sites already chosen in `docs/05`, weighted as follows:
  - **70% — CA Film Creatives** · https://www.charlesalexandertv.com/ — the backbone: screening-room hero with timecode, line-by-line statement headlines, bracketed micro-labels, numbered selected-projects list with hover preview, pinned process, manifesto text, cursor follower, footer
  - **20% — Belgrade Arbor** · https://belgradearbor.rs/en — ivory editorial sections, calm spacing, clip-path image reveals, tabbed selector, clean tables
  - **10% — Union Properties** · https://up.ae/ — header quick actions (WhatsApp · Call), serif headline use, project cards, RTL-safe thinking
  If one of these is down or gated, note it in `docs/10-DESIGN-AUDIT.md` and continue with the other two. Do not swap in a new site without recording why.

## What "match" means here

Match the **systems**, not the brand. From the inspiration sites, adopt: type scale ratios and line-heights, letter-spacing on labels, spacing rhythm and section padding, container and grid widths, breakpoints, radii, border weights, easing curves, durations, staggers, scroll-trigger start/end points, pin lengths, hover and cursor choreography, page-transition timing, loader timing.

Keep IDP's own: colours (the token set in `docs/05`: ivory / black / lime / mute / wa), fonts (Inter Tight + Instrument Serif Italic), all copy, prices, package names, project data, contact data and WhatsApp flow. Where an inspiration value conflicts with an IDP token, IDP wins and the inspiration value is recorded as "not adopted" with the reason.

## Steps

1. **Recon, before any code.** For each inspiration site and for our own build (`npm run dev`, routes `/`, `/projects/`, `/contact/`), capture every view at **1440, 1024, 768 and 390** wide: every section, every interactive state (hover, focus, active, open menu, modal, filter, accordion, form error/success), scroll-triggered and pinned states at their start/mid/end, loader and page-transition states. Follow the repo's `01-recon.md`. Write a section-by-section **gap list**: for each section of our Home, Projects and Contact pages, what the matching inspiration pattern does that ours doesn't.

2. **Extract, don't guess.** Pull computed values off the live inspiration pages: type scale, spacing, container widths, grid columns/gaps, breakpoints (from media rules in the CSSOM), radii, borders, shadows, transition and animation timing functions and durations, and GSAP tween/ScrollTrigger settings where they can be read at runtime. Follow `02-extraction.md` and `03-design-spec.md`. Never read a value off a screenshot.

3. **Write the IDP design spec.** Merge the extracted values (by the 70/20/10 weighting) with IDP tokens into the contract's design-spec artifact. Then reflect the adopted values in `src/app/globals.css` tokens and the shared GSAP animation tokens so there is one source, and update `docs/05-DESIGN-DIRECTION.md` where values changed.

4. **Rebuild.** Work through the gap list on all three pages: every component, every state, every breakpoint. Motion is part of the job: Lenis scroll feel, page-transition curtain, SplitText reveals, video mask expand, pinned before/after and process, Flip filters, marquee, cursor "Play/View" follower, magnetic buttons, ivory↔dark background shift. A static skin is a fail. Depth over breadth: get Home indistinguishable in quality first, then Projects, then Contact.

5. **Prove it.** Run `scripts/assert-styles.mjs` against our build's computed styles versus the design spec. Iterate the convergence loop until there are **zero failures**, `npm run lint` is clean, and `npm run build` produces `out/`. Then put our pages next to the inspiration sites at each breakpoint and fix what your eye catches that the assertions didn't (rhythm, weight, motion feel).

## Project rules that still apply (from CLAUDE.md)

- Next.js 16 App Router, static export (`output: "export"`, `trailingSlash: true`, `images.unoptimized`). Check `node_modules/next/dist/docs/` before using any Next API. No backend, no Supabase; forms hand off to WhatsApp.
- GSAP for all animation (`useGSAP`, scoped, cleaned up; kill ScrollTriggers on route change). Lenis synced to `gsap.ticker`. Every route change starts at scroll top with Lenis reset; `/#section` links still land on their section. Full `prefers-reduced-motion` fallback: no pin, scrub or smooth scroll, instant reveals.
- Animate transform/opacity only. Cursor and magnetic effects on fine pointers only.
- Form rules unchanged: name strips digits; phone has a country-code select (default +971), digits only, exact length per country from `docs/06`.
- Footer credit stays: "Design and Developed By WebNxt" linking to https://webnxt.co.
- Never invent testimonials, stats, awards, client logos, office claims or numbers. Copy changes go through `docs/04` wording; no AI-buzzword phrasing.
- Phase B landing page (`/property-videos/`) is out of scope.

## No lifted assets

Do not hotlink or download anything from the inspiration sites: no images, video, fonts, SVGs, Lottie files or shaders. Do not add stock footage either.

IDP's own media is already in the project, copied from the client's current site (aistudio.idp-int.com). Use only this:
- `public/media/projects/<slug>.{mp4,jpg}`: all 22 project films and posters, wired through `src/config/projects.ts`.
- `public/media/categories/*.jpg`: the six category images.
- `public/media/site/`: `idp-ai-mark.png` (logo mark), `studio-team.jpg`, `ai-meeting-room.webp`, `consultant-of-the-year.webp`.
- In use: hero reel (Najd Tower, Villa 4BHK, Fujairah Tower, UK Villa; clean exterior shots chosen to avoid the burned-in watermark), before/after (Villa 5BHK still vs film), project hover previews and modal, What We Make, Styles, Campaigns, Studio, header logo, favicons.
- Several films carry a large burned-in watermark and Millennium Hotel opens with a non-affiliation disclaimer (docs/09); avoid those in hero-level placements.
- `src/lib/arch-film.ts` + `ArchFilm.tsx` (procedural three.js scenes) remain only as a fallback for a project without a film. Don't promote them back into hero placements.
Where an inspiration effect depends on an asset (film grain, noise, gradient texture), regenerate it in code. List every substitution in the audit doc.

## Deliverables

- Updated site code; runs with `npm install && npm run dev`, builds with `npm run build`.
- `design-audit/` workspace per the contract (recon, extraction, spec, gate results).
- `docs/10-DESIGN-AUDIT.md`: the three target URLs and their awards, what was adopted from each and what wasn't (with reasons), substitutions, final assertion results (pass count, zero failures), and side-by-side screenshot paths per breakpoint.
- `TASK.md` updated with one line per meaningful change.

**Done when:** the gate passes with zero failures, lint and build are clean, all three pages reproduce the inspiration-level motion and interactive states at every breakpoint, and they hold up next to the inspiration sites at full screen without losing IDP's brand.
