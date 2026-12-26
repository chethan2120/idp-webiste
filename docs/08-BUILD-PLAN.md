# 08 — Build Plan (Phase A: website)

Already done (setup thread, 30 Nov 2026): Next.js 16.4.6 + React 19.3 + Tailwind 4.3 + TS scaffold · GSAP 3.15 · @gsap/react · Lenis · clsx · tailwind-merge · lucide-react · static export config verified (`out/` builds) · 7 skills installed from skills.sh · client files moved to `docs/reference/` · these docs.
Not installed on purpose: Supabase (no backend yet).

## Step 1 — Foundation
- `src/` folders per WebNxt §3: `app/ components/{layout,sections,shared,ui} hooks/ lib/ config/ types/ styles/`
- `config/site.ts`, `config/packages.ts`, `config/projects.ts`, `config/nav.ts`
- Tokens in `globals.css` via Tailwind v4 `@theme` (colours, fluid type, spacing, radius, easing) from 05
- Fonts: Inter Tight + Instrument Serif (next/font)
- Root layout: metadataBase, skip link, `<Header/> <main/> <Footer/>`, floating WhatsApp
- Remove create-next-app demo SVGs and page

## Step 2 — Motion core
- `SmoothScroll` provider (Lenis + gsap.ticker + ScrollTrigger sync)
- `ScrollToTop` on pathname change (Lenis immediate, keep hash targets)
- `gsap.registerPlugin(ScrollTrigger, SplitText, Flip, useGSAP)` once in `lib/gsap.ts`
- Reusable: `<RevealText>`, `<RevealImage>`, `<Marquee>`, `<MagneticButton>`, `<CursorFollower>`, `<VideoLoop>` (lazy, in-view play), `<PageTransition>`, `<Preloader>`
- Reduced-motion path via `gsap.matchMedia()`

## Step 3 — Shared UI
Button variants (lime / dark / ghost / whatsapp) with all states · Badge · SectionHeading (upper + serif italic) · PriceCard · BundleRow · Accordion · VideoModal · Field/Select/Checkbox with validation hooks (`useNameInput`, `usePhoneInput`) · Header (desktop + mobile menu) · Footer with WebNxt credit

## Step 4 — Home page (sections 1–14 from 03, copy from 04)
Build top-down, one section component each in `components/sections/home/`. Check mobile after each.

## Step 5 — Projects page
Data-driven grid, Flip filter, hover preview, VideoModal, CTA band, VideoObject JSON-LD.

## Step 6 — Contact page
Quick-action cards, form → WhatsApp + mailto fallback, next steps, offices, mini FAQ, BreadcrumbList.

## Step 7 — SEO + deploy files
Per-page metadata, OG images, JSON-LD, `sitemap.ts`, `robots.ts`, custom `not-found.tsx`, favicon set, `.htaccess` (trailing-slash aware, 404 → /404.html, security headers, caching, no SPA catch-all), `vercel.json` (headers, cleanUrls off/trailingSlash true), `TASK.md` entries.

## Step 8 — QA (definition of done)
- [ ] `npm run build` green, `out/` has `index.html`, `projects/index.html`, `contact/index.html`, `404.html`
- [ ] Serve `out/` locally: direct load + reload of every route, nested routes, assets
- [ ] Every navigation starts at top; `/#pricing` hash works from other pages
- [ ] Logo (header/footer) → home at top; favicon is IDP's
- [ ] All WhatsApp links use the real number and correct prefilled text
- [ ] Name strips digits; phone digits-only with per-country exact length (docs/06 table); typing + paste tested for UAE, KSA, Oman, UK
- [ ] 320 / 375 / 768 / 1024 / 1440 px — no horizontal scroll, nothing hidden by the floating button
- [ ] Reduced motion: no pin/scrub, content fully readable
- [ ] Keyboard: focus visible, menu/modal/accordion operable, Esc closes modal
- [ ] Lighthouse ≥ 90 ×4 on Home/Projects/Contact
- [ ] No placeholder media, no "lorem", no unverified claims
- [ ] Footer "Design and Developed By WebNxt" links to https://webnxt.co

## Phase B (after sign-off) — Landing `/property-videos/`
Reuse sections (hero, steps, preview form, styles, PriceCard, bundles, FAQ) in Vidimize order with minimal header. Separate metadata + campaign UTM handling in WhatsApp text.

## Skills to call while building
`frontend-design` + `impeccable` (design quality / polish passes) · `ui-ux-pro-max` (tokens, a11y checks) · `gsap-react`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-performance` (every animation) · `seo` (Step 7) · `ponytail` (keep code changes minimal) · `webnxt-project-standards` (whole time).
